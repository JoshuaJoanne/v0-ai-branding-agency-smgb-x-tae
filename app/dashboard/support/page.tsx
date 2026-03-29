"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { HeadphonesIcon, Send, Loader2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

const quickSuggestions = [
  "What should I post today?",
  "Give me a hook for my niche",
  "How do I grow my engagement?",
]

// Fallback responses if AI is unavailable
const getFallbackResponse = (message: string): string => {
  const msg = message.toLowerCase()
  
  if (msg.includes("post today") || msg.includes("what to post")) {
    return `Here's what I'd post today:

**Option 1: Behind-the-scenes**
Show your workspace, your process, or a "day in my life" moment.

**Option 2: Quick tip**
Share ONE thing you learned this week. Keep it simple and actionable.

**Option 3: Story post**
Tell a short story about a challenge you faced.

Pick whichever feels most natural!`
  }
  
  if (msg.includes("hook") || msg.includes("attention")) {
    return `Here are 3 hooks you can use:

1. "Stop doing [common thing]. Here's why..."
2. "Last week, something happened that changed everything..."
3. "In the next 60 seconds, I'll show you how to [benefit]..."

Which one fits your content?`
  }
  
  if (msg.includes("engagement") || msg.includes("grow")) {
    return `Here's how to boost engagement:

**1. Ask questions** - End posts with a simple question
**2. Use carousels** - They get more saves and shares
**3. Reply to EVERY comment** - Within the first hour
**4. Post consistently** - Same time, same days

Which one do you want to focus on?`
  }
  
  return `I can help you with:
- Content ideas for today
- Writing better hooks
- Improving your captions
- Growing your engagement

What would you like to work on?`
}

export default function SupportPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: `Hey! I'm your SMGB x TAE branding assistant.

I can help you with:
- Content ideas for today
- Writing better hooks
- Improving your captions
- Growing your engagement
- Building your brand

What would you like to work on?`
    }
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async (messageText?: string) => {
    const text = messageText || input
    if (!text.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text.trim()
    }

    setMessages(prev => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: messages.slice(-10).map(m => ({
            role: m.role,
            content: m.content
          }))
        })
      })

      const data = await response.json()
      
      // If AI worked, use the response
      if (response.ok && data.result) {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.result
        }
        setMessages(prev => [...prev, assistantMessage])
      } else {
        // Fallback to template response
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: getFallbackResponse(text)
        }
        setMessages(prev => [...prev, assistantMessage])
      }
    } catch {
      // Fallback to template response if AI fails
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: getFallbackResponse(text)
      }
      setMessages(prev => [...prev, assistantMessage])
    }
    
    setIsLoading(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="max-w-3xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <Card className="bg-card border-border flex-1 flex flex-col overflow-hidden">
        <CardHeader className="border-b border-border shrink-0">
          <CardTitle className="flex items-center gap-2 text-foreground">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <HeadphonesIcon className="h-5 w-5 text-primary" />
            </div>
            SMGB X TAE Branding Support
          </CardTitle>
        </CardHeader>
        
        <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
          {/* Messages area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => (
              <div
                key={message.id}
                className={cn(
                  "flex animate-in fade-in-0 slide-in-from-bottom-2 duration-300",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-3 text-sm",
                    message.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-md"
                      : "bg-secondary text-secondary-foreground rounded-bl-md"
                  )}
                >
                  <div className="whitespace-pre-wrap leading-relaxed">
                    {message.content.split(/(\*\*.*?\*\*)/).map((part, i) => {
                      if (part.startsWith("**") && part.endsWith("**")) {
                        return <strong key={i}>{part.slice(2, -2)}</strong>
                      }
                      return part
                    })}
                  </div>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start animate-in fade-in-0 duration-300">
                <div className="bg-secondary text-secondary-foreground rounded-2xl rounded-bl-md px-4 py-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Thinking...</span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick suggestions */}
          <div className="px-4 py-2 border-t border-border shrink-0">
            <div className="flex flex-wrap gap-2">
              {quickSuggestions.map((suggestion) => (
                <Button
                  key={suggestion}
                  variant="outline"
                  size="sm"
                  onClick={() => handleSend(suggestion)}
                  disabled={isLoading}
                  className="text-xs h-8 bg-secondary/50 hover:bg-secondary border-border"
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>

          {/* Input area */}
          <div className="p-4 border-t border-border shrink-0">
            <div className="flex gap-2">
              <Input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything about your content, branding, or what to post..."
                className="flex-1 bg-input border-border"
                disabled={isLoading}
              />
              <Button
                onClick={() => handleSend()}
                disabled={!input.trim() || isLoading}
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-4"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
