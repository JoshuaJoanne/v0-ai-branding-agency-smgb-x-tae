"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Package, Copy, Check, Loader2, Gift, Users, Target, Lightbulb } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const goals = ["Make Sales", "Grow Audience", "Build Authority"]
const tones = ["Relatable", "Bold", "Educational", "Storytelling", "Funny", "Casual"]

interface ProductIdea {
  name: string
  concept: string
  includes: string[]
  idealCustomer: string
  positioning: string
  bonusIdea: string
}

// Product name variations by tone
const productNameStyles: Record<string, string[]> = {
  Relatable: [
    "The {niche} Survival Kit",
    "Finally Getting {helpsWith} Right",
    "The No-BS Guide to {helpsWith}",
    "Your {niche} Bestie Bundle",
    "{helpsWith} Without the Overwhelm",
  ],
  Bold: [
    "The {niche} Domination System",
    "{helpsWith} Mastery Blueprint",
    "The Ultimate {niche} Accelerator",
    "{helpsWith} Like a Pro",
    "The {niche} Power Playbook",
  ],
  Educational: [
    "The Complete {helpsWith} Framework",
    "{niche} Fundamentals Academy",
    "The {helpsWith} Masterclass Kit",
    "Step-by-Step {niche} System",
    "{helpsWith} 101: The Essential Guide",
  ],
  Storytelling: [
    "My {helpsWith} Journey Blueprint",
    "From Zero to {niche} Hero",
    "The {helpsWith} Transformation Guide",
    "Your {niche} Story Starter",
    "The Path to {helpsWith}",
  ],
  Funny: [
    "The Lazy Person's Guide to {helpsWith}",
    "{niche} for People Who Hate {niche}",
    "Get Your {helpsWith} Together Kit",
    "The Unhinged {niche} Playbook",
    "{helpsWith} But Make It Fun",
  ],
  Casual: [
    "The Chill {niche} Guide",
    "Easy {helpsWith} Templates",
    "Quick-Start {niche} Kit",
    "No-Stress {helpsWith} Bundle",
    "The Simple {niche} System",
  ],
}

// What to include variations
const includesVariations: Record<string, string[][]> = {
  Relatable: [
    [
      "Done-for-you templates (just fill in the blanks)",
      "Real examples from people just like you",
      "Common mistakes checklist (so you don't repeat them)",
      "Quick-win action steps for immediate results",
      "Community support access",
    ],
    [
      "Step-by-step video walkthroughs",
      "Printable worksheets and planners",
      "FAQ section for common struggles",
      "Resource library with tools I actually use",
      "Progress tracker template",
    ],
  ],
  Bold: [
    [
      "Advanced strategies most people won't teach you",
      "Exclusive frameworks for rapid results",
      "Case studies of successful implementation",
      "Direct access to premium resources",
      "Action-focused implementation guide",
    ],
    [
      "Proven system blueprints",
      "High-impact templates and scripts",
      "Results tracking dashboard",
      "Exclusive community access",
      "Monthly strategy updates",
    ],
  ],
  Educational: [
    [
      "Comprehensive video modules (beginner to advanced)",
      "Detailed PDF guides and workbooks",
      "Quizzes to test your understanding",
      "Practical exercises after each module",
      "Certificate of completion",
      "Bonus resource library",
    ],
    [
      "Step-by-step curriculum outline",
      "Downloadable cheat sheets",
      "Real-world case studies",
      "Assignment templates",
      "Knowledge check assessments",
    ],
  ],
  Storytelling: [
    [
      "My personal journey breakdown",
      "Lessons learned (so you skip my mistakes)",
      "Behind-the-scenes insights",
      "Transformation framework I used",
      "Journaling prompts for your own journey",
    ],
    [
      "Story-driven video lessons",
      "Reflection worksheets",
      "Milestone celebration guide",
      "Personal growth tracker",
      "Inspirational quote cards",
    ],
  ],
  Funny: [
    [
      "No-jargon, actually readable guides",
      "Templates even your pet could use",
      "Meme-worthy examples included",
      "Procrastination-proof checklists",
      "Emergency motivation scripts",
    ],
    [
      "Absurdly simple action steps",
      "Fun worksheets (yes, they exist)",
      "Entertaining video explanations",
      "Anti-boring progress tracker",
      "Celebration ideas for small wins",
    ],
  ],
  Casual: [
    [
      "Simple, no-fluff guides",
      "Copy-paste templates",
      "Quick reference cheat sheets",
      "5-minute daily action steps",
      "Easy-to-follow checklists",
    ],
    [
      "Bite-sized video tutorials",
      "Printable one-pagers",
      "Plug-and-play resources",
      "Simple tracking sheets",
      "Minimal effort, maximum results toolkit",
    ],
  ],
}

// Ideal customer descriptions
const customerDescriptions: Record<string, string[]> = {
  Relatable: [
    "People who are tired of overcomplicating things and just want something that works",
    "Beginners who feel overwhelmed and need a friendly hand to guide them",
    "Anyone who's tried other solutions but felt like they weren't 'for them'",
  ],
  Bold: [
    "Ambitious go-getters who are ready to level up fast",
    "Action-takers who want proven systems, not theory",
    "People serious about results who won't settle for average",
  ],
  Educational: [
    "Learners who appreciate structured, thorough content",
    "People who want to truly understand the 'why' behind the 'how'",
    "Those building long-term skills they can use forever",
  ],
  Storytelling: [
    "People who connect with personal stories and authentic journeys",
    "Those who want to learn from someone who's been where they are",
    "Dreamers ready to write their own transformation story",
  ],
  Funny: [
    "People who learn better when things don't feel like homework",
    "Anyone who rolls their eyes at typical 'guru' content",
    "Those who want results but also want to enjoy the process",
  ],
  Casual: [
    "Busy people who need quick, actionable solutions",
    "Anyone who wants simple systems without the overwhelm",
    "People who prefer straightforward, no-pressure learning",
  ],
}

// Positioning advice
const positioningAdvice: Record<string, string[]> = {
  "Make Sales": [
    "Position it as the shortcut to the result they want. Focus on the transformation and the time/money they'll save.",
    "Lead with the pain point they're experiencing right now, then show how your product is the solution they've been looking for.",
    "Use testimonials and results to build trust. Show them what's possible when they take action today.",
  ],
  "Grow Audience": [
    "Offer it as a free or low-cost entry point to your world. Make it so good they can't help but share it.",
    "Create buzz by solving one specific problem really well. Word of mouth does the rest.",
    "Use it as a lead magnet or low-ticket tripwire that naturally builds your email list.",
  ],
  "Build Authority": [
    "Make it comprehensive and high-value. This should be the resource people reference when talking about your topic.",
    "Focus on quality over quantity. One excellent product builds more authority than ten mediocre ones.",
    "Include your unique framework or methodology. Give people language they'll associate with you.",
  ],
}

// Bonus ideas
const bonusIdeas: Record<string, string[]> = {
  "Make Sales": [
    "Add a 'Quick Start' checklist so they can see results in their first 24 hours",
    "Include a private podcast series with bonus tips",
    "Offer a limited-time 1:1 call for the first 10 buyers",
    "Bundle with a complementary mini-product for extra value",
  ],
  "Grow Audience": [
    "Create a shareable social media toolkit they can post about",
    "Add a referral bonus for anyone who shares with friends",
    "Include exclusive community access they can invite others to",
    "Make a 'challenge' version they can do with accountability partners",
  ],
  "Build Authority": [
    "Add expert interview clips or collaborations",
    "Include a 'certification' they can display after completing it",
    "Create a case study template so customers can share their results",
    "Offer co-marketing opportunities for successful customers",
  ],
}

function generateProductIdea(niche: string, helpsWith: string, goal: string, tone: string): ProductIdea {
  // Get random product name
  const nameTemplates = productNameStyles[tone]
  const nameTemplate = nameTemplates[Math.floor(Math.random() * nameTemplates.length)]
  const name = nameTemplate
    .replace(/{niche}/g, niche)
    .replace(/{helpsWith}/g, helpsWith)

  // Generate concept based on goal and tone
  const concepts = [
    `A comprehensive digital toolkit that helps people master ${helpsWith} through simple, actionable steps.`,
    `An all-in-one bundle designed for anyone in ${niche} who wants to ${helpsWith.toLowerCase()} without the overwhelm.`,
    `A plug-and-play system that takes the guesswork out of ${helpsWith} so you can see results faster.`,
    `Everything you need to ${helpsWith.toLowerCase()} in one organized package, built for real people with real lives.`,
  ]
  const concept = concepts[Math.floor(Math.random() * concepts.length)]

  // Get includes
  const toneIncludes = includesVariations[tone]
  const includes = toneIncludes[Math.floor(Math.random() * toneIncludes.length)]

  // Get ideal customer
  const customers = customerDescriptions[tone]
  const idealCustomer = customers[Math.floor(Math.random() * customers.length)]

  // Get positioning
  const positions = positioningAdvice[goal]
  const positioning = positions[Math.floor(Math.random() * positions.length)]

  // Get bonus
  const bonuses = bonusIdeas[goal]
  const bonusIdea = bonuses[Math.floor(Math.random() * bonuses.length)]

  return {
    name,
    concept,
    includes,
    idealCustomer,
    positioning,
    bonusIdea,
  }
}

export default function DigitalProductPage() {
  const [niche, setNiche] = useState("")
  const [helpsWith, setHelpsWith] = useState("")
  const [goal, setGoal] = useState("")
  const [tone, setTone] = useState("")
  const [result, setResult] = useState<ProductIdea | null>(null)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateProduct = async () => {
    if (!niche || !helpsWith || !goal || !tone) return
    setLoading(true)
    setResult(null)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const productIdea = generateProductIdea(niche, helpsWith, goal, tone)
    setResult(productIdea)
    setLoading(false)
  }

  const copyAll = async () => {
    if (!result) return
    const content = `PRODUCT IDEA: ${result.name}

CONCEPT:
${result.concept}

WHAT TO INCLUDE INSIDE:
${result.includes.map((item) => `• ${item}`).join("\n")}

WHO IT'S FOR:
${result.idealCustomer}

HOW TO POSITION IT:
${result.positioning}

BONUS IDEA:
${result.bonusIdea}`

    await navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Package className="h-5 w-5 text-primary" />
            </div>
            Digital Product Generator
          </CardTitle>
          <CardDescription>
            Quickly decide what digital product to create and exactly what to include inside it.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="niche">What&apos;s your niche? *</Label>
              <Input
                id="niche"
                placeholder="e.g., Fitness, Marketing, Cooking"
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                className="bg-input border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="helpsWith">What do you help people with? *</Label>
              <Input
                id="helpsWith"
                placeholder="e.g., Lose weight, Grow on Instagram, Cook healthy meals"
                value={helpsWith}
                onChange={(e) => setHelpsWith(e.target.value)}
                className="bg-input border-border"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>What&apos;s your goal? *</Label>
            <div className="flex flex-wrap gap-2">
              {goals.map((g) => (
                <Button
                  key={g}
                  type="button"
                  variant={goal === g ? "default" : "outline"}
                  size="sm"
                  onClick={() => setGoal(g)}
                  className={cn(
                    goal === g
                      ? "bg-primary text-primary-foreground"
                      : "border-border hover:bg-secondary"
                  )}
                >
                  {g}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Pick your tone *</Label>
            <div className="flex flex-wrap gap-2">
              {tones.map((t) => (
                <Button
                  key={t}
                  type="button"
                  variant={tone === t ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTone(t)}
                  className={cn(
                    tone === t
                      ? "bg-primary text-primary-foreground"
                      : "border-border hover:bg-secondary"
                  )}
                >
                  {t}
                </Button>
              ))}
            </div>
          </div>

          <Button
            onClick={generateProduct}
            disabled={!niche || !helpsWith || !goal || !tone || loading}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating your product...
              </>
            ) : (
              <>
                <Package className="mr-2 h-4 w-4" />
                Generate Product Idea
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {result && (
        <div className="space-y-6 animate-in fade-in-0 duration-500">
          {/* Product Name & Concept */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl text-foreground flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  Product Idea
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={copyAll}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {copied ? (
                    <>
                      <Check className="mr-1 h-4 w-4" />
                      Copied All
                    </>
                  ) : (
                    <>
                      <Copy className="mr-1 h-4 w-4" />
                      Copy All
                    </>
                  )}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="text-2xl font-bold text-primary mb-2">{result.name}</h3>
                <p className="text-foreground">{result.concept}</p>
              </div>
            </CardContent>
          </Card>

          {/* What to Include */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-foreground flex items-center gap-2">
                <Package className="h-5 w-5 text-primary" />
                What to Include Inside
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {result.includes.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Who It's For */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-foreground flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Who It&apos;s For
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground">{result.idealCustomer}</p>
            </CardContent>
          </Card>

          {/* How to Position It */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-foreground flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                How to Position It
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground">{result.positioning}</p>
            </CardContent>
          </Card>

          {/* Bonus Idea */}
          <Card className="bg-card border-border border-primary/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-foreground flex items-center gap-2">
                <Gift className="h-5 w-5 text-primary" />
                Bonus Idea
              </CardTitle>
              <CardDescription>Extra value to increase conversions</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-foreground font-medium">{result.bonusIdea}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
