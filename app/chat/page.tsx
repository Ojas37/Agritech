'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Mic,
  Send,
  MessageSquare,
  Plus,
  Copy,
  ThumbsUp,
  ThumbsDown,
} from 'lucide-react'

const suggestedQuestions = [
  'When should I irrigate my sugarcane?',
  'My leaves are turning yellow',
  'What fertilizer should I use?',
  'Any new government schemes?',
  'How to prevent pest infestation?',
  'Best harvesting practices?',
]

export default function ChatPage() {
  const [messages, setMessages] = useState<
    Array<{ id: number; type: 'user' | 'bot'; text: string }>
  >([
    {
      id: 1,
      type: 'bot',
      text: 'Hello! I am Krushi Mitra, your AI agricultural advisor. How can I help you today?',
    },
  ])
  const [input, setInput] = useState('')

  const handleSendMessage = () => {
    if (input.trim()) {
      const userMsg = {
        id: messages.length + 1,
        type: 'user' as const,
        text: input,
      }
      setMessages([...messages, userMsg])

      // Simulate bot response
      setTimeout(() => {
        const botMsg = {
          id: messages.length + 2,
          type: 'bot' as const,
          text: 'Based on your sugarcane stage and local weather, I recommend increasing irrigation frequency. Your soil has good moisture retention, so reduce watering by 10-15%. Apply a phosphorus-rich fertilizer this week.',
        }
        setMessages((prev) => [...prev, botMsg])
      }, 800)

      setInput('')
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto grid h-full max-w-6xl gap-6 lg:grid-cols-4">
          {/* Chat Window - Main */}
          <div className="lg:col-span-3">
            <Card className="flex h-[600px] flex-col border-border">
              {/* Chat Header */}
              <div className="border-b border-border p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                      <MessageSquare className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h2 className="font-semibold text-foreground">
                        Krushi Mitra AI
                      </h2>
                      <p className="text-xs text-muted-foreground">
                        Always available
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto space-y-4 p-4">
                {messages.length === 1 && messages[0].type === 'bot' ? (
                  <div className="space-y-4">
                    <div className="flex justify-start">
                      <div className="max-w-xs rounded-lg bg-muted p-4 text-sm text-foreground">
                        {messages[0].text}
                      </div>
                    </div>
                  </div>
                ) : (
                  messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${
                        msg.type === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`max-w-xs rounded-lg p-4 text-sm ${
                          msg.type === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-foreground'
                        }`}
                      >
                        {msg.text}
                        {msg.type === 'bot' && (
                          <div className="mt-3 flex gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0"
                            >
                              <Copy className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0"
                            >
                              <ThumbsUp className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0"
                            >
                              <ThumbsDown className="h-3 w-3" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Input Area */}
              <div className="border-t border-border p-4">
                <div className="flex gap-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') handleSendMessage()
                    }}
                    placeholder="Ask me anything about your farm..."
                    className="border-border"
                  />
                  <Button
                    size="icon"
                    variant="outline"
                    className="border-border bg-transparent"
                  >
                    <Mic className="h-5 w-5" />
                  </Button>
                  <Button
                    size="icon"
                    onClick={handleSendMessage}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <Send className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar - Suggested Questions & History */}
          <div className="space-y-4 lg:col-span-1">
            {/* New Chat */}
            <Button className="w-full border-2 border-border bg-transparent text-foreground hover:bg-muted">
              <Plus className="mr-2 h-5 w-5" />
              New Chat
            </Button>

            {/* Suggested Questions */}
            <Card className="border-border p-4">
              <h3 className="mb-3 font-semibold text-foreground">
                Suggested Questions
              </h3>
              <div className="space-y-2">
                {suggestedQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => setInput(q)}
                    className="w-full rounded-lg bg-muted p-2 text-left text-xs text-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </Card>

            {/* Chat History */}
            <Card className="border-border p-4">
              <h3 className="mb-3 font-semibold text-foreground">
                Recent Chats
              </h3>
              <div className="space-y-2">
                {[
                  'Irrigation tips for Feb',
                  'Yellow leaf disease',
                  'Fertilizer schedule',
                  'Market prices',
                ].map((chat, idx) => (
                  <button
                    key={idx}
                    className="w-full rounded-lg p-2 text-left text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    {chat}
                  </button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
