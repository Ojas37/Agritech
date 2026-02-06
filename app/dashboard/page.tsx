'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Chatbot } from '@/components/chatbot'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Phone, Loader2 } from 'lucide-react'
import {
  MessageSquare,
  Cloud,
  Leaf,
  TrendingUp,
  Award,
  AlertTriangle,
  Bell,
} from 'lucide-react'

// Weather condition codes to description mapping
const getWeatherDescription = (code: number): string => {
  const weatherCodes: Record<number, string> = {
    0: 'Clear Sky',
    1: 'Mainly Clear',
    2: 'Partly Cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Depositing Rime Fog',
    51: 'Light Drizzle',
    53: 'Moderate Drizzle',
    55: 'Dense Drizzle',
    61: 'Slight Rain',
    63: 'Moderate Rain',
    65: 'Heavy Rain',
    71: 'Slight Snow',
    73: 'Moderate Snow',
    75: 'Heavy Snow',
    80: 'Slight Rain Showers',
    81: 'Moderate Rain Showers',
    82: 'Violent Rain Showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with Hail',
    99: 'Thunderstorm with Heavy Hail',
  }
  return weatherCodes[code] || 'Unknown'
}

// District coordinates mapping for Indian cities/districts
const districtCoordinates: Record<string, { lat: number; lon: number }> = {
  // Maharashtra
  'mumbai': { lat: 19.0760, lon: 72.8777 },
  'pune': { lat: 18.5204, lon: 73.8567 },
  'nagpur': { lat: 21.1458, lon: 79.0882 },
  'nashik': { lat: 19.9975, lon: 73.7898 },
  'aurangabad': { lat: 19.8762, lon: 75.3433 },
  'solapur': { lat: 17.6599, lon: 75.9064 },
  'kolhapur': { lat: 16.7050, lon: 74.2433 },
  'satara': { lat: 17.6805, lon: 74.0183 },
  'sangli': { lat: 16.8524, lon: 74.5815 },
  'ahmednagar': { lat: 19.0948, lon: 74.7480 },
  'thane': { lat: 19.2183, lon: 72.9781 },
  // Karnataka
  'bangalore': { lat: 12.9716, lon: 77.5946 },
  'bengaluru': { lat: 12.9716, lon: 77.5946 },
  'mysore': { lat: 12.2958, lon: 76.6394 },
  'belgaum': { lat: 15.8497, lon: 74.4977 },
  // Gujarat
  'ahmedabad': { lat: 23.0225, lon: 72.5714 },
  'surat': { lat: 21.1702, lon: 72.8311 },
  'vadodara': { lat: 22.3072, lon: 73.1812 },
  'rajkot': { lat: 22.3039, lon: 70.8022 },
  // Uttar Pradesh
  'lucknow': { lat: 26.8467, lon: 80.9462 },
  'kanpur': { lat: 26.4499, lon: 80.3319 },
  'varanasi': { lat: 25.3176, lon: 82.9739 },
  'agra': { lat: 27.1767, lon: 78.0081 },
  'prayagraj': { lat: 25.4358, lon: 81.8463 },
  // Tamil Nadu
  'chennai': { lat: 13.0827, lon: 80.2707 },
  'coimbatore': { lat: 11.0168, lon: 76.9558 },
  'madurai': { lat: 9.9252, lon: 78.1198 },
  // Andhra Pradesh
  'hyderabad': { lat: 17.3850, lon: 78.4867 },
  'visakhapatnam': { lat: 17.6868, lon: 83.2185 },
  'vijayawada': { lat: 16.5062, lon: 80.6480 },
  // Punjab
  'chandigarh': { lat: 30.7333, lon: 76.7794 },
  'ludhiana': { lat: 30.9010, lon: 75.8573 },
  'amritsar': { lat: 31.6340, lon: 74.8723 },
  // Madhya Pradesh
  'bhopal': { lat: 23.2599, lon: 77.4126 },
  'indore': { lat: 22.7196, lon: 75.8577 },
  'jabalpur': { lat: 23.1815, lon: 79.9864 },
  // Default fallback
  'default': { lat: 20.5937, lon: 78.9629 }, // Center of India
}

// Get coordinates for a district (case-insensitive)
const getCoordinates = (district: string): { lat: number; lon: number; name: string } => {
  const normalizedDistrict = district.toLowerCase().trim()
  const coords = districtCoordinates[normalizedDistrict] || districtCoordinates['default']
  return { ...coords, name: district || 'India' }
}

interface WeatherData {
  temperature: number
  temperatureMax: number
  temperatureMin: number
  humidity: number
  precipitation: number
  weatherCode: number
  windSpeed: number
}

export default function Dashboard() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [weatherLoading, setWeatherLoading] = useState(true)
  const [weatherError, setWeatherError] = useState<string | null>(null)
  const [userLocation, setUserLocation] = useState({ state: 'Maharashtra', district: 'Pune' })
  const [isChatOpen, setIsChatOpen] = useState(false)

  // Fetch real-time weather data from Open-Meteo API (FREE, no API key needed!)
  useEffect(() => {
    // Get saved location from localStorage
    const savedState = localStorage.getItem('user_state') || 'Maharashtra'
    const savedDistrict = localStorage.getItem('user_district') || 'Pune'
    setUserLocation({ state: savedState, district: savedDistrict })

    const fetchWeather = async () => {
      try {
        // Get coordinates for the user's district
        const { lat, lon } = getCoordinates(savedDistrict)

        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FKolkata`
        )

        if (!response.ok) {
          throw new Error('Failed to fetch weather data')
        }

        const data = await response.json()

        setWeather({
          temperature: Math.round(data.current.temperature_2m),
          temperatureMax: Math.round(data.daily.temperature_2m_max[0]),
          temperatureMin: Math.round(data.daily.temperature_2m_min[0]),
          humidity: Math.round(data.current.relative_humidity_2m),
          precipitation: data.current.precipitation,
          weatherCode: data.current.weather_code,
          windSpeed: Math.round(data.current.wind_speed_10m),
        })
      } catch (err) {
        console.error('Weather fetch error:', err)
        setWeatherError('Failed to fetch weather')
      } finally {
        setWeatherLoading(false)
      }
    }

    fetchWeather()
    // Refresh weather every 30 minutes
    const interval = setInterval(fetchWeather, 30 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  // Determine weather alert
  const getWeatherAlert = () => {
    if (!weather) return null
    if (weather.weatherCode >= 61 && weather.weatherCode <= 67) {
      return 'Rain expected today. Adjust irrigation schedule.'
    }
    if (weather.weatherCode >= 95) {
      return 'Thunderstorm warning! Protect your crops.'
    }
    if (weather.temperature > 40) {
      return 'Extreme heat warning! Increase irrigation.'
    }
    if (weather.precipitation > 5) {
      return 'Heavy rainfall recorded. Skip irrigation today.'
    }
    return null
  }

  const weatherAlert = getWeatherAlert()

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground">Dashboard</h1>
            <p className="mt-2 text-muted-foreground">
              Welcome back! Here&apos;s your personalized advisory
            </p>
          </div>

          {/* Alert Banner */}
          {weatherAlert && (
            <Alert className="mb-8 border-yellow-500 bg-yellow-50">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <AlertDescription className="text-yellow-800">
                {weatherAlert}
              </AlertDescription>
            </Alert>
          )}

          {/* Quick Stats - Real-time weather data */}
          <div className="mb-8 grid gap-4 md:grid-cols-4">
            <Card className="border-border p-6 text-center transition-all hover:shadow-md">
              <p className="text-sm text-muted-foreground">Temperature</p>
              <p className="mt-2 text-3xl font-bold text-foreground">
                {weatherLoading ? (
                  <Loader2 className="mx-auto h-8 w-8 animate-spin" />
                ) : weather ? (
                  `${weather.temperature}°C`
                ) : (
                  '--'
                )}
              </p>
            </Card>
            <Card className="border-border p-6 text-center transition-all hover:shadow-md">
              <p className="text-sm text-muted-foreground">Humidity</p>
              <p className="mt-2 text-3xl font-bold text-foreground">
                {weatherLoading ? (
                  <Loader2 className="mx-auto h-8 w-8 animate-spin" />
                ) : weather ? (
                  `${weather.humidity}%`
                ) : (
                  '--'
                )}
              </p>
            </Card>
            <Card className="border-border p-6 text-center transition-all hover:shadow-md">
              <p className="text-sm text-muted-foreground">Rainfall</p>
              <p className="mt-2 text-3xl font-bold text-foreground">
                {weatherLoading ? (
                  <Loader2 className="mx-auto h-8 w-8 animate-spin" />
                ) : weather ? (
                  `${weather.precipitation}mm`
                ) : (
                  '--'
                )}
              </p>
            </Card>
            <Card className="border-border p-6 text-center transition-all hover:shadow-md">
              <p className="text-sm text-muted-foreground">Wind Speed</p>
              <p className="mt-2 text-3xl font-bold text-foreground">
                {weatherLoading ? (
                  <Loader2 className="mx-auto h-8 w-8 animate-spin" />
                ) : weather ? (
                  `${weather.windSpeed} km/h`
                ) : (
                  '--'
                )}
              </p>
            </Card>
          </div>

          {/* Main Dashboard Tiles */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Chat with Kisan Sarthi */}
            <Card
              className="border-border p-8 transition-all hover:shadow-lg cursor-pointer hover:border-primary"
              onClick={() => setIsChatOpen(true)}
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10">
                <MessageSquare className="h-8 w-8 text-primary" />
              </div>
              <h2 className="mb-3 text-2xl font-bold text-foreground">
                Chat with Kisan Sarthi
              </h2>
              <p className="mb-6 text-muted-foreground">
                Ask any farming question and get instant advice
              </p>
              <div className="space-y-2">
                <p className="text-xs font-semibold text-muted-foreground uppercase">
                  Quick Questions:
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    'When to irrigate?',
                    'Yellow leaves',
                    'New schemes',
                  ].map((q, i) => (
                    <button
                      key={i}
                      className="rounded-full bg-muted px-3 py-1 text-sm text-foreground transition-colors hover:bg-primary/20"
                      onClick={(e) => {
                        e.stopPropagation()
                        setIsChatOpen(true)
                      }}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </Card>

            {/* Today's Weather - Real-time data */}
            <Card className="border-border p-8 transition-all hover:shadow-lg">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-secondary/10">
                <Cloud className="h-8 w-8 text-secondary" />
              </div>
              <h2 className="mb-3 text-2xl font-bold text-foreground">
                Today&apos;s Weather
              </h2>
              {weatherLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : weather ? (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Temperature</p>
                    <p className="text-2xl font-bold text-foreground">
                      {weather.temperatureMin}°C - {weather.temperatureMax}°C
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Condition</p>
                    <p className="text-lg font-semibold text-foreground">
                      {getWeatherDescription(weather.weatherCode)}
                    </p>
                  </div>
                  <div className="rounded-lg bg-primary/5 p-3">
                    <p className="text-xs font-semibold text-muted-foreground">
                      LOCATION:
                    </p>
                    <p className="text-sm text-foreground">
                      {userLocation.district}, {userLocation.state}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-muted-foreground">Unable to load weather data</p>
              )}
            </Card>

            {/* Crop Advisory */}
            <Card className="border-border p-8 transition-all hover:shadow-lg">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-accent/10">
                <Leaf className="h-8 w-8 text-accent" />
              </div>
              <h2 className="mb-3 text-2xl font-bold text-foreground">
                Crop Advisory
              </h2>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Current Stage
                  </p>
                  <p className="text-muted-foreground">
                    Mid-Growth (45-60 days)
                  </p>
                </div>
                <div className="space-y-2 rounded-lg bg-accent/5 p-3">
                  <p className="text-xs font-bold text-accent">TODAY&apos;S TIPS:</p>
                  <ul className="space-y-1 text-sm text-foreground">
                    <li>• Apply nitrogen-rich fertilizer</li>
                    <li>• Maintain irrigation schedule</li>
                  </ul>
                </div>
              </div>
            </Card>

            {/* Market Prices */}
            <Card className="border-border p-8 transition-all hover:shadow-lg">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-chart-1/10">
                <TrendingUp className="h-8 w-8 text-chart-1" />
              </div>
              <h2 className="mb-3 text-2xl font-bold text-foreground">
                Market Prices
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between rounded-lg bg-muted p-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Sugarcane</p>
                    <p className="font-bold text-foreground">₹2,850/quintal</p>
                  </div>
                  <span className="flex items-center text-sm font-semibold text-green-600">
                    ↑ 2.5%
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Updated 2 hours ago • Nearest mandi
                </p>
              </div>
            </Card>

            {/* Government Schemes */}
            <Card className="border-border p-8 transition-all hover:shadow-lg">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-chart-2/10">
                <Award className="h-8 w-8 text-chart-2" />
              </div>
              <h2 className="mb-3 text-2xl font-bold text-foreground">
                Government Schemes
              </h2>
              <p className="mb-4 text-sm text-muted-foreground">
                3 schemes available for you
              </p>
              <Link href="/schemes">
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Explore Schemes
                </Button>
              </Link>
            </Card>

            {/* Help & Contacts */}
            <Card className="border-border p-8 transition-all hover:shadow-lg">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10">
                <Phone className="h-8 w-8 text-primary" />
              </div>
              <h2 className="mb-3 text-2xl font-bold text-foreground">
                Help & Contacts
              </h2>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  Need help? Reach out to our support team
                </p>
                <Button variant="outline" className="w-full border-border bg-transparent">
                  Contact Support
                </Button>
              </div>
            </Card>
          </div>

          {/* Bottom Notification Bar */}
          <div className="mt-8 flex items-center gap-2 rounded-lg border border-border bg-muted/50 p-4">
            <Bell className="h-5 w-5 text-primary" />
            <p className="flex-1 text-sm text-foreground">
              You have 3 new notifications
            </p>
            <Button variant="ghost" size="sm">
              View All
            </Button>
          </div>
        </div>
      </main>

      <Footer />

      {/* Chatbot Modal */}
      <Chatbot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  )
}

