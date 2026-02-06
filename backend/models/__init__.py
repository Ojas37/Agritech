"""
Models package for Sugarcane Farmer Advisory Backend.
"""

from .farmer_input import FarmerInput, LocationInput
from .scheme_response import (
    SchemeRecommendation,
    RecommendationResponse,
    ErrorResponse
)

__all__ = [
    "FarmerInput",
    "LocationInput",
    "SchemeRecommendation", 
    "RecommendationResponse",
    "ErrorResponse"
]
