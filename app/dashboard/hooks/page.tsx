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
// Must be short, punchy, match goal, and feel like a real person wrote it
// THINKING PROCESS: What would actually make someone stop scrolling for THIS topic?

// Generate hooks based on topic and goal - all different styles, no repetition
function generateHooks(topic: string, goal: string): string[] {
  const hooks: string[] = []
  const topicLower = topic.toLowerCase()
  
  // Analyze topic to make hooks more specific
  const isSkill = /learn|master|improve|get better|skill/.test(topicLower)
  const isPain = /struggle|problem|issue|fail|stuck|hard/.test(topicLower)
  const isGoal = /grow|build|make|create|start|launch/.test(topicLower)
  
  // Different hook categories - each fundamentally different approach
  // More variations = less repetition
  
  // 1. Curiosity hooks - create open loops
  const curiosityHooks = [
    `Nobody is talking about this ${topic} secret...`,
    `What if everything you know about ${topic} is wrong?`,
    `The ${topic} truth they don't want you to know`,
    `I discovered something about ${topic} that changes everything`,
    `There's a hidden side to ${topic} no one shows`,
    `The ${topic} thing I shouldn't be sharing publicly`,
    `This ${topic} insight took me 2 years to figure out`,
    `I finally cracked the code on ${topic}`,
    `The ${topic} pattern I can't unsee now`,
    `What nobody tells beginners about ${topic}`,
  ]
  
  // 2. Challenge/Question hooks - provoke thought
  const questionHooks = [
    `Why is no one talking about this ${topic} problem?`,
    `Am I the only one who struggles with ${topic}?`,
    `Why do most people fail at ${topic}?`,
    `What's actually stopping you with ${topic}?`,
    `Can we be honest about ${topic} for a second?`,
    `Is ${topic} actually worth it?`,
    `What's the real reason ${topic} isn't working for you?`,
    `Why does ${topic} feel so hard right now?`,
    `Be honest - are you doing ${topic} wrong?`,
    `What if you've been overthinking ${topic}?`,
  ]
  
  // 3. Story hooks - create emotional connection
  const storyHooks = [
    `I was completely wrong about ${topic}`,
    `6 months ago I knew nothing about ${topic}`,
    `The moment ${topic} finally clicked for me`,
    `I almost gave up on ${topic}. Then this happened.`,
    `My biggest ${topic} failure taught me everything`,
    `I spent a year doing ${topic} wrong`,
    `This one ${topic} mistake cost me everything`,
    `The ${topic} breakthrough came when I least expected it`,
    `I didn't believe ${topic} would work. Then...`,
    `My ${topic} journey started with a disaster`,
  ]
  
  // 4. Bold/Controversial hooks - polarize and engage
  const boldHooks = [
    `Hot take: Most ${topic} advice is garbage`,
    `Unpopular opinion about ${topic}`,
    `Stop doing this with ${topic}. Seriously.`,
    `The ${topic} lie everyone believes`,
    `${topic} gurus hate this truth`,
    `Everything you've been told about ${topic} is wrong`,
    `${topic} isn't what you think it is`,
    `The uncomfortable truth about ${topic}`,
    `You're not bad at ${topic}. You're just doing it wrong.`,
    `${topic} influencers don't want you to know this`,
  ]
  
  // 5. Value/Result hooks - promise specific outcomes
  const valueHooks = [
    `${topic} in 60 seconds`,
    `The only ${topic} advice you need`,
    `${topic} simplified. Finally.`,
    `This ${topic} hack saves hours`,
    `Free ${topic} tip that actually works`,
    `${topic} for people who have no time`,
    `The fastest way to improve at ${topic}`,
    `${topic} cheat code nobody talks about`,
    `Simple ${topic} fix that works every time`,
    `${topic} made ridiculously easy`,
  ]
  
  // 6. Relatable hooks - create connection through shared experience
  const relatableHooks = [
    `POV: You finally understand ${topic}`,
    `${topic} expectations vs reality`,
    `Me explaining ${topic} to people who don't get it`,
    `That ${topic} feeling nobody warns you about`,
    `When ${topic} hits different`,
    `Things ${topic} people understand`,
    `The ${topic} struggle is too real`,
    `You know you're obsessed with ${topic} when...`,
    `${topic} really said "not today"`,
    `My ${topic} era is unhinged`,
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

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const selectedGoal = goal || "engagement"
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
