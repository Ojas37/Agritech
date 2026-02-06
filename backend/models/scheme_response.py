"""
Pydantic models for scheme recommendation responses.
Structured output ensures consistent, accurate information for farmers.
"""

from typing import List, Optional
from pydantic import BaseModel, Field


class SchemeRecommendation(BaseModel):
    """
    A single government scheme recommendation.
    Contains all information a farmer needs to understand and apply for the scheme.
    """
    
    scheme_name: str = Field(
        ...,
        description="Official scheme name in English"
    )
    
    scheme_name_local: str = Field(
        ...,
        description="Scheme name in farmer's preferred language"
    )
    
    description: str = Field(
        ...,
        description="Brief description of the scheme in farmer's language"
    )
    
    benefit_for_you: str = Field(
        ...,
        description="Personalized benefit calculation for this farmer's field"
    )
    
    eligibility: str = Field(
        ...,
        description="Eligibility status with explanation"
    )
    
    how_to_apply: str = Field(
        ...,
        description="Step-by-step application process in simple language"
    )
    
    documents_required: List[str] = Field(
        default_factory=list,
        description="List of documents needed to apply"
    )
    
    deadline: Optional[str] = Field(
        default=None,
        description="Application deadline if applicable"
    )
    
    source_url: Optional[str] = Field(
        default=None,
        description="Official website URL for more information"
    )
    
    priority: str = Field(
        default="medium",
        description="Priority level: high, medium, low based on farmer's situation"
    )


class RecommendationResponse(BaseModel):
    """
    Complete response containing all scheme recommendations for a farmer.
    """
    
    success: bool = Field(
        default=True,
        description="Whether the request was processed successfully"
    )
    
    farmer_summary: str = Field(
        ...,
        description="Summary of farmer's input in their language"
    )
    
    recommendations: List[SchemeRecommendation] = Field(
        default_factory=list,
        description="List of recommended schemes"
    )
    
    total_schemes_found: int = Field(
        default=0,
        description="Total number of schemes found"
    )
    
    total_potential_benefit: str = Field(
        default="",
        description="Estimated total benefit from all schemes"
    )
    
    summary: str = Field(
        default="",
        description="Overall summary and next steps in farmer's language"
    )
    
    disclaimer: str = Field(
        default="ही माहिती केवळ मार्गदर्शनासाठी आहे. कृपया अधिकृत वेबसाइट किंवा कृषी विभागाशी संपर्क साधा.",
        description="Legal disclaimer about the information"
    )


class ErrorResponse(BaseModel):
    """Error response structure."""
    
    success: bool = Field(default=False)
    error: str = Field(..., description="Error message")
    error_code: str = Field(..., description="Error code for debugging")
    suggestion: Optional[str] = Field(
        default=None,
        description="Suggestion to fix the error"
    )
