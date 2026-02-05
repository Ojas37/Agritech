'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <span className="text-lg font-bold text-primary-foreground">K</span>
            </div>
            <span className="hidden font-semibold text-foreground md:inline">
              Krushi Mitra
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden gap-1 md:flex">
            <Link href="/">
              <Button variant="ghost" className="text-foreground">
                Home
              </Button>
            </Link>
            <Link href="/onboarding">
              <Button variant="ghost" className="text-foreground">
                Onboarding
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="ghost" className="text-foreground">
                Dashboard
              </Button>
            </Link>
            <Link href="/schemes">
              <Button variant="ghost" className="text-foreground">
                Schemes
              </Button>
            </Link>
            <Link href="/stories">
              <Button variant="ghost" className="text-foreground">
                Stories
              </Button>
            </Link>
            <Link href="/helpdesk">
              <Button variant="ghost" className="text-foreground">
                Support
              </Button>
            </Link>
            <Link href="/settings">
              <Button variant="ghost" className="text-foreground">
                Settings
              </Button>
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden gap-2 md:flex">
            <Link href="/get-started">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex md:hidden"
          >
            {isOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="border-t border-border pb-4 md:hidden">
            <div className="space-y-2 py-4">
              <Link href="/">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-foreground"
                >
                  Home
                </Button>
              </Link>
              <Link href="/onboarding">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-foreground"
                >
                  Onboarding
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-foreground"
                >
                  Dashboard
                </Button>
              </Link>
              <Link href="/schemes">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-foreground"
                >
                  Schemes
                </Button>
              </Link>
              <Link href="/stories">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-foreground"
                >
                  Stories
                </Button>
              </Link>
              <Link href="/helpdesk">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-foreground"
                >
                  Support
                </Button>
              </Link>
              <Link href="/settings">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-foreground"
                >
                  Settings
                </Button>
              </Link>
              <Link href="/get-started">
                <Button className="mt-2 w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
