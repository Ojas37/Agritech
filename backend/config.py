"""
Configuration module for Sugarcane Farmer Advisory Backend.
Loads environment variables and provides settings for the application.
"""

import os
from typing import Literal
from pydantic_settings import BaseSettings
from pydantic import Field


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""
    
    # API Keys
    groq_api_key: str = Field(..., description="Groq API key for LLM inference")
    firecrawl_api_key: str = Field(..., description="Firecrawl API key for web search")
    
    # Application Settings
    default_language: Literal["mr", "hi", "en"] = Field(
        default="mr", 
        description="Default language for responses (mr=Marathi, hi=Hindi, en=English)"
    )
    debug: bool = Field(default=False, description="Enable debug mode")
    port: int = Field(default=8000, description="Server port")
    
    # Model Configuration
    groq_model: str = Field(
        default="llama-3.3-70b-versatile",
        description="Groq model to use for inference"
    )
    
    # Firecrawl Settings
    firecrawl_max_results: int = Field(
        default=5,
        description="Maximum search results to fetch"
    )
    
    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"
        case_sensitive = False


def get_settings() -> Settings:
    """
    Get application settings.
    Raises clear error if required API keys are missing.
    """
    try:
        return Settings()
    except Exception as e:
        # Provide helpful error message for missing API keys
        missing_keys = []
        if not os.getenv("GROQ_API_KEY"):
            missing_keys.append("GROQ_API_KEY")
        if not os.getenv("FIRECRAWL_API_KEY"):
            missing_keys.append("FIRECRAWL_API_KEY")
        
        if missing_keys:
            raise ValueError(
                f"Missing required environment variables: {', '.join(missing_keys)}. "
                f"Please copy .env.example to .env and fill in your API keys."
            ) from e
        raise


# Language display names for UI
LANGUAGE_NAMES = {
    "mr": "मराठी",
    "hi": "हिंदी", 
    "en": "English"
}

# Supported crops with local names
SUPPORTED_CROPS = {
    "sugarcane": {"mr": "ऊस", "hi": "गन्ना", "en": "Sugarcane"},
    "cotton": {"mr": "कापूस", "hi": "कपास", "en": "Cotton"},
    "soybean": {"mr": "सोयाबीन", "hi": "सोयाबीन", "en": "Soybean"},
    "rice": {"mr": "भात", "hi": "धान", "en": "Rice"},
    "wheat": {"mr": "गहू", "hi": "गेहूं", "en": "Wheat"},
    "onion": {"mr": "कांदा", "hi": "प्याज", "en": "Onion"},
}

# Crop stages with descriptions
CROP_STAGES = {
    "preparation": {"mr": "जमीन तयारी", "hi": "भूमि तैयारी", "en": "Land Preparation"},
    "sowing": {"mr": "पेरणी/लागवड", "hi": "बुवाई", "en": "Sowing/Planting"},
    "growth": {"mr": "वाढ अवस्था", "hi": "विकास अवस्था", "en": "Growth Stage"},
    "flowering": {"mr": "फुलोरा", "hi": "फूल अवस्था", "en": "Flowering"},
    "harvesting": {"mr": "कापणी", "hi": "कटाई", "en": "Harvesting"},
}

# Maharashtra districts (most common for sugarcane)
MAHARASHTRA_DISTRICTS = [
    "Pune", "Satara", "Sangli", "Kolhapur", "Solapur",
    "Ahmednagar", "Nashik", "Aurangabad", "Beed", "Osmanabad",
    "Latur", "Nanded", "Jalgaon", "Dhule", "Nagpur"
]
