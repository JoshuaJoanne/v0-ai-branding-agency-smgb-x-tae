"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Zap, Copy, Check, Loader2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// Utility functions
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

// GENERATOR PURPOSE: Create scroll-stopping first lines
// CRITICAL: Never directly reuse the user's input - extract the IDEA and create NEW angles
// Must be short, punchy, and sound like real social content

// Generate hooks based on topic and goal - REINTERPRET the idea, don't copy it
function generateHooks(topic: string, goal: string): string[] {
  const hooks: string[] = []
  
  // STEP 1: Extract core concepts from the topic to inspire angles (not copy)
  // We use the topic to understand WHAT to write about, not HOW to write it
  
  // Stand-alone hooks that work for ANY topic - written like real creators
  // These hooks are complete thoughts that don't need the topic inserted
  
  // 1. Curiosity hooks - open loops that make people stop
  const curiosityHooks = [
    "Nobody is talking about this and it's wild",
    "I shouldn't be sharing this publicly",
    "This changes everything I thought I knew",
    "The thing I wish someone told me earlier",
    "I finally figured out what was missing",
    "This took me 2 years to understand",
    "There's something nobody shows you",
    "I can't unsee this pattern now",
    "What they don't teach you",
    "The part everyone skips over",
  ]
  
  // 2. Challenge/Question hooks - make people think
  const questionHooks = [
    "Why is no one talking about this?",
    "Am I the only one who sees this?",
    "Why does everyone overcomplicate this?",
    "What's actually stopping you?",
    "Can we be honest for a second?",
    "Is this even worth it anymore?",
    "Why does this feel so hard?",
    "Be honest - is this actually working?",
    "What if you're overthinking it?",
    "Are you doing this wrong too?",
  ]
  
  // 3. Story hooks - emotional connection
  const storyHooks = [
    "I was doing this completely wrong",
    "6 months ago I was clueless",
    "The moment everything clicked",
    "I almost gave up. Then this happened.",
    "My biggest failure taught me everything",
    "I spent a year going in circles",
    "This mistake cost me everything",
    "The breakthrough came out of nowhere",
    "I didn't believe it would work",
    "It started with a disaster",
  ]
  
  // 4. Bold/Controversial hooks - polarize and engage
  const boldHooks = [
    "Hot take: most advice is garbage",
    "Unpopular opinion incoming",
    "Stop doing this. Seriously.",
    "The lie everyone believes",
    "Gurus hate this truth",
    "Everything you've been told is wrong",
    "This isn't what you think it is",
    "The uncomfortable truth nobody shares",
    "You're not bad at this. You're just doing it wrong.",
    "Influencers don't want you to know this",
  ]
  
  // 5. Value/Result hooks - promise specific outcomes
  const valueHooks = [
    "This takes 60 seconds",
    "The only advice you actually need",
    "Finally simplified",
    "This saves hours",
    "Free tip that actually works",
    "For people who have no time",
    "The fastest way I've found",
    "Cheat code nobody talks about",
    "Simple fix that works every time",
    "Made ridiculously easy",
  ]
  
  // 6. Relatable hooks - shared experience connection
  const relatableHooks = [
    "POV: it finally makes sense",
    "Expectations vs reality",
    "Me explaining this to people who don't get it",
    "That feeling nobody warns you about",
    "When it hits different",
    "Things only we understand",
    "The struggle is too real",
    "You know you're obsessed when...",
    "It really said 'not today'",
    "My current era is unhinged",
  ]
  
  // Select hooks based on goal
  if (goal === "engagement") {
    hooks.push(...shuffleArray(questionHooks).slice(0, 2))
    hooks.push(...shuffleArray(relatableHooks).slice(0, 2))
    hooks.push(...shuffleArray(boldHooks).slice(0, 2))
    hooks.push(...shuffleArray(curiosityHooks).slice(0, 2))
    hooks.push(...shuffleArray(storyHooks).slice(0, 2))
  } else if (goal === "followers") {
    hooks.push(...shuffleArray(valueHooks).slice(0, 2))
    hooks.push(...shuffleArray(curiosityHooks).slice(0, 2))
    hooks.push(...shuffleArray(storyHooks).slice(0, 2))
    hooks.push(...shuffleArray(relatableHooks).slice(0, 2))
    hooks.push(...shuffleArray(boldHooks).slice(0, 2))
  } else if (goal === "sales") {
    hooks.push(...shuffleArray(valueHooks).slice(0, 2))
    hooks.push(...shuffleArray(storyHooks).slice(0, 2))
    hooks.push(...shuffleArray(boldHooks).slice(0, 2))
    hooks.push(...shuffleArray(curiosityHooks).slice(0, 2))
    hooks.push(...shuffleArray(questionHooks).slice(0, 2))
  } else if (goal === "saves") {
    hooks.push(...shuffleArray(valueHooks).slice(0, 3))
    hooks.push(...shuffleArray(curiosityHooks).slice(0, 2))
    hooks.push(...shuffleArray(storyHooks).slice(0, 2))
    hooks.push(...shuffleArray(questionHooks).slice(0, 2))
    hooks.push(shuffleArray(relatableHooks)[0])
  } else {
    // Default mix
    hooks.push(...shuffleArray(curiosityHooks).slice(0, 2))
    hooks.push(...shuffleArray(questionHooks).slice(0, 2))
    hooks.push(...shuffleArray(storyHooks).slice(0, 2))
    hooks.push(...shuffleArray(boldHooks).slice(0, 2))
    hooks.push(...shuffleArray(valueHooks).slice(0, 2))
  }
  
  return shuffleArray(hooks).slice(0, 10)
}

export default function HooksPage() {
  const [topic, setTopic] = useState("")
  const [goal, setGoal] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleGenerate = async () => {
    if (!topic) return
    setLoading(true)

    const selectedGoal = goal || "engagement"

    // Try AI generation first
    try {
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "hooks",
          data: { niche: topic, topic, platform: "TikTok/Instagram", tone: selectedGoal }
        })
      })
      
      if (response.ok) {
        const { result: aiResult } = await response.json()
        if (Array.isArray(aiResult)) {
          const hooksOutput = aiResult.map((h: { hook: string; style: string }, i: number) => 
            `${i + 1}. ${h.hook}`
          ).join("\n\n")

          const output = `10 HOOKS FOR: "${topic.toUpperCase()}"

Goal: ${selectedGoal.charAt(0).toUpperCase() + selectedGoal.slice(1)}


---


${hooksOutput}


---


QUICK TIP:

Pick the one that feels most natural to you.

The best hook is one you'd actually say - confidence shows.

Test 2-3 different styles and see what your audience responds to.`

          setResult(output)
          setLoading(false)
          return
        }
      }
    } catch (error) {
      console.error("AI generation failed, falling back to templates:", error)
    }

    // Fallback to template-based generation
    await new Promise((resolve) => setTimeout(resolve, 500))
    const hooks = generateHooks(topic, selectedGoal)

    // Format output - clean, scannable
    const hooksOutput = hooks.map((hook, i) => 
      `${i + 1}. ${hook}`
    ).join("\n\n")

    const result = `10 HOOKS FOR: "${topic.toUpperCase()}"

Goal: ${selectedGoal.charAt(0).toUpperCase() + selectedGoal.slice(1)}


---


${hooksOutput}


---


QUICK TIP:

Pick the one that feels most natural to you.

The best hook is one you'd actually say - confidence shows.

Test 2-3 different styles and see what your audience responds to.`

    setResult(result)
    setLoading(false)
  }

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Zap className="h-5 w-5 text-primary" />
            </div>
            Hook Generator
          </CardTitle>
          <CardDescription>
            Create scroll-stopping first lines - short, punchy, and different every time.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="topic">Topic *</Label>
                <Input
                  id="topic"
                  placeholder="e.g., personal branding, fitness, productivity"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal">Goal</Label>
                <Select onValueChange={setGoal}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="What do you want from this content?" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="engagement">More engagement (comments/shares)</SelectItem>
                    <SelectItem value="followers">Grow followers</SelectItem>
                    <SelectItem value="sales">Drive sales/conversions</SelectItem>
                    <SelectItem value="saves">Get saves/bookmarks</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={!topic || loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating Hooks...
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 h-4 w-4" />
                    Generate 10 Hooks
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Generated Hooks</Label>
                {result && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={copyToClipboard}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {copied ? (
                      <>
                        <Check className="mr-1 h-4 w-4" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="mr-1 h-4 w-4" />
                        Copy
                      </>
                    )}
                  </Button>
                )}
              </div>
              <Textarea
                readOnly
                value={result}
                placeholder="Your hooks will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
