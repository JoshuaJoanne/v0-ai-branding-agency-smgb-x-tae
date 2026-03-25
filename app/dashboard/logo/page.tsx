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

    const prompts = `AI LOGO DESIGN PROMPTS FOR: ${brandName}
Business: ${business}
Style: ${style || "Modern & Clean"}
Colors: ${colors || "To be determined"}

---

PROMPT 1: Primary Logo (Full)
"Design a professional logo for '${brandName}', a ${business} company. ${style || "Modern and clean"} design style. ${colors ? `Color palette: ${colors}.` : "Use professional color palette."} ${symbols ? `Incorporate ${symbols} elements.` : ""} The logo should include both an icon/symbol and the brand name. Vector style, clean lines, suitable for print and digital use. White background."

---

PROMPT 2: Minimal Icon Mark
"Create a minimalist icon/logomark for '${brandName}' in the ${business} industry. Simple geometric shapes, ${style || "modern"} aesthetic. The icon should work at very small sizes (favicon, app icon) and be instantly recognizable. ${colors ? `Colors: ${colors}.` : "Monochromatic or limited color palette."} Clean, professional, timeless design."

---

PROMPT 3: Wordmark/Logotype
"Design a wordmark logo for '${brandName}'. Custom typography that reflects the ${business} industry. ${style || "Modern and professional"} lettering. ${colors ? `Colors: ${colors}.` : ""} The text should be the main focus, with subtle design elements integrated into the letterforms. Suitable for headers and branding materials."

---

PROMPT 4: Badge/Emblem Style
"Create a badge or emblem-style logo for '${brandName}', a ${business} brand. ${style || "Classic yet modern"} design combining icon and text in a unified shape. ${symbols ? `Include ${symbols}.` : ""} ${colors ? `Colors: ${colors}.` : "Professional color scheme."} Suitable for merchandise, stamps, and premium branding applications."

---

PROMPT 5: Abstract/Creative
"Design an abstract, creative logo for '${brandName}' representing ${business}. ${style || "Modern and unique"} interpretation that captures the brand essence without literal imagery. ${colors ? `Color palette: ${colors}.` : "Bold, distinctive colors."} The design should be memorable, versatile, and work across all brand touchpoints."

---

MIDJOURNEY PARAMETERS:
--v 6 --stylize 50 (cleaner results)
--ar 1:1 (square format)
--no realistic, photograph, 3D

DALL-E TIPS:
Start with: "Vector logo design, flat illustration"
Add: "professional quality, Adobe Illustrator style"
Specify: "white background, centered"

IDEOGRAM TIPS:
Select "Design" mode
Add: "typography, brand identity"
Focus on text rendering quality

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
Style: ${style || "Modern professional"}
Colors: ${colors || "TBD"}`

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
