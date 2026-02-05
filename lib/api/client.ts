import type { FarmerInput, RecommendationResponse, HealthResponse } from '@/lib/types/api'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

class APIClient {
  private baseURL: string

  constructor(baseURL: string = API_URL) {
    this.baseURL = baseURL
  }

  private async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`

    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
      })

      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }

  async getHealth(): Promise<HealthResponse> {
    return this.request<HealthResponse>('/health')
  }

  async getSchemeRecommendations(
    farmerInput: FarmerInput
  ): Promise<RecommendationResponse> {
    return this.request<RecommendationResponse>('/api/recommend', {
      method: 'POST',
      body: JSON.stringify(farmerInput),
    })
  }
}

export const apiClient = new APIClient()
