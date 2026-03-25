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
import { ImageIcon, Copy, Check, Loader2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ImagePromptsPage() {
  const [subject, setSubject] = useState("")
  const [style, setStyle] = useState("")
  const [platform, setPlatform] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generatePrompts = async () => {
    if (!subject) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const styleText = style || "Minimal"
    const platformText = platform || "Instagram"

    const prompts = `AI Image Prompts for "${subject}"

Style: ${styleText} | Platform: ${platformText}

---

PROMPT 1:

"${subject}, ${styleText.toLowerCase()} style, professional ${platformText.toLowerCase()} aesthetic, soft natural lighting from the left side, shallow depth of field, clean composition with negative space, muted color palette with one accent color, shot on high-end camera, 4k quality, editorial feel"

---

PROMPT 2:

"Flat lay composition of ${subject}, ${styleText.toLowerCase()} design, ${platformText === "Instagram" ? "square format 1:1 ratio" : platformText === "Website" ? "wide format 16:9 ratio" : "vertical format 9:16 ratio"}, overhead shot, marble or textured background, soft shadows, cohesive color story, premium brand aesthetic, natural daylight, high resolution, magazine quality"

---

PROMPT 3:

"${subject} in a ${styleText.toLowerCase()} setting, ${platformText === "Ad" ? "attention-grabbing composition" : "aesthetic lifestyle shot"}, golden hour lighting, bokeh background, rule of thirds composition, ${styleText === "Luxury" ? "rich deep tones, velvet textures" : styleText === "Bold" ? "vibrant contrasting colors, dynamic angles" : styleText === "Aesthetic" ? "dreamy pastel tones, soft focus edges" : "clean white space, geometric elements"}, photorealistic, trending on Pinterest, 8k ultra detailed"

---

CUSTOMIZATION TIPS:

📐 Aspect Ratios:
• Instagram Feed: 1:1 or 4:5
• Instagram Story/Reels: 9:16
• Website Hero: 16:9
• Ad Creative: varies by platform

🎨 Style Keywords to Add:
${styleText === "Luxury" ? "• rich, opulent, velvet, gold accents, deep shadows, sophisticated" : ""}${styleText === "Minimal" ? "• clean, white space, simple, geometric, scandinavian, zen" : ""}${styleText === "Aesthetic" ? "• dreamy, soft, pastel, ethereal, film grain, vintage" : ""}${styleText === "Bold" ? "• vibrant, energetic, neon, dynamic, powerful, striking" : ""}

💡 Pro Tips:
• Add "no text" if you don't want AI-generated text
• Specify "product photography" for clean commercial shots
• Use "lifestyle photography" for context/usage shots
• Add camera specs like "shot on Sony A7III" for realism`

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
              <ImageIcon className="h-5 w-5 text-primary" />
            </div>
            Image Prompt Generator
          </CardTitle>
          <CardDescription>
            Generate detailed prompts for AI image tools like Midjourney and DALL-E.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="subject">What do you want to create? *</Label>
                <Input
                  id="subject"
                  placeholder="e.g., Coffee cup product shot, Fashion portrait, Tech gadget"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="style">Style</Label>
                <Select onValueChange={setStyle}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose your style" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Luxury">Luxury</SelectItem>
                    <SelectItem value="Minimal">Minimal</SelectItem>
                    <SelectItem value="Aesthetic">Aesthetic</SelectItem>
                    <SelectItem value="Bold">Bold</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="platform">Platform</Label>
                <Select onValueChange={setPlatform}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose platform" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Instagram">Instagram</SelectItem>
                    <SelectItem value="Website">Website</SelectItem>
                    <SelectItem value="Ad">Ad</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={generatePrompts}
                disabled={!subject || loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <ImageIcon className="mr-2 h-4 w-4" />
                    Generate Image Prompts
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
                placeholder="Your image prompts will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
