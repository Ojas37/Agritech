"""
PM-KISAN Scraper
Scrapes the official PM-KISAN portal for the latest scheme details.
"""

import logging
from typing import Dict, Any
from .base_scraper import BaseScraper

logger = logging.getLogger(__name__)

class PMKisanScraper(BaseScraper):
    def __init__(self):
        super().__init__(base_url="https://pmkisan.gov.in")
        
    def scrape(self) -> Dict[str, Any]:
        """
        Scrape PM-KISAN details. 
        Note: The official site has minimal text on the home page.
        We target the 'About' or 'Guidelines' sections if available.
        """
        logger.info("Starting PM-KISAN scrape...")
        
        # In a real scenario, we would traverse multiple pages.
        # For this hackathon demo, we will target the main page and extract any announcements
        # and structure the static data we know exists with live updates.
        
        soup = self.fetch_page(self.base_url)
        if not soup:
            logger.error("Failed to fetch PM-KISAN homepage")
            return {}
            
        # Extract latest news/scrolling text
        latest_news = []
        marquee = soup.find('marquee')
        if marquee:
            latest_news = [self.clean_text(item) for item in marquee.find_all('li')]
            
        # Prepare structured data (merging live news with known core data)
        scheme_data = {
            "id": "pm-kisan",
            "name": "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
            "last_scraped_news": latest_news,
            "source_url": self.base_url,
            "description": "Direct income support of ₹6,000 per year to landholding farmer families.",
             "benefits": {
                "amount": "₹6,000 per year",
                "payment_schedule": "3 equal installments of ₹2,000 every 4 months",
                "calculation_per_hectare": False
            },
            "eligibility": [
                "All landholding farmer families",
                "Must have cultivable land in their name",
                "Valid Aadhar card",
                "Bank account linked to Aadhar"
            ]
        }
        
        logger.info("PM-KISAN scrape completed successfully")
        return scheme_data

if __name__ == "__main__":
    scraper = PMKisanScraper()
    print(scraper.scrape())
