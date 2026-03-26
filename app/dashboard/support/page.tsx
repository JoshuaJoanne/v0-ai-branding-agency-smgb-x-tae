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
  "Give me a hook",
  "Fix my caption",
]

const generateResponse = (userMessage: string): string => {
  const message = userMessage.toLowerCase()
  
  // Content ideas responses
  if (message.includes("post today") || message.includes("what to post") || message.includes("content idea")) {
    const responses = [
      `Here's what I'd post today:

**Option 1: Behind-the-scenes**
Show your workspace, your process, or a "day in my life" moment. People love seeing the real you.

**Option 2: Quick tip**
Share ONE thing you learned this week that helped you. Keep it simple and actionable.

**Option 3: Story post**
Tell a short story about a challenge you faced and how you overcame it.

Pick whichever feels most natural today!`,
      
      `Try this today:

Post a "hot take" about your industry. Something you believe that others might disagree with.

Example format:
"Unpopular opinion: [your take]"
"Here's why..."

This sparks engagement and shows your expertise.`,
      
      `Here's a simple content idea:

**The "I used to... now I..." post**

Share your transformation. What did you believe before? What do you know now?

This builds trust and shows your journey.`
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }
  
  // Hook responses
  if (message.includes("hook") || message.includes("attention") || message.includes("opening")) {
    const responses = [
      `Here are 3 hooks you can use right now:

1. **The Controversial Hook**
"Stop doing [common thing]. Here's why it's killing your growth..."

2. **The Story Hook**
"Last week, something happened that changed everything..."

3. **The Promise Hook**
"In the next 60 seconds, I'll show you how to [benefit]..."

Which one fits your content best?`,
      
      `Try these attention-grabbers:

• "Nobody talks about this, but..."
• "I made $X doing [thing] and here's exactly how..."
• "The #1 mistake I see [audience] make is..."
• "What if I told you [unexpected statement]?"

The key: Create curiosity in the first 3 seconds.`,
      
      `Strong hooks that work:

**Pattern interrupt:**
"Delete that post. Right now."

**Question hook:**
"Why are you still [doing common thing]?"

**Bold statement:**
"Everything you know about [topic] is wrong."

Pick one and make it yours!`
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }
  
  // Caption fixing responses
  if (message.includes("caption") || message.includes("fix my") || message.includes("improve")) {
    const responses = [
      `To improve your caption, follow this structure:

1. **Hook** (first line)
Stop the scroll. Make them curious.

2. **Story/Value** (middle)
Share the insight, tip, or story. Keep sentences short.

3. **CTA** (end)
Tell them what to do: comment, save, share, or click.

Drop your caption here and I'll help you refine it!`,
      
      `Quick caption fixes:

- Break up long sentences
- Add line breaks for readability
- Start with a question or bold statement
- End with a clear call-to-action
- Remove filler words ("just", "really", "very")

Paste your caption and I'll give specific feedback!`,
      
      `Common caption mistakes I see:

1. **Weak opening** - Fix with a stronger hook
2. **Too long without breaks** - Add spacing
3. **No clear point** - Focus on ONE message
4. **Missing CTA** - Always tell them what to do next

Share your caption and I'll help you level it up!`
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }
  
  // Engagement responses
  if (message.includes("engagement") || message.includes("comments") || message.includes("likes") || message.includes("grow")) {
    const responses = [
      `Here's how to boost engagement:

**1. Ask questions**
End posts with a simple question people want to answer.

**2. Use carousels**
They get more saves and shares than single images.

**3. Reply to EVERY comment**
Within the first hour if possible.

**4. Post consistently**
Same time, same days. Train your audience.

Which one do you want to focus on first?`,
      
      `Quick engagement wins:

- Post when your audience is online (check your insights)
- Use the first comment strategically
- Create "saveable" content (tips, lists, frameworks)
- Engage with others BEFORE you post

The algorithm rewards accounts that keep people on the platform.`,
      
      `Engagement is a two-way street.

Spend 15 minutes before and after posting:
- Comment on 10 accounts in your niche
- Reply to stories
- Answer DMs

The more you give, the more you get back.`
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }
  
  // Branding responses
  if (message.includes("brand") || message.includes("identity") || message.includes("stand out")) {
    const responses = [
      `Building a strong brand:

**1. Pick 3 content pillars**
What topics will you always talk about?

**2. Define your tone**
Are you friendly? Bold? Educational? Funny?

**3. Visual consistency**
Same colors, fonts, and style across all posts.

**4. Your unique angle**
What makes YOUR perspective different?

What's your niche? I can help you narrow this down.`,
      
      `To stand out, you need a clear positioning.

Answer these:
- Who do you help?
- What problem do you solve?
- How are you different from others?

Once you nail this, everything else becomes easier.`,
      
      `Your brand is what people say about you when you're not in the room.

Focus on:
- Consistent messaging
- Recognizable visuals
- A clear promise to your audience

What does your audience currently know you for?`
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }
  
  // Default helpful responses
  const defaultResponses = [
    `Great question! Here's my take:

I'd need a bit more context to give you the best advice. Can you tell me:
- What's your niche/industry?
- What specific challenge are you facing?
- What have you already tried?

The more details, the better I can help!`,
    
    `I'm here to help with:

- Content ideas
- Hooks and captions
- Engagement strategies
- Branding advice
- Fixing/improving posts

What would you like to focus on?`,
    
    `Let me help you with that!

To give you the most useful advice, tell me:
1. What's your main goal right now?
2. What's getting in your way?

Then I can give you specific, actionable steps.`
  ]
  
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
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

    // Simulate AI thinking
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))

    const response = generateResponse(text)
    
    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: response
    }

    setMessages(prev => [...prev, assistantMessage])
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
