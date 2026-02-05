'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Phone,
  MessageSquare,
  Users,
  Clock,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Headphones,
  Mail,
} from 'lucide-react'

export default function HelpdeskPage() {
  const [selectedExpert, setSelectedExpert] = useState(null)

  const supportChannels = [
    {
      id: 'toll-free',
      name: 'Toll-Free Helpline',
      icon: Phone,
      number: '1800-1234-567',
      description: 'Direct call to KVK agronomists',
      hours: '6:00 AM - 8:00 PM (7 days)',
      language: 'Marathi, Hindi, English',
      avgWait: '< 2 min',
      type: 'urgent',
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp Support',
      icon: MessageSquare,
      number: '+91-98765-43210',
      description: 'Photo diagnosis & instant replies',
      hours: '24/7 Available',
      language: 'All languages',
      avgWait: '< 5 min',
      type: 'query',
    },
    {
      id: 'sms',
      name: 'SMS Helpline',
      icon: Mail,
      number: 'SMS HELP to 1234',
      description: 'Text-based support for all queries',
      hours: '24/7 Available',
      language: 'Marathi',
      avgWait: 'Auto response',
      type: 'info',
    },
    {
      id: 'kvk',
      name: 'Local KVK Centers',
      icon: MapPin,
      number: 'Visit your district KVK',
      description: 'In-person expert consultation',
      hours: 'Mon-Fri: 9:00 AM - 5:00 PM',
      language: 'Local language',
      avgWait: 'By appointment',
      type: 'consultation',
    },
  ]

  const experts = [
    {
      id: 1,
      name: 'डॉ. राज सिंह',
      title: 'Senior Agronomist',
      specialization: 'Crop Management, Pest Control',
      experience: '15 years',
      rating: 4.8,
      availability: 'Available Now',
      phone: '98765-12340',
      image: '👨‍🌾',
    },
    {
      id: 2,
      name: 'डॉ. प्रिया शर्मा',
      title: 'Disease Specialist',
      specialization: 'Plant Diseases, Diagnostics',
      experience: '12 years',
      rating: 4.9,
      availability: 'Available in 10 min',
      phone: '98765-12341',
      image: '👩‍🌾',
    },
    {
      id: 3,
      name: 'श्री विजय पाटील',
      title: 'Soil Scientist',
      specialization: 'Soil Health, Fertilizers',
      experience: '20 years',
      rating: 4.7,
      availability: 'Available in 30 min',
      phone: '98765-12342',
      image: '👨‍🌾',
    },
    {
      id: 4,
      name: 'सुश्री नीता वर्मा',
      title: 'Market Analyst',
      specialization: 'Market Prices, Schemes',
      experience: '8 years',
      rating: 4.6,
      availability: 'Available Now',
      phone: '98765-12343',
      image: '👩‍💼',
    },
  ]

  const faqItems = [
    {
      question: 'आर्जेंट समस्या असल्यास काय करायचे?',
      answer:
        'तात्काळ सहायतेसाठी टोल-फ्री नंबर 1800-1234-567 ला कॉल करा. आपणास लगेच एक अनुभवी कृषि वैज्ञानिक मिळेल.',
      category: 'Support',
    },
    {
      question: 'कीटांचे चित्र कसे पाठवायचे?',
      answer:
        'व्हाट्सअँप नंबर +91-98765-43210 ला चित्र पाठवा. आमची टीम 5 मिनिटांमध्ये निदान देईल.',
      category: 'Technical',
    },
    {
      question: 'कोणते भाषांमध्ये सहायता उपलब्ध आहे?',
      answer:
        'आमचे सेवा मराठी, हिंदी आणि इंग्रजी भाषांमध्ये उपलब्ध आहेत. आपल्या सोयीस्कर भाषा निवडा.',
      category: 'Language',
    },
    {
      question: 'सरकारी योजनांचे विषयी माहिती कसे मिळवायचे?',
      answer:
        '"SCHEME" या शब्दाचा संदेश 1234 ला पाठवा किंवा व्हाट्सअँप पर्यंत विचारा. आपणास सर्व योजनांची विस्तृत माहिती मिळेल.',
      category: 'Schemes',
    },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 px-4 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2">
            <Headphones className="h-4 w-4" />
            <span className="text-sm font-medium">24/7 Support & Helpdesk</span>
          </div>
          <h1 className="mb-4 text-3xl font-bold sm:text-4xl">
            नेहमी आपल्या बाजूला आहे Krushi Mitra
          </h1>
          <p className="max-w-2xl text-lg text-white/90">
            तुमच्या कृषी समस्यांचे तातकाळ निराकरण - KVK आणि ICAR विशेषज्ञांद्वारे
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-12">
          {/* Support Channels */}
          <div>
            <h2 className="mb-8 text-2xl font-bold text-foreground">
              आपल्या सोयीस्कर चॅनल निवडा
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {supportChannels.map((channel) => {
                const Icon = channel.icon
                return (
                  <Card key={channel.id} className="border-border p-6 transition-all hover:shadow-lg">
                    <div className="mb-4 flex items-center justify-between">
                      <Icon className="h-8 w-8 text-primary" />
                      <Badge
                        variant="secondary"
                        className={
                          channel.type === 'urgent'
                            ? 'bg-red-500/20 text-red-700'
                            : 'bg-primary/10 text-primary'
                        }
                      >
                        {channel.type}
                      </Badge>
                    </div>
                    <h3 className="mb-2 font-semibold text-foreground">{channel.name}</h3>
                    <p className="mb-4 text-sm text-muted-foreground">{channel.description}</p>

                    <div className="space-y-3 border-t border-border pt-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span className="font-mono text-foreground">{channel.number}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{channel.hours}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-primary">
                          Avg Wait: {channel.avgWait}
                        </span>
                      </div>
                    </div>

                    <Button
                      className="mt-4 w-full bg-primary text-primary-foreground hover:bg-primary/90"
                      size="sm"
                    >
                      संपर्क करा
                    </Button>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Expert Directory */}
          <div>
            <h2 className="mb-8 text-2xl font-bold text-foreground">
              आमचे विशेषज्ञ टीम
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {experts.map((expert) => (
                <Card
                  key={expert.id}
                  onClick={() => setSelectedExpert(expert.id)}
                  className={`border-2 p-6 transition-all cursor-pointer ${
                    selectedExpert === expert.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex gap-4">
                    <div className="text-4xl">{expert.image}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{expert.name}</h3>
                      <p className="text-sm text-primary">{expert.title}</p>
                      <p className="mt-2 text-xs text-muted-foreground">
                        {expert.specialization}
                      </p>

                      <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Experience:</span>
                          <span className="font-medium text-foreground">{expert.experience}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Rating:</span>
                          <span className="font-medium text-foreground">
                            ⭐ {expert.rating}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Status:</span>
                          <Badge
                            variant="secondary"
                            className={
                              expert.availability === 'Available Now'
                                ? 'bg-green-500/20 text-green-700'
                                : 'bg-yellow-500/20 text-yellow-700'
                            }
                          >
                            {expert.availability}
                          </Badge>
                        </div>
                      </div>

                      {selectedExpert === expert.id && (
                        <Button className="mt-4 w-full bg-primary text-primary-foreground hover:bg-primary/90">
                          <Phone className="mr-2 h-4 w-4" />
                          कॉल बुक करा
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div>
            <h2 className="mb-8 text-2xl font-bold text-foreground">
              वारंवार विचारलेले प्रश्न
            </h2>
            <div className="space-y-4">
              {faqItems.map((faq, idx) => (
                <Card key={idx} className="border-border p-6">
                  <div className="mb-4 flex items-start gap-4">
                    <AlertCircle className="h-5 w-5 flex-shrink-0 text-primary" />
                    <div className="flex-1">
                      <h3 className="mb-2 font-semibold text-foreground">{faq.question}</h3>
                      <p className="text-sm text-muted-foreground">{faq.answer}</p>
                      <Badge variant="secondary" className="mt-3">
                        {faq.category}
                      </Badge>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Emergency Contact */}
          <Card className="border-l-4 border-l-red-500 bg-red-500/5 p-8">
            <div className="flex items-center gap-4">
              <div className="text-4xl">🚨</div>
              <div className="flex-1">
                <h3 className="mb-2 font-semibold text-foreground">आपत्कालीन परिस्थिती?</h3>
                <p className="mb-4 text-muted-foreground">
                  तुमच्या पिकाला गंभीर धमकी असल्यास लगेच संपर्क साधा
                </p>
                <div className="flex gap-4">
                  <Button className="bg-red-600 text-white hover:bg-red-700">
                    <Phone className="mr-2 h-4 w-4" />
                    1800-1234-567 कॉल करा
                  </Button>
                  <Button
                    variant="outline"
                    className="border-red-500 text-red-700 hover:bg-red-500/10 bg-transparent"
                  >
                    व्हाट्सअँप पाठवा
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
