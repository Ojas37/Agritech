"""
Health check router for API monitoring.
"""

from fastapi import APIRouter
from datetime import datetime
from typing import Dict, Any

router = APIRouter(tags=["health"])


@router.get(
    "/health",
    summary="Health check",
    description="Check if the API is running and healthy"
)
async def health_check() -> Dict[str, Any]:
    """Return API health status."""
    return {
        "status": "healthy",
        "service": "Sugarcane Farmer Advisory API",
        "version": "1.0.0",
        "timestamp": datetime.utcnow().isoformat()
    }


@router.get(
    "/",
    summary="API Information",
    description="Get basic API information"
)
async def root() -> Dict[str, Any]:
    """Return API information."""
    return {
        "name": "Sugarcane Farmer Advisory API",
        "description": "Personal AI guide for government schemes and subsidies for farmers",
        "version": "1.0.0",
        "docs_url": "/docs",
        "endpoints": {
            "recommend": "/api/recommend (POST)",
            "popular_schemes": "/api/schemes/popular (GET)",
            "health": "/health (GET)"
        }
    }
