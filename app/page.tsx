'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  MessageSquare,
  Cloud,
  Leaf,
  TrendingUp,
  Award,
  ArrowRight,
} from 'lucide-react'

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            {/* Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl font-bold leading-tight text-foreground">
                  Smart Advisory for Sugarcane Farmers
                </h1>
                <p className="text-xl text-muted-foreground">
                  Personalized crop guidance based on your location and crop
                  stage. Get the right advice at the right time in your language.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                <Link href="/get-started">
                  <Button
                    size="lg"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
                  >
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>

              {/* Trust Badge */}
              <div className="pt-4">
                <p className="text-sm text-muted-foreground">
                  Trusted by thousands of farmers across India
                </p>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative h-96 overflow-hidden rounded-2xl md:h-full md:min-h-96">
              <Image
                src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1200"
                alt="Farmer with smartphone in sugarcane field"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold text-foreground">Key Features</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Everything you need for better crop management
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {/* AI Chatbot */}
            <Card className="border-border p-6 transition-all hover:shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <MessageSquare className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">AI Chatbot</h3>
              <p className="text-sm text-muted-foreground">
                Ask farming questions anytime. Text and voice support available.
              </p>
            </Card>

            {/* Weather */}
            <Card className="border-border p-6 transition-all hover:shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                <Cloud className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">
                Weather-Based Guidance
              </h3>
              <p className="text-sm text-muted-foreground">
                Local weather alerts and disease risk warnings tailored to your area.
              </p>
            </Card>

            {/* Crop Stage */}
            <Card className="border-border p-6 transition-all hover:shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <Leaf className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">
                Crop-Stage Advisory
              </h3>
              <p className="text-sm text-muted-foreground">
                Guidance from planting to harvest with fertilizer and irrigation tips.
              </p>
            </Card>

            {/* Market Prices */}
            <Card className="border-border p-6 transition-all hover:shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-chart-1/10">
                <TrendingUp className="h-6 w-6 text-chart-1" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">
                Market Price Updates
              </h3>
              <p className="text-sm text-muted-foreground">
                Daily mandi prices with simple price trend indicators.
              </p>
            </Card>

            {/* Government Schemes */}
            <Card className="border-border p-6 transition-all hover:shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-chart-2/10">
                <Award className="h-6 w-6 text-chart-2" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">
                Government Schemes
              </h3>
              <p className="text-sm text-muted-foreground">
                Verified scheme links and eligibility guidance.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-primary/5 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-16 text-center text-4xl font-bold text-foreground">
            How It Works
          </h2>

          <div className="grid gap-8 md:grid-cols-4">
            {[
              {
                step: 1,
                title: 'Select Language & Location',
                desc: 'Choose your preferred language and your farm location',
              },
              {
                step: 2,
                title: 'Choose Crop Stage',
                desc: 'Tell us your current crop stage',
              },
              {
                step: 3,
                title: 'Get Personalized Advice',
                desc: 'Receive guidance tailored to your situation',
              },
              {
                step: 4,
                title: 'Receive Alerts & Updates',
                desc: 'Get notifications about weather and market changes',
              },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="mb-4 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                    {item.step}
                  </div>
                  {idx < 3 && (
                    <ArrowRight className="hidden h-6 w-6 text-primary md:block" />
                  )}
                </div>
                <h3 className="mb-2 font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-2xl bg-primary p-12 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground">
            Ready to Transform Your Farming?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/90">
            Start getting personalized advisory today
          </p>
          <Link href="/get-started">
            <Button
              size="lg"
              className="mt-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
