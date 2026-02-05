export interface LocationInput {
  state: string
  district: string
  village?: string
}

export interface FarmerInput {
  location: LocationInput
  crop: string
  field_size_hectares: number
  crop_stage: string
  has_irrigation: boolean
  has_bank_account: boolean
  has_aadhar: boolean
  preferred_language: 'mr' | 'hi' | 'en'
}

export interface SchemeRecommendation {
  scheme_name: string
  scheme_name_local: string
  description: string
  benefit_for_you: string
  eligibility: string
  how_to_apply: string
  documents_required: string[]
  deadline?: string
  source_url?: string
  priority: string
}

export interface RecommendationResponse {
  success: boolean
  farmer_summary: string
  recommendations: SchemeRecommendation[]
  total_schemes_found: number
  total_potential_benefit: string
  summary: string
}

export interface HealthResponse {
  status: string
  service: string
  version: string
  timestamp: string
}
