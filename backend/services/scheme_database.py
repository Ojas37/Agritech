"""
Scheme Database Service - Fast, reliable scheme lookup using pre-built database.
Replaces slow Firecrawl API with instant JSON-based scheme matching.
"""

import json
import logging
from pathlib import Path
from typing import List, Dict, Any, Optional

logger = logging.getLogger(__name__)


class SchemeDatabase:
    """
    Pre-built scheme database for instant, reliable scheme lookups.
    Filters schemes based on farmer's location, crop, and stage.
    """
    
    def __init__(self, db_path: Optional[str] = None):
        """
        Initialize scheme database.
        
        Args:
            db_path: Path to schemes.json file. Defaults to data/schemes.json
        """
        if db_path is None:
            db_path = Path(__file__).parent.parent / "data" / "schemes.json"
        
        self.db_path = Path(db_path)
        self.schemes = []
        self._load_database()
    
    def _load_database(self):
        """Load schemes from JSON file."""
        try:
            with open(self.db_path, 'r', encoding='utf-8') as f:
                data = json.load(f)
                self.schemes = data.get("schemes", [])
                self.version = data.get("version", "1.0")
                self.last_updated = data.get("last_updated", "Unknown")
            logger.info(f"Loaded {len(self.schemes)} schemes from database (v{self.version})")
        except FileNotFoundError:
            logger.error(f"Scheme database not found at {self.db_path}")
            self.schemes = []
        except json.JSONDecodeError as e:
            logger.error(f"Error parsing scheme database: {e}")
            self.schemes = []
    
    def get_applicable_schemes(
        self,
        state: str,
        crop: str,
        crop_stage: str,
        has_irrigation: Optional[bool] = None,
        has_bank_account: bool = True,
        has_aadhar: bool = True
    ) -> List[Dict[str, Any]]:
        """
        Get schemes applicable to a farmer based on their situation.
        
        Args:
            state: Farmer's state
            crop: Type of crop grown
            crop_stage: Current stage of crop
            has_irrigation: Whether farmer has irrigation
            has_bank_account: Whether farmer has bank account
            has_aadhar: Whether farmer has Aadhar card
        
        Returns:
            List of applicable schemes sorted by priority
        """
        applicable = []
        state_lower = state.lower()
        crop_lower = crop.lower()
        
        for scheme in self.schemes:
            # Check state eligibility
            applicable_states = scheme.get("applicable_states", ["all"])
            if "all" not in applicable_states and state_lower not in applicable_states:
                continue
            
            # Check crop eligibility
            applicable_crops = scheme.get("applicable_crops", ["all"])
            if "all" not in applicable_crops and crop_lower not in applicable_crops:
                continue
            
            # Check crop stage eligibility
            applicable_stages = scheme.get("crop_stages", ["all"])
            if "all" not in applicable_stages and crop_stage not in applicable_stages:
                continue
            
            # Check basic document requirements
            if not has_aadhar and "Aadhar Card" in scheme.get("documents_required", []):
                scheme_copy = scheme.copy()
                scheme_copy["eligibility_warning"] = "Aadhar card required - please obtain first"
            else:
                scheme_copy = scheme.copy()
            
            applicable.append(scheme_copy)
        
        # Sort by priority (high first)
        priority_order = {"high": 0, "medium": 1, "low": 2}
        applicable.sort(key=lambda x: priority_order.get(x.get("priority", "medium"), 1))
        
        logger.info(f"Found {len(applicable)} applicable schemes for {state}/{crop}/{crop_stage}")
        return applicable
    
    def format_schemes_for_llm(
        self,
        schemes: List[Dict[str, Any]],
        field_size: float
    ) -> str:
        """
        Format scheme data for LLM consumption.
        
        Args:
            schemes: List of applicable schemes
            field_size: Farmer's field size in hectares
        
        Returns:
            Formatted string for LLM context
        """
        if not schemes:
            return "No applicable schemes found for this farmer's situation."
        
        formatted = f"# Applicable Government Schemes\n\n"
        formatted += f"**Farmer's Field Size:** {field_size} hectares\n\n"
        
        for i, scheme in enumerate(schemes, 1):
            formatted += f"## {i}. {scheme['name']} ({scheme['name_local'].get('en', scheme['name'])})\n\n"
            formatted += f"**Description:** {scheme['description']}\n\n"
            
            # Benefits
            benefits = scheme.get("benefits", {})
            formatted += f"**Benefits:**\n"
            formatted += f"- Amount: {benefits.get('amount', 'N/A')}\n"
            
            # Calculate per-hectare benefit if applicable
            if benefits.get("calculation_per_hectare") and benefits.get("per_hectare_benefit"):
                formatted += f"- Per Hectare: {benefits['per_hectare_benefit']}\n"
                formatted += f"- **Estimated for {field_size} hectare:** Calculate based on above\n"
            
            if benefits.get("premium_farmer"):
                formatted += f"- Farmer's Premium: {benefits['premium_farmer']}\n"
            
            formatted += "\n"
            
            # Eligibility
            formatted += f"**Eligibility:**\n"
            for elig in scheme.get("eligibility", []):
                formatted += f"- {elig}\n"
            formatted += "\n"
            
            # Documents
            formatted += f"**Required Documents:**\n"
            for doc in scheme.get("documents_required", []):
                formatted += f"- {doc}\n"
            formatted += "\n"
            
            # How to apply
            formatted += f"**How to Apply:**\n"
            for j, step in enumerate(scheme.get("how_to_apply", []), 1):
                formatted += f"{j}. {step}\n"
            formatted += "\n"
            
            # Important info
            if scheme.get("deadline"):
                formatted += f"**Deadline:** {scheme['deadline']}\n"
            if scheme.get("helpline"):
                formatted += f"**Helpline:** {scheme['helpline']}\n"
            if scheme.get("website"):
                formatted += f"**Website:** {scheme['website']}\n"
            
            formatted += "\n---\n\n"
        
        return formatted
    
    def get_scheme_by_id(self, scheme_id: str) -> Optional[Dict[str, Any]]:
        """Get a specific scheme by its ID."""
        for scheme in self.schemes:
            if scheme.get("id") == scheme_id:
                return scheme
        return None
