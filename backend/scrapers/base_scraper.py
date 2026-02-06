"""
Base Scraper Module
Provides the foundation for all government scheme scrapers.
Handles polite crawling, rate limiting, error handling, and HTML cleaning.
"""

import logging
import time
import random
import requests
from abc import ABC, abstractmethod
from typing import Dict, Any, Optional
from bs4 import BeautifulSoup
import html2text

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class BaseScraper(ABC):
    """
    Abstract base class for all scheme scrapers.
    """
    
    def __init__(self, base_url: str, delay_range: tuple = (2, 5)):
        """
        Initialize scraper.
        
        Args:
            base_url: The main URL to scrape
            delay_range: Tuple (min, max) seconds to wait between requests
        """
        self.base_url = base_url
        self.delay_range = delay_range
        self.session = requests.Session()
        
        # Polite headers
        self.session.headers.update({
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.5",
        })
        
        # HTML to Text converter
        self.h2t = html2text.HTML2Text()
        self.h2t.ignore_links = False
        self.h2t.ignore_images = True
        self.h2t.body_width = 0  # No wrapping
    
    def _wait_politely(self):
        """Sleep for a random time to be polite to the server."""
        delay = random.uniform(*self.delay_range)
        logger.debug(f"Sleeping for {delay:.2f} seconds...")
        time.sleep(delay)
    
    def fetch_page(self, url: str) -> Optional[BeautifulSoup]:
        """
        Fetch a URL and return BeautifulSoup object.
        handles errors and rate limiting.
        """
        self._wait_politely()
        
        try:
            logger.info(f"Fetching: {url}")
            response = self.session.get(url, timeout=30)
            response.raise_for_status()
            
            # Detect encoding if needed
            if response.encoding is None:
                response.encoding = 'utf-8'
                
            return BeautifulSoup(response.text, 'html.parser')
            
        except requests.exceptions.RequestException as e:
            logger.error(f"Error fetching {url}: {e}")
            return None
    
    def clean_text(self, html_content: Any) -> str:
        """Convert HTML element to clean Markdown text."""
        if not html_content:
            return ""
        
        # If it's a BS4 element, convert to string
        if hasattr(html_content, 'prettify'):
            html_str = str(html_content)
        else:
            html_str = str(html_content)
            
        return self.h2t.handle(html_str).strip()
    
    @abstractmethod
    def scrape(self) -> Dict[str, Any]:
        """
        Main method to execute the scrape.
        Must return structured data matching the scheme schema.
        """
        pass
