'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { apiClient } from '@/lib/api/client'
import { useLanguage } from '@/lib/language-context'
import type { FarmerInput, RecommendationResponse, SchemeRecommendation } from '@/lib/types/api'
import {
  CheckCircle,
  Share2,
  ExternalLink,
  MapPin,
  Users,
  Loader2,
  AlertCircle,
  Sprout,
} from 'lucide-react'

const STATES = ['Maharashtra', 'Karnataka', 'Gujarat', 'Madhya Pradesh', 'Uttar Pradesh']
const CROPS = ['Sugarcane', 'Cotton', 'Soybean', 'Rice', 'Wheat', 'Onion']
const CROP_STAGES = ['preparation', 'sowing', 'growth', 'flowering', 'harvesting']

// Map crop values from get-started page to schemes page format
const CROP_MAP: Record<string, string> = {
  'sugarcane': 'Sugarcane',
  'wheat': 'Wheat',
  'rice': 'Rice',
  'cotton': 'Cotton',
  'soybean': 'Soybean',
}

// Map crop stage values from get-started page to API-accepted values (lowercase)
const CROP_STAGE_MAP: Record<string, string> = {
  'Sowing / Planting': 'sowing',
  'Germination': 'growth',
  'Tillering': 'growth',
  'Grand Growth': 'growth',
  'Maturity': 'flowering',
  'Pre-Harvest': 'harvesting',
  // Direct mappings for form dropdown (also lowercase)
  'Planting': 'sowing',
  'Growing': 'growth',
  'Flowering': 'flowering',
  'Harvesting': 'harvesting',
  'Post-Harvest': 'harvesting',
}

export default function SchemesPage() {
  const searchParams = useSearchParams()
  const { language: contextLanguage } = useLanguage()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [recommendations, setRecommendations] = useState<RecommendationResponse | null>(null)
  const [showForm, setShowForm] = useState(true)
  const [hasAutoSubmitted, setHasAutoSubmitted] = useState(false)

  // Get initial values from URL params if present
  const urlState = searchParams.get('state') || 'Maharashtra'
  const urlDistrict = searchParams.get('district') || ''
  const urlCrop = searchParams.get('crop') || 'sugarcane'
  const urlLandSize = searchParams.get('landSize') || '1'
  const urlCropStage = searchParams.get('cropStage') || 'Growing'
  const urlLanguage = searchParams.get('language') as 'en' | 'mr' | 'hi' | null
  const autoSubmit = searchParams.get('autoSubmit') === 'true'

  // Use URL language if provided, otherwise use context language
  const preferredLanguage = urlLanguage || contextLanguage

  const [formData, setFormData] = useState<FarmerInput>({
    location: {
      state: urlState,
      district: urlDistrict,
      village: '',
    },
    crop: CROP_MAP[urlCrop] || 'Sugarcane',
    field_size_hectares: parseFloat(urlLandSize) || 1,
    crop_stage: CROP_STAGE_MAP[urlCropStage] || 'growth',
    has_irrigation: true,
    has_bank_account: true,
    has_aadhar: true,
    preferred_language: preferredLanguage,
  })

  // Auto-submit if coming from get-started page with autoSubmit=true
  useEffect(() => {
    if (autoSubmit && urlDistrict && !hasAutoSubmitted) {
      setHasAutoSubmitted(true)
      // Update form data with URL params
      setFormData({
        location: {
          state: urlState,
          district: urlDistrict,
          village: '',
        },
        crop: CROP_MAP[urlCrop] || 'Sugarcane',
        field_size_hectares: parseFloat(urlLandSize) || 1,
        crop_stage: CROP_STAGE_MAP[urlCropStage] || 'growth',
        has_irrigation: true,
        has_bank_account: true,
        has_aadhar: true,
        preferred_language: preferredLanguage,
      })
      // Trigger the API call
      fetchRecommendations({
        location: {
          state: urlState,
          district: urlDistrict,
          village: '',
        },
        crop: CROP_MAP[urlCrop] || 'Sugarcane',
        field_size_hectares: parseFloat(urlLandSize) || 1,
        crop_stage: CROP_STAGE_MAP[urlCropStage] || 'growth',
        has_irrigation: true,
        has_bank_account: true,
        has_aadhar: true,
        preferred_language: preferredLanguage,
      })
    }
  }, [autoSubmit, urlDistrict, hasAutoSubmitted])

  // Re-fetch when language changes (if we already have recommendations)
  useEffect(() => {
    if (recommendations && !loading) {
      // Update form data with new language and re-fetch
      const updatedFormData = {
        ...formData,
        preferred_language: contextLanguage,
      }
      setFormData(updatedFormData)
      fetchRecommendations(updatedFormData)
    }
  }, [contextLanguage])

  const fetchRecommendations = async (data: FarmerInput) => {
    setLoading(true)
    setError(null)
    setShowForm(false)

    try {
      const response = await apiClient.getSchemeRecommendations(data)
      setRecommendations(response)
    } catch (err) {
      setError('Failed to get recommendations. Make sure the backend is running on port 8000.')
      console.error('Error:', err)
      setShowForm(true)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await fetchRecommendations(formData)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return 'bg-red-500'
      case 'medium':
        return 'bg-yellow-500'
      case 'low':
        return 'bg-green-500'
      default:
        return 'bg-gray-500'
    }
  }
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold text-foreground">
              Government Schemes
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Get personalized scheme recommendations based on your farm details
            </p>
          </div>

          {error && (
            <div className="mb-6 mx-auto max-w-3xl rounded-lg bg-red-50 border border-red-200 p-4 flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <p className="text-red-800">{error}</p>
            </div>
          )}

          {showForm ? (
            /* Input Form */
            <Card className="border-border p-8 mx-auto max-w-3xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Location Section */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    <h2 className="text-xl font-semibold text-foreground">Location</h2>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <Label htmlFor="state">State</Label>
                      <select
                        id="state"
                        value={formData.location.state}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            location: { ...formData.location, state: e.target.value },
                          })
                        }
                        className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2"
                      >
                        {STATES.map((state) => (
                          <option key={state} value={state}>
                            {state}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="district">District *</Label>
                      <Input
                        id="district"
                        required
                        value={formData.location.district}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            location: { ...formData.location, district: e.target.value },
                          })
                        }
                        placeholder="e.g., Pune"
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>

                {/* Crop Section */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Sprout className="h-5 w-5 text-primary" />
                    <h2 className="text-xl font-semibold text-foreground">Farm Details</h2>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3">
                    <div>
                      <Label htmlFor="crop">Crop Type</Label>
                      <select
                        id="crop"
                        value={formData.crop}
                        onChange={(e) => setFormData({ ...formData, crop: e.target.value })}
                        className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2"
                      >
                        {CROPS.map((crop) => (
                          <option key={crop} value={crop}>
                            {crop}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="crop_stage">Crop Stage</Label>
                      <select
                        id="crop_stage"
                        value={formData.crop_stage}
                        onChange={(e) => setFormData({ ...formData, crop_stage: e.target.value })}
                        className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2"
                      >
                        {CROP_STAGES.map((stage) => (
                          <option key={stage} value={stage}>
                            {stage}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="field_size">Field Size (Hectares)</Label>
                      <Input
                        id="field_size"
                        type="number"
                        step="0.1"
                        min="0.1"
                        required
                        value={formData.field_size_hectares}
                        onChange={(e) =>
                          setFormData({ ...formData, field_size_hectares: parseFloat(e.target.value) })
                        }
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  size="lg"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Getting Recommendations...
                    </>
                  ) : (
                    'Get Scheme Recommendations'
                  )}
                </Button>
              </form>
            </Card>
          ) : recommendations ? (
            /* Results Section */
            <div className="space-y-8">
              {/* Summary */}
              <Card className="border-border p-6 bg-primary/5">
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  {recommendations.farmer_summary}
                </h2>
                <div className="grid gap-4 md:grid-cols-3 mt-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Schemes Found</p>
                    <p className="text-2xl font-bold text-primary">
                      {recommendations.total_schemes_found}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Potential Benefits</p>
                    <p className="text-2xl font-bold text-primary">
                      {recommendations.total_potential_benefit}
                    </p>
                  </div>
                  <div>
                    <Button
                      variant="outline"
                      onClick={() => setShowForm(true)}
                      className="border-border"
                    >
                      New Search
                    </Button>
                  </div>
                </div>
                {recommendations.summary && (
                  <p className="mt-4 text-foreground">{recommendations.summary}</p>
                )}
              </Card>

              {/* Schemes Grid */}
              <div className="grid gap-6 md:grid-cols-2">
                {recommendations.recommendations.map((scheme, idx) => (
                  <Card
                    key={idx}
                    className="border-border p-6 transition-all hover:shadow-lg"
                  >
                    {/* Header */}
                    <div className="mb-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-bold text-foreground flex-1">
                          {scheme.scheme_name_local}
                        </h3>
                        <Badge className={`${getPriorityColor(scheme.priority)} text-white`}>
                          {scheme.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{scheme.scheme_name}</p>
                    </div>

                    {/* Description */}
                    <p className="mb-4 text-muted-foreground">{scheme.description}</p>

                    {/* Benefit */}
                    <div className="mb-4 rounded-lg bg-green-50 p-4 border border-green-200">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <p className="text-sm font-semibold text-green-800">Your Benefit</p>
                      </div>
                      <p className="text-sm text-green-700">{scheme.benefit_for_you}</p>
                    </div>

                    {/* Eligibility */}
                    <div className="mb-4 rounded-lg bg-blue-50 p-4 border border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Users className="h-4 w-4 text-blue-600" />
                        <p className="text-sm font-semibold text-blue-800">Eligibility</p>
                      </div>
                      <p className="text-sm text-blue-700">{scheme.eligibility}</p>
                    </div>

                    {/* How to Apply */}
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-foreground mb-2">How to Apply:</p>
                      <p className="text-sm text-muted-foreground whitespace-pre-line">
                        {scheme.how_to_apply}
                      </p>
                    </div>

                    {/* Documents */}
                    {scheme.documents_required.length > 0 && (
                      <div className="mb-4">
                        <p className="text-sm font-semibold text-foreground mb-2">
                          Required Documents:
                        </p>
                        <ul className="list-disc list-inside space-y-1">
                          {scheme.documents_required.map((doc, i) => (
                            <li key={i} className="text-sm text-muted-foreground">
                              {doc}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Deadline */}
                    {scheme.deadline && (
                      <p className="text-sm text-red-600 mb-4">
                        <strong>Deadline:</strong> {scheme.deadline}
                      </p>
                    )}

                    {/* Actions */}
                    <div className="flex gap-2">
                      {scheme.source_url && (
                        <Button
                          className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                          onClick={() => window.open(scheme.source_url, '_blank')}
                        >
                          Apply Now
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </Button>
                      )}
                      <Button variant="outline" className="border-border bg-transparent" size="icon">
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ) : null}

          {/* Help Section */}
          <div className="mt-16 rounded-2xl border-2 border-primary bg-primary/10 p-8 text-center">
            <h3 className="text-2xl font-bold text-foreground">
              Need Help?
            </h3>
            <p className="mt-2 text-muted-foreground">
              Contact our support team for assistance with scheme applications
            </p>
            <Button className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90">
              Get Support
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
