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
import { Layers, Copy, Check, Loader2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function StorySlidesPage() {
  const [product, setProduct] = useState("")
  const [goal, setGoal] = useState("")
  const [tone, setTone] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateSlides = async () => {
    if (!product) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const goalText = goal || "Sales"
    const toneText = tone || "Relatable"

    const slides = `Instagram Story Slides for "${product}"

Goal: ${goalText} | Tone: ${toneText}

---

SLIDE 1 - HOOK
"Wait... you're still doing ${product.toLowerCase()} the hard way?"
[Use bold text, eye-catching color]
[Add a shocked face sticker]

---

SLIDE 2 - PROBLEM / PAIN POINT
"I used to spend HOURS trying to figure this out..."
"Sound familiar? 👀"
[Use a relatable photo or behind-the-scenes moment]

---

SLIDE 3 - VALUE / INSIGHT
"Here's what nobody tells you about ${product}:"
"The secret isn't working harder—it's working smarter."
[Add bullet points with key insights]

---

SLIDE 4 - SOLUTION / OFFER
"That's exactly why I created this..."
"${product} made simple. Finally."
[Show your product/service]
[Add a sneak peek or preview]

---

SLIDE 5 - CALL TO ACTION
${goalText === "Sales" ? '"Tap the link to get started 🔗"\n"Limited spots available!"' : ''}${goalText === "Engagement" ? '"Drop a 🙋 if this is you!"\n"Share this with someone who needs it"' : ''}${goalText === "DMs" ? '"DM me \\"READY\\" and I\'ll send you the details"\n"Only for action-takers 💪"' : ''}
[Add countdown sticker or poll for engagement]

---

PRO TIPS:
• Use consistent fonts and colors across all slides
• Add music that matches your ${toneText.toLowerCase()} tone
• Post during peak hours for maximum reach
• End with an interactive element (poll, slider, question)`

    setResult(slides)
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
              <Layers className="h-5 w-5 text-primary" />
            </div>
            Story Slide Generator
          </CardTitle>
          <CardDescription>
            Create Instagram story slides that convert for sales, engagement, or DMs.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="product">What is your product? *</Label>
                <Input
                  id="product"
                  placeholder="e.g., Online course, Coaching program, Digital product"
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal">What is your goal?</Label>
                <Select onValueChange={setGoal}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose your goal" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Sales">Sales</SelectItem>
                    <SelectItem value="Engagement">Engagement</SelectItem>
                    <SelectItem value="DMs">DMs</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tone">Pick your tone</Label>
                <Select onValueChange={setTone}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose your tone" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Relatable">Relatable</SelectItem>
                    <SelectItem value="Bold">Bold</SelectItem>
                    <SelectItem value="Luxury">Luxury</SelectItem>
                    <SelectItem value="Educational">Educational</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={generateSlides}
                disabled={!product || loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Layers className="mr-2 h-4 w-4" />
                    Generate Story Slides
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Generated Slides</Label>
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
                placeholder="Your story slides will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
