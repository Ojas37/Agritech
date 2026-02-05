'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Moon,
  Sun,
  Download,
  Wifi,
  WifiOff,
  Globe,
  Bell,
  Smartphone,
  Database,
  CheckCircle2,
} from 'lucide-react'

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false)
  const [offlineMode, setOfflineMode] = useState(false)
  const [language, setLanguage] = useState('mr')
  const [notifications, setNotifications] = useState(true)

  const storageStatus = {
    totalStorage: '2 GB',
    usedStorage: '450 MB',
    availableStorage: '1.55 GB',
    offlineData: [
      { name: 'Crop Calendar (All 12 months)', size: '45 MB', status: 'cached' },
      { name: 'Previous SMS Messages (6 months)', size: '120 MB', status: 'cached' },
      { name: 'Government Schemes Database', size: '85 MB', status: 'cached' },
      { name: 'Disease Identification Guide', size: '180 MB', status: 'cached' },
      { name: 'Video Tutorials (compressed)', size: '20 MB', status: 'cached' },
    ],
  }

  const downloadOfflineData = () => {
    alert('Downloading offline data... This will take about 2-3 minutes')
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 px-4 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2">
            <Smartphone className="h-4 w-4" />
            <span className="text-sm font-medium">Settings & Preferences</span>
          </div>
          <h1 className="mb-4 text-3xl font-bold sm:text-4xl">
            आपल्या Krushi Mitra व्यक्तिगतकृत करा
          </h1>
          <p className="max-w-2xl text-lg text-white/90">
            ऑफलाइन अ‍ॅक्सेस, डार्क मोड आणि भाषा पसंदी सेट करा
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl space-y-8">
          {/* Display Settings */}
          <Card className="border-border p-8">
            <h2 className="mb-6 text-2xl font-bold text-foreground">Display & Theme</h2>
            <div className="space-y-6">
              {/* Dark Mode Toggle */}
              <div className="flex items-center justify-between border-b border-border pb-6">
                <div className="flex items-center gap-4">
                  {darkMode ? (
                    <Moon className="h-6 w-6 text-primary" />
                  ) : (
                    <Sun className="h-6 w-6 text-primary" />
                  )}
                  <div>
                    <h3 className="font-semibold text-foreground">Dark Mode</h3>
                    <p className="text-sm text-muted-foreground">
                      कमी प्रकाशात सहज वाचन
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`relative h-7 w-12 rounded-full transition-all ${
                    darkMode ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <div
                    className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
                      darkMode ? 'right-1' : 'left-1'
                    }`}
                  />
                </button>
              </div>

              {/* Language Selection */}
              <div className="border-b border-border pb-6">
                <div className="mb-4 flex items-center gap-4">
                  <Globe className="h-6 w-6 text-primary" />
                  <div>
                    <h3 className="font-semibold text-foreground">Language</h3>
                    <p className="text-sm text-muted-foreground">
                      आपल्या पसंदीचा भाषा निवडा
                    </p>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    { code: 'mr', name: 'मराठी' },
                    { code: 'hi', name: 'हिंदी' },
                    { code: 'en', name: 'English' },
                  ].map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setLanguage(lang.code)}
                      className={`rounded-lg border-2 px-4 py-3 font-medium transition-all ${
                        language === lang.code
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border text-foreground hover:border-primary/50'
                      }`}
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notifications */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Bell className="h-6 w-6 text-primary" />
                  <div>
                    <h3 className="font-semibold text-foreground">Push Notifications</h3>
                    <p className="text-sm text-muted-foreground">
                      महत्वाच्या अलर्टसाठी सूचना पाहा
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setNotifications(!notifications)}
                  className={`relative h-7 w-12 rounded-full transition-all ${
                    notifications ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <div
                    className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
                      notifications ? 'right-1' : 'left-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </Card>

          {/* Offline Mode Settings */}
          <Card className="border-border p-8">
            <div className="mb-6 flex items-center justify-between border-b border-border pb-6">
              <div className="flex items-center gap-4">
                {offlineMode ? (
                  <WifiOff className="h-6 w-6 text-primary" />
                ) : (
                  <Wifi className="h-6 w-6 text-primary" />
                )}
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Offline Mode</h2>
                  <p className="text-sm text-muted-foreground">
                    इंटरनेट सोडल्या पिन संपूर्ण ऍप्लिकेशन वापरा
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOfflineMode(!offlineMode)}
                className={`relative h-7 w-12 rounded-full transition-all ${
                  offlineMode ? 'bg-primary' : 'bg-muted'
                }`}
              >
                <div
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
                    offlineMode ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>

            {offlineMode && (
              <div className="space-y-6">
                {/* Storage Status */}
                <div>
                  <h3 className="mb-4 font-semibold text-foreground">Storage Status</h3>
                  <Card className="border-border bg-muted/50 p-4">
                    <div className="mb-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Used Storage</span>
                        <span className="font-medium text-foreground">
                          {storageStatus.usedStorage}
                        </span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-primary/60"
                          style={{
                            width: `${(450 / 2000) * 100}%`,
                          }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>
                          {storageStatus.usedStorage} / {storageStatus.totalStorage}
                        </span>
                        <span>{storageStatus.availableStorage} available</span>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Cached Data */}
                <div>
                  <h3 className="mb-4 font-semibold text-foreground">Cached Data</h3>
                  <div className="space-y-3">
                    {storageStatus.offlineData.map((data, idx) => (
                      <Card key={idx} className="border-border bg-muted/50 p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Database className="h-5 w-5 text-primary" />
                            <div>
                              <p className="font-medium text-foreground">{data.name}</p>
                              <p className="text-xs text-muted-foreground">{data.size}</p>
                            </div>
                          </div>
                          <Badge className="bg-green-500/20 text-green-700">
                            <CheckCircle2 className="mr-1 h-3 w-3" />
                            Cached
                          </Badge>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Download Button */}
                <Button
                  onClick={downloadOfflineData}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  size="lg"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download Latest Data (450 MB)
                </Button>

                <Card className="border-l-4 border-l-yellow-500 bg-yellow-500/5 p-4">
                  <p className="text-sm text-muted-foreground">
                    ऑफलाइन मोडमध्ये नेटवर्क कनेक्शन आवश्यक नाही. डेटा हे महीन्यातून एकदा अपडेट होते.
                  </p>
                </Card>
              </div>
            )}

            {!offlineMode && (
              <div className="rounded-lg bg-muted/50 p-6">
                <p className="text-center text-muted-foreground">
                  ऑफलाइन मोड सक्षम करा संपूर्ण कार्यक्षमता अनलॉक करा
                </p>
              </div>
            )}
          </Card>

          {/* Advanced Settings */}
          <Card className="border-border p-8">
            <h2 className="mb-6 text-2xl font-bold text-foreground">Advanced Settings</h2>
            <div className="space-y-4">
              <Button variant="outline" className="w-full justify-start border-border bg-transparent">
                <span>Clear Cache & Local Data</span>
              </Button>
              <Button variant="outline" className="w-full justify-start border-border bg-transparent">
                <span>Export My Data</span>
              </Button>
              <Button variant="outline" className="w-full justify-start border-border bg-transparent">
                <span>Sync All Services</span>
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start border-red-500 text-red-600 hover:bg-red-500/10 bg-transparent"
              >
                <span>Reset to Defaults</span>
              </Button>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
