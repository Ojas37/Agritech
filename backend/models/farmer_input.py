"""
Pydantic models for farmer input validation.
Ensures all farmer data is properly validated before processing.
"""

from typing import Optional, Literal
from pydantic import BaseModel, Field, field_validator


class LocationInput(BaseModel):
    """Farmer's location details for scheme filtering."""
    
    state: str = Field(
        default="Maharashtra",
        description="State name",
        examples=["Maharashtra", "Karnataka", "Gujarat"]
    )
    district: str = Field(
        ...,
        description="District name",
        examples=["Pune", "Satara", "Kolhapur"]
    )
    village: Optional[str] = Field(
        default=None,
        description="Village or taluka name (optional)",
        examples=["Baramati", "Karad"]
    )
    
    @field_validator("state", "district")
    @classmethod
    def validate_non_empty(cls, v: str) -> str:
        """Ensure state and district are not empty strings."""
        if not v or not v.strip():
            raise ValueError("Cannot be empty")
        return v.strip().title()


class FarmerInput(BaseModel):
    """
    Complete farmer input for scheme recommendations.
    All fields are validated to ensure accurate recommendations.
    """
    
    location: LocationInput = Field(
        ...,
        description="Farmer's location details"
    )
    
    crop: str = Field(
        ...,
        description="Main crop grown by farmer",
        examples=["sugarcane", "cotton", "soybean", "rice", "wheat"]
    )
    
    field_size_hectares: float = Field(
        ...,
        gt=0,
        le=100,
        description="Total field size in hectares (must be > 0 and <= 100)",
        examples=[1.5, 2.0, 5.0]
    )
    
    crop_stage: Literal["preparation", "sowing", "growth", "flowering", "harvesting"] = Field(
        ...,
        description="Current stage of crop growth"
    )
    
    preferred_language: Literal["mr", "hi", "en"] = Field(
        default="mr",
        description="Preferred language for response (mr=Marathi, hi=Hindi, en=English)"
    )
    
    # Optional additional context
    has_irrigation: Optional[bool] = Field(
        default=None,
        description="Whether farmer has irrigation facility"
    )
    
    has_bank_account: Optional[bool] = Field(
        default=True,
        description="Whether farmer has bank account (required for most schemes)"
    )
    
    has_aadhar: Optional[bool] = Field(
        default=True,
        description="Whether farmer has Aadhar card (required for DBT)"
    )
    
    @field_validator("crop")
    @classmethod
    def validate_crop(cls, v: str) -> str:
        """Normalize crop name to lowercase."""
        return v.strip().lower()
    
    class Config:
        json_schema_extra = {
            "example": {
                "location": {
                    "state": "Maharashtra",
                    "district": "Pune",
                    "village": "Baramati"
                },
                "crop": "sugarcane",
                "field_size_hectares": 2.5,
                "crop_stage": "growth",
                "preferred_language": "mr",
                "has_irrigation": True,
                "has_bank_account": True,
                "has_aadhar": True
            }
        }
