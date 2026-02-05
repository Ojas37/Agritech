'use client'

import Image from 'next/image'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Calendar,
  Share2,
  ArrowRight,
  BookOpen,
} from 'lucide-react'

const stories = [
  {
    id: 1,
    title: 'Best Practices for Sugarcane Irrigation in Winter',
    summary: 'Learn optimal irrigation schedules during winter months to conserve water and maximize yield.',
    image: '/story-2.jpg',
    category: 'Advisory',
    source: 'Agriculture Ministry',
    date: '2 days ago',
    readTime: '5 min read',
  },
  {
    id: 2,
    title: 'Yellow Leaf Disease: Prevention and Management',
    summary: 'Comprehensive guide on identifying, preventing, and treating yellow leaf disease in sugarcane.',
    image: '/story-3.jpg',
    category: 'Disease Management',
    source: 'ICAR',
    date: '4 days ago',
    readTime: '8 min read',
  },
  {
    id: 3,
    title: 'Sugarcane Farmers Report 40% Yield Increase with Precision Farming',
    summary: 'Success story from Maharashtra: How precision techniques improved productivity and profitability.',
    image: '/story-1.jpg',
    category: 'Success Story',
    source: 'Farmer Times',
    date: '1 week ago',
    readTime: '6 min read',
  },
  {
    id: 4,
    title: 'New Government Support Program Announced for Sugarcane Farming',
    summary: 'Government launches new subsidy program for sugarcane farmers with attractive incentives.',
    image: '/story-4.jpg',
    category: 'News',
    source: 'Government Portal',
    date: '1 week ago',
    readTime: '4 min read',
  },
  {
    id: 5,
    title: 'Managing Soil Health Through Crop Rotation',
    summary: 'Effective strategies for maintaining soil fertility while growing sugarcane.',
    image: '/story-5.jpg',
    category: 'Best Practices',
    source: 'Agriculture Ministry',
    date: '2 weeks ago',
    readTime: '7 min read',
  },
  {
    id: 6,
    title: 'Weather Impact on Sugarcane: What Farmers Should Know',
    summary: 'Understanding weather patterns and their impact on sugarcane growth stages.',
    image: '/story-6.jpg',
    category: 'Weather Advisory',
    source: 'Meteorological Dept',
    date: '2 weeks ago',
    readTime: '6 min read',
  },
]

const categories = [
  'All Stories',
  'Advisory',
  'Disease Management',
  'Success Story',
  'News',
  'Best Practices',
]

export default function StoriesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground">
              Stories & Advisories
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Stay updated with latest farming tips, success stories, and expert
              advisories
            </p>
          </div>

          {/* Featured Story */}
          <div className="mb-12 grid gap-6 md:grid-cols-2">
            <Card className="border-border overflow-hidden transition-all hover:shadow-lg">
              <div className="relative w-full bg-muted" style={{ aspectRatio: '4/3' }}>
                <Image
                  src="/story-1.jpg"
                  alt="Sugarcane success story"
                  fill
                  className="object-contain"
                />
              </div>
            </Card>
            <div className="flex flex-col justify-center space-y-4">
              <Badge className="w-fit bg-primary text-primary-foreground">
                Featured
              </Badge>
              <h2 className="text-3xl font-bold text-foreground">
                Precision Sugarcane Farming Boosts Yields by 40%
              </h2>
              <p className="text-lg text-muted-foreground">
                Learn how modern farming techniques are helping sugarcane farmers across India achieve record yields.
              </p>
              <div className="flex flex-wrap gap-4 pt-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Just now
                </div>
                <div>Success Story</div>
                <div>12 min read</div>
              </div>
              <div className="flex gap-2 pt-4">
                <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                  Read Full Story
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={cat === 'All Stories' ? 'default' : 'outline'}
                className={
                  cat === 'All Stories'
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                    : 'border-border'
                }
              >
                {cat}
              </Button>
            ))}
          </div>

          {/* Stories Grid */}
          <div className="mb-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {stories.map((story) => (
              <Card
                key={story.id}
                className="border-border transition-all hover:shadow-lg"
              >
                {/* Image */}
                <div className="relative w-full bg-muted" style={{ aspectRatio: '16/10' }}>
                  <Image
                    src={story.image || "/placeholder.svg"}
                    alt={story.title}
                    fill
                    className="object-contain"
                  />
                </div>

                {/* Content */}
                <div className="space-y-4 p-6">
                  <div className="flex items-start justify-between">
                    <Badge variant="outline" className="border-border">
                      {story.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {story.date}
                    </span>
                  </div>

                  <div>
                    <h3 className="mb-2 text-lg font-bold text-foreground">
                      {story.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {story.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                    <div className="space-y-1">
                      <p className="font-semibold text-foreground">
                        {story.source}
                      </p>
                      <p>{story.readTime}</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-4">
                    <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                      Read More
                    </Button>
                    <Button
                      variant="outline"
                      className="border-border bg-transparent"
                      size="icon"
                    >
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Newsletter Section */}
          <div className="rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 p-8 text-center">
            <BookOpen className="mx-auto mb-4 h-12 w-12 text-primary" />
            <h2 className="mb-2 text-2xl font-bold text-foreground">
              Weekly Newsletter
            </h2>
            <p className="mb-6 text-muted-foreground">
              Get curated farming tips and advisories delivered to your phone weekly
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-2">
              <input
                type="email"
                placeholder="Enter your phone number"
                className="flex-1 rounded-lg border border-border bg-background px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
