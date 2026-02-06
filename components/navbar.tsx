'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu, X, Globe, ChevronDown } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { useLanguage, languageLabels, type Language } from '@/lib/language-context'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [langDropdownOpen, setLangDropdownOpen] = useState(false)
  const { language, setLanguage, languageLabel } = useLanguage()
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLangDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'mr', label: 'मराठी (Marathi)' },
    { code: 'hi', label: 'हिंदी (Hindi)' },
  ]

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
              Kisan Sarthi
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden gap-1 md:flex">
            <Link href="/">
              <Button variant="ghost" className="text-foreground">
                Home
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

          {/* CTA Buttons */}
          <div className="hidden items-center gap-2 md:flex">
            {/* Language Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <Button
                variant="outline"
                className="gap-2 border-border"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              >
                <Globe className="h-4 w-4" />
                <span className="hidden sm:inline">{languageLabel}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${langDropdownOpen ? 'rotate-180' : ''}`} />
              </Button>

              {langDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 rounded-lg border border-border bg-background py-2 shadow-lg">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code)
                        setLangDropdownOpen(false)
                      }}
                      className={`flex w-full items-center gap-2 px-4 py-2 text-left text-sm transition-colors hover:bg-muted ${language === lang.code ? 'bg-primary/10 text-primary font-medium' : 'text-foreground'
                        }`}
                    >
                      {language === lang.code && (
                        <span className="text-primary">✓</span>
                      )}
                      <span className={language === lang.code ? '' : 'ml-5'}>{lang.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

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

              {/* Mobile Language Selector */}
              <div className="mt-4 px-2">
                <p className="mb-2 text-sm font-medium text-muted-foreground">Language</p>
                <div className="flex flex-wrap gap-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setLanguage(lang.code)}
                      className={`rounded-lg px-3 py-2 text-sm transition-colors ${language === lang.code
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-foreground hover:bg-muted/80'
                        }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>

              <Link href="/get-started">
                <Button className="mt-4 w-full bg-primary text-primary-foreground hover:bg-primary/90">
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
