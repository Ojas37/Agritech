'use client'

import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Phone } from 'lucide-react'
import {
  MessageSquare,
  Cloud,
  Leaf,
  TrendingUp,
  Award,
  AlertTriangle,
  Bell,
} from 'lucide-react'

export default function Dashboard() {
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
          <Alert className="mb-8 border-yellow-500 bg-yellow-50">
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800">
              Heavy rain expected in your area on Feb 7. Reduce irrigation
              schedule accordingly.
            </AlertDescription>
          </Alert>

          {/* Quick Stats */}
          <div className="mb-8 grid gap-4 md:grid-cols-4">
            {[
              { label: 'Temperature', value: '28°C', color: 'bg-chart-1/10' },
              { label: 'Humidity', value: '65%', color: 'bg-chart-2/10' },
              { label: 'Rainfall', value: '12mm', color: 'bg-chart-3/10' },
              { label: 'Notifications', value: '3 New', color: 'bg-primary/10' },
            ].map((stat, idx) => (
              <Card
                key={idx}
                className="border-border p-6 text-center transition-all hover:shadow-md"
              >
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="mt-2 text-3xl font-bold text-foreground">
                  {stat.value}
                </p>
              </Card>
            ))}
          </div>

          {/* Main Dashboard Tiles */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Chat with Krushi Mitra */}
            <Card className="border-border p-8 transition-all hover:shadow-lg">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10">
                <MessageSquare className="h-8 w-8 text-primary" />
              </div>
              <h2 className="mb-3 text-2xl font-bold text-foreground">
                Chat with Krushi Mitra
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
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </Card>

            {/* Today's Weather */}
            <Card className="border-border p-8 transition-all hover:shadow-lg">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-secondary/10">
                <Cloud className="h-8 w-8 text-secondary" />
              </div>
              <h2 className="mb-3 text-2xl font-bold text-foreground">
                Today&apos;s Weather
              </h2>
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Temperature</p>
                  <p className="text-2xl font-bold text-foreground">28°C - 32°C</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Condition</p>
                  <p className="text-lg font-semibold text-foreground">
                    Partly Cloudy
                  </p>
                </div>
                <div className="rounded-lg bg-primary/5 p-3">
                  <p className="text-xs font-semibold text-muted-foreground">
                    ALERT:
                  </p>
                  <p className="text-sm text-foreground">
                    Rain expected tomorrow
                  </p>
                </div>
              </div>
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
    </div>
  )
}
