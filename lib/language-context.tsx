'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Language = 'en' | 'mr' | 'hi'

interface LanguageContextType {
    language: Language
    setLanguage: (lang: Language) => void
    languageLabel: string
}

const languageLabels: Record<Language, string> = {
    en: 'English',
    mr: 'मराठी',
    hi: 'हिंदी',
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguageState] = useState<Language>('en')

    // Load language from localStorage on mount
    useEffect(() => {
        const savedLanguage = localStorage.getItem('preferred_language') as Language
        if (savedLanguage && ['en', 'mr', 'hi'].includes(savedLanguage)) {
            setLanguageState(savedLanguage)
        }
    }, [])

    const setLanguage = (lang: Language) => {
        setLanguageState(lang)
        localStorage.setItem('preferred_language', lang)
    }

    return (
        <LanguageContext.Provider
            value={{
                language,
                setLanguage,
                languageLabel: languageLabels[language],
            }}
        >
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    const context = useContext(LanguageContext)
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider')
    }
    return context
}

export { languageLabels }
export type { Language }
