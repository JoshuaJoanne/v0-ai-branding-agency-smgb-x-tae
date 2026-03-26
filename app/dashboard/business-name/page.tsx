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

const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()

// Strategic naming analysis
function analyzeNamingStrategy(industry: string, style: string, audience: string) {
  const industryLower = industry.toLowerCase()
  
  // Industry-specific naming guidance
  let industryInsight = ""
  let audienceConsideration = ""
  let namingTip = ""
  
  const isTech = /tech|software|saas|app|digital|ai|startup/.test(industryLower)
  const isCreative = /design|creative|art|content|media|agency/.test(industryLower)
  const isService = /consulting|coach|service|freelanc|agency/.test(industryLower)
  const isEcommerce = /retail|shop|store|ecommerce|product|brand/.test(industryLower)
  const isHealth = /health|wellness|fitness|coach|therapy/.test(industryLower)
  
  if (isTech) {
    industryInsight = "Tech names benefit from being short, memorable, and domain-friendly. Avoid hyphens. Made-up words trademark easier."
    namingTip = "Check if the .com and social handles are available BEFORE you fall in love with a name."
  } else if (isCreative) {
    industryInsight = "Creative industry names should feel... creative. Unexpected combinations, evocative words, or names with personality stand out."
    namingTip = "Your name is part of your portfolio. Make it reflect the quality of work you do."
  } else if (isService) {
    industryInsight = "Service business names should build trust. Clear beats clever. People need to understand what you do quickly."
    namingTip = "Consider including what you do OR who you serve in the name. Clarity accelerates trust."
  } else if (isEcommerce) {
    industryInsight = "E-commerce names should be easy to spell, say, and remember. Avoid anything that sounds similar to competitors."
    namingTip = "Say the name out loud 10 times. If it feels awkward, it probably is."
  } else if (isHealth) {
    industryInsight = "Health and wellness names should feel calming and trustworthy. Avoid anything that sounds clinical or corporate."
    namingTip = "Names with soft sounds (L, M, N) feel more approachable than hard sounds (K, T, X)."
  } else {
    industryInsight = "Strong business names are memorable, easy to spell, and create the right first impression."
    namingTip = "Test your top 3 names with 5 people in your target market. Their reactions tell you everything."
  }
  
  // Audience-specific considerations
  if (audience) {
    const audienceLower = audience.toLowerCase()
    if (/young|gen z|millennial|student/.test(audienceLower)) {
      audienceConsideration = "Younger audiences prefer casual, punchy names. Traditional corporate names can feel dated to them."
    } else if (/professional|executive|b2b|corporate|enterprise/.test(audienceLower)) {
      audienceConsideration = "Professional audiences value credibility. Consider more established-sounding names with gravitas."
    } else if (/creative|artist|freelanc/.test(audienceLower)) {
      audienceConsideration = "Creative audiences appreciate bold, unique names that show personality and differentiation."
    } else {
      audienceConsideration = "Consider what associations your target audience has with different name styles."
    }
  }
  
  return { industryInsight, audienceConsideration, namingTip }
}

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

    // Different output formats
    const outputFormats = ["categorized", "with-reasoning", "quick-list", "domain-focused"]
    const selectedFormat = randomItem(outputFormats)

    const keywordList = keywords.split(",").map(k => k.trim()).filter(Boolean)
    const mainKeyword = keywordList[0] || industry.split(" ")[0]
    
    // Name building blocks - massive variety
    const prefixes = shuffleArray(["Peak", "Nova", "Prime", "Apex", "True", "Core", "Bold", "Rise", "Flow", "Spark", "Zen", "Pure", "Edge", "Volt", "Wave", "Shift", "Pulse", "Forge", "Nexus", "Hive", "Bloom", "Dash", "Aura", "Sync", "Flex", "Lume", "Beam", "Orbit", "Echo", "Vibe"])
    const suffixes = shuffleArray(["Hub", "Lab", "Co", "Pro", "HQ", "Zone", "Base", "Mind", "Works", "Craft", "Studio", "House", "Space", "Point", "Verse", "Stack", "Club", "Tribe", "Circle", "Collective", "Agency", "Group", "Media", "Digital", "Creative"])
    const actions = shuffleArray(["Launch", "Build", "Create", "Grow", "Scale", "Boost", "Level", "Drive", "Power", "Fuel", "Ignite", "Elevate", "Transform", "Amplify", "Accelerate", "Unlock", "Ascend", "Master"])
    const qualities = shuffleArray(["Elite", "Premium", "Bright", "Swift", "Smart", "Fresh", "Bold", "Wild", "Clear", "Alpha", "Steady", "Agile", "Sleek", "Keen", "Vivid", "Vital", "Calm", "Lush"])

    // Generate unique names with different methods
    const nameGenerators = [
      // Method 1: Prefix + Industry word
      () => {
        const prefix = randomItem(prefixes)
        const industryWord = capitalize(industry.split(" ")[0])
        return {
          name: `${prefix}${industryWord}`,
          why: `Combines strength prefix with industry clarity`,
          method: "Compound"
        }
      },
      // Method 2: Keyword + Suffix
      () => {
        const keyword = capitalize(mainKeyword)
        const suffix = randomItem(suffixes)
        return {
          name: `${keyword} ${suffix}`,
          why: `Your keyword paired with a professional suffix`,
          method: "Classic"
        }
      },
      // Method 3: Made-up tech word
      () => {
        const bases = ["Avi", "Cleo", "Dex", "Zeno", "Luma", "Nori", "Vex", "Quil", "Tova", "Mira"]
        const endings = ["fy", "ly", "io", "ify", "er", "o", "a", "i", "x", "y"]
        const base = randomItem(bases)
        const ending = randomItem(endings)
        return {
          name: `${base}${ending}`,
          why: `Modern, tech-forward, easy to trademark`,
          method: "Invented"
        }
      },
      // Method 4: Action + Target
      () => {
        const action = randomItem(actions)
        const targets = ["Minds", "Brands", "Dreams", "Goals", "Growth", "Impact", "Results", "Success"]
        return {
          name: `${action} ${randomItem(targets)}`,
          why: `Action-oriented, results-focused`,
          method: "Action"
        }
      },
      // Method 5: The [Quality] [Noun]
      () => {
        const quality = randomItem(qualities)
        const nouns = ["Path", "Way", "Method", "Code", "Edge", "Shift", "Move", "Play"]
        return {
          name: `The ${quality} ${randomItem(nouns)}`,
          why: `Distinctive with "The" - feels established`,
          method: "Definitive"
        }
      },
      // Method 6: Portmanteau
      () => {
        const word1 = capitalize(mainKeyword).slice(0, 3)
        const word2 = randomItem(["verse", "wave", "flow", "sync", "hub", "rise", "shift", "mint"])
        return {
          name: `${word1}${word2}`,
          why: `Unique blend of your keyword + modern suffix`,
          method: "Portmanteau"
        }
      },
      // Method 7: [Name] & Co / & Associates
      () => {
        const formats = [`${capitalize(mainKeyword)} & Co`, `${capitalize(mainKeyword)} & Associates`, `${capitalize(mainKeyword)} Group`]
        return {
          name: randomItem(formats),
          why: `Classic, trustworthy, scalable`,
          method: "Traditional"
        }
      },
      // Method 8: Go/Hey/My prefix
      () => {
        const starters = ["Go", "Hey", "My", "Get", "Try"]
        const word = capitalize(mainKeyword)
        return {
          name: `${randomItem(starters)}${word}`,
          why: `Friendly, approachable, action-oriented`,
          method: "Casual"
        }
      },
      // Method 9: Single powerful word
      () => {
        const powerWords = shuffleArray(["Beacon", "Catalyst", "Maven", "Anchor", "Ember", "Summit", "Harbor", "Compass", "Venture", "Pioneer"])
        return {
          name: randomItem(powerWords),
          why: `Single word = memorable, versatile, premium feel`,
          method: "Single Word"
        }
      },
      // Method 10: [Industry] + Creative suffix
      () => {
        const creativeSuffixes = ["ology", "ery", "ism", "ista", "ica", "ium"]
        const base = capitalize(industry.split(" ")[0])
        return {
          name: `${base}${randomItem(creativeSuffixes)}`,
          why: `Creates a new word around your industry`,
          method: "Neologism"
        }
      },
      // Method 11: Two keywords combined
      () => {
        const word1 = capitalize(mainKeyword)
        const word2 = keywordList[1] ? capitalize(keywordList[1]) : randomItem(qualities)
        return {
          name: `${word1}${word2}`,
          why: `Combines two meaningful words`,
          method: "Double"
        }
      },
      // Method 12: [Adjective] [Industry]
      () => {
        const adjectives = ["Brilliant", "Radiant", "Infinite", "Elevated", "Refined", "Curated", "Authentic"]
        const industryWord = capitalize(industry.split(" ")[0])
        return {
          name: `${randomItem(adjectives)} ${industryWord}`,
          why: `Descriptive + clear positioning`,
          method: "Descriptive"
        }
      },
      // Method 13: Alliterative
      () => {
        const letter = mainKeyword.charAt(0).toUpperCase()
        const alliteratives: Record<string, string[]> = {
          "A": ["Ace", "Arrow", "Atlas"], "B": ["Bold", "Bright", "Beyond"], "C": ["Core", "Clear", "Craft"],
          "D": ["Dynamic", "Direct", "Drive"], "E": ["Elite", "Edge", "Evolve"], "F": ["First", "Fresh", "Forward"],
          "G": ["Growth", "Glow", "Gain"], "H": ["Hub", "Harbor", "Horizon"], "I": ["Impact", "Ignite", "Infinite"],
          "J": ["Journey", "Jolt", "Jump"], "K": ["Key", "Kinetic", "Keen"], "L": ["Launch", "Level", "Lift"],
          "M": ["Momentum", "Maven", "Master"], "N": ["Next", "Nova", "North"], "O": ["Origin", "Orbit", "Onward"],
          "P": ["Peak", "Pulse", "Prime"], "Q": ["Quest", "Quick", "Quality"], "R": ["Rise", "Reach", "Rapid"],
          "S": ["Spark", "Swift", "Summit"], "T": ["Transform", "True", "Thrive"], "U": ["Up", "Ultra", "Unified"],
          "V": ["Venture", "Vivid", "Vital"], "W": ["Wave", "Win", "Wild"], "X": ["Xcel", "Xtend", "Xpand"],
          "Y": ["Yield", "Yes", "Yonder"], "Z": ["Zen", "Zero", "Zone"]
        }
        const words = alliteratives[letter] || alliteratives["S"]
        return {
          name: `${randomItem(words)} ${capitalize(mainKeyword)}`,
          why: `Alliteration = memorable and catchy`,
          method: "Alliterative"
        }
      },
      // Method 14: Location-inspired (without actual location)
      () => {
        const locations = ["North", "South", "East", "West", "Central", "Urban", "Coastal", "Valley", "Highland"]
        const industryWord = capitalize(industry.split(" ")[0])
        return {
          name: `${randomItem(locations)} ${industryWord}`,
          why: `Geographic feel without being limiting`,
          method: "Geographic"
        }
      },
      // Method 15: Metaphorical
      () => {
        const metaphors = ["Lighthouse", "Bridge", "Gateway", "Cornerstone", "Foundation", "Keystone", "Trailhead", "Launchpad"]
        const industryWord = capitalize(industry.split(" ")[0])
        return {
          name: `${randomItem(metaphors)} ${industryWord}`,
          why: `Metaphor creates meaning and memorability`,
          method: "Metaphorical"
        }
      },
    ]

    // Generate 10 unique names
    const shuffledGenerators = shuffleArray(nameGenerators)
    const generatedNames = shuffledGenerators.slice(0, 10).map(gen => gen())

    // Build output based on format
    let namesOutput = ""
    
    if (selectedFormat === "categorized") {
      const modern = generatedNames.slice(0, 3)
      const creative = generatedNames.slice(3, 6)
      const professional = generatedNames.slice(6, 8)
      const bold = generatedNames.slice(8, 10)
      
      namesOutput = `MODERN & CLEAN:\n\n${modern.map((n, i) => `${i + 1}. ${n.name}\n   Why: ${n.why}`).join("\n\n")}\n\n\n---\n\n\nCREATIVE & UNIQUE:\n\n${creative.map((n, i) => `${i + 4}. ${n.name}\n   Why: ${n.why}`).join("\n\n")}\n\n\n---\n\n\nPROFESSIONAL:\n\n${professional.map((n, i) => `${i + 7}. ${n.name}\n   Why: ${n.why}`).join("\n\n")}\n\n\n---\n\n\nBOLD & MEMORABLE:\n\n${bold.map((n, i) => `${i + 9}. ${n.name}\n   Why: ${n.why}`).join("\n\n")}`
    } else if (selectedFormat === "with-reasoning") {
      namesOutput = generatedNames.map((n, i) => 
        `${i + 1}. ${n.name}\n\n   Method: ${n.method}\n   Why it works: ${n.why}`
      ).join("\n\n\n")
    } else if (selectedFormat === "quick-list") {
      namesOutput = generatedNames.map((n, i) => 
        `${i + 1}. ${n.name}`
      ).join("\n\n")
      namesOutput += "\n\n\n(Check domain availability for your favorites!)"
    } else {
      // domain-focused
      namesOutput = generatedNames.map((n, i) => {
        const domainSuggestions = [
          n.name.toLowerCase().replace(/\s+/g, "") + ".com",
          "get" + n.name.toLowerCase().replace(/\s+/g, "") + ".com",
          n.name.toLowerCase().replace(/\s+/g, "") + ".io",
          "try" + n.name.toLowerCase().replace(/\s+/g, "") + ".com",
        ]
        return `${i + 1}. ${n.name}\n\n   Try: ${randomItem(domainSuggestions)}\n   Why: ${n.why}`
      }).join("\n\n\n")
    }

    const keywordText = keywordList.length > 0 ? keywordList.join(", ") : "Not specified"

    const namingChecklist = shuffleArray([
      "Easy to spell and pronounce",
      "Domain available (.com preferred)",
      "Social handles available",
      "No trademark conflicts",
      "Works internationally",
      "Tells a story or evokes emotion",
      "Easy to remember after one mention",
      "Looks good as a logo",
      "Passes the radio test (can spell after hearing)",
      "No unintended meanings in other languages",
    ]).slice(0, 6)

    const proTips = [
      "Say it out loud 10 times. Does it still feel good?",
      "Write it in a logo sketch. Does it look good visually?",
      "The 'radio test' - Can someone spell it after hearing it once?",
      "Check domain availability before falling in love with a name.",
      "Get feedback from your target audience, not just friends and family.",
      "Sleep on it - The right name should still feel good tomorrow.",
      "Google it - Make sure there's no negative associations.",
      "Check the name works as an email address.",
      "Test it in a sentence: 'I work at [name]' - does it sound right?",
    ]

// Get strategic analysis
    const strategy = analyzeNamingStrategy(industry, style, audience)

    const result = `STRATEGIC BUSINESS NAME IDEAS FOR: ${industry.toUpperCase()}


ASSISTANT INSIGHT:

${strategy.industryInsight}

${strategy.audienceConsideration ? `Audience Note: ${strategy.audienceConsideration}` : ""}

Naming Tip: ${strategy.namingTip}


---


BRIEF:

Keywords: ${keywordText}
Style: ${style || "Mixed"}
Target: ${audience || "General"}


---


${namesOutput}


---


NAMING CHECKLIST:

${namingChecklist.map(item => `[ ] ${item}`).join("\n")}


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
