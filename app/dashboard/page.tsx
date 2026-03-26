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

// Utility functions for randomization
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

    // Content idea templates by style
    const ideaTemplates = {
      Educational: [
        { title: `The ${niche} mistake that's costing you [money/time/results]`, format: "Carousel or Reel", description: "Expose a common misconception with the fix" },
        { title: `${niche} 101: Everything you need to know`, format: "Long-form carousel (10 slides)", description: "Complete beginner's guide" },
        { title: `How to ${randomItem(["master", "understand", "finally get"])} ${niche} in ${randomItem(["5 steps", "one week", "30 days"])}`, format: "Step-by-step video", description: "Clear, actionable framework" },
        { title: `The ${niche} framework I wish I knew ${randomItem(["5 years ago", "when I started", "sooner"])}`, format: "Talking head video", description: "Share your proven system" },
        { title: `${randomItem(["3", "5", "7"])} ${niche} myths debunked`, format: "Carousel", description: "Myth vs. Reality format" },
        { title: `${niche} terms explained (save this)`, format: "Carousel or Infographic", description: "Glossary-style breakdown" },
        { title: `The science behind ${niche}`, format: "Educational video", description: "Research-backed insights" },
        { title: `Common ${niche} questions answered`, format: "Q&A video", description: "FAQ content that ranks" },
        { title: `${niche} tools I use daily`, format: "Quick tips video", description: "Practical recommendations" },
        { title: `The ${niche} checklist you need`, format: "Carousel", description: "Actionable checklist format" },
        { title: `How ${niche} actually works`, format: "Explainer video", description: "Behind-the-scenes breakdown" },
        { title: `${niche} dos and don'ts`, format: "Split comparison", description: "What to do vs. avoid" },
      ],
      Entertaining: [
        { title: `POV: You finally understand ${niche}`, format: "Trending audio Reel", description: "Relatable moment content" },
        { title: `Things ${niche} people never say`, format: "Comedy sketch", description: "Industry humor" },
        { title: `${niche} expectations vs reality`, format: "Split-screen comparison", description: "The funny truth" },
        { title: `When someone asks about ${niche}...`, format: "Reaction video", description: "Relatable response content" },
        { title: `${niche} in ${randomItem(["60 seconds", "under a minute", "one breath"])}`, format: "Fast-paced Reel", description: "Challenge yourself" },
        { title: `Rating ${niche} advice I found online`, format: "Review/reaction", description: "Commentary content" },
        { title: `Day in the life: ${niche} edition`, format: "Vlog style", description: "Behind the scenes reality" },
        { title: `${niche} bingo - how many can you check?`, format: "Interactive post", description: "Engagement driver" },
        { title: `Things I'd never do in ${niche}`, format: "Storytime", description: "Hot takes with humor" },
        { title: `${niche} stereotypes - are they true?`, format: "Commentary", description: "Playful industry analysis" },
        { title: `If ${niche} was a person...`, format: "Character sketch", description: "Personification content" },
        { title: `The ${niche} struggle is real`, format: "Relatable Reel", description: "Community bonding content" },
      ],
      Inspirational: [
        { title: `My ${niche} journey: From ${randomItem(["zero", "nothing", "rock bottom"])} to ${randomItem(["here", "now", "success"])}`, format: "Personal story Reel", description: "Transformation narrative" },
        { title: `The ${niche} lesson that changed everything`, format: "Talking head video", description: "Pivotal moment story" },
        { title: `Why I never gave up on ${niche}`, format: "Storytime", description: "Persistence narrative" },
        { title: `${niche} proof: What's possible when you commit`, format: "Results showcase", description: "Inspiring transformation" },
        { title: `The moment I knew ${niche} was for me`, format: "Personal narrative", description: "Origin story content" },
        { title: `${randomItem(["6 months", "1 year", "2 years"])} of ${niche}: What I've learned`, format: "Reflection video", description: "Journey update" },
        { title: `To everyone starting in ${niche}...`, format: "Advice video", description: "Letter to beginners" },
        { title: `The ${niche} mindset nobody talks about`, format: "Mindset content", description: "Mental game insights" },
        { title: `What ${niche} taught me about life`, format: "Philosophical content", description: "Deeper lessons" },
        { title: `The ${niche} failure that became my biggest win`, format: "Redemption story", description: "Failure-to-success arc" },
        { title: `Signs you're meant for ${niche}`, format: "List video", description: "Validation content" },
        { title: `The future of ${niche} (and your role in it)`, format: "Vision casting", description: "Inspiring possibilities" },
      ],
      "Behind-the-scenes": [
        { title: `A day in my ${niche} life`, format: "Vlog style", description: "Raw, authentic content" },
        { title: `How I actually ${randomItem(["do", "approach", "handle"])} ${niche}`, format: "Process video", description: "Real workflow reveal" },
        { title: `${niche} setup tour`, format: "Tour video", description: "Show your environment" },
        { title: `Making ${niche} content: Behind the scenes`, format: "Meta content", description: "Content about content" },
        { title: `The ${niche} process nobody shows you`, format: "Raw footage", description: "Unfiltered reality" },
        { title: `${niche} workspace organization`, format: "Organization video", description: "Satisfying setup content" },
        { title: `My ${niche} morning routine`, format: "Routine video", description: "Daily habits reveal" },
        { title: `${niche} prep work you don't see`, format: "Behind-the-scenes", description: "The hidden effort" },
        { title: `Real talk: ${niche} struggles`, format: "Honest conversation", description: "Vulnerability content" },
        { title: `${niche} monthly reset`, format: "Reset/planning video", description: "Organization content" },
        { title: `What I actually spend on ${niche}`, format: "Budget breakdown", description: "Money transparency" },
        { title: `The ${niche} tools I can't live without`, format: "Essentials video", description: "Gear/tool showcase" },
      ],
      Controversial: [
        { title: `Unpopular ${niche} opinion that needs to be said`, format: "Hot take video", description: "Stir conversation" },
        { title: `Why most ${niche} advice is wrong`, format: "Controversial take", description: "Challenge the status quo" },
        { title: `The ${niche} truth nobody wants to hear`, format: "Rant-style video", description: "Hard truths" },
        { title: `Stop doing this in ${niche} (please)`, format: "Call-out content", description: "Industry critique" },
        { title: `${niche} hot takes that might get me cancelled`, format: "Opinion piece", description: "Bold statements" },
        { title: `Why I disagree with [popular ${niche} advice]`, format: "Counter-argument", description: "Debate content" },
        { title: `The ${niche} industry is broken. Here's why.`, format: "Commentary", description: "Systemic critique" },
        { title: `Overrated ${niche} things (sorry not sorry)`, format: "Hot takes list", description: "Unpopular opinions" },
        { title: `${niche} gatekeeping needs to stop`, format: "Call to action", description: "Community commentary" },
        { title: `The ${niche} lie everyone believes`, format: "Myth-busting", description: "Challenge assumptions" },
        { title: `Why [popular ${niche} trend] doesn't work`, format: "Analysis", description: "Trend critique" },
        { title: `${niche} advice I completely ignore`, format: "Contrarian content", description: "Going against the grain" },
      ],
    }

    // Goal-specific modifications
    const goalModifiers: Record<string, string> = {
      "grow followers": "Focus on broad appeal and shareability",
      "drive sales": "Include subtle product/service tie-ins and CTAs",
      "build authority": "Lead with expertise and unique insights",
      "increase engagement": "Ask questions and create conversation starters",
      "generate leads": "Offer value that leads to your services/products",
    }

    // Tone adjustments
    const toneAdjustments: Record<string, string> = {
      Professional: "Keep it polished and industry-appropriate",
      "Casual & friendly": "Be conversational and relatable",
      "Bold & confident": "Take strong stances and own your opinions",
      Empathetic: "Connect emotionally and show understanding",
      Humorous: "Add wit and personality throughout",
    }

    // Select ideas based on style
    const selectedStyle = style || randomItem(Object.keys(ideaTemplates))
    const styleIdeas = ideaTemplates[selectedStyle as keyof typeof ideaTemplates] || ideaTemplates.Educational
    
    // Also mix in ideas from other styles for variety
    const otherStyles = Object.keys(ideaTemplates).filter(s => s !== selectedStyle)
    const otherIdeas = otherStyles.flatMap(s => 
      pickRandom(ideaTemplates[s as keyof typeof ideaTemplates], 2)
    )
    
    const allIdeas = [...styleIdeas, ...otherIdeas]
    const selectedIdeas = pickRandom(allIdeas, 10)

    // Build output
    const ideasOutput = selectedIdeas.map((idea, i) => 
      `${i + 1}. "${idea.title}"\n   Format: ${idea.format}\n   Angle: ${idea.description}`
    ).join("\n\n")

    const goalTip = goal && goalModifiers[goal] ? `\nGOAL TIP (${goal}): ${goalModifiers[goal]}` : ""
    const toneTip = tone && toneAdjustments[tone] ? `\nTONE TIP (${tone}): ${toneAdjustments[tone]}` : ""

    const result = `Here are 10 viral content ideas for your ${niche} brand:

${ideasOutput}

---

Style: ${selectedStyle}
Tone: ${tone || "Adaptable"}
${goalTip}${toneTip}

PRO TIP: ${randomItem([
      "Post your best content idea first - don't save it. Create momentum.",
      "Repurpose winners. If one format works, try the same idea in different formats.",
      "The best content ideas come from your audience's actual questions and problems.",
      "Test 2-3 ideas per week and double down on what works.",
      "Mix educational and entertaining content for the best engagement balance.",
    ])}`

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
            Generate 10 viral content ideas tailored to your niche, goals, and style.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="niche">Niche / Industry *</Label>
                <Input
                  id="niche"
                  placeholder="e.g., Fitness coaching, SaaS, Real estate"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal">Content Goal</Label>
                <Select onValueChange={setGoal}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="What do you want to achieve?" />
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
                    <SelectValue placeholder="Choose your style" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Educational">Educational</SelectItem>
                    <SelectItem value="Entertaining">Entertaining</SelectItem>
                    <SelectItem value="Inspirational">Inspirational</SelectItem>
                    <SelectItem value="Behind-the-scenes">Behind-the-scenes</SelectItem>
                    <SelectItem value="Controversial">Controversial takes</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tone">Tone</Label>
                <Select onValueChange={setTone}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose your tone" />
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
                    Generating...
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
