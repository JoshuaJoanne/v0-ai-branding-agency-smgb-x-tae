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
import { User, Copy, Check, Loader2 } from "lucide-react"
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

// Strategic bio analysis
function analyzeBioStrategy(name: string, role: string, achievement: string, platform: string) {
  const roleLower = role.toLowerCase()
  
  // Determine positioning
  const isServiceProvider = /coach|consult|freelanc|agency|service|help|teach/.test(roleLower)
  const isCreator = /creator|influenc|content|blog|youtube|podcast/.test(roleLower)
  const isEntrepreneur = /founder|ceo|startup|business|entrepreneur|owner/.test(roleLower)
  const isExpert = /expert|specialist|professional|certified|licensed/.test(roleLower)
  
  let positioning = ""
  let bioStrategy = ""
  let recommendedStyle = ""
  
  if (isServiceProvider) {
    positioning = "Service Provider"
    bioStrategy = "Lead with transformation, not credentials. People care about what you can do FOR them, not what you've done."
    recommendedStyle = "Focus on the outcome your clients get. Use 'I help [who] achieve [what]' as your foundation."
  } else if (isCreator) {
    positioning = "Content Creator"
    bioStrategy = "Personality-first bios perform best. Give people a reason to follow beyond just your content topic."
    recommendedStyle = "Show your unique angle. What makes YOUR take on this topic different?"
  } else if (isEntrepreneur) {
    positioning = "Entrepreneur/Founder"
    bioStrategy = "Balance credibility with approachability. People follow founders for insight, not just results."
    recommendedStyle = "Mention what you're building, but also why. Purpose resonates more than profit."
  } else if (isExpert) {
    positioning = "Industry Expert"
    bioStrategy = "Establish authority quickly, but stay human. Cold expertise doesn't build followings."
    recommendedStyle = "Lead with your specialty, add one humanizing detail."
  } else {
    positioning = "Personal Brand"
    bioStrategy = "Your bio should answer: What do you do? Who is it for? Why should they follow?"
    recommendedStyle = "Be specific about what makes you follow-worthy."
  }
  
  // Platform-specific insights
  let platformInsight = ""
  if (platform === "Instagram") {
    platformInsight = "Instagram bios are 150 characters max. Every word must earn its place. Use line breaks for scanability. Link in bio is prime real estate."
  } else if (platform === "TikTok") {
    platformInsight = "TikTok bios should feel casual and personality-driven. Humor works. 80 characters max - punchy beats complete."
  } else if (platform === "LinkedIn") {
    platformInsight = "LinkedIn bios can be longer but should still lead with value. Include keywords for search. Professional doesn't mean boring."
  } else if (platform === "Twitter/X") {
    platformInsight = "Twitter bios are 160 characters. Make it memorable. Hot takes, humor, or clarity - pick one and commit."
  } else if (platform === "YouTube") {
    platformInsight = "YouTube 'About' can be longer. Front-load the value proposition. Tell them exactly what they'll get from subscribing."
  }
  
  return {
    positioning,
    bioStrategy,
    recommendedStyle,
    platformInsight
  }
}

export default function BioPage() {
  const [name, setName] = useState("")
  const [role, setRole] = useState("")
  const [achievement, setAchievement] = useState("")
  const [platform, setPlatform] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateBio = async () => {
    if (!name || !role) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const strategy = analyzeBioStrategy(name, role, achievement, platform)

    // Generate strategically different bio styles
    const bios = [
      // Authority Bio
      {
        style: "Authority",
        bio: [
          `${name} | ${role}`,
          achievement || `Helping ambitious people achieve real results`,
          randomItem(["Building in public", "Sharing what actually works", "No fluff, just value"]),
          randomItem(["Free resources below", "DM for collabs", "Link in bio"])
        ].join("\n"),
        bestFor: "Building credibility and attracting serious followers",
        formula: "Name + Title + Credibility + Activity + CTA"
      },
      // Relatable Bio
      {
        style: "Relatable",
        bio: [
          `Just a ${role.toLowerCase()} who ${randomItem(["figured some stuff out", "learned the hard way", "shares what works"])}`,
          `Making ${role.split(" ")[0].toLowerCase()} ${randomItem(["less overwhelming", "actually fun", "make sense"])}`,
          achievement || randomItem(["No gatekeeping here", "Real talk only", "Sharing everything I know"]),
          randomItem(["DMs always open", "Free stuff below", "Let's connect"])
        ].join("\n"),
        bestFor: "Building connection and trust with your audience",
        formula: "Humble intro + Value prop + Proof + Friendly CTA"
      },
      // Bold Bio
      {
        style: "Bold",
        bio: [
          `${name}`,
          `${role}. ${randomItem(["That's it.", "Period.", "Full stop."]}`,
          achievement || `${randomItem(["Doing what they said couldn't be done", "Results over excuses", "Proof over promises"])}`,
          randomItem(["Link = your shortcut", "Ready? Link below", "Tap or scroll"])
        ].join("\n"),
        bestFor: "Standing out and attracting action-takers",
        formula: "Strong name + Bold claim + Proof + Urgency CTA"
      },
      // Story Bio
      {
        style: "Story",
        bio: [
          `From ${randomItem(["zero", "stuck", "confused", "broke"])} to ${role.toLowerCase()}`,
          `${randomItem(["Documenting", "Sharing", "Building"])} the ${randomItem(["journey", "process", "path"])}`,
          achievement || randomItem(["Your story can change too", "If I can do it, you can", "Proof it's possible"]),
          randomItem(["Follow for the real version", "Start your journey below", "Your turn is coming"])
        ].join("\n"),
        bestFor: "Connecting through transformation and inspiring followers",
        formula: "Before/after + Activity + Encouragement + CTA"
      },
      // Minimal Bio
      {
        style: "Minimal",
        bio: [
          `${name}`,
          `${role}`,
          achievement || randomItem(["Clarity through chaos", "Less noise, more signal", "Simple beats complex"]),
          randomItem(["Links", "More", "Resources"]) + " below"
        ].join("\n"),
        bestFor: "Clean, professional presence without overwhelm",
        formula: "Name + Role + One-liner + CTA"
      }
    ]

    // Build output
    const biosOutput = bios.map((b, i) => 
      `BIO ${i + 1}: ${b.style}\n\n${b.bio}\n\nBest For: ${b.bestFor}\nFormula: ${b.formula}`
    ).join("\n\n\n---\n\n\n")

    const result = `STRATEGIC BIO OPTIONS FOR: ${name.toUpperCase()}


ASSISTANT ANALYSIS:

Positioning: ${strategy.positioning}

${strategy.bioStrategy}

Recommended Approach: ${strategy.recommendedStyle}

${strategy.platformInsight ? `\nPlatform Note (${platform}): ${strategy.platformInsight}` : ""}


---


YOUR 5 BIO OPTIONS:


${biosOutput}


---


HOW TO CHOOSE:

• Use "Authority" if you want to attract clients/customers
• Use "Relatable" if you want to build community
• Use "Bold" if you want to stand out in a crowded space
• Use "Story" if your journey is your differentiator
• Use "Minimal" if your work speaks for itself


---


STRATEGIC RECOMMENDATION:

Based on your role as "${role}", I'd suggest starting with the ${strategy.positioning === "Service Provider" ? "Authority" : strategy.positioning === "Content Creator" ? "Relatable" : strategy.positioning === "Entrepreneur/Founder" ? "Story" : "Authority"} bio.

But here's the real test: Which one feels most like YOU? Authenticity beats optimization every time.


---


BIO CHECKLIST:

Your bio should answer:
1. Who are you? ✓
2. What do you do? ✓
3. Why should someone follow? ✓
4. What's the next step? ✓

If all four are clear, you're set.`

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
              <User className="h-5 w-5 text-primary" />
            </div>
            Bio Generator
          </CardTitle>
          <CardDescription>
            Create 5 strategic bio options with clear guidance.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Your Name / Brand *</Label>
                <Input
                  id="name"
                  placeholder="e.g., Alex Chen, FitLife Co."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">What You Do *</Label>
                <Input
                  id="role"
                  placeholder="e.g., Business Coach, Fitness Trainer"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="achievement">Key Achievement (optional)</Label>
                <Input
                  id="achievement"
                  placeholder="e.g., Helped 500+ clients, Featured in Forbes"
                  value={achievement}
                  onChange={(e) => setAchievement(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="platform">Platform</Label>
                <Select onValueChange={setPlatform}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Optimize for platform" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Instagram">Instagram</SelectItem>
                    <SelectItem value="TikTok">TikTok</SelectItem>
                    <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                    <SelectItem value="Twitter/X">Twitter/X</SelectItem>
                    <SelectItem value="YouTube">YouTube</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={generateBio}
                disabled={!name || !role || loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Crafting Bios...
                  </>
                ) : (
                  <>
                    <User className="mr-2 h-4 w-4" />
                    Generate Strategic Bios
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Generated Bios</Label>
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
                placeholder="Your strategic bio options will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
