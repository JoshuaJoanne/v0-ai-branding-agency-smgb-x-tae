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

const pickRandom = <T,>(array: T[], count: number): T[] => {
  return shuffleArray(array).slice(0, count)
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

    // Different output formats
    const outputFormats = ["categorized", "ranked", "quick-list", "detailed"]
    const selectedFormat = randomItem(outputFormats)

    // Bio generation functions - each creates a unique bio
    const bioGenerators = {
      authority: () => {
        const openers = [
          `${name} | ${role}`,
          `${name} - ${role}`,
          `${role} | ${name}`,
        ]
        const credibilities = [
          achievement || `Helping ${randomItem(["thousands", "creators", "brands", "clients worldwide"])} achieve results`,
          achievement || `${randomItem(["Featured in", "As seen on", "Trusted by"])} ${randomItem(["top publications", "industry leaders", "major brands"])}`,
          achievement || `${randomItem(["10+", "15+", "8+"])} years in the game`,
        ]
        const activities = [
          randomItem(["Building in public", "Sharing what works", "Documenting the journey", "Teaching what I learn"]),
          randomItem(["Simplifying the complex", "Making it make sense", "Breaking down the basics"]),
          randomItem(["Real results, no BS", "Proof over promises", "Results-driven advice"]),
        ]
        const ctas = [
          randomItem(["DM for collabs", "Let's connect", "Open to partnerships", "Link below"]),
          randomItem(["Free guide in bio", "Resources below", "Start here"]),
        ]
        
        return {
          bio: `${randomItem(openers)}\n${randomItem(credibilities)}\n${randomItem(activities)} | ${randomItem(ctas)}`,
          style: "Authority",
          formula: "Name + Title + Credibility + Activity + CTA"
        }
      },
      
      relatable: () => {
        const openers = [
          `${randomItem(["Just", "Simply", "Really just"])} a ${role.toLowerCase()} who ${randomItem(["figured some stuff out", "learned the hard way", "loves to share"])}`,
          `Your ${randomItem(["new", "friendly neighborhood", "go-to"])} ${role.toLowerCase()} ${randomItem(["friend", "bestie", "ally"])}`,
          `${name} | ${randomItem(["Still learning", "Forever student", "Growing daily"])}`,
        ]
        const values = [
          `${randomItem(["Sharing what actually works", "No BS advice", "Real talk only"])} (not theory)`,
          `${randomItem(["Making", "Here to make", "Simplifying"])} ${role.toLowerCase().split(" ")[0]} ${randomItem(["less overwhelming", "actually fun", "make sense"])}`,
          `${randomItem(["No gatekeeping here", "Sharing everything I know", "All the secrets, free"])}`,
        ]
        const proofs = [
          achievement || randomItem(["Results speak louder", "Here to help", "In the trenches with you"]),
          achievement || randomItem(["Making mistakes so you don't have to", "Documenting the process", "Keeping it real"]),
        ]
        const ctas = [
          randomItem(["Free resources", "Helpful content", "Guides"]) + " below",
          randomItem(["DMs always open", "Let's chat", "Say hi"]),
        ]
        
        return {
          bio: `${randomItem(openers)}\n${randomItem(values)}\n${randomItem(proofs)}\n${randomItem(ctas)}`,
          style: "Relatable",
          formula: "Humble intro + Value prop + Social proof + CTA"
        }
      },
      
      bold: () => {
        const openers = [
          `${name} | ${role}`,
          `${name}`,
          `${role}. ${randomItem(["Period.", "That's it.", "Full stop."])}`,
        ]
        const claims = [
          `I help ${randomItem(["ambitious people", "driven individuals", "action-takers"])} achieve ${randomItem(["extraordinary", "remarkable", "life-changing"])} results`,
          `${randomItem(["Doing what they said couldn't be done", "Proving them all wrong", "Building the impossible"])}`,
          `${randomItem(["No fluff", "No BS", "Straight talk"])}. ${randomItem(["Just results", "Real strategies", "Actual value"])}.`,
        ]
        const proofs = [
          achievement || `${randomItem(["Built multiple 6-figure businesses", "Transformed 500+ lives", "Generated $1M+ for clients"])}`,
          achievement || `${randomItem(["Top 1% in my field", "Industry disruptor", "Leading the change"])}`,
          achievement || randomItem(["Numbers don't lie", "Results speak", "Proof in the pudding"]),
        ]
        const ctas = [
          `Link = ${randomItem(["your shortcut", "the fast track", "your next level"])}`,
          `${randomItem(["Ready to level up?", "Join the movement", "Let's build"])} Link below`,
          `${randomItem(["Tap the link", "Check below", "Link in bio"])} or ${randomItem(["keep scrolling", "stay stuck", "miss out"])}`,
        ]
        
        return {
          bio: `${randomItem(openers)}\n${randomItem(claims)}\n${randomItem(proofs)}\n${randomItem(ctas)}`,
          style: "Bold",
          formula: "Strong opener + Bold claim + Proof + Urgency CTA"
        }
      },
      
      story: () => {
        const befores = [
          `From ${randomItem(["broke", "lost", "stuck", "confused", "clueless"])} to ${role.toLowerCase()}`,
          `${randomItem(["Plot twist:", "Chapter 2:", "New season:"])} ${name} became a ${role.toLowerCase()}`,
          `${randomItem(["2 years ago", "Not long ago", "Once upon a time"])}: ${randomItem(["struggling", "clueless", "starting from zero"])}`,
        ]
        const afters = [
          `Now ${randomItem(["living the dream", "doing what I love", "helping others do the same"])}`,
          `${randomItem(["Against all odds", "Despite the doubters", "When everyone said no"])}`,
          `${randomItem(["Today", "Now", "These days"])}: ${role} ${randomItem(["changing lives", "making impact", "living proof"])}`,
        ]
        const activities = [
          `${randomItem(["Documenting", "Sharing", "Capturing"])} the ${randomItem(["journey", "process", "adventure"])}`,
          `Showing you the ${randomItem(["blueprint", "roadmap", "exact path"])} daily`,
          achievement || "Your story can change too",
        ]
        const ctas = [
          `Your turn is ${randomItem(["coming", "next", "closer than you think"])}`,
          `Follow for ${randomItem(["no-BS advice", "real talk", "the truth"])}`,
          `${randomItem(["Start here", "Begin below", "First step in link"])}`,
        ]
        
        return {
          bio: `${randomItem(befores)}\n${randomItem(afters)}\n${randomItem(activities)}\n${randomItem(ctas)}`,
          style: "Story-driven",
          formula: "Before state + After state + Activity + Encouraging CTA"
        }
      },
      
      minimal: () => {
        const lines = [
          [`${name}`, `${role}`, achievement || randomItem(["Making the complex simple", "Clarity through chaos", "Less noise, more signal"]), randomItem(["Link in bio", "Resources below", "Tap here"])],
          [`${name} | ${role}`, achievement || randomItem(["Quality over quantity", "Focused on what matters", "Keeping it simple"]), randomItem(["Link", "Bio", "Below"]) + " for " + randomItem(["resources", "more", "everything"])],
          [`${name}`, `${role.split(" ")[0]} ${randomItem(["enthusiast", "advocate", "believer"])}`, achievement || randomItem(["Simplicity wins", "Less is more", "Focus = freedom"]), randomItem(["More", "Links", "Resources"]) + " below"],
        ]
        const selected = randomItem(lines)
        
        return {
          bio: selected.join("\n"),
          style: "Minimal",
          formula: "Name + Role + One-liner + CTA"
        }
      },
    }

    // Generate 5 unique bios using different generators
    const generatorKeys = Object.keys(bioGenerators) as Array<keyof typeof bioGenerators>
    const selectedGenerators = shuffleArray(generatorKeys).slice(0, 5)
    
    const generatedBios = selectedGenerators.map((key, index) => {
      const generator = bioGenerators[key]
      return { ...generator(), index: index + 1 }
    })

    // Platform-specific tips
    const platformTips: Record<string, string[]> = {
      Instagram: [
        "Use line breaks and emojis strategically. Keep it scannable.",
        "150 characters max - every word matters.",
        "Lead with what makes you follow-worthy.",
      ],
      TikTok: [
        "Short and punchy wins. Lead with personality.",
        "80 characters max. Personality over perfection.",
        "Humor and authenticity convert best here.",
      ],
      LinkedIn: [
        "Professional tone, but still human. Include credentials.",
        "Focus on what you do for others, not just titles.",
        "Keywords matter for discovery - think search terms.",
      ],
      "Twitter/X": [
        "160 characters max. Every word counts.",
        "Personality shines here - be memorable.",
        "Hot takes and opinions build following faster.",
      ],
      YouTube: [
        "Can be longer. Include channel value prop clearly.",
        "Tell viewers exactly what they'll get by subscribing.",
        "Include posting schedule if consistent.",
      ],
    }

    // Build output based on format
    let biosOutput = ""
    
    if (selectedFormat === "categorized") {
      biosOutput = generatedBios.map(bio => 
        `BIO ${bio.index}: ${bio.style} Style\n\n${bio.bio}\n\nFormula: ${bio.formula}`
      ).join("\n\n\n---\n\n\n")
    } else if (selectedFormat === "ranked") {
      const rankings = ["Best for new accounts", "Best for engagement", "Best for authority", "Best for conversions", "Best for personality"]
      biosOutput = generatedBios.map((bio, i) => 
        `BIO ${bio.index}: ${rankings[i]}\n\n${bio.bio}\n\nStyle: ${bio.style}`
      ).join("\n\n\n---\n\n\n")
    } else if (selectedFormat === "quick-list") {
      biosOutput = generatedBios.map(bio => 
        `${bio.index}. [${bio.style}]\n${bio.bio}`
      ).join("\n\n\n")
    } else {
      // detailed
      biosOutput = generatedBios.map(bio => 
        `BIO ${bio.index}: The ${bio.style} Approach\n\n${bio.bio}\n\nFormula: ${bio.formula}\nBest for: ${randomItem(["Building trust", "Standing out", "Driving action", "Creating connection", "Showing expertise"])}`
      ).join("\n\n\n---\n\n\n")
    }

    const platformTip = platform && platformTips[platform]
      ? `\n\nPLATFORM TIP (${platform}):\n${randomItem(platformTips[platform])}`
      : ""

    const proTips = [
      "Test different bios and track which one gets more profile visits.",
      "Change your bio monthly to keep it fresh and relevant.",
      "Your bio is prime real estate - make every character count.",
      "A good bio makes people want to see your content AND follow.",
      "Ask 3 friends which bio makes them most curious about you.",
      "Your bio should answer: Who are you? What do you do? Why should I care?",
    ]

    const result = `5 BIO OPTIONS FOR ${name.toUpperCase()}


${biosOutput}


---


Platform: ${platform || "All platforms"}
${platformTip}


---


YOUR BIO SHOULD ANSWER:

1. Who are you?
2. What do you do?
3. Why should someone follow you?


---


PRO TIP: ${randomItem(proTips)}`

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
            Create 5 different bio options with clear formula breakdowns.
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
                <Label htmlFor="achievement">Key Achievement</Label>
                <Input
                  id="achievement"
                  placeholder="e.g., Helped 500+ clients, $1M in sales"
                  value={achievement}
                  onChange={(e) => setAchievement(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="platform">Platform</Label>
                <Select onValueChange={setPlatform}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose platform" />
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
                    Generating...
                  </>
                ) : (
                  <>
                    <User className="mr-2 h-4 w-4" />
                    Generate 5 Bios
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
                placeholder="Your bio options will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
