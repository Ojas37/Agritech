"""
Update Schemes Script
Runs all scrapers and updates the local schemes.json database.
Usage: python scripts/update_schemes.py
"""

import json
import logging
import sys
import os
from datetime import datetime
from pathlib import Path

# Add backend directory to path so we can import modules
sys.path.append(str(Path(__file__).parent.parent))

from scrapers.pm_kisan import PMKisanScraper
from scrapers.pmfby import PMFBYScraper

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

DATA_FILE = Path(__file__).parent.parent / "data" / "schemes.json"

def load_db():
    if not DATA_FILE.exists():
        logger.warning(f"Database not found at {DATA_FILE}, creating new.")
        return {"schemes": [], "version": "1.0", "last_updated": ""}
    
    with open(DATA_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)

def save_db(data):
    data["last_updated"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    with open(DATA_FILE, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    logger.info(f"Database saved to {DATA_FILE}")

def merge_scheme(db_schemes, new_data):
    """Merge scraped data into existing scheme list."""
    if not new_data:
        return
        
    scheme_id = new_data.get("id")
    found = False
    
    for i, scheme in enumerate(db_schemes):
        if scheme.get("id") == scheme_id:
            logger.info(f"Updating existing scheme: {scheme_id}")
            # Update specific fields, preserving others (like local names if scraper doesn't have them)
            # merging logic: prioritize new_data for dynamic fields
            scheme.update({k: v for k, v in new_data.items() if v})
            found = True
            break
    
    if not found:
        logger.info(f"Adding new scheme: {scheme_id}")
        db_schemes.append(new_data)

def main():
    logger.info("Starting scheme database update...")
    
    db = load_db()
    
    # Instantiate scrapers
    scrapers = [
        PMKisanScraper(),
        PMFBYScraper()
    ]
    
    for scraper in scrapers:
        try:
            data = scraper.scrape()
            if data:
                merge_scheme(db["schemes"], data)
        except Exception as e:
            logger.error(f"Error running scraper {scraper.__class__.__name__}: {e}")
            
    save_db(db)
    logger.info("Update complete!")

if __name__ == "__main__":
    main()
