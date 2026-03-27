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
// Ideas must match niche + goal, not be vague, and feel actionable
// THINKING PROCESS: What would THIS specific person in THIS niche need to post TODAY?

// Generate ideas based on ALL inputs together - think strategically
function generateIdeas(niche: string, goal: string): string[] {
  const nicheLower = niche.toLowerCase()
  
  // Extract specific keywords from niche for personalization
  const nicheWords = niche.split(/[\s,]+/).filter(w => w.length > 3)
  
  // Determine niche type for relevant ideas
  const isCoaching = /coach|consult|mentor|help|teach|train/.test(nicheLower)
  const isCreator = /content|creator|influenc|social|media|youtube|tiktok/.test(nicheLower)
  const isHealth = /fitness|health|wellness|workout|nutrition|gym/.test(nicheLower)
  const isBusiness = /business|entrepreneur|startup|founder|marketing|sales/.test(nicheLower)
  const isCreative = /design|art|photo|creative|write|music/.test(nicheLower)
  
  let ideas: string[] = []
  
  // Generate niche-specific ideas
  if (isCoaching) {
    ideas = [
      `Client transformation: Before/after story from working with you on ${niche}`,
      `Common ${niche} mistake + how you help clients avoid it`,
      `Day in your life as a ${niche} professional`,
      `The #1 question you get asked about ${niche} (and the real answer)`,
      `Why you started helping people with ${niche}`,
      `${niche} myth that's keeping people stuck`,
      `What clients don't expect when working with a ${niche} expert`,
      `Quick ${niche} win anyone can implement today`,
      `The mindset shift that changes everything in ${niche}`,
      `Lessons learned from 100+ ${niche} conversations`,
      `${niche} red flags to watch out for`,
      `What makes your ${niche} approach different`,
      `Behind the scenes of creating your ${niche} framework`,
      `${niche} advice you wish you got earlier`,
      `The truth about results in ${niche} (honest take)`,
    ]
  } else if (isHealth) {
    ideas = [
      `My actual ${niche} routine (not the idealized version)`,
      `${niche} mistake I made for years before figuring it out`,
      `Simple ${niche} hack that made a real difference`,
      `${niche} expectations vs my actual reality`,
      `What I eat in a day (realistic ${niche} edition)`,
      `${niche} myth that needs to die`,
      `My ${niche} non-negotiables (and why)`,
      `${niche} progress: What 30/60/90 days actually looks like`,
      `The ${niche} advice that actually clicked for me`,
      `${niche} on a budget: What actually works`,
      `Honest ${niche} struggles I still deal with`,
      `${niche} motivation vs discipline (real talk)`,
      `Equipment/tools I actually use for ${niche}`,
      `${niche} for beginners: Where I'd start over`,
      `The ${niche} routine I kept vs what I dropped`,
    ]
  } else if (isBusiness) {
    ideas = [
      `${niche} lesson that cost me time/money to learn`,
      `How I actually got my first ${niche} results`,
      `${niche} tools I use daily (honest review)`,
      `The ${niche} strategy everyone overcomplicates`,
      `${niche} numbers I don't usually share`,
      `What I'd do differently starting ${niche} today`,
      `${niche} trend that's actually working right now`,
      `Behind the scenes of my ${niche} process`,
      `${niche} mistake I see people make constantly`,
      `The ${niche} advice I ignored (and shouldn't have)`,
      `My ${niche} failures and what I learned`,
      `${niche} investment that paid off (and one that didn't)`,
      `Unpopular ${niche} opinion I stand by`,
      `${niche} metrics I actually track`,
      `The boring ${niche} truth nobody wants to hear`,
    ]
  } else if (isCreative) {
    ideas = [
      `My ${niche} creative process (real, not curated)`,
      `${niche} project: From idea to finished piece`,
      `Tools/equipment I use for ${niche} (honest take)`,
      `${niche} inspiration: Where I actually find it`,
      `${niche} work I'm proud of (and why)`,
      `The ${niche} skill that took longest to develop`,
      `${niche} feedback that changed my approach`,
      `Day in my life as a ${niche} creative`,
      `${niche} comparison: My early work vs now`,
      `The ${niche} rule I always break`,
      `${niche} creative block: How I deal with it`,
      `Pricing my ${niche} work (the honest version)`,
      `${niche} client work vs personal projects`,
      `The ${niche} advice that actually helped me improve`,
      `${niche} mistakes in my early portfolio`,
    ]
  } else {
    // General ideas that work for any niche
    ideas = [
      `The ${niche} journey I don't usually share`,
      `Why I got into ${niche} in the first place`,
      `${niche} lesson that changed my perspective`,
      `Day in my life doing ${niche}`,
      `${niche} myth that needs to be addressed`,
      `My honest ${niche} mistakes (and what I learned)`,
      `${niche} advice I'd give to someone starting out`,
      `The ${niche} truth nobody talks about`,
      `What ${niche} has taught me about life`,
      `${niche} tools/resources I actually recommend`,
      `Behind the scenes of my ${niche} work`,
      `${niche} expectations vs my reality`,
      `The hardest part of ${niche} for me`,
      `${niche} progress: Where I started vs now`,
      `Unpopular ${niche} opinion I have`,
    ]
  }
  
  // Adjust ideas based on goal
  if (goal === "grow followers") {
    // Add more shareable, broad-appeal ideas
    ideas = [
      ...shuffleArray(ideas).slice(0, 6),
      `${niche} starter pack (relatable)`,
      `Things ${niche} people understand`,
      `POV: You're obsessed with ${niche}`,
      `${niche} expectations vs reality (funny take)`,
    ]
  } else if (goal === "drive sales") {
    // Add more trust-building, transformation ideas
    ideas = [
      ...shuffleArray(ideas).slice(0, 6),
      `Results from applying my ${niche} approach`,
      `What working with me on ${niche} looks like`,
      `${niche} success story (client/personal)`,
      `Why my ${niche} method works differently`,
    ]
  } else if (goal === "build authority") {
    // Add more expertise-demonstrating ideas
    ideas = [
      ...shuffleArray(ideas).slice(0, 6),
      `${niche} trend breakdown (my analysis)`,
      `Controversial ${niche} take I stand by`,
      `${niche} prediction for the future`,
      `Deep dive: ${niche} topic most get wrong`,
    ]
  } else if (goal === "increase engagement") {
    // Add more interactive, question-based ideas
    ideas = [
      ...shuffleArray(ideas).slice(0, 6),
      `${niche} hot takes - agree or disagree?`,
      `This or that: ${niche} edition`,
      `${niche} questions you've been afraid to ask`,
      `Roast my ${niche} approach (interactive)`,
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
