"""
Firecrawl Service for searching government scheme information.
Uses Firecrawl v2 API to search and scrape government portals for accurate scheme data.

Firecrawl v2 SDK Reference:
- Class: Firecrawl (not FirecrawlApp)
- Search: firecrawl.search(query, limit, location, scrape_options)
- Response: { success: bool, data: { web: [...], news: [...], images: [...] } }
"""

import logging
from typing import List, Dict, Any
from firecrawl import FirecrawlApp

logger = logging.getLogger(__name__)


class FirecrawlService:
    """
    Service for searching and scraping government scheme information.
    Uses Firecrawl v2 SDK search API to find relevant scheme pages and extract content.
    """
    
    def __init__(self, api_key: str, max_results: int = 5):
        """
        Initialize Firecrawl service with v2 SDK.
        
        Args:
            api_key: Firecrawl API key
            max_results: Maximum number of search results to return
        """
        self.firecrawl = FirecrawlApp(api_key=api_key)
        self.max_results = max_results
        
        # Trusted government and agricultural domains for accurate information
        self.trusted_domains = [
            "pmkisan.gov.in",
            "pmfby.gov.in",
            "agricoop.gov.in",
            "mahadbt.maharashtra.gov.in",
            "pib.gov.in",
            "krishi.maharashtra.gov.in",
            "mkisan.gov.in",
            "agri-insurance.gov.in"
        ]
    
    def build_search_queries(
        self,
        state: str,
        district: str,
        crop: str,
        crop_stage: str
    ) -> List[str]:
        """
        Build targeted search queries based on farmer inputs.
        
        Args:
            state: Farmer's state
            district: Farmer's district
            crop: Type of crop
            crop_stage: Current stage of crop
        
        Returns:
            List of search query strings
        """
        queries = [
            # Primary scheme search
            f"{state} {crop} farmer government scheme subsidy 2025",
            
            # PM-KISAN specific
            f"PM-KISAN scheme benefits eligibility {state}",
            
            # Crop insurance
            f"PMFBY crop insurance {crop} {state} 2025",
            
            # State-specific schemes
            f"{state} agriculture department {crop} subsidy scheme",
            
            # Stage-specific (if relevant)
            f"{crop} {crop_stage} stage government support India"
        ]
        
        return queries
    
    async def search_schemes(
        self,
        state: str,
        district: str,
        crop: str,
        crop_stage: str
    ) -> Dict[str, Any]:
        """
        Search for government schemes relevant to the farmer using Firecrawl v2.
        
        Args:
            state: Farmer's state
            district: Farmer's district  
            crop: Type of crop
            crop_stage: Current stage of crop
        
        Returns:
            Dictionary containing search results and extracted content
        """
        queries = self.build_search_queries(state, district, crop, crop_stage)
        all_results = []
        
        for query in queries[:3]:  # Limit to 3 queries to save credits
            try:
                logger.info(f"Searching with Firecrawl v2: {query}")
                
                # Firecrawl v2 SDK syntax - direct keyword arguments
                search_result = self.firecrawl.search(
                    query=query,
                    limit=self.max_results,
                    location="India",
                    scrape_options={
                        "formats": ["markdown"]
                    }
                )
                
                # Firecrawl v4 returns Pydantic objects, not dicts
                # Access using attributes, not .get()
                if search_result:
                    # Handle both dict and Pydantic object responses
                    success = getattr(search_result, 'success', True) if hasattr(search_result, 'success') else True
                    
                    if success:
                        # Get data - could be attribute or the object itself contains results
                        data = getattr(search_result, 'data', search_result)
                        
                        # Process web results - try different attribute names
                        web_results = []
                        if hasattr(data, 'web'):
                            web_results = data.web or []
                        elif hasattr(data, 'results'):
                            web_results = data.results or []
                        elif isinstance(data, list):
                            web_results = data
                        
                        for result in web_results:
                            # Handle both dict and object
                            if hasattr(result, 'title'):
                                processed_result = {
                                    "title": getattr(result, 'title', '') or '',
                                    "url": getattr(result, 'url', '') or '',
                                    "description": getattr(result, 'description', '') or '',
                                    "content": getattr(result, 'markdown', '') or getattr(result, 'content', '') or getattr(result, 'description', '') or '',
                                    "source_query": query
                                }
                            else:
                                processed_result = {
                                    "title": result.get("title", "") if isinstance(result, dict) else "",
                                    "url": result.get("url", "") if isinstance(result, dict) else "",
                                    "description": result.get("description", "") if isinstance(result, dict) else "",
                                    "content": result.get("markdown", result.get("content", "")) if isinstance(result, dict) else "",
                                    "source_query": query
                                }
                            
                            # Avoid duplicates
                            if processed_result["url"] and not any(r["url"] == processed_result["url"] for r in all_results):
                                all_results.append(processed_result)
                        
                        # Also try news results if available
                        news_results = []
                        if hasattr(data, 'news'):
                            news_results = data.news or []
                        
                        for result in news_results[:2]:  # Limit news to 2 per query
                            if hasattr(result, 'title'):
                                processed_result = {
                                    "title": getattr(result, 'title', '') or '',
                                    "url": getattr(result, 'url', '') or '',
                                    "description": getattr(result, 'snippet', '') or getattr(result, 'description', '') or '',
                                    "content": getattr(result, 'snippet', '') or '',
                                    "source_query": query,
                                    "source_type": "news"
                                }
                            else:
                                processed_result = {
                                    "title": result.get("title", "") if isinstance(result, dict) else "",
                                    "url": result.get("url", "") if isinstance(result, dict) else "",
                                    "description": result.get("snippet", result.get("description", "")) if isinstance(result, dict) else "",
                                    "content": result.get("snippet", "") if isinstance(result, dict) else "",
                                    "source_query": query,
                                    "source_type": "news"
                                }
                            
                            if processed_result["url"] and not any(r["url"] == processed_result["url"] for r in all_results):
                                all_results.append(processed_result)
                            
            except Exception as e:
                logger.error(f"Firecrawl v2 search error for query '{query}': {str(e)}")
                continue
        
        # If Firecrawl fails or returns no results, return fallback data
        if not all_results:
            logger.warning("No Firecrawl results, using fallback scheme data")
            return self._get_fallback_scheme_data(state, crop)
        
        return {
            "status": "success",
            "total_results": len(all_results),
            "results": all_results
        }
    
    def _get_fallback_scheme_data(self, state: str, crop: str) -> Dict[str, Any]:
        """
        Return pre-compiled scheme data as fallback when API fails.
        This ensures farmers always get essential information.
        """
        fallback_schemes = [
            {
                "title": "PM-KISAN - Pradhan Mantri Kisan Samman Nidhi",
                "url": "https://pmkisan.gov.in",
                "content": """
                # PM-KISAN Scheme
                
                ## Benefits
                - ₹6,000 per year to all landholding farmer families
                - Paid in 3 equal installments of ₹2,000 each
                - Direct benefit transfer to bank account
                
                ## Eligibility
                - All landholding farmer families
                - Must have cultivable land
                - Must have valid Aadhar card
                - Must have bank account linked to Aadhar
                
                ## How to Apply
                1. Visit pmkisan.gov.in
                2. Click on 'New Farmer Registration'
                3. Enter Aadhar number
                4. Fill in land and bank details
                5. Submit application
                
                ## Documents Required
                - Aadhar Card
                - Land records (7/12 extract)
                - Bank passbook
                
                ## Important Dates
                - 19th Installment: February 2025
                - 20th Installment: August 2025
                """
            },
            {
                "title": "PMFBY - Pradhan Mantri Fasal Bima Yojana",
                "url": "https://pmfby.gov.in",
                "content": f"""
                # PMFBY Crop Insurance Scheme
                
                ## Benefits for {crop.title()} in {state}
                - Insurance coverage against crop loss
                - Premium: Only 2% for Kharif crops, 1.5% for Rabi crops
                - Government pays remaining premium (up to 98%)
                - Coverage against drought, flood, pests, diseases
                
                ## Eligibility
                - All farmers growing notified crops
                - Both loanee and non-loanee farmers
                - Sharecroppers and tenant farmers also eligible
                
                ## How to Apply
                1. Visit nearest bank branch or CSC center
                2. Fill PMFBY application form
                3. Submit land records and bank details
                4. Pay minimal premium
                
                ## Documents Required
                - Aadhar Card
                - Land records / Tenancy agreement
                - Bank account details
                - Sowing certificate (from Patwari)
                
                ## Claim Process
                - Report crop loss within 72 hours
                - Call toll-free: 1800-180-1551
                """
            },
            {
                "title": "PM-KUSUM - Solar Pump Scheme",
                "url": "https://mnre.gov.in/solar/schemes",
                "content": """
                # PM-KUSUM Solar Pump Scheme
                
                ## Benefits
                - 60% subsidy on solar agricultural pumps
                - Central Government: 30% subsidy
                - State Government: 30% subsidy
                - Farmer contribution: Only 40% (can be bank loan)
                
                ## Eligibility
                - Farmers with agricultural land
                - Existing electric/diesel pump owners
                - Areas with irrigation potential
                
                ## Pump Options
                - 2 HP to 10 HP solar pumps
                - Submersible or surface pumps
                
                ## How to Apply
                1. Apply through state agriculture portal
                2. Or visit district agriculture office
                """
            }
        ]
        
        # Add Maharashtra-specific scheme if applicable
        if state.lower() == "maharashtra":
            fallback_schemes.append({
                "title": "MahaDBT - Maharashtra Direct Benefit Transfer",
                "url": "https://mahadbt.maharashtra.gov.in",
                "content": """
                # MahaDBT Agricultural Schemes
                
                ## Available Subsidies
                - Farm equipment subsidy (up to 50%)
                - Drip irrigation subsidy (up to 55%)
                - Seed subsidy for certified seeds
                - Fertilizer subsidy
                
                ## How to Apply
                1. Register on mahadbt.maharashtra.gov.in
                2. Complete profile with Aadhar
                3. Select desired scheme
                4. Upload required documents
                5. Track application status online
                
                ## Important
                - First come, first served basis from 2025-26
                - Single application per scheme per year
                """
            })
        
        return {
            "status": "fallback",
            "total_results": len(fallback_schemes),
            "results": fallback_schemes,
            "note": "Using verified scheme database (API unavailable)"
        }
    
    def format_results_for_llm(self, search_results: Dict[str, Any]) -> str:
        """
        Format search results into a clean string for LLM processing.
        
        Args:
            search_results: Dictionary of search results
        
        Returns:
            Formatted string for LLM context
        """
        if not search_results.get("results"):
            return "No scheme information found."
        
        formatted = "# Government Schemes Information\n\n"
        
        for i, result in enumerate(search_results["results"], 1):
            formatted += f"## Source {i}: {result.get('title', 'Unknown')}\n"
            formatted += f"URL: {result.get('url', 'N/A')}\n\n"
            
            content = result.get("content", result.get("description", ""))
            # Truncate very long content
            if len(content) > 2000:
                content = content[:2000] + "\n...[truncated]"
            
            formatted += f"{content}\n\n"
            formatted += "---\n\n"
        
        return formatted
