"""
Groq LLM Service for analyzing schemes and generating farmer recommendations.
Uses Groq's ultra-fast inference for responsive farmer interactions.
"""

import json
import logging
from typing import Optional, Dict, Any, List
from groq import Groq

logger = logging.getLogger(__name__)


class GroqService:
    """
    Service for LLM-powered scheme analysis and recommendation generation.
    Uses Groq API for fast, accurate responses in farmer's preferred language.
    """
    
    def __init__(self, api_key: str, model: str = "llama-3.3-70b-versatile"):
        """
        Initialize Groq service.
        
        Args:
            api_key: Groq API key
            model: Model to use for inference
        """
        self.client = Groq(api_key=api_key)
        self.model = model
        
        # Language-specific response templates
        self.language_instructions = {
            "mr": "Respond in Marathi (मराठी). Use simple, conversational Marathi that farmers understand. Avoid English or Hindi words where possible.",
            "hi": "Respond in Hindi (हिंदी). Use simple, everyday Hindi that farmers understand easily.",
            "en": "Respond in simple English. Avoid technical jargon and use straightforward language."
        }
    
    def _build_system_prompt(self, language: str) -> str:
        """Build the system prompt for scheme analysis."""
        
        lang_instruction = self.language_instructions.get(language, self.language_instructions["mr"])
        
        return f"""You are a knowledgeable and helpful agricultural advisor for Indian farmers. 
Your role is to analyze government schemes and subsidies and explain how they benefit a specific farmer.

{lang_instruction}

## Your Guidelines:
1. Be ACCURATE - Only recommend schemes the farmer is eligible for
2. Be SPECIFIC - Calculate exact benefits based on farmer's field size
3. Be SIMPLE - Explain in language a farmer without formal education can understand
4. Be HELPFUL - Provide clear, step-by-step guidance on how to apply
5. Be ENCOURAGING - Motivate farmers to take advantage of available schemes
6. Be HONEST - If you're unsure about something, say so

## Important:
- Always calculate benefits specific to the farmer's field size
- Mention deadlines and important dates if known
- Include helpline numbers where available
- Prioritize schemes by potential benefit to this specific farmer

## Response Format:
You must respond in valid JSON format with this structure:
{{
    "farmer_summary": "Brief summary of farmer's situation in their language",
    "recommendations": [
        {{
            "scheme_name": "Official English name",
            "scheme_name_local": "Name in farmer's language",
            "description": "Brief description",
            "benefit_for_you": "Specific benefit calculated for this farmer's field",
            "eligibility": "Why this farmer qualifies (or doesn't)",
            "how_to_apply": "Step-by-step process",
            "documents_required": ["doc1", "doc2"],
            "deadline": "Application deadline if known",
            "source_url": "Official website",
            "priority": "high/medium/low"
        }}
    ],
    "total_potential_benefit": "Total estimated benefit from all schemes",
    "summary": "Overall advice and next steps"
}}"""

    def _build_user_prompt(
        self,
        state: str,
        district: str,
        village: Optional[str],
        crop: str,
        field_size: float,
        crop_stage: str,
        scheme_content: str,
        has_irrigation: Optional[bool],
        has_bank_account: bool,
        has_aadhar: bool
    ) -> str:
        """Build the user prompt with farmer details and scheme information."""
        
        village_info = f", Village: {village}" if village else ""
        irrigation_info = "Yes" if has_irrigation else ("No" if has_irrigation is False else "Unknown")
        
        return f"""## Farmer Details

**Location:** {state}, District: {district}{village_info}
**Crop:** {crop.title()}
**Field Size:** {field_size} hectares
**Current Crop Stage:** {crop_stage.title()}
**Has Irrigation:** {irrigation_info}
**Has Bank Account:** {"Yes" if has_bank_account else "No"}
**Has Aadhar Card:** {"Yes" if has_aadhar else "No"}

## Available Scheme Information

{scheme_content}

## Your Task

Based on the farmer details above and the scheme information provided:

1. Identify ALL schemes this farmer is eligible for
2. Calculate the EXACT benefit for their {field_size} hectare field
3. Rank schemes by priority (most beneficial first)
4. Explain eligibility status clearly
5. Provide simple application steps
6. Mention any deadlines

Remember: This information is critical for the farmer's livelihood. Be accurate and helpful."""

    async def analyze_schemes(
        self,
        farmer_data: Dict[str, Any],
        scheme_content: str
    ) -> Dict[str, Any]:
        """
        Analyze schemes and generate personalized recommendations.
        
        Args:
            farmer_data: Dictionary containing farmer's input
            scheme_content: Formatted scheme information from Firecrawl
        
        Returns:
            Dictionary containing structured recommendations
        """
        location = farmer_data.get("location", {})
        language = farmer_data.get("preferred_language", "mr")
        
        system_prompt = self._build_system_prompt(language)
        user_prompt = self._build_user_prompt(
            state=location.get("state", "Maharashtra"),
            district=location.get("district", ""),
            village=location.get("village"),
            crop=farmer_data.get("crop", ""),
            field_size=farmer_data.get("field_size_hectares", 1.0),
            crop_stage=farmer_data.get("crop_stage", "growth"),
            scheme_content=scheme_content,
            has_irrigation=farmer_data.get("has_irrigation"),
            has_bank_account=farmer_data.get("has_bank_account", True),
            has_aadhar=farmer_data.get("has_aadhar", True)
        )
        
        try:
            logger.info(f"Calling Groq API with model: {self.model}")
            
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                temperature=0.3,  # Lower temperature for more accurate/consistent responses
                max_tokens=4000,
                response_format={"type": "json_object"}
            )
            
            # Parse the response
            response_text = response.choices[0].message.content
            logger.debug(f"Groq response: {response_text[:500]}...")
            
            # Parse JSON response
            try:
                result = json.loads(response_text)
                return {
                    "status": "success",
                    "data": result
                }
            except json.JSONDecodeError as e:
                logger.error(f"Failed to parse Groq JSON response: {e}")
                # Try to extract useful information anyway
                return {
                    "status": "partial",
                    "data": {
                        "farmer_summary": "माहिती प्राप्त झाली",
                        "recommendations": [],
                        "summary": response_text,
                        "total_potential_benefit": "गणना करता आली नाही"
                    },
                    "raw_response": response_text
                }
                
        except Exception as e:
            logger.error(f"Groq API error: {str(e)}")
            return {
                "status": "error",
                "error": str(e),
                "data": self._get_fallback_response(farmer_data, language)
            }
    
    def _get_fallback_response(self, farmer_data: Dict[str, Any], language: str) -> Dict[str, Any]:
        """
        Generate a fallback response when LLM fails.
        Provides essential scheme information in farmer's language.
        """
        field_size = farmer_data.get("field_size_hectares", 1.0)
        crop = farmer_data.get("crop", "पीक")
        
        if language == "mr":
            return {
                "farmer_summary": f"तुमच्या {field_size} हेक्टर शेतासाठी योजना माहिती",
                "recommendations": [
                    {
                        "scheme_name": "PM-KISAN",
                        "scheme_name_local": "प्रधानमंत्री किसान सन्मान निधी",
                        "description": "सर्व शेतकऱ्यांसाठी वार्षिक आर्थिक मदत",
                        "benefit_for_you": "₹6,000 प्रति वर्ष (₹2,000 x 3 हप्ते)",
                        "eligibility": "✅ तुम्ही पात्र आहात कारण तुमच्याकडे शेतजमीन आहे",
                        "how_to_apply": "1. pmkisan.gov.in वर जा\n2. 'नवीन शेतकरी नोंदणी' वर क्लिक करा\n3. आधार क्रमांक टाका\n4. माहिती भरा आणि सबमिट करा",
                        "documents_required": ["आधार कार्ड", "जमीन उतारा (7/12)", "बँक पासबुक"],
                        "deadline": "नेहमी खुले",
                        "source_url": "https://pmkisan.gov.in",
                        "priority": "high"
                    },
                    {
                        "scheme_name": "PMFBY",
                        "scheme_name_local": "प्रधानमंत्री फसल बिमा योजना",
                        "description": "पीक विमा योजना - नैसर्गिक आपत्तींपासून संरक्षण",
                        "benefit_for_you": f"तुमच्या {field_size} हेक्टर साठी: कमी प्रीमियम (2%), पूर्ण नुकसान भरपाई",
                        "eligibility": "✅ सर्व शेतकरी पात्र",
                        "how_to_apply": "1. जवळच्या बँक शाखेत जा\n2. PMFBY फॉर्म भरा\n3. जमीन कागदपत्रे जोडा",
                        "documents_required": ["आधार कार्ड", "जमीन उतारा", "बँक खाते", "पेरणी प्रमाणपत्र"],
                        "deadline": "खरीप: जुलै 31, रबी: डिसेंबर 31",
                        "source_url": "https://pmfby.gov.in",
                        "priority": "high"
                    }
                ],
                "total_potential_benefit": "₹6,000+ प्रति वर्ष + पीक विमा संरक्षण",
                "summary": "कृपया वरील योजनांसाठी अर्ज करा. अधिक माहितीसाठी जवळच्या कृषी कार्यालयाशी संपर्क साधा."
            }
        elif language == "hi":
            return {
                "farmer_summary": f"आपके {field_size} हेक्टेयर खेत के लिए योजना जानकारी",
                "recommendations": [
                    {
                        "scheme_name": "PM-KISAN",
                        "scheme_name_local": "प्रधानमंत्री किसान सम्मान निधि",
                        "description": "सभी किसानों के लिए वार्षिक आर्थिक सहायता",
                        "benefit_for_you": "₹6,000 प्रति वर्ष (₹2,000 x 3 किस्त)",
                        "eligibility": "✅ आप पात्र हैं क्योंकि आपके पास खेत है",
                        "how_to_apply": "1. pmkisan.gov.in पर जाएं\n2. 'नया किसान पंजीकरण' पर क्लिक करें\n3. आधार नंबर डालें\n4. जानकारी भरें और सबमिट करें",
                        "documents_required": ["आधार कार्ड", "भूमि रिकॉर्ड", "बैंक पासबुक"],
                        "deadline": "हमेशा खुला",
                        "source_url": "https://pmkisan.gov.in",
                        "priority": "high"
                    }
                ],
                "total_potential_benefit": "₹6,000+ प्रति वर्ष + फसल बीमा",
                "summary": "कृपया ऊपर दी गई योजनाओं के लिए आवेदन करें।"
            }
        else:
            return {
                "farmer_summary": f"Scheme information for your {field_size} hectare farm",
                "recommendations": [
                    {
                        "scheme_name": "PM-KISAN",
                        "scheme_name_local": "PM-KISAN",
                        "description": "Annual financial assistance for all farmers",
                        "benefit_for_you": "₹6,000 per year (₹2,000 x 3 installments)",
                        "eligibility": "✅ You are eligible as you own farmland",
                        "how_to_apply": "1. Visit pmkisan.gov.in\n2. Click 'New Farmer Registration'\n3. Enter Aadhar number\n4. Fill details and submit",
                        "documents_required": ["Aadhar Card", "Land Records", "Bank Passbook"],
                        "deadline": "Always open",
                        "source_url": "https://pmkisan.gov.in",
                        "priority": "high"
                    }
                ],
                "total_potential_benefit": "₹6,000+ per year + crop insurance",
                "summary": "Please apply for the schemes listed above."
            }
