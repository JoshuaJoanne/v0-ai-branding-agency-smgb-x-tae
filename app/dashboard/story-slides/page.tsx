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
import { Layers, Copy, Check, Loader2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// Utility functions
const randomItem = <T,>(array: T[]): T => array[Math.floor(Math.random() * array.length)]

// GENERATOR PURPOSE: Create Instagram story sequences that convert
// Each slide must have a purpose, must flow naturally
// Output: 3-5 slides - Hook → Context → Value → Action

// Generate story slides based on topic and goal
function generateSlides(topic: string, goal: string): string {
  const selectedGoal = goal || "Engagement"
  
  // Slide structure: Hook → Problem/Context → Value → CTA
  const hook = generateHookSlide(topic)
  const context = generateContextSlide(topic)
  const value = generateValueSlide(topic)
  const cta = generateCTASlide(topic, selectedGoal)
  
  return `STORY SLIDES: ${topic.toUpperCase()}
Goal: ${selectedGoal}


---


SLIDE 1: THE HOOK

"${hook.text}"

Design: ${hook.design}


---


SLIDE 2: THE CONTEXT

"${context.text}"

Design: ${context.design}


---


SLIDE 3: THE VALUE

"${value.text}"

Design: ${value.design}


---


SLIDE 4: THE ACTION

"${cta.text}"

Design: ${cta.design}


---


FLOW:

Hook (stop the scroll) → Context (why it matters) → Value (the insight) → Action (what to do)

Each slide should take 3-5 seconds to read. If it takes longer, simplify it.`
}

function generateHookSlide(topic: string): { text: string; design: string } {
  const hooks = [
    { text: `Stop scrolling if you need help with ${topic}...`, design: "Bold text, high contrast, pattern interrupt" },
    { text: `The ${topic} mistake I see everyone making...`, design: "Simple text overlay, curiosity-driven" },
    { text: `Wait - are you doing ${topic} like this?`, design: "Direct eye contact or pointing, casual feel" },
    { text: `This ${topic} tip changed everything for me...`, design: "Personal, warm background, storytelling setup" },
    { text: `Nobody talks about this ${topic} problem...`, design: "Mysterious, intriguing, knowledge-sharing vibe" },
  ]
  return randomItem(hooks)
}

function generateContextSlide(topic: string): { text: string; design: string } {
  const contexts = [
    { text: `Most people struggle with ${topic} because they overcomplicate it.`, design: "Relatable, empathetic text" },
    { text: `I used to do this wrong too until I figured out one thing...`, design: "Personal, vulnerable setup" },
    { text: `The old way vs the new way of approaching ${topic}...`, design: "Split comparison visual" },
    { text: `Here's what no one tells you about ${topic}...`, design: "Insider knowledge positioning" },
    { text: `Sound familiar? You're not alone.`, design: "Community, validation, simple text" },
  ]
  return randomItem(contexts)
}

function generateValueSlide(topic: string): { text: string; design: string } {
  const values = [
    { text: `The simple fix: Focus on one thing at a time.`, design: "Clear, actionable, minimal text" },
    { text: `Here's what actually works: Consistency over complexity.`, design: "Framework or single insight" },
    { text: `Try this instead: Start before you're ready.`, design: "Encouraging, actionable advice" },
    { text: `The shift that changed everything: Stop overthinking, start doing.`, design: "Mindset reframe" },
    { text: `Simple but powerful: Small steps, big results.`, design: "Clean, memorable takeaway" },
  ]
  return randomItem(values)
}

function generateCTASlide(topic: string, goal: string): { text: string; design: string } {
  const ctas: Record<string, { text: string; design: string }[]> = {
    DMs: [
      { text: `DM me "START" and I'll send you more.`, design: "Clear CTA, action-oriented" },
      { text: `Reply to this story if you want the full breakdown.`, design: "Conversational, low friction" },
      { text: `Questions? Drop them in my DMs.`, design: "Open, approachable" },
    ],
    Sales: [
      { text: `Link in bio to get started.`, design: "Clear, direct, urgency optional" },
      { text: `Tap the link to learn more.`, design: "Simple instruction" },
      { text: `Ready? Link in bio.`, design: "Minimal, confident" },
    ],
    Followers: [
      { text: `Follow for more ${topic} content like this.`, design: "Value promise, follow CTA" },
      { text: `More coming tomorrow. Hit follow to not miss it.`, design: "Anticipation + follow" },
      { text: `New here? Follow along.`, design: "Welcoming, inclusive" },
    ],
    Engagement: [
      { text: `Save this for later.`, design: "Utility-driven" },
      { text: `Share this with someone who needs it.`, design: "Community, sharing" },
      { text: `Double tap if this helped.`, design: "Simple engagement" },
    ],
    Saves: [
      { text: `Screenshot this. You'll need it.`, design: "Urgency, value" },
      { text: `Save this for when you need a reminder.`, design: "Future value positioning" },
      { text: `Bookmark this one.`, design: "Simple, direct" },
    ],
  }
  
  const goalCTAs = ctas[goal] || ctas.Engagement
  return randomItem(goalCTAs)
}

export default function StorySlidesPage() {
  const [topic, setTopic] = useState("")
  const [goal, setGoal] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleGenerate = async () => {
    if (!topic) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const slides = generateSlides(topic, goal)
    setResult(slides)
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
              <Layers className="h-5 w-5 text-primary" />
            </div>
            Story Slides Generator
          </CardTitle>
          <CardDescription>
            Create Instagram story sequences: Hook → Context → Value → Action
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="topic">Story Topic *</Label>
                <Input
                  id="topic"
                  placeholder="e.g., Productivity tips, Product launch"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal">Story Goal</Label>
                <Select onValueChange={setGoal}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="What do you want from this?" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="DMs">Drive DMs</SelectItem>
                    <SelectItem value="Sales">Drive sales</SelectItem>
                    <SelectItem value="Followers">Grow followers</SelectItem>
                    <SelectItem value="Engagement">Boost engagement</SelectItem>
                    <SelectItem value="Saves">Get saves</SelectItem>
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
                    Generating Slides...
                  </>
                ) : (
                  <>
                    <Layers className="mr-2 h-4 w-4" />
                    Generate Story Slides
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Generated Slides</Label>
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
                placeholder="Your story slides will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
