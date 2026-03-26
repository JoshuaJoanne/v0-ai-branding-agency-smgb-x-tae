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
import { Palette, Copy, Check, Loader2 } from "lucide-react"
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

export default function LogoPromptsPage() {
  const [brandName, setBrandName] = useState("")
  const [business, setBusiness] = useState("")
  const [style, setStyle] = useState("")
  const [colors, setColors] = useState("")
  const [symbols, setSymbols] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generatePrompts = async () => {
    if (!brandName || !business) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const selectedStyle = style || "Minimalist and Modern"

    // Style-specific descriptors
    const styleDescriptors: Record<string, string[]> = {
      "Minimalist and Modern": [
        "clean lines, negative space, geometric simplicity",
        "stripped-down aesthetic, elegant simplicity, subtle sophistication",
        "modern minimalism, refined details, purposeful design",
        "sleek and uncluttered, contemporary feel, timeless elegance",
      ],
      "Bold and Energetic": [
        "dynamic angles, vibrant energy, strong visual impact",
        "powerful presence, striking contrasts, attention-grabbing",
        "bold geometry, energetic movement, confident design",
        "impactful visuals, dramatic composition, memorable punch",
      ],
      "Elegant and Luxurious": [
        "refined sophistication, premium quality, timeless elegance",
        "luxury aesthetic, exquisite details, high-end feel",
        "graceful curves, prestigious presence, sophisticated charm",
        "upscale elegance, refined beauty, exclusive positioning",
      ],
      "Playful and Fun": [
        "whimsical charm, friendly appeal, approachable warmth",
        "cheerful energy, fun personality, engaging design",
        "lighthearted style, creative playfulness, joyful expression",
        "friendly vibe, inviting personality, memorable character",
      ],
      "Corporate and Professional": [
        "trustworthy appearance, established credibility, professional polish",
        "corporate elegance, business-appropriate, reliable presence",
        "executive style, authoritative feel, institutional quality",
        "professional standards, dependable design, corporate identity",
      ],
      "Tech and Futuristic": [
        "cutting-edge design, innovative aesthetic, forward-thinking",
        "digital-first approach, tech-forward style, modern innovation",
        "futuristic elements, sleek technology, progressive design",
        "next-gen aesthetic, digital sophistication, tech elegance",
      ],
    }

    // Prompt types with varied templates
    const promptTypes = {
      primary: [
        `Design a professional logo for '${brandName}', a ${business} company. ${randomItem(styleDescriptors[selectedStyle])}. ${colors ? `Color palette: ${colors}.` : "Use a professional color palette that conveys trust and expertise."} ${symbols ? `Incorporate ${symbols} elements subtly.` : ""} The logo should include both an icon/symbol and the brand name. Vector style, clean lines, suitable for print and digital use. White background.`,
        `Create a ${selectedStyle.toLowerCase()} logo for '${brandName}' in the ${business} industry. ${randomItem(styleDescriptors[selectedStyle])}. ${colors ? `Colors: ${colors}.` : "Choose colors that reflect the brand's personality."} ${symbols ? `Include ${symbols} imagery.` : ""} Combine a distinctive icon with elegant typography. Professional quality, scalable design, white background.`,
        `Professional logo design for '${brandName}', a ${business} brand. Style: ${randomItem(styleDescriptors[selectedStyle])}. ${colors ? `Palette: ${colors}.` : ""} ${symbols ? `Featuring ${symbols}.` : ""} Balance iconography with brand name, ensure scalability from favicon to billboard, vector format, clean white background.`,
      ],
      iconMark: [
        `Create a minimalist icon/logomark for '${brandName}' in the ${business} industry. ${randomItem(["Simple geometric shapes", "Abstract representation", "Symbolic imagery", "Clean iconography"])}, ${selectedStyle.toLowerCase()} aesthetic. The icon should work at very small sizes (favicon, app icon) and be instantly recognizable. ${colors ? `Colors: ${colors}.` : "Monochromatic or limited color palette."} Clean, professional, timeless design.`,
        `Design an abstract logomark for '${brandName}' (${business}). ${randomItem(styleDescriptors[selectedStyle])}. Must work as: app icon, favicon, social avatar. ${colors ? `Using ${colors}.` : "Simple color scheme."} ${symbols ? `Inspired by ${symbols}.` : ""} Vector style, highly scalable, memorable silhouette.`,
        `Minimal icon design for '${brandName}'. ${randomItem(["Geometric abstraction", "Symbolic representation", "Iconic simplicity"])} that captures the essence of ${business}. ${randomItem(styleDescriptors[selectedStyle])}. Works perfectly at 16x16px and large scale. ${colors ? colors : "Clean, limited colors"}.`,
      ],
      wordmark: [
        `Design a wordmark logo for '${brandName}'. Custom typography that reflects the ${business} industry. ${randomItem(styleDescriptors[selectedStyle])} lettering. ${colors ? `Colors: ${colors}.` : ""} The text should be the main focus, with ${randomItem(["subtle design elements integrated into the letterforms", "unique character styling", "distinctive typographic treatment", "creative letter connections"])}. Suitable for headers and branding materials.`,
        `Create a typographic logo for '${brandName}' in ${business}. ${randomItem(["Custom lettering", "Bespoke typography", "Unique font treatment"])} with ${randomItem(styleDescriptors[selectedStyle])}. ${colors ? `Palette: ${colors}.` : ""} Focus on the brand name with ${randomItem(["subtle flourishes", "distinctive character shapes", "memorable letter styling"])}. Professional, scalable, vector format.`,
        `Wordmark design: '${brandName}' for ${business}. Typography-focused logo with ${selectedStyle.toLowerCase()} styling. ${colors ? colors : "Appropriate professional colors"}. ${randomItem(["Letter ligatures", "Custom kerning", "Unique character design", "Subtle icon integration"])} within the text. Clean, modern, versatile.`,
      ],
      badge: [
        `Create a badge or emblem-style logo for '${brandName}', a ${business} brand. ${randomItem(styleDescriptors[selectedStyle])} design combining icon and text in a ${randomItem(["circular", "shield-shaped", "crest-style", "rounded rectangle"])} unified shape. ${symbols ? `Include ${symbols}.` : ""} ${colors ? `Colors: ${colors}.` : "Professional color scheme."} Suitable for merchandise, stamps, and premium branding applications.`,
        `Design an emblem logo for '${brandName}' (${business}). ${randomItem(["Badge format", "Seal style", "Crest design", "Encapsulated mark"])} with ${randomItem(styleDescriptors[selectedStyle])}. ${colors ? colors : "Classic color palette"}. ${symbols ? `Featuring ${symbols}.` : ""} Works for packaging, apparel, signage. Professional, timeless, versatile.`,
        `${randomItem(["Vintage-modern", "Classic-contemporary", "Heritage-inspired", "Timeless"])} badge logo for '${brandName}' in ${business}. ${randomItem(styleDescriptors[selectedStyle])}. ${colors ? `Using ${colors}.` : ""} ${symbols ? `Incorporating ${symbols}.` : ""} Enclosed design suitable for stamps, patches, and premium applications.`,
      ],
      creative: [
        `Design an abstract, creative logo for '${brandName}' representing ${business}. ${randomItem(styleDescriptors[selectedStyle])} interpretation that captures the brand essence ${randomItem(["without literal imagery", "through conceptual design", "via abstract symbolism", "using unique visual metaphor"])}. ${colors ? `Color palette: ${colors}.` : "Bold, distinctive colors."} The design should be memorable, versatile, and work across all brand touchpoints.`,
        `Creative logo concept for '${brandName}' (${business}). ${randomItem(["Conceptual abstraction", "Visual metaphor", "Artistic interpretation", "Unique symbolism"])} with ${randomItem(styleDescriptors[selectedStyle])}. ${colors ? colors : "Eye-catching palette"}. ${symbols ? `Drawing from ${symbols}.` : ""} Memorable, conversation-starting, highly distinctive.`,
        `Artistic logo for '${brandName}'. ${randomItem(["Bold conceptual approach", "Creative visual solution", "Distinctive artistic direction"])} for the ${business} space. ${randomItem(styleDescriptors[selectedStyle])}. ${colors ? `Palette: ${colors}.` : ""} Unique, memorable, brand-defining design. Vector format, white background.`,
      ],
    }

    // Select one from each type
    const selectedPrompts = {
      primary: randomItem(promptTypes.primary),
      iconMark: randomItem(promptTypes.iconMark),
      wordmark: randomItem(promptTypes.wordmark),
      badge: randomItem(promptTypes.badge),
      creative: randomItem(promptTypes.creative),
    }

    // AI tool tips - randomize which ones to show
    const midjourneyTips = [
      "--v 6 --stylize 50 (cleaner, more controllable results)",
      "--v 6 --s 100 (balanced creativity and control)",
      "--ar 1:1 (square format for logos)",
      "--no realistic, photograph, 3D (keeps it vector-like)",
      "--tile (useful for pattern-based marks)",
    ]

    const dalleTips = [
      'Start with: "Vector logo design, flat illustration"',
      'Add: "professional quality, Adobe Illustrator style"',
      'Specify: "white background, centered composition"',
      'Include: "high contrast, scalable design"',
      'Use: "brand identity, corporate design" for professional results',
    ]

    const ideogramTips = [
      'Select "Design" mode for best logo results',
      'Add: "typography, brand identity, logo design"',
      "Focus on text rendering quality for wordmarks",
      "Use style references from existing logos you like",
      'Try "minimal" or "corporate" style presets',
    ]

    const prompts = `AI LOGO DESIGN PROMPTS FOR: ${brandName}
Business: ${business}
Style: ${selectedStyle}
Colors: ${colors || "To be determined"}

---

PROMPT 1: Primary Logo (Full)
"${selectedPrompts.primary}"

---

PROMPT 2: Minimal Icon Mark
"${selectedPrompts.iconMark}"

---

PROMPT 3: Wordmark/Logotype
"${selectedPrompts.wordmark}"

---

PROMPT 4: Badge/Emblem Style
"${selectedPrompts.badge}"

---

PROMPT 5: Abstract/Creative
"${selectedPrompts.creative}"

---

MIDJOURNEY PARAMETERS:
${pickRandom(midjourneyTips, 3).map(tip => `• ${tip}`).join("\n")}

DALL-E TIPS:
${pickRandom(dalleTips, 3).map(tip => `• ${tip}`).join("\n")}

IDEOGRAM TIPS:
${pickRandom(ideogramTips, 3).map(tip => `• ${tip}`).join("\n")}

---

TECHNICAL SPECS TO REQUEST:

File Formats Needed:
• SVG (scalable vector)
• PNG (transparent background)
• JPG (white background)
• PDF (print-ready)

Size Variations:
• Full logo (horizontal)
• Stacked logo (vertical)
• Icon only
• Favicon (32x32, 16x16)

Color Versions:
• Full color
• Black on white
• White on black
• Single color

---

Brand: ${brandName}
Industry: ${business}
Style: ${selectedStyle}
Colors: ${colors || "TBD"}

PRO TIP: ${randomItem([
  "Generate 10-20 variations and pick elements you like from each to guide refinement.",
  "The best logos are simple enough to sketch from memory.",
  "Test your logo at small sizes early - complexity fails at favicon scale.",
  "Black and white should work before you add color.",
  "Your logo should look good in 1 second - that's all the time you have.",
])}`

    setResult(prompts)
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
              <Palette className="h-5 w-5 text-primary" />
            </div>
            Logo Prompts Generator
          </CardTitle>
          <CardDescription>
            Professional AI logo design prompts for Midjourney, DALL-E, Ideogram, and other generators.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="brandName">Brand Name *</Label>
                <Input
                  id="brandName"
                  placeholder="e.g., TechNova, GreenLeaf"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="business">Type of Business *</Label>
                <Input
                  id="business"
                  placeholder="e.g., AI Software, Fitness Studio"
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="style">Design Style</Label>
                <Select onValueChange={setStyle}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose a style" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Minimalist and Modern">Minimalist and Modern</SelectItem>
                    <SelectItem value="Bold and Energetic">Bold and Energetic</SelectItem>
                    <SelectItem value="Elegant and Luxurious">Elegant and Luxurious</SelectItem>
                    <SelectItem value="Playful and Fun">Playful and Fun</SelectItem>
                    <SelectItem value="Corporate and Professional">Corporate and Professional</SelectItem>
                    <SelectItem value="Tech and Futuristic">Tech and Futuristic</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="colors">Preferred Colors</Label>
                <Input
                  id="colors"
                  placeholder="e.g., Blue and gold, Earth tones"
                  value={colors}
                  onChange={(e) => setColors(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="symbols">Symbols or Elements</Label>
                <Input
                  id="symbols"
                  placeholder="e.g., Mountain, Lightning, Abstract waves"
                  value={symbols}
                  onChange={(e) => setSymbols(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <Button
                onClick={generatePrompts}
                disabled={!brandName || !business || loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Palette className="mr-2 h-4 w-4" />
                    Generate Logo Prompts
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Generated Prompts</Label>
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
                placeholder="Your logo prompts will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
