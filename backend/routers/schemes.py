"""
API router for scheme recommendation endpoints.
Uses pre-built scheme database for fast, reliable recommendations.
"""

import logging
from fastapi import APIRouter, HTTPException, Depends
from typing import Dict, Any

from models import FarmerInput, RecommendationResponse, ErrorResponse, SchemeRecommendation
from services import GroqService
from services.scheme_database import SchemeDatabase
from config import get_settings, Settings

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api", tags=["schemes"])

# Initialize scheme database (singleton)
_scheme_db = None

def get_scheme_database() -> SchemeDatabase:
    """Get or create scheme database instance."""
    global _scheme_db
    if _scheme_db is None:
        _scheme_db = SchemeDatabase()
    return _scheme_db


def get_groq_service(settings: Settings = Depends(get_settings)) -> GroqService:
    """Dependency to get Groq service instance."""
    return GroqService(
        api_key=settings.groq_api_key,
        model=settings.groq_model
    )


@router.post(
    "/recommend",
    response_model=RecommendationResponse,
    responses={
        200: {"description": "Successful scheme recommendations"},
        400: {"model": ErrorResponse, "description": "Invalid input"},
        500: {"model": ErrorResponse, "description": "Server error"}
    },
    summary="Get personalized scheme recommendations",
    description="""
    Get personalized government scheme and subsidy recommendations based on farmer's details.
    
    **Input:**
    - Location (state, district, village)
    - Crop type
    - Field size in hectares
    - Current crop stage
    - Preferred language (Marathi, Hindi, English)
    
    **Output:**
    - List of applicable schemes with eligibility status
    - Personalized benefit calculations
    - Step-by-step application guidance
    - Required documents
    - Deadlines
    """
)
async def get_scheme_recommendations(
    farmer_input: FarmerInput,
    groq: GroqService = Depends(get_groq_service)
) -> RecommendationResponse:
    """
    Get personalized government scheme recommendations for a farmer.
    
    This endpoint:
    1. Loads applicable schemes from pre-built database (instant!)
    2. Analyzes schemes using Groq LLM
    3. Returns personalized recommendations in farmer's language
    """
    try:
        logger.info(f"Processing recommendation request for: {farmer_input.location.district}, {farmer_input.crop}")
        
        # Step 1: Get applicable schemes from database (INSTANT!)
        scheme_db = get_scheme_database()
        applicable_schemes = scheme_db.get_applicable_schemes(
            state=farmer_input.location.state,
            crop=farmer_input.crop,
            crop_stage=farmer_input.crop_stage,
            has_irrigation=farmer_input.has_irrigation,
            has_bank_account=farmer_input.has_bank_account,
            has_aadhar=farmer_input.has_aadhar
        )
        
        logger.info(f"Found {len(applicable_schemes)} applicable schemes from database")
        
        # Step 2: Format schemes for LLM
        scheme_content = scheme_db.format_schemes_for_llm(
            schemes=applicable_schemes,
            field_size=farmer_input.field_size_hectares
        )
        
        # Step 3: Analyze with LLM for personalized recommendations
        farmer_data = farmer_input.model_dump()
        llm_response = await groq.analyze_schemes(
            farmer_data=farmer_data,
            scheme_content=scheme_content
        )
        
        if llm_response["status"] == "error":
            logger.error(f"LLM analysis failed: {llm_response.get('error')}")
        
        llm_data = llm_response["data"]
        
        # Step 4: Build response
        recommendations = []
        for rec in llm_data.get("recommendations", []):
            try:
                recommendations.append(SchemeRecommendation(
                    scheme_name=rec.get("scheme_name", "Unknown Scheme"),
                    scheme_name_local=rec.get("scheme_name_local", rec.get("scheme_name", "")),
                    description=rec.get("description", ""),
                    benefit_for_you=rec.get("benefit_for_you", ""),
                    eligibility=rec.get("eligibility", ""),
                    how_to_apply=rec.get("how_to_apply", ""),
                    documents_required=rec.get("documents_required", []),
                    deadline=rec.get("deadline"),
                    source_url=rec.get("source_url"),
                    priority=rec.get("priority", "medium")
                ))
            except Exception as e:
                logger.warning(f"Failed to parse recommendation: {e}")
                continue
        
        # Build final response
        response = RecommendationResponse(
            success=True,
            farmer_summary=llm_data.get("farmer_summary", ""),
            recommendations=recommendations,
            total_schemes_found=len(recommendations),
            total_potential_benefit=llm_data.get("total_potential_benefit", ""),
            summary=llm_data.get("summary", ""),
            disclaimer=_get_disclaimer(farmer_input.preferred_language)
        )
        
        logger.info(f"Successfully generated {len(recommendations)} recommendations")
        return response
        
    except Exception as e:
        logger.exception(f"Error processing recommendation request: {e}")
        raise HTTPException(
            status_code=500,
            detail={
                "success": False,
                "error": "Failed to generate recommendations. Please try again.",
                "error_code": "RECOMMENDATION_ERROR",
                "suggestion": "कृपया पुन्हा प्रयत्न करा. समस्या कायम राहिल्यास कृषी विभागाशी संपर्क साधा."
            }
        )


def _get_disclaimer(language: str) -> str:
    """Get disclaimer text in appropriate language."""
    disclaimers = {
        "mr": "ही माहिती केवळ मार्गदर्शनासाठी आहे. अंतिम पात्रता आणि लाभ सरकारी नियमांनुसार असतील. कृपया अधिकृत वेबसाइट किंवा कृषी विभागाशी संपर्क साधा.",
        "hi": "यह जानकारी केवल मार्गदर्शन के लिए है। अंतिम पात्रता और लाभ सरकारी नियमों के अनुसार होंगे। कृपया आधिकारिक वेबसाइट या कृषि विभाग से संपर्क करें।",
        "en": "This information is for guidance only. Final eligibility and benefits are subject to government rules. Please contact official websites or the agriculture department for confirmation."
    }
    return disclaimers.get(language, disclaimers["mr"])


@router.get("/schemes/popular", summary="Get popular schemes")
async def get_popular_schemes() -> Dict[str, Any]:
    """
    Get list of most popular government schemes for quick reference.
    """
    return {
        "success": True,
        "schemes": [
            {
                "name": "PM-KISAN",
                "name_local": "प्रधानमंत्री किसान सन्मान निधी",
                "benefit": "₹6,000/year",
                "url": "https://pmkisan.gov.in"
            },
            {
                "name": "PMFBY",
                "name_local": "प्रधानमंत्री फसल बिमा योजना", 
                "benefit": "Crop Insurance",
                "url": "https://pmfby.gov.in"
            },
            {
                "name": "PM-KUSUM",
                "name_local": "पीएम-कुसुम",
                "benefit": "60% Solar Pump Subsidy",
                "url": "https://mnre.gov.in"
            },
            {
                "name": "MahaDBT",
                "name_local": "महाडीबीटी",
                "benefit": "Equipment & Input Subsidy",
                "url": "https://mahadbt.maharashtra.gov.in"
            }
        ]
    }


@router.get("/schemes/all", summary="Get all schemes from database")
async def get_all_schemes() -> Dict[str, Any]:
    """
    Get all schemes from the pre-built database.
    """
    scheme_db = get_scheme_database()
    return {
        "success": True,
        "total_schemes": len(scheme_db.schemes),
        "version": scheme_db.version,
        "last_updated": scheme_db.last_updated,
        "schemes": scheme_db.schemes
    }
