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
import { Building2, Copy, Check, Loader2 } from "lucide-react"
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

const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()

export default function BusinessNamePage() {
  const [industry, setIndustry] = useState("")
  const [keywords, setKeywords] = useState("")
  const [style, setStyle] = useState("")
  const [audience, setAudience] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateNames = async () => {
    if (!industry) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const keywordList = keywords.split(",").map(k => k.trim()).filter(Boolean)
    
    // Name building blocks
    const prefixes = ["Peak", "Nova", "Prime", "Apex", "True", "Core", "Bold", "Rise", "Flow", "Spark", "Zen", "Pure", "Edge", "Volt", "Wave", "Shift", "Pulse", "Forge", "Nexus", "Hive"]
    const suffixes = ["Hub", "Lab", "Co", "Pro", "HQ", "Zone", "Base", "Mind", "Works", "Craft", "Studio", "House", "Space", "Point", "Verse", "Stack", "Club", "Tribe", "Circle", "Collective"]
    const actions = ["Launch", "Build", "Create", "Grow", "Scale", "Boost", "Level", "Drive", "Power", "Fuel", "Ignite", "Elevate", "Transform", "Amplify", "Accelerate"]
    const qualities = ["Elite", "Premium", "Bright", "Swift", "Smart", "Fresh", "Bold", "Wild", "Clear", "Alpha", "Steady", "Agile", "Sleek", "Keen", "Vivid"]

    // Style-specific patterns
    const namePatterns: Record<string, Array<() => { name: string; why: string }>> = {
      "Modern & Minimal": [
        () => {
          const word = keywordList[0] ? capitalize(keywordList[0]) : randomItem(prefixes)
          return { name: `${word}ly`, why: "Clean, tech-forward, easy to remember" }
        },
        () => {
          const word = industry.split(" ")[0]
          return { name: `${word}.io`, why: "Modern, digital-first, startup vibes" }
        },
        () => {
          const prefix = keywordList[0] ? capitalize(keywordList[0]) : randomItem(prefixes)
          return { name: prefix, why: "Single word, memorable, versatile" }
        },
        () => {
          const word = randomItem(qualities)
          return { name: `${word}${randomItem(["box", "kit", "app", "now"])}`, why: "Punchy, action-oriented, modern" }
        },
        () => {
          const base = keywordList[0] ? capitalize(keywordList[0]) : randomItem(prefixes)
          return { name: `Go${base}`, why: "Dynamic, inviting, action-focused" }
        },
      ],
      "Bold & Edgy": [
        () => {
          const word = keywordList[0] ? keywordList[0].toUpperCase() : randomItem(prefixes).toUpperCase()
          return { name: `${word} ${industry.split(" ")[0].toUpperCase()}`, why: "Strong, confident, industry leader vibe" }
        },
        () => {
          const prefix = keywordList[0] ? capitalize(keywordList[0]) : randomItem(qualities)
          return { name: `${prefix}Punk`, why: "Rebellious, disruptive, memorable" }
        },
        () => {
          const action = randomItem(actions)
          return { name: `${action}Mode`, why: "Action-oriented, energetic, bold" }
        },
        () => {
          const word = randomItem(["Rogue", "Rebel", "Outlaw", "Maverick", "Titan"])
          return { name: `${word} ${capitalize(industry.split(" ")[0])}`, why: "Stands out, challenges norms" }
        },
        () => {
          const prefix = keywordList[0] ? capitalize(keywordList[0]) : randomItem(qualities)
          return { name: `Un${prefix}`, why: "Contrarian, unique positioning" }
        },
      ],
      "Professional & Corporate": [
        () => {
          const word = keywordList[0] ? capitalize(keywordList[0]) : randomItem(prefixes)
          return { name: `${word} & Associates`, why: "Established, credible, B2B friendly" }
        },
        () => {
          const word = keywordList[0] ? capitalize(keywordList[0]) : randomItem(qualities)
          return { name: `${word} Group`, why: "Corporate, scalable, trustworthy" }
        },
        () => {
          return { name: `${industry.split(" ")[0]} Partners`, why: "Professional, partnership-focused" }
        },
        () => {
          const prefix = keywordList[0] ? capitalize(keywordList[0]) : randomItem(prefixes)
          return { name: `${prefix} Consulting`, why: "Expert positioning, service-oriented" }
        },
        () => {
          const word = randomItem(["Cornerstone", "Foundation", "Keystone", "Benchmark", "Standard"])
          return { name: `${word} ${capitalize(industry.split(" ")[0])}`, why: "Reliable, foundational, trusted" }
        },
      ],
      "Playful & Creative": [
        () => {
          const prefix = keywordList[0] ? capitalize(keywordList[0]) : randomItem(qualities)
          return { name: `${prefix}Bee`, why: "Friendly, busy, approachable" }
        },
        () => {
          const word = randomItem(["Happy", "Lucky", "Sunny", "Zippy", "Fizzy"])
          return { name: `${word}${capitalize(industry.split(" ")[0])}`, why: "Positive vibes, memorable" }
        },
        () => {
          return { name: `The ${capitalize(industry.split(" ")[0])} Club`, why: "Community feel, inclusive" }
        },
        () => {
          const word = keywordList[0] ? capitalize(keywordList[0]) : randomItem(["Sprout", "Bloom", "Pop", "Zest", "Spark"])
          return { name: `${word} Studio`, why: "Creative, boutique feel" }
        },
        () => {
          const prefix = randomItem(["Little", "Tiny", "Mini", "Mighty", "Magic"])
          return { name: `${prefix} ${capitalize(industry.split(" ")[0])}`, why: "Endearing, approachable, unique" }
        },
      ],
      "Luxury & Premium": [
        () => {
          const word = keywordList[0] ? capitalize(keywordList[0]) : randomItem(["Luxe", "Elite", "Premier", "Prestige", "Opulent"])
          return { name: `${word} ${capitalize(industry.split(" ")[0])}`, why: "High-end positioning, exclusive" }
        },
        () => {
          return { name: `Maison ${capitalize(industry.split(" ")[0])}`, why: "French elegance, sophisticated" }
        },
        () => {
          const word = randomItem(["Noir", "Blanc", "Or", "Argent", "Velvet"])
          return { name: `${word} & Co`, why: "Timeless, refined, classic luxury" }
        },
        () => {
          const prefix = keywordList[0] ? capitalize(keywordList[0]) : randomItem(qualities)
          return { name: `The ${prefix} Collection`, why: "Curated, exclusive, premium" }
        },
        () => {
          const word = randomItem(["Crown", "Crest", "Royal", "Heritage", "Legacy"])
          return { name: `${word} ${capitalize(industry.split(" ")[0])}`, why: "Regal, established, premium" }
        },
      ],
      "Friendly & Approachable": [
        () => {
          const prefix = keywordList[0] ? capitalize(keywordList[0]) : randomItem(prefixes)
          return { name: `Hey${prefix}`, why: "Casual, inviting, modern" }
        },
        () => {
          return { name: `${capitalize(industry.split(" ")[0])} Buddy`, why: "Helpful, supportive, friendly" }
        },
        () => {
          const word = randomItem(["Neighbor", "Friend", "Helper", "Guide", "Ally"])
          return { name: `Your ${capitalize(industry.split(" ")[0])} ${word}`, why: "Personal, relatable, trustworthy" }
        },
        () => {
          const prefix = keywordList[0] ? capitalize(keywordList[0]) : randomItem(["Simple", "Easy", "Smooth", "Breeze", "Snap"])
          return { name: `${prefix}Path`, why: "Solution-focused, accessible" }
        },
        () => {
          return { name: `Together ${capitalize(industry.split(" ")[0])}`, why: "Community-driven, collaborative" }
        },
      ],
    }

    // Additional creative patterns that work for any style
    const universalPatterns = [
      () => {
        const prefix = keywordList[0] ? capitalize(keywordList[0]) : randomItem(prefixes)
        const suffix = randomItem(suffixes)
        return { name: `${prefix}${suffix}`, why: "Combines strength word with community suffix" }
      },
      () => {
        const word = industry.split(" ")[0]
        return { name: `${word} Collective`, why: "Community-focused, collaborative feel" }
      },
      () => {
        const prefix = randomItem(prefixes)
        const word = keywordList[0] ? capitalize(keywordList[0]) : capitalize(industry.split(" ")[0])
        return { name: `${prefix}${word}`, why: "Compound name, unique combination" }
      },
      () => {
        const action = randomItem(actions)
        const suffix = randomItem(["Lab", "Studio", "Works"])
        return { name: `${action} ${suffix}`, why: "Action-oriented, creative positioning" }
      },
      () => {
        const word = keywordList[1] ? capitalize(keywordList[1]) : randomItem(qualities)
        return { name: `The ${word} Co.`, why: "Classic, trustworthy, scalable" }
      },
    ]

    // Generate names based on style
    const selectedStyle = style || randomItem(Object.keys(namePatterns))
    const styleGenerators = namePatterns[selectedStyle] || namePatterns["Modern & Minimal"]
    
    // Get style-specific names
    const styleNames = shuffleArray(styleGenerators).slice(0, 6).map(fn => fn())
    
    // Get universal names
    const universalNames = shuffleArray(universalPatterns).slice(0, 4).map(fn => fn())
    
    // Combine and shuffle
    const allNames = shuffleArray([...styleNames, ...universalNames]).slice(0, 10)

    // Format output by category
    const categories = {
      "MODERN & CLEAN": allNames.slice(0, 3),
      "CREATIVE & UNIQUE": allNames.slice(3, 6),
      "PROFESSIONAL": allNames.slice(6, 8),
      "BOLD & MEMORABLE": allNames.slice(8, 10),
    }

    let nameCount = 1
    const namesOutput = Object.entries(categories).map(([category, names]) => {
      const namesStr = names.map(n => {
        const str = `${nameCount}. ${n.name}\n   Why it works: ${n.why}`
        nameCount++
        return str
      }).join("\n\n")
      return `CATEGORY: ${category}\n\n${namesStr}`
    }).join("\n\n---\n\n")

    const keywordText = keywordList.length > 0 ? keywordList.join(", ") : "growth, success, innovation"

    const result = `10 Business Name Ideas for ${industry}

Keywords: ${keywordText}
Style: ${selectedStyle}
Target Audience: ${audience || "General"}

---

${namesOutput}

---

NAMING CHECKLIST:

[ ] Easy to spell and pronounce
[ ] Domain available (.com preferred)
[ ] Social handles available
[ ] No trademark conflicts
[ ] Works internationally
[ ] Tells a story or evokes emotion

---

PRO TIPS:

${randomItem([
  "Say it out loud - Does it roll off the tongue?",
  "Write it in a logo - Does it look good visually?",
  "The 'radio test' - Can someone spell it after hearing it once?",
  "Check domain availability before falling in love with a name",
  "Get feedback from your target audience, not just friends and family",
  "Sleep on it - The right name should still feel good tomorrow",
  "Google it - Make sure there's no negative associations",
  "Consider how it'll look in an email address",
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
              <Building2 className="h-5 w-5 text-primary" />
            </div>
            Business Name Generator
          </CardTitle>
          <CardDescription>
            Generate creative, memorable business name ideas with availability checklist.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="industry">Industry / Niche *</Label>
                <Input
                  id="industry"
                  placeholder="e.g., Fitness Coaching, Digital Marketing"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="keywords">Keywords (comma separated)</Label>
                <Input
                  id="keywords"
                  placeholder="e.g., growth, transform, elite, bold"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="style">Brand Style</Label>
                <Select onValueChange={setStyle}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose style" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Modern & Minimal">Modern & Minimal</SelectItem>
                    <SelectItem value="Bold & Edgy">Bold & Edgy</SelectItem>
                    <SelectItem value="Professional & Corporate">Professional & Corporate</SelectItem>
                    <SelectItem value="Playful & Creative">Playful & Creative</SelectItem>
                    <SelectItem value="Luxury & Premium">Luxury & Premium</SelectItem>
                    <SelectItem value="Friendly & Approachable">Friendly & Approachable</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="audience">Target Audience</Label>
                <Input
                  id="audience"
                  placeholder="e.g., Entrepreneurs, Women 25-40"
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <Button
                onClick={generateNames}
                disabled={!industry || loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Building2 className="mr-2 h-4 w-4" />
                    Generate 10 Names
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Generated Names</Label>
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
                placeholder="Your business name ideas will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
