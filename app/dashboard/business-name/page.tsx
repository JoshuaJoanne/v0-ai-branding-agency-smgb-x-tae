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
  const [useAI, setUseAI] = useState(true)

  const generateNames = async () => {
    if (!industry) return
    setLoading(true)

    // Try AI generation first
    if (useAI) {
      try {
        const response = await fetch("/api/ai/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "business-names",
            data: { industry, keywords, style, audience }
          })
        })
        
        if (response.ok) {
          const { result: aiResult } = await response.json()
          if (Array.isArray(aiResult)) {
            const { industryInsight, namingTip } = analyzeNamingStrategy(industry, style, audience)
            
            const namesOutput = aiResult.map((n: { name: string; why: string; method: string }, i: number) => 
              `${i + 1}. ${n.name}\n\n   Method: ${n.method}\n   Why it works: ${n.why}`
            ).join("\n\n\n")

            const keywordText = keywords || "Not specified"
            const output = `BUSINESS NAME IDEAS FOR: ${industry.toUpperCase()}\nKeywords: ${keywordText}\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n${namesOutput}\n\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nPRO TIP: ${namingTip}\n\nINDUSTRY INSIGHT: ${industryInsight}`

            setResult(output)
            setLoading(false)
            return
          }
        }
      } catch (error) {
        console.error("AI generation failed, falling back to templates:", error)
      }
    }

    // Fallback to template-based generation
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Different output formats
    const outputFormats = ["categorized", "with-reasoning", "quick-list", "domain-focused"]
    const selectedFormat = randomItem(outputFormats)

    const keywordList = keywords.split(",").map(k => k.trim()).filter(Boolean)
    const mainKeyword = keywordList[0] || industry.split(" ")[0]
    const industryLower = industry.toLowerCase()
    const industryWord = capitalize(industry.split(" ")[0])
    
    // Detect industry type for contextual naming
    const isFitness = /fitness|gym|workout|training|health|wellness/.test(industryLower)
    const isCoaching = /coach|mentor|consult|teach|training/.test(industryLower)
    const isMarketing = /marketing|digital|social|media|content|brand/.test(industryLower)
    const isDesign = /design|creative|art|photo|video|visual/.test(industryLower)
    const isTech = /tech|software|app|saas|digital|ai/.test(industryLower)
    const isBeauty = /beauty|skincare|makeup|salon|spa|hair/.test(industryLower)
    const isFood = /food|restaurant|cafe|bakery|catering|chef/.test(industryLower)
    const isFinance = /finance|money|invest|wealth|accounting/.test(industryLower)
    const isRealEstate = /real estate|property|home|realty/.test(industryLower)
    
    // Industry-specific word banks
    const getIndustryPrefixes = () => {
      if (isFitness) return ["Peak", "Iron", "Flex", "Power", "Strong", "Fit", "Active", "Vital", "Forge", "Grind"]
      if (isCoaching) return ["Elevate", "Ascend", "Thrive", "Empower", "Rise", "Unlock", "Ignite", "Catalyst", "Transform", "Clarity"]
      if (isMarketing) return ["Buzz", "Viral", "Amplify", "Echo", "Reach", "Engage", "Click", "Pixel", "Signal", "Pulse"]
      if (isDesign) return ["Pixel", "Canvas", "Craft", "Studio", "Form", "Palette", "Vision", "Artisan", "Frame", "Sketch"]
      if (isTech) return ["Code", "Byte", "Logic", "Stack", "Cloud", "Data", "Node", "Sync", "Loop", "Debug"]
      if (isBeauty) return ["Glow", "Radiant", "Bloom", "Lush", "Pure", "Velvet", "Blush", "Serene", "Flawless", "Luxe"]
      if (isFood) return ["Savor", "Harvest", "Fresh", "Craft", "Taste", "Table", "Plate", "Spice", "Fork", "Flavor"]
      if (isFinance) return ["Capital", "Summit", "Horizon", "Trust", "Equity", "Apex", "Fortune", "Legacy", "Cornerstone", "Pinnacle"]
      if (isRealEstate) return ["Nest", "Haven", "Keystone", "Threshold", "Domain", "Harbor", "Foundation", "Dwelling", "Vista", "Estate"]
      return ["Peak", "Nova", "Prime", "Apex", "True", "Core", "Bold", "Rise", "Flow", "Spark"]
    }
    
    const getIndustrySuffixes = () => {
      if (isFitness) return ["Fitness", "Performance", "Athletics", "Training", "Movement", "Strength", "Body", "Method"]
      if (isCoaching) return ["Coaching", "Academy", "Method", "Institute", "Path", "Journey", "Collective", "Circle"]
      if (isMarketing) return ["Media", "Digital", "Agency", "Marketing", "Social", "Creative", "Studios", "Labs"]
      if (isDesign) return ["Studio", "Creative", "Design", "Labs", "Works", "Collective", "Visual", "Atelier"]
      if (isTech) return ["Labs", "Tech", "Systems", "Solutions", "Digital", "Software", "IO", "Dev"]
      if (isBeauty) return ["Beauty", "Studio", "Aesthetics", "Skin", "Spa", "Salon", "Glam", "Glow"]
      if (isFood) return ["Kitchen", "Eats", "Provisions", "Co", "Table", "Pantry", "Bites", "Culinary"]
      if (isFinance) return ["Capital", "Financial", "Wealth", "Advisory", "Partners", "Group", "Ventures", "Assets"]
      if (isRealEstate) return ["Realty", "Properties", "Homes", "Real Estate", "Group", "Partners", "Estates", "Living"]
      return ["Co", "Pro", "HQ", "Zone", "Works", "Studio", "House", "Labs"]
    }
    
    const getIndustryActions = () => {
      if (isFitness) return ["Train", "Build", "Push", "Lift", "Move", "Sweat", "Crush", "Sculpt"]
      if (isCoaching) return ["Grow", "Transform", "Elevate", "Unlock", "Achieve", "Master", "Evolve", "Breakthrough"]
      if (isMarketing) return ["Launch", "Boost", "Scale", "Grow", "Amplify", "Convert", "Engage", "Captivate"]
      if (isDesign) return ["Create", "Craft", "Design", "Build", "Shape", "Envision", "Conceptualize", "Illustrate"]
      if (isTech) return ["Build", "Code", "Deploy", "Scale", "Automate", "Integrate", "Innovate", "Develop"]
      return ["Launch", "Build", "Create", "Grow", "Scale", "Boost", "Drive", "Transform"]
    }
    
    const prefixes = shuffleArray(getIndustryPrefixes())
    const suffixes = shuffleArray(getIndustrySuffixes())
    const actions = shuffleArray(getIndustryActions())
    const qualities = shuffleArray(["Elite", "Premium", "Bright", "Swift", "Smart", "Fresh", "Bold", "Clear", "Alpha", "Agile"])

    // Generate unique names with different methods - all contextual to the industry/keywords
    const nameGenerators = [
      // Method 1: Industry Prefix + Keyword
      () => {
        const prefix = randomItem(prefixes)
        const keyword = capitalize(mainKeyword)
        return {
          name: `${prefix} ${keyword}`,
          why: `Industry-relevant prefix paired with your keyword`,
          method: "Contextual"
        }
      },
      // Method 2: Keyword + Industry Suffix
      () => {
        const keyword = capitalize(mainKeyword)
        const suffix = randomItem(suffixes)
        return {
          name: `${keyword} ${suffix}`,
          why: `Your keyword with an industry-appropriate suffix`,
          method: "Classic"
        }
      },
      // Method 3: Industry-specific compound
      () => {
        const prefix = randomItem(prefixes)
        return {
          name: `${prefix}${industryWord}`,
          why: `Clear industry positioning with dynamic prefix`,
          method: "Compound"
        }
      },
      // Method 4: Action + Keyword
      () => {
        const action = randomItem(actions)
        const keyword = capitalize(mainKeyword)
        return {
          name: `${action} ${keyword}`,
          why: `Action-oriented, shows what you do with your focus area`,
          method: "Action"
        }
      },
      // Method 5: The [Keyword] [Industry Noun]
      () => {
        const keyword = capitalize(mainKeyword)
        const suffix = randomItem(suffixes)
        return {
          name: `The ${keyword} ${suffix}`,
          why: `Distinctive with "The" - feels established and authoritative`,
          method: "Definitive"
        }
      },
      // Method 6: Portmanteau with keyword
      () => {
        const word1 = capitalize(mainKeyword).slice(0, 4)
        const industryEndings = isFitness ? ["fit", "flex", "form"] : 
                                isMarketing ? ["buzz", "reach", "amp"] :
                                isDesign ? ["viz", "art", "form"] :
                                isTech ? ["tech", "code", "sync"] :
                                ["hub", "flow", "sync"]
        return {
          name: `${word1}${randomItem(industryEndings)}`,
          why: `Unique blend of your keyword with industry-specific ending`,
          method: "Portmanteau"
        }
      },
      // Method 7: [Keyword] & Co / Group
      () => {
        const keyword = capitalize(mainKeyword)
        const formats = [`${keyword} & Co`, `${keyword} Collective`, `${keyword} Group`]
        return {
          name: randomItem(formats),
          why: `Classic, trustworthy, works for your ${industry} business`,
          method: "Traditional"
        }
      },
      // Method 8: Prefix + Keyword compound
      () => {
        const starters = isFitness ? ["Go", "Get", "Be"] :
                        isMarketing ? ["Go", "Try", "Use"] :
                        isCoaching ? ["Be", "Get", "Become"] :
                        ["Go", "Get", "Try"]
        const keyword = capitalize(mainKeyword)
        return {
          name: `${randomItem(starters)}${keyword}`,
          why: `Friendly, action-oriented, perfect for ${industry}`,
          method: "Casual"
        }
      },
      // Method 9: Industry-specific power word
      () => {
        const industryPowerWords = isFitness ? ["Titan", "Beast", "Champion", "Warrior", "Apex", "Summit"] :
                                   isCoaching ? ["Maven", "Catalyst", "Compass", "Lighthouse", "Beacon", "Guide"] :
                                   isMarketing ? ["Catalyst", "Signal", "Beacon", "Pulse", "Spark", "Momentum"] :
                                   isDesign ? ["Canvas", "Palette", "Vision", "Frame", "Studio", "Atelier"] :
                                   isTech ? ["Node", "Stack", "Core", "Matrix", "Nexus", "Grid"] :
                                   ["Beacon", "Catalyst", "Maven", "Summit", "Venture", "Pioneer"]
        return {
          name: randomItem(industryPowerWords),
          why: `Single powerful word that resonates with ${industry}`,
          method: "Single Word"
        }
      },
      // Method 10: [Keyword] + Creative industry suffix
      () => {
        const keyword = capitalize(mainKeyword)
        const creativeSuffixes = isFitness ? ["lete", "form", "fit"] :
                                 isMarketing ? ["ify", "ly", "amp"] :
                                 isDesign ? ["ery", "ista", "io"] :
                                 ["ify", "ly", "io"]
        return {
          name: `${keyword}${randomItem(creativeSuffixes)}`,
          why: `Creates a new word around your core focus`,
          method: "Neologism"
        }
      },
      // Method 11: Two keywords combined
      () => {
        const word1 = capitalize(mainKeyword)
        const word2 = keywordList[1] ? capitalize(keywordList[1]) : randomItem(prefixes)
        return {
          name: `${word1}${word2}`,
          why: `Combines your keywords into a unique brand name`,
          method: "Double"
        }
      },
      // Method 12: [Quality] [Keyword/Industry]
      () => {
        const adjectives = isFitness ? ["Peak", "Elite", "Prime", "Optimal", "Ultimate"] :
                          isCoaching ? ["Clarity", "Breakthrough", "Transformative", "Visionary"] :
                          isMarketing ? ["Bold", "Viral", "Dynamic", "Impactful"] :
                          ["Brilliant", "Elevated", "Refined", "Curated", "Authentic"]
        return {
          name: `${randomItem(adjectives)} ${capitalize(mainKeyword)}`,
          why: `Descriptive positioning around your focus`,
          method: "Descriptive"
        }
      },
      // Method 13: Alliterative with keyword
      () => {
        const letter = mainKeyword.charAt(0).toUpperCase()
        const alliteratives: Record<string, string[]> = {
          "A": ["Ace", "Alpha", "Apex"], "B": ["Bold", "Bright", "Beyond"], "C": ["Core", "Clear", "Craft"],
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
          why: `Alliteration makes your keyword more memorable`,
          method: "Alliterative"
        }
      },
      // Method 14: Metaphor + Industry context
      () => {
        const metaphors = isFitness ? ["Forge", "Summit", "Peak", "Arena", "Foundation"] :
                         isCoaching ? ["Compass", "Lighthouse", "Bridge", "Gateway", "Path"] :
                         isMarketing ? ["Launchpad", "Catalyst", "Spark", "Signal", "Beacon"] :
                         isDesign ? ["Canvas", "Palette", "Frame", "Lens", "Blueprint"] :
                         ["Lighthouse", "Bridge", "Gateway", "Cornerstone", "Foundation"]
        return {
          name: `${randomItem(metaphors)} ${capitalize(mainKeyword)}`,
          why: `Metaphor creates meaning around your focus area`,
          method: "Metaphorical"
        }
      },
      // Method 15: Keyword-first with modifier
      () => {
        const modifiers = isFitness ? ["Pro", "Elite", "Prime", "Peak"] :
                         isCoaching ? ["Path", "Way", "Method", "Academy"] :
                         isMarketing ? ["Lab", "Studio", "Agency", "Digital"] :
                         ["Pro", "Plus", "Prime", "Labs"]
        return {
          name: `${capitalize(mainKeyword)} ${randomItem(modifiers)}`,
          why: `Leads with your keyword, adds professional modifier`,
          method: "Keyword-First"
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
