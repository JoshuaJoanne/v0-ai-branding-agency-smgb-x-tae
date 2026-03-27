"use client"

// Content Ideas Generator - clean rebuild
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
import { Lightbulb, Copy, Check, Loader2 } from "lucide-react"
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

// GENERATOR PURPOSE: Give relevant, specific content ideas the user can actually post
// CRITICAL: Generate NEW angles and ideas - don't just insert the user's words into templates
// Ideas must feel actionable and inspire real content

// Generate ideas based on understanding the user's niche, not copying it
function generateIdeas(niche: string, goal: string): string[] {
  const nicheLower = niche.toLowerCase()
  
  // Determine niche type for relevant ideas
  const isCoaching = /coach|consult|mentor|help|teach|train/.test(nicheLower)
  const isCreator = /content|creator|influenc|social|media|youtube|tiktok/.test(nicheLower)
  const isHealth = /fitness|health|wellness|workout|nutrition|gym/.test(nicheLower)
  const isBusiness = /business|entrepreneur|startup|founder|marketing|sales/.test(nicheLower)
  const isCreative = /design|art|photo|creative|write|music/.test(nicheLower)
  
  let ideas: string[] = []
  
  // Generate category-specific ideas that DON'T copy the input
  if (isCoaching) {
    ideas = [
      "Client transformation story: before and after working together",
      "The mistake I see beginners make constantly",
      "A day in my life (the real version)",
      "The question I get asked most - and my honest answer",
      "Why I started doing this in the first place",
      "The myth that keeps people stuck",
      "What clients don't expect from working with me",
      "A quick win you can implement today",
      "The mindset shift that changes everything",
      "Lessons from my first 100 conversations",
      "Red flags to watch out for",
      "What makes my approach different",
      "Behind the scenes of how I work",
      "Advice I wish I got earlier",
      "The truth about results (honest take)",
    ]
  } else if (isHealth) {
    ideas = [
      "My actual routine (not the idealized version)",
      "A mistake I made for years before figuring it out",
      "Simple hack that made a real difference",
      "Expectations vs my actual reality",
      "What I eat in a day (realistic edition)",
      "A myth that needs to die",
      "My non-negotiables and why",
      "What 30/60/90 days of progress actually looks like",
      "The advice that finally clicked for me",
      "How to do this on a budget",
      "Struggles I still deal with (honest)",
      "Motivation vs discipline: real talk",
      "Equipment/tools I actually use",
      "Where I'd start if I was a beginner again",
      "The routine I kept vs what I dropped",
    ]
  } else if (isBusiness) {
    ideas = [
      "A lesson that cost me time and money to learn",
      "How I actually got my first results",
      "Tools I use daily (honest review)",
      "The strategy everyone overcomplicates",
      "Numbers I don't usually share",
      "What I'd do differently if starting today",
      "A trend that's actually working right now",
      "Behind the scenes of my process",
      "The mistake I see people make constantly",
      "Advice I ignored (and shouldn't have)",
      "My failures and what I learned",
      "An investment that paid off (and one that didn't)",
      "Unpopular opinion I stand by",
      "Metrics I actually track",
      "The boring truth nobody wants to hear",
    ]
  } else if (isCreative) {
    ideas = [
      "My creative process (real, not curated)",
      "A project: from idea to finished piece",
      "Tools/equipment I use (honest take)",
      "Where I actually find inspiration",
      "Work I'm proud of and why",
      "The skill that took longest to develop",
      "Feedback that changed my approach",
      "A day in my creative life",
      "My early work vs now comparison",
      "A rule I always break",
      "How I deal with creative block",
      "How I price my work (honest version)",
      "Client work vs personal projects",
      "Advice that actually helped me improve",
      "Mistakes from my early days",
    ]
  } else {
    // General ideas that work for any niche
    ideas = [
      "The journey I don't usually share",
      "Why I got into this in the first place",
      "A lesson that changed my perspective",
      "A day in my life",
      "A myth that needs to be addressed",
      "My honest mistakes (and what I learned)",
      "Advice I'd give someone starting out",
      "The truth nobody talks about",
      "What this has taught me about life",
      "Tools and resources I actually recommend",
      "Behind the scenes of my work",
      "Expectations vs my reality",
      "The hardest part for me",
      "Progress update: where I started vs now",
      "An unpopular opinion I have",
    ]
  }
  
  // Adjust ideas based on goal - add goal-specific angles
  if (goal === "grow followers") {
    ideas = [
      ...shuffleArray(ideas).slice(0, 6),
      "Starter pack (relatable content)",
      "Things only we understand",
      "POV: You're deep in this world",
      "Expectations vs reality (funny take)",
    ]
  } else if (goal === "drive sales") {
    ideas = [
      ...shuffleArray(ideas).slice(0, 6),
      "Results from applying my approach",
      "What working with me looks like",
      "A success story (client or personal)",
      "Why my method works differently",
    ]
  } else if (goal === "build authority") {
    ideas = [
      ...shuffleArray(ideas).slice(0, 6),
      "Trend breakdown: my analysis",
      "A controversial take I stand by",
      "My prediction for the future",
      "Deep dive on a topic most get wrong",
    ]
  } else if (goal === "increase engagement") {
    ideas = [
      ...shuffleArray(ideas).slice(0, 6),
      "Hot takes - agree or disagree?",
      "This or that edition",
      "Questions you've been afraid to ask",
      "Roast my approach (interactive)",
    ]
  }
  
  return shuffleArray(ideas).slice(0, 10)
}

export default function ContentIdeasPage() {
  const [niche, setNiche] = useState("")
  const [goal, setGoal] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleGenerate = async () => {
    if (!niche) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const selectedGoal = goal || "grow followers"
    const ideas = generateIdeas(niche, selectedGoal)

    // Format output - clean and actionable
    const ideasOutput = ideas.map((idea, i) => 
      `${i + 1}. ${idea}`
    ).join("\n\n")

    const result = `10 CONTENT IDEAS FOR: "${niche.toUpperCase()}"

Goal: ${selectedGoal.charAt(0).toUpperCase() + selectedGoal.slice(1)}


---


${ideasOutput}


---


NEXT STEP:

Pick the idea that excites you most.

Not the one you think will perform best - the one you actually want to create.

Excitement shows. Create it today.`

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
              <Lightbulb className="h-5 w-5 text-primary" />
            </div>
            Content Ideas Generator
          </CardTitle>
          <CardDescription>
            Get 10 specific, actionable content ideas tailored to your niche and goals.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="niche">Your Niche *</Label>
                <Input
                  id="niche"
                  placeholder="e.g., fitness coaching, social media marketing"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal">Primary Goal</Label>
                <Select onValueChange={setGoal}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="What do you want from this content?" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="grow followers">Grow followers</SelectItem>
                    <SelectItem value="drive sales">Drive sales</SelectItem>
                    <SelectItem value="build authority">Build authority</SelectItem>
                    <SelectItem value="increase engagement">Increase engagement</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={!niche || loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating Ideas...
                  </>
                ) : (
                  <>
                    <Lightbulb className="mr-2 h-4 w-4" />
                    Generate 10 Ideas
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Generated Ideas</Label>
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
                placeholder="Your content ideas will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
