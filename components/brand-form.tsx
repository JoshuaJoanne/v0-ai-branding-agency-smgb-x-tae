"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Sparkles, Copy, Check } from "lucide-react"

interface FormData {
  brandName: string
  business: string
  audience: string
  style: string
  colors: string
  symbols: string
}

export function BrandForm() {
  const [formData, setFormData] = useState<FormData>({
    brandName: "",
    business: "",
    audience: "",
    style: "",
    colors: "",
    symbols: "",
  })
  const [generatedPrompt, setGeneratedPrompt] = useState("")
  const [copied, setCopied] = useState(false)

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const generatePrompt = () => {
    const { brandName, business, audience, style, colors, symbols } = formData

    if (!brandName || !business) {
      return
    }

    const prompt = `Design a professional logo for "${brandName}", a ${business} company.

**Target Audience:** ${audience || "General consumers"}

**Style Direction:** ${style || "Modern and clean"}
- The logo should embody ${style?.toLowerCase() || "modern, clean"} design principles
- Balance visual appeal with brand recognition
- Ensure scalability from favicon to billboard size

**Color Palette:** ${colors || "Brand colors to be determined"}
- Primary and secondary color usage
- Consider color psychology for the ${business.toLowerCase()} industry
- Ensure sufficient contrast for accessibility

**Symbolic Elements:** ${symbols || "Abstract or typographic elements"}
- Incorporate ${symbols?.toLowerCase() || "relevant imagery"} that represents the brand's core values
- Create a memorable visual mark
- Consider both icon-only and wordmark variations

**Technical Requirements:**
- Vector-based design suitable for all applications
- Clear silhouette that works in single color
- Balanced negative space
- Professional typography if including brand name

**Deliverables Needed:**
- Primary logo (horizontal and stacked versions)
- Icon/mark only version
- Color and monochrome versions
- Usage guidelines

Create a distinctive, memorable logo that positions ${brandName} as a leader in the ${business.toLowerCase()} space while resonating with ${audience?.toLowerCase() || "their target audience"}.`

    setGeneratedPrompt(prompt)
  }

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(generatedPrompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const isFormValid = formData.brandName && formData.business

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="grid gap-8 md:grid-cols-2">
        {/* Form Section */}
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="brandName" className="text-foreground font-medium">
              Brand Name <span className="text-foreground/50">*</span>
            </Label>
            <Input
              id="brandName"
              placeholder="e.g., TechNova"
              value={formData.brandName}
              onChange={(e) => handleInputChange("brandName", e.target.value)}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="business" className="text-foreground font-medium">
              Type of Business <span className="text-foreground/50">*</span>
            </Label>
            <Input
              id="business"
              placeholder="e.g., AI Software, Fitness Studio, Coffee Shop"
              value={formData.business}
              onChange={(e) => handleInputChange("business", e.target.value)}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="audience" className="text-foreground font-medium">
              Target Audience
            </Label>
            <Input
              id="audience"
              placeholder="e.g., Young professionals, Health-conscious millennials"
              value={formData.audience}
              onChange={(e) => handleInputChange("audience", e.target.value)}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="style" className="text-foreground font-medium">
              Design Style
            </Label>
            <Select onValueChange={(value) => handleInputChange("style", value)}>
              <SelectTrigger className="bg-input border-border text-foreground">
                <SelectValue placeholder="Select a style" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="Minimalist and Modern">Minimalist and Modern</SelectItem>
                <SelectItem value="Bold and Energetic">Bold and Energetic</SelectItem>
                <SelectItem value="Elegant and Luxurious">Elegant and Luxurious</SelectItem>
                <SelectItem value="Playful and Fun">Playful and Fun</SelectItem>
                <SelectItem value="Corporate and Professional">Corporate and Professional</SelectItem>
                <SelectItem value="Vintage and Retro">Vintage and Retro</SelectItem>
                <SelectItem value="Tech and Futuristic">Tech and Futuristic</SelectItem>
                <SelectItem value="Organic and Natural">Organic and Natural</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="colors" className="text-foreground font-medium">
              Preferred Colors
            </Label>
            <Input
              id="colors"
              placeholder="e.g., Deep blue and gold, Coral and white"
              value={formData.colors}
              onChange={(e) => handleInputChange("colors", e.target.value)}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="symbols" className="text-foreground font-medium">
              Symbols or Elements
            </Label>
            <Input
              id="symbols"
              placeholder="e.g., Mountain, Lightning bolt, Abstract waves"
              value={formData.symbols}
              onChange={(e) => handleInputChange("symbols", e.target.value)}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-primary"
            />
          </div>

          <Button
            onClick={generatePrompt}
            disabled={!isFormValid}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
          >
            <Sparkles className="mr-2 h-4 w-4" />
            Generate Logo Prompt
          </Button>
        </div>

        {/* Output Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-foreground font-medium">Generated Prompt</Label>
            {generatedPrompt && (
              <Button
                variant="ghost"
                size="sm"
                onClick={copyToClipboard}
                className="text-foreground/60 hover:text-foreground"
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
          <div className="relative">
            <Textarea
              readOnly
              value={generatedPrompt}
              placeholder="Fill in the form and click 'Generate Logo Prompt' to create your detailed AI prompt..."
              className="min-h-[400px] bg-input border-border text-foreground placeholder:text-muted-foreground resize-none font-mono text-sm"
            />
            {!generatedPrompt && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center text-foreground/40 px-8">
                  <Sparkles className="h-12 w-12 mx-auto mb-4 opacity-30" />
                  <p className="text-sm">Your generated prompt will appear here</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
