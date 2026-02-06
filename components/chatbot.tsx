'use client'

import { useState, useRef, useEffect } from 'react'
import { X, Send, Loader2, MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/lib/language-context'

interface Message {
    role: 'user' | 'assistant'
    content: string
}

interface ChatbotProps {
    isOpen: boolean
    onClose: () => void
}

const languageNames: Record<string, string> = {
    en: 'English',
    mr: 'मराठी (Marathi)',
    hi: 'हिंदी (Hindi)',
}

const placeholders: Record<string, string> = {
    en: 'Ask about farming, schemes, weather...',
    mr: 'शेती, योजना, हवामान बद्दल विचारा...',
    hi: 'खेती, योजनाओं, मौसम के बारे में पूछें...',
}

const welcomeMessages: Record<string, string> = {
    en: "Hello! I'm Kisan Sarthi, your farming assistant. Ask me anything about farming, government schemes, crop issues, or weather advice!",
    mr: "नमस्कार! मी किसान सारथी, तुमचा शेती सहायक. शेती, सरकारी योजना, पीक समस्या किंवा हवामान सल्ल्याबद्दल मला काहीही विचारा!",
    hi: "नमस्ते! मैं किसान सारथी हूं, आपका खेती सहायक। खेती, सरकारी योजनाओं, फसल समस्याओं, या मौसम सलाह के बारे में मुझसे कुछ भी पूछें!",
}

export function Chatbot({ isOpen, onClose }: ChatbotProps) {
    const { language } = useLanguage()
    const [messages, setMessages] = useState<Message[]>([
        { role: 'assistant', content: welcomeMessages[language] || welcomeMessages['en'] }
    ])
    const [input, setInput] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const messagesEndRef = useRef<HTMLDivElement>(null)
    const inputRef = useRef<HTMLInputElement>(null)

    // Update welcome message when language changes
    useEffect(() => {
        if (messages.length === 1 && messages[0].role === 'assistant') {
            setMessages([{ role: 'assistant', content: welcomeMessages[language] || welcomeMessages['en'] }])
        }
    }, [language])

    // Scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    // Focus input when modal opens
    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 100)
        }
    }, [isOpen])

    const sendMessage = async () => {
        if (!input.trim() || isLoading) return

        const userMessage = input.trim()
        setInput('')
        setMessages(prev => [...prev, { role: 'user', content: userMessage }])
        setIsLoading(true)

        try {
            // Call the backend chat API
            const response = await fetch('http://localhost:8000/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: userMessage,
                    language: language,
                    history: messages.slice(-6), // Send last 6 messages for context
                }),
            })

            if (!response.ok) {
                throw new Error('Failed to get response')
            }

            const data = await response.json()
            setMessages(prev => [...prev, { role: 'assistant', content: data.response }])
        } catch (error) {
            console.error('Chat error:', error)
            // Fallback response if backend is not available
            const fallbackResponses: Record<string, string> = {
                en: "I'm sorry, I couldn't connect to the server. Please make sure the backend is running. In the meantime, you can visit the Schemes page or contact support.",
                mr: "माफ करा, सर्व्हरशी कनेक्ट होऊ शकलो नाही. कृपया बॅकएंड चालू असल्याची खात्री करा. तोपर्यंत, तुम्ही योजना पृष्ठ पाहू शकता किंवा सपोर्टशी संपर्क साधू शकता.",
                hi: "क्षमा करें, सर्वर से कनेक्ट नहीं हो पाया। कृपया सुनिश्चित करें कि बैकएंड चल रहा है। तब तक, आप योजना पृष्ठ देख सकते हैं या सहायता से संपर्क कर सकते हैं।",
            }
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: fallbackResponses[language] || fallbackResponses['en']
            }])
        } finally {
            setIsLoading(false)
        }
    }

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            sendMessage()
        }
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="flex h-[600px] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between border-b bg-primary px-4 py-3">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                            <MessageSquare className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <h2 className="font-semibold text-white">Kisan Sarthi</h2>
                            <p className="text-xs text-white/80">{languageNames[language]}</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="rounded-full p-2 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4">
                    <div className="space-y-4">
                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[85%] rounded-2xl px-4 py-3 ${message.role === 'user'
                                            ? 'bg-primary text-white'
                                            : 'bg-gray-100 text-gray-800'
                                        }`}
                                >
                                    <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="rounded-2xl bg-gray-100 px-4 py-3">
                                    <div className="flex items-center gap-2">
                                        <Loader2 className="h-4 w-4 animate-spin text-primary" />
                                        <span className="text-sm text-gray-500">
                                            {language === 'mr' ? 'विचार करत आहे...' : language === 'hi' ? 'सोच रहा हूं...' : 'Thinking...'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                </div>

                {/* Input */}
                <div className="border-t bg-gray-50 p-4">
                    <div className="flex gap-2">
                        <input
                            ref={inputRef}
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder={placeholders[language] || placeholders['en']}
                            className="flex-1 rounded-full border border-gray-300 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                            disabled={isLoading}
                        />
                        <Button
                            onClick={sendMessage}
                            disabled={!input.trim() || isLoading}
                            className="h-10 w-10 rounded-full p-0"
                        >
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                    <p className="mt-2 text-center text-xs text-gray-400">
                        {language === 'mr' ? 'शेती प्रश्नांसाठी AI-संचालित सहाय्यक' :
                            language === 'hi' ? 'खेती प्रश्नों के लिए AI-संचालित सहायक' :
                                'AI-powered assistant for farming queries'}
                    </p>
                </div>
            </div>
        </div>
    )
}
