'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MapPin, Smartphone, Languages, ArrowRight, CheckCircle2 } from 'lucide-react'

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    language: 'mr', // Marathi default
    district: '',
    mandal: '',
    cropStage: '',
    channel: '', // sms, whatsapp, app
  })

  const handleLanguageSelect = (lang: string) => {
    setFormData({ ...formData, language: lang })
    setStep(2)
  }

  const handleChannelSelect = (channel: string) => {
    setFormData({ ...formData, channel })
    if (channel === 'sms') {
      setStep(3) // Phone number input
    } else if (channel === 'whatsapp') {
      setStep(3)
    } else {
      setStep(4) // Location for app
    }
  }

  const handleLocationSubmit = () => {
    if (formData.district && formData.mandal) {
      setStep(5)
    }
  }

  const handleCropStageSelect = (stage: string) => {
    setFormData({ ...formData, cropStage: stage })
    // Redirect to appropriate dashboard
    router.push('/dashboard')
  }

  const languageContent = {
    mr: {
      welcome: 'कृषी सल्लागार Krushi Mitra मध्ये आपले स्वागत आहे',
      subtitle: 'आपल्या शेतीसाठी व्यक्तिगत मार्गदर्शन',
      selectLanguage: 'भाषा निवडा',
      selectChannel: 'आपल्या पसंदीचा चॅनल निवडा',
      selectLocation: 'आपले स्थान सेट करा',
      selectCropStage: 'आपल्या लगतीचा टप्पा सांगा',
      sms: 'एसएमएस/आवाज',
      whatsapp: 'व्हाट्सअँप',
      app: 'मोबाइल अ‍ॅप',
      smsDesc: 'स्वयंचलित मराठी संदेश व आवाज',
      whatsappDesc: 'प्रश्न विचारा व लगेच उत्तर मिळा',
      appDesc: 'संपूर्ण अ‍ॅप अनुभव ऑफलाइन',
      district: 'जिल्हा',
      mandal: 'तहसील',
      continue: 'सुरू ठेवा',
    },
    hi: {
      welcome: 'Krushi Mitra में आपका स्वागत है',
      subtitle: 'अपनी खेती के लिए व्यक्तिगत मार्गदर्शन',
      selectLanguage: 'भाषा चुनें',
      selectChannel: 'अपना पसंदीदा चैनल चुनें',
      selectLocation: 'अपना स्थान सेट करें',
      selectCropStage: 'अपनी फसल का चरण बताएं',
      sms: 'एसएमएस/आईवीआर',
      whatsapp: 'व्हाट्सएप',
      app: 'मोबाइल ऐप',
      smsDesc: 'स्वचालित हिंदी संदेश और आवाज',
      whatsappDesc: 'सवाल पूछें और तुरंत जवाब पाएं',
      appDesc: 'पूर्ण ऐप अनुभव ऑफलाइन',
      district: 'जिला',
      mandal: 'तहसील',
      continue: 'जारी रखें',
    },
    en: {
      welcome: 'Welcome to Krushi Mitra',
      subtitle: 'Personal guidance for your sugarcane farming',
      selectLanguage: 'Select Language',
      selectChannel: 'Choose Your Preferred Channel',
      selectLocation: 'Set Your Location',
      selectCropStage: 'Tell Us Your Crop Stage',
      sms: 'SMS/IVR',
      whatsapp: 'WhatsApp',
      app: 'Mobile App',
      smsDesc: 'Automated messages and voice calls',
      whatsappDesc: 'Ask questions and get instant replies',
      appDesc: 'Full app experience with offline mode',
      district: 'District',
      mandal: 'Mandal/Taluk',
      continue: 'Continue',
    },
  }

  const t = languageContent[formData.language as keyof typeof languageContent]

  const districts = ['पुणे / Pune', 'कोल्हापूर / Kolhapur', 'सातारा / Satara', 'सांगली / Sangli', 'अहमदनगर / Ahmednagar']
  const mandals = ['शिरूर', 'दौंड', 'इंदापूर', 'कराड', 'कवठेमहांकाळ']
  const cropStages = [
    { id: 'tilling', name: 'Tillering (0-30 days)', marathi: 'कुशी भरणे (०-३० दिवस)' },
    { id: 'growth', name: 'Mid-Growth (30-150 days)', marathi: 'वाढ चरण (३०-१५० दिवस)' },
    { id: 'maturity', name: 'Maturity (150-360 days)', marathi: 'परिपक्वता (१५०-३६० दिवस)' },
    { id: 'harvest', name: 'Pre-Harvest (360+ days)', marathi: 'कापणीपूर्व (३६०+ दिवस)' },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-primary/10 to-secondary/10">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary/80 px-4 py-8 text-center text-white sm:py-12">
        <div className="mx-auto max-w-md">
          <h1 className="text-2xl font-bold sm:text-4xl">{t.welcome}</h1>
          <p className="mt-2 text-sm text-primary-foreground/90 sm:text-base">{t.subtitle}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          {/* Progress Indicator */}
          <div className="mb-8 flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <div
                key={s}
                className={`h-2 w-8 rounded-full transition-all ${s <= step ? 'bg-primary' : 'bg-muted'}`}
              />
            ))}
          </div>

          {/* Step 1: Language Selection */}
          {step === 1 && (
            <Card className="border-border p-6 sm:p-8">
              <h2 className="mb-6 text-center text-xl font-semibold text-foreground">
                {t.selectLanguage}
              </h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {(['mr', 'hi', 'en'] as const).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => handleLanguageSelect(lang)}
                    className={`rounded-lg border-2 p-6 text-center transition-all ${
                      formData.language === lang
                        ? 'border-primary bg-primary/10'
                        : 'border-muted bg-card hover:border-primary/50'
                    }`}
                  >
                    <div className="font-semibold">
                      {lang === 'mr' ? 'मराठी' : lang === 'hi' ? 'हिंदी' : 'English'}
                    </div>
                  </button>
                ))}
              </div>
            </Card>
          )}

          {/* Step 2: Channel Selection */}
          {step === 2 && (
            <Card className="border-border p-6 sm:p-8">
              <h2 className="mb-2 text-center text-xl font-semibold text-foreground">
                {t.selectChannel}
              </h2>
              <p className="mb-6 text-center text-sm text-muted-foreground">
                आप कोणते चॅनल वापरू पसंद करता? (Which channel do you prefer?)
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { id: 'sms', label: t.sms, desc: t.smsDesc, icon: '📱' },
                  { id: 'whatsapp', label: t.whatsapp, desc: t.whatsappDesc, icon: '💬' },
                  { id: 'app', label: t.app, desc: t.appDesc, icon: '📲' },
                ].map((channel) => (
                  <button
                    key={channel.id}
                    onClick={() => handleChannelSelect(channel.id)}
                    className={`rounded-lg border-2 p-6 text-left transition-all ${
                      formData.channel === channel.id
                        ? 'border-primary bg-primary/10'
                        : 'border-muted bg-card hover:border-primary/50'
                    }`}
                  >
                    <div className="mb-2 text-3xl">{channel.icon}</div>
                    <div className="font-semibold text-foreground">{channel.label}</div>
                    <p className="text-xs text-muted-foreground">{channel.desc}</p>
                  </button>
                ))}
              </div>
            </Card>
          )}

          {/* Step 3: Phone/WhatsApp Collection */}
          {step === 3 && (
            <Card className="border-border p-6 sm:p-8">
              <h2 className="mb-6 text-center text-xl font-semibold text-foreground">
                {formData.channel === 'sms' ? 'फोन नंबर द्या' : 'व्हाट्सअँप नंबर द्या'}
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    10-अंकीय नंबर (10-digit number)
                  </label>
                  <input
                    type="tel"
                    placeholder="98765 43210"
                    className="w-full rounded-lg border-2 border-border bg-card px-4 py-3 text-lg placeholder-muted-foreground focus:border-primary focus:outline-none"
                  />
                </div>
                <Button
                  onClick={() => setStep(4)}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  size="lg"
                >
                  {t.continue}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </Card>
          )}

          {/* Step 4: Location (for all channels) */}
          {step === 4 && (
            <Card className="border-border p-6 sm:p-8">
              <h2 className="mb-6 text-center text-xl font-semibold text-foreground">
                {t.selectLocation}
              </h2>
              <div className="mb-4 flex items-center justify-center gap-2 text-primary">
                <MapPin className="h-5 w-5" />
                <span className="text-sm font-medium">महाराष्ट्र / Maharashtra</span>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    {t.district}
                  </label>
                  <select
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    className="w-full rounded-lg border-2 border-border bg-card px-4 py-2 text-foreground focus:border-primary focus:outline-none"
                  >
                    <option value="">Choose...</option>
                    {districts.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    {t.mandal}
                  </label>
                  <select
                    value={formData.mandal}
                    onChange={(e) => setFormData({ ...formData, mandal: e.target.value })}
                    className="w-full rounded-lg border-2 border-border bg-card px-4 py-2 text-foreground focus:border-primary focus:outline-none"
                  >
                    <option value="">Choose...</option>
                    {mandals.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
                <Button
                  onClick={handleLocationSubmit}
                  disabled={!formData.district || !formData.mandal}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                  size="lg"
                >
                  {t.continue}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </Card>
          )}

          {/* Step 5: Crop Stage Selection */}
          {step === 5 && (
            <Card className="border-border p-6 sm:p-8">
              <h2 className="mb-6 text-center text-xl font-semibold text-foreground">
                {t.selectCropStage}
              </h2>
              <div className="space-y-3">
                {cropStages.map((stage) => (
                  <button
                    key={stage.id}
                    onClick={() => handleCropStageSelect(stage.id)}
                    className="w-full rounded-lg border-2 border-muted bg-card p-4 text-left transition-all hover:border-primary hover:bg-primary/5"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-foreground">{stage.marathi}</div>
                        <div className="text-xs text-muted-foreground">{stage.name}</div>
                      </div>
                      <CheckCircle2 className="h-5 w-5 text-primary/50" />
                    </div>
                  </button>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
