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

const randomItem = <T,>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)]
}

const pickRandom = <T,>(array: T[], count: number): T[] => {
  return shuffleArray(array).slice(0, count)
}

// Strategic thinking function
function analyzeContentStrategy(niche: string, goal: string, style: string, tone: string) {
  const nicheLower = niche.toLowerCase()
  
  // Determine niche characteristics
  const isHighTicket = /coach|consult|agency|b2b|business|enterprise|service/.test(nicheLower)
  const isPersonalBrand = /personal|creator|influenc|content|social/.test(nicheLower)
  const isProduct = /product|ecommerce|shop|store|sell|physical/.test(nicheLower)
  const isEducation = /teach|course|train|educat|learn|tutor/.test(nicheLower)
  
  // Strategic insights based on goal
  let goalStrategy = ""
  let contentPillars: string[] = []
  let contentMix = { educational: 30, entertaining: 20, inspirational: 20, promotional: 10, behindScenes: 20 }
  
  if (goal === "grow followers") {
    goalStrategy = "Focus on broad, shareable content that appeals beyond your current audience. Relatable content and hot takes perform best for discovery."
    contentPillars = ["Relatable struggles", "Industry hot takes", "Quick wins anyone can use", "Behind-the-scenes authenticity"]
    contentMix = { educational: 25, entertaining: 35, inspirational: 20, promotional: 5, behindScenes: 15 }
  } else if (goal === "drive sales") {
    goalStrategy = "Prioritize content that builds trust and addresses objections. Every piece should subtly move people closer to buying."
    contentPillars = ["Transformation stories", "Social proof", "Common mistakes (that your solution fixes)", "Day-in-life with your product"]
    contentMix = { educational: 30, entertaining: 10, inspirational: 15, promotional: 25, behindScenes: 20 }
  } else if (goal === "build authority") {
    goalStrategy = "Lead with unique insights and contrarian perspectives. Teach what others won't. Be the source, not the echo."
    contentPillars = ["Deep expertise", "Industry predictions", "Myth-busting", "Original frameworks"]
    contentMix = { educational: 45, entertaining: 10, inspirational: 15, promotional: 10, behindScenes: 20 }
  } else if (goal === "increase engagement") {
    goalStrategy = "Create content that demands a response. Questions, polls, controversial takes, and 'this or that' formats drive comments."
    contentPillars = ["Opinion-based content", "This vs that", "Unpopular opinions", "Story-driven posts"]
    contentMix = { educational: 20, entertaining: 30, inspirational: 20, promotional: 5, behindScenes: 25 }
  } else if (goal === "generate leads") {
    goalStrategy = "Create content that qualifies your audience. Show enough value to attract ideal clients, but leave them wanting the full solution."
    contentPillars = ["Problem awareness", "Partial solutions", "Client results", "Method teasers"]
    contentMix = { educational: 40, entertaining: 10, inspirational: 15, promotional: 20, behindScenes: 15 }
  }
  
  // Tone-specific advice
  let toneAdvice = ""
  if (tone === "Professional") {
    toneAdvice = "Keep it polished but still human. Share insights with confidence. Avoid trying too hard to be relatable."
  } else if (tone === "Casual & friendly") {
    toneAdvice = "Write like you're texting a friend who asked for advice. Use contractions, imperfect grammar is okay."
  } else if (tone === "Bold & confident") {
    toneAdvice = "Make strong claims. Use short sentences. Don't hedge. Say what everyone's thinking but won't say."
  } else if (tone === "Empathetic") {
    toneAdvice = "Lead with understanding. Acknowledge the struggle before offering solutions. Validation before education."
  } else if (tone === "Humorous") {
    toneAdvice = "Don't force jokes. Find the absurdity in relatable situations. Self-deprecation works if it's genuine."
  }
  
  return {
    goalStrategy,
    contentPillars,
    contentMix,
    toneAdvice,
    nicheType: isHighTicket ? "High-Ticket Service" : isPersonalBrand ? "Personal Brand" : isProduct ? "Product-Based" : isEducation ? "Education" : "General"
  }
}

export default function ContentIdeasPage() {
  const [niche, setNiche] = useState("")
  const [goal, setGoal] = useState("")
  const [style, setStyle] = useState("")
  const [tone, setTone] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateIdeas = async () => {
    if (!niche) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const strategy = analyzeContentStrategy(niche, goal, style, tone)

    // Generate contextually relevant ideas based on all inputs
    const generateIdea = (type: string, index: number) => {
      const formats = ["Reel/TikTok", "Carousel", "Static post", "Story series", "Live", "Video"]
      
      const ideaTemplates: Record<string, string[]> = {
        educational: [
          `The ${niche} mistake that's quietly killing your results (and the simple fix)`,
          `${niche} 101: The foundation most people skip`,
          `How to actually get results with ${niche} (not the overcomplicated version)`,
          `The ${niche} framework I use every single day`,
          `3 ${niche} myths that are keeping you stuck`,
          `What I'd do differently if I was starting ${niche} today`,
          `The ${niche} basics nobody makes sexy (but actually work)`,
          `${niche} simplified: Everything you need, nothing you don't`,
          `Why 90% of ${niche} advice doesn't work (and what to do instead)`,
          `The one ${niche} skill that changes everything`,
        ],
        entertaining: [
          `POV: You finally understand ${niche}`,
          `Things ${niche} people are tired of hearing`,
          `${niche} expectations vs the actual reality`,
          `Day in my life as a ${niche} person (unfiltered)`,
          `Rating ${niche} advice I found online`,
          `${niche} bingo - how many can you check?`,
          `If ${niche} was a relationship...`,
          `The ${niche} struggle nobody warns you about`,
          `Me explaining ${niche} to people who don't get it`,
          `${niche} red flags vs green flags`,
        ],
        inspirational: [
          `My ${niche} journey: From complete beginner to where I am now`,
          `The ${niche} lesson that changed my perspective forever`,
          `Why I refused to give up on ${niche} (and what kept me going)`,
          `What ${niche} taught me that I didn't expect`,
          `The moment I knew ${niche} was going to work`,
          `To everyone struggling with ${niche} right now...`,
          `The ${niche} failure that became my biggest breakthrough`,
          `6 months of ${niche}: The honest truth`,
          `Signs you're meant for ${niche} (even if you doubt yourself)`,
          `The ${niche} mindset shift that changed everything`,
        ],
        behindScenes: [
          `What my ${niche} process actually looks like (unedited)`,
          `A real day in my ${niche} life (no filters)`,
          `My ${niche} workspace/setup tour`,
          `The ${niche} work you never see behind the posts`,
          `How I actually organize my ${niche} work`,
          `Real talk: The hard parts of ${niche} nobody shows`,
          `My ${niche} monthly reset routine`,
          `What I spend on ${niche} (transparent breakdown)`,
          `The ${niche} tools I actually use daily`,
          `${niche} prep work that makes everything else easier`,
        ],
        controversial: [
          `Unpopular ${niche} opinion that needs to be said`,
          `Why most ${niche} advice is actually wrong`,
          `The ${niche} truth nobody wants to hear`,
          `Stop doing this in ${niche} (it's not working)`,
          `${niche} hot takes that might get me cancelled`,
          `Why I disagree with popular ${niche} advice`,
          `The ${niche} industry is broken. Here's why.`,
          `Overrated ${niche} things (sorry not sorry)`,
          `The ${niche} lie we all pretend is true`,
          `${niche} gatekeeping needs to stop`,
        ],
      }
      
      const ideas = ideaTemplates[type] || ideaTemplates.educational
      const idea = ideas[index % ideas.length]
      const format = randomItem(formats)
      
      return { idea, format, type }
    }

    // Generate ideas based on content mix
    const ideas: Array<{idea: string, format: string, type: string}> = []
    const types = ["educational", "entertaining", "inspirational", "behindScenes", "controversial"]
    
    // Ensure variety while respecting content mix
    types.forEach(type => {
      const count = type === "educational" ? 3 : type === "entertaining" ? 2 : type === "inspirational" ? 2 : type === "behindScenes" ? 2 : 1
      for (let i = 0; i < count; i++) {
        ideas.push(generateIdea(type, Math.floor(Math.random() * 10)))
      }
    })
    
    const shuffledIdeas = shuffleArray(ideas).slice(0, 10)

    // Build strategic output
    const ideasOutput = shuffledIdeas.map((item, i) => {
      const typeEmoji: Record<string, string> = {
        educational: "📚",
        entertaining: "🎬",
        inspirational: "✨",
        behindScenes: "🎥",
        controversial: "🔥"
      }
      return `${i + 1}. ${item.idea}\n\n   Format: ${item.format}\n   Type: ${typeEmoji[item.type]} ${item.type.charAt(0).toUpperCase() + item.type.slice(1)}`
    }).join("\n\n\n")

    const result = `STRATEGIC CONTENT PLAN FOR: "${niche.toUpperCase()}"


ASSISTANT ANALYSIS:

${strategy.goalStrategy || "Focus on creating consistent value that builds trust over time. Mix educational content with authentic behind-the-scenes."}

${strategy.toneAdvice ? `\nTone Guidance: ${strategy.toneAdvice}` : ""}


---


RECOMMENDED CONTENT PILLARS:

${strategy.contentPillars.length > 0 ? strategy.contentPillars.map((p, i) => `${i + 1}. ${p}`).join("\n") : "1. Educational value\n2. Personal stories\n3. Industry insights\n4. Behind-the-scenes"}


---


YOUR 10 CONTENT IDEAS:

${ideasOutput}


---


STRATEGIC RECOMMENDATION:

For your goal of "${goal || "growing your presence"}", I'd prioritize ideas #1, #4, and #7. These align best with what drives ${goal === "drive sales" ? "conversions" : goal === "grow followers" ? "discovery" : goal === "build authority" ? "credibility" : goal === "increase engagement" ? "comments and shares" : goal === "generate leads" ? "qualified interest" : "results"}.

Content Mix for ${goal || "general growth"}:
• Educational: ${strategy.contentMix.educational}%
• Entertaining: ${strategy.contentMix.entertaining}%
• Inspirational: ${strategy.contentMix.inspirational}%
• Behind-the-scenes: ${strategy.contentMix.behindScenes}%
• Promotional: ${strategy.contentMix.promotional}%


---


QUICK ACTION:

Pick the idea that excites you most - not the one you think will perform best. Excitement shows on camera.

Create it today. Posted beats perfect.`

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
            Generate 10 strategic content ideas tailored to your goals.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="niche">Your Niche / Industry *</Label>
                <Input
                  id="niche"
                  placeholder="e.g., fitness coaching, SaaS, fashion"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal">Primary Goal</Label>
                <Select onValueChange={setGoal}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="What's your main objective?" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="grow followers">Grow followers</SelectItem>
                    <SelectItem value="drive sales">Drive sales</SelectItem>
                    <SelectItem value="build authority">Build authority</SelectItem>
                    <SelectItem value="increase engagement">Increase engagement</SelectItem>
                    <SelectItem value="generate leads">Generate leads</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="style">Content Style</Label>
                <Select onValueChange={setStyle}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose style preference" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Educational">Educational</SelectItem>
                    <SelectItem value="Entertaining">Entertaining</SelectItem>
                    <SelectItem value="Inspirational">Inspirational</SelectItem>
                    <SelectItem value="Behind-the-scenes">Behind-the-scenes</SelectItem>
                    <SelectItem value="Controversial">Controversial</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tone">Tone</Label>
                <Select onValueChange={setTone}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="How should it sound?" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Professional">Professional</SelectItem>
                    <SelectItem value="Casual & friendly">Casual & friendly</SelectItem>
                    <SelectItem value="Bold & confident">Bold & confident</SelectItem>
                    <SelectItem value="Empathetic">Empathetic</SelectItem>
                    <SelectItem value="Humorous">Humorous</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={generateIdeas}
                disabled={!niche || loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing & Generating...
                  </>
                ) : (
                  <>
                    <Lightbulb className="mr-2 h-4 w-4" />
                    Generate Strategic Ideas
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
                placeholder="Your strategic content ideas will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
