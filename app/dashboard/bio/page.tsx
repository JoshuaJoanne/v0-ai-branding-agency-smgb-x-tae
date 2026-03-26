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

    // Bio templates categorized by style
    const bioTemplates = {
      authority: [
        {
          name: "The Expert",
          template: `${name} | ${role}\n${achievement || `Helping ${randomItem(["thousands", "hundreds", "clients worldwide"])} achieve results`}\n${randomItem(["Building in public", "Sharing what works", "Documenting the journey"])} | ${randomItem(["DM for collabs", "Let's connect", "Open to partnerships"])}`,
          formula: "Name + Title + Credibility + CTA"
        },
        {
          name: "The Specialist",
          template: `${name}\n${role} | ${randomItem(["Featured in", "As seen on", "Trusted by"])} ${randomItem(["100+ brands", "Fortune 500s", "leading companies"])}\n${achievement || `${randomItem(["Expert", "Specialist", "Authority"])} in delivering results`}\n${randomItem(["Link below", "Resources in bio", "Free guide available"])}`,
          formula: "Name + Role + Social proof + Achievement + CTA"
        },
        {
          name: "The Credentialed",
          template: `${name} | ${role}\n${randomItem(["Certified", "Licensed", "Accredited"])} ${role.toLowerCase()}\n${achievement || `${randomItem(["10+ years", "15+ years", "Decade"])} of experience`}\n${randomItem(["Book a call", "Free consultation", "Work with me"])} below`,
          formula: "Name + Title + Credentials + Experience + CTA"
        },
      ],
      relatable: [
        {
          name: "The Friendly Guide",
          template: `${randomItem(["Just", "Simply", "Really just"])} a ${role.toLowerCase()} who ${randomItem(["figured some stuff out", "learned the hard way", "loves to share"])}.\n${randomItem(["Sharing what actually works", "No BS advice", "Real talk only"])} (not theory)\n${achievement || `${randomItem(["Results speak louder", "Here to help", "In the trenches with you"])} `}\n${randomItem(["Free resources", "Helpful content", "Guides"]} below`},
          formula: "Humble intro + Value prop + Social proof + CTA"
        },
        {
          name: "The Real One",
          template: `${name} | ${randomItem(["Still learning", "Forever student", "Growing daily"])}\n${role} sharing ${randomItem(["the real journey", "honest takes", "unfiltered advice"])}\n${achievement || `${randomItem(["Making mistakes so you don't have to", "Documenting the process", "Keeping it real"])}`}\n${randomItem(["DMs always open", "Let's chat", "Say hi"])}`,
          formula: "Name + Humble positioning + Authentic value + CTA"
        },
        {
          name: "The Connector",
          template: `${randomItem(["Your new", "That", "The"])} ${role.toLowerCase()} ${randomItem(["friend", "bestie", "buddy"])}\n${randomItem(["Here to make", "Making", "Simplifying"])} ${role.toLowerCase().split(" ")[0]} ${randomItem(["less overwhelming", "actually fun", "make sense"])}\n${achievement || randomItem(["No gatekeeping here", "Sharing everything I know", "All the secrets, free"])}\nFollow along`,
          formula: "Friendly position + Value promise + Generosity + Simple CTA"
        },
      ],
      bold: [
        {
          name: "The Transformer",
          template: `${name}\nI help ${randomItem(["ambitious people", "driven individuals", "action-takers"])} achieve ${randomItem(["extraordinary", "remarkable", "life-changing"])} results\n${achievement || `${randomItem(["Built multiple 6-figure businesses", "Transformed 500+ lives", "Generated $1M+ for clients"])}`}\nLink = ${randomItem(["your shortcut", "the fast track", "your next level"])}`,
          formula: "Name + Clear offer + Proof + Urgency CTA"
        },
        {
          name: "The Bold Statement",
          template: `${name} | ${role}\n${randomItem(["Doing what they said couldn't be done", "Proving them all wrong", "Building the impossible"])}\n${achievement || `${randomItem(["Top 1% in my field", "Industry disruptor", "Leading the change"])}`}\n${randomItem(["Ready to level up?", "Join the movement", "Let's build"])} Link below`,
          formula: "Name + Title + Bold claim + Achievement + CTA"
        },
        {
          name: "The No-Fluff Expert",
          template: `${role}. ${randomItem(["Period.", "That's it.", "Full stop."])}\n${randomItem(["No fluff", "No BS", "Straight talk"])}. ${randomItem(["Just results", "Real strategies", "Actual value"]}.\n${achievement || randomItem(["Numbers don't lie", "Results speak", "Proof in the pudding"])}\n${randomItem(["Tap the link", "Check below", "Link in bio"])} or ${randomItem(["keep scrolling", "stay stuck", "miss out"])}`,
          formula: "Direct title + Anti-fluff statement + Proof + Challenge CTA"
        },
      ],
      story: [
        {
          name: "The Transformation",
          template: `From ${randomItem(["broke", "lost", "stuck", "confused"])} to ${role.toLowerCase()}\n${achievement || `Now ${randomItem(["living the dream", "doing what I love", "helping others do the same"])}`}\nShowing you the ${randomItem(["blueprint", "roadmap", "exact path"])} daily\nFollow for ${randomItem(["no-BS advice", "real talk", "the truth"])}`,
          formula: "Transformation + Current state + Value + CTA"
        },
        {
          name: "The Journey",
          template: `${randomItem(["Plot twist:", "Chapter 2:", "New season:"])} ${name} became a ${role.toLowerCase()}\n${achievement || `${randomItem(["Against all odds", "Despite the doubters", "When everyone said no"])}`}\n${randomItem(["Documenting", "Sharing", "Capturing"])} the ${randomItem(["journey", "process", "adventure"])}\nYour turn is ${randomItem(["coming", "next", "closer than you think"])}`,
          formula: "Story hook + Achievement + Activity + Encouraging CTA"
        },
        {
          name: "The Before/After",
          template: `${randomItem(["2 years ago", "Not long ago", "Once upon a time"])}: ${randomItem(["struggling", "clueless", "starting from zero"])}\n${randomItem(["Today", "Now", "These days"])}: ${role} ${randomItem(["changing lives", "making impact", "living proof"])}\n${achievement || "Your story can change too"}\n${randomItem(["Start here", "Begin below", "First step in link"])}`,
          formula: "Before state + After state + Encouragement + CTA"
        },
      ],
      minimal: [
        {
          name: "The Clean",
          template: `${name}\n${role}\n${achievement || randomItem(["Making the complex simple", "Clarity through chaos", "Less noise, more signal"])}\n${randomItem(["Link in bio", "Resources below", "Tap here"])}`,
          formula: "Name + Role + One-liner + CTA"
        },
        {
          name: "The Essentialist",
          template: `${name} | ${role}\n${achievement || randomItem(["Quality over quantity", "Focused on what matters", "Keeping it simple"])}\n${randomItem(["Link", "Bio", "Below"])} for ${randomItem(["resources", "more", "everything"])}`,
          formula: "Name + Role + Philosophy + Minimal CTA"
        },
        {
          name: "The Zen",
          template: `${name}\n${role.split(" ")[0]} ${randomItem(["enthusiast", "advocate", "believer"])}\n${achievement || randomItem(["Simplicity wins", "Less is more", "Focus = freedom"])}\n${randomItem(["More", "Links", "Resources"])} below`,
          formula: "Name + Simple role + Mantra + CTA"
        },
      ],
    }

    // Platform-specific adjustments
    const platformTips: Record<string, string> = {
      Instagram: "Use line breaks and emojis strategically. Keep it scannable.",
      TikTok: "Short and punchy wins. Lead with personality.",
      LinkedIn: "Professional tone, but still human. Include credentials.",
      "Twitter/X": "160 characters max. Every word counts.",
      YouTube: "Can be longer. Include channel value prop clearly.",
    }

    // Select one bio from each category
    const selectedBios = Object.entries(bioTemplates).map(([category, templates]) => {
      const selected = randomItem(templates)
      return {
        category: category.charAt(0).toUpperCase() + category.slice(1),
        ...selected
      }
    })

    // Shuffle and format
    const shuffledBios = shuffleArray(selectedBios)

    const biosOutput = shuffledBios.map((bio, i) => 
      `BIO ${i + 1}: The ${bio.name} Bio (${bio.category})\n${bio.template}\n\nFormula: ${bio.formula}`
    ).join("\n\n---\n\n")

    const platformTip = platform && platformTips[platform]
      ? `\nPLATFORM TIP (${platform}): ${platformTips[platform]}`
      : ""

    const result = `5 Bio Options for ${name}

---

${biosOutput}

---

Platform: ${platform || "All platforms"}
${platformTip}

PRO TIP: Your bio should answer three questions:
1. Who are you?
2. What do you do?
3. Why should someone follow you?

${randomItem([
  "Test different bios and track which one gets more profile visits.",
  "Change your bio monthly to keep it fresh and relevant.",
  "Your bio is prime real estate - make every character count.",
  "A good bio makes people want to see your content AND follow.",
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
