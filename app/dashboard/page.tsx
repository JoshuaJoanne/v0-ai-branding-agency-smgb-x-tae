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
import { Lightbulb, Copy, Check, Loader2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ContentIdeasPage() {
  const [niche, setNiche] = useState("")
  const [goal, setGoal] = useState("")
  const [style, setStyle] = useState("")
  const [tone, setTone] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateIdeas = async () => {
    if (!niche) return
    setLoading(true)

    // Simulated AI response - replace with actual API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const ideas = `Here are 10 viral content ideas for your ${niche} brand:

1. "The ${niche} mistake that's costing you thousands" - Expose a common misconception
   Format: Carousel or Reel

2. "I tried ${goal || "this strategy"} for 30 days. Here's what happened."
   Format: Video storytelling

3. "Stop doing X. Start doing Y." - Contrarian take on industry norm
   Format: Text post or Thread

4. "The ${niche} blueprint nobody talks about"
   Format: Long-form carousel (10 slides)

5. "How I went from [struggle] to [success] in ${niche}"
   Format: Personal story Reel

6. "3 ${niche} tools that changed my life"
   Format: Quick tips video

7. "The truth about ${niche} that experts won't tell you"
   Format: Talking head video

8. "POV: You finally understand ${niche}"
   Format: Trending audio Reel

9. "Beginner vs Pro: ${niche} edition"
   Format: Split-screen comparison

10. "If I started in ${niche} today, here's what I'd do"
    Format: Advice-style carousel

Style: ${style || "Educational with personality"}
Tone: ${tone || "Conversational and relatable"}`

    setResult(ideas)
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
              <Lightbulb className="h-5 w-5 text-primary" />
            </div>
            Content Ideas Generator
          </CardTitle>
          <CardDescription>
            Generate 10 viral content ideas tailored to your niche, goals, and style.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="niche">Niche / Industry *</Label>
                <Input
                  id="niche"
                  placeholder="e.g., Fitness coaching, SaaS, Real estate"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal">Content Goal</Label>
                <Select onValueChange={setGoal}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="What do you want to achieve?" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="grow followers">Grow followers</SelectItem>
                    <SelectItem value="drive sales">Drive sales</SelectItem>
                    <SelectItem value="build authority">Build authority</SelectItem>
                    <SelectItem value="increase engagement">Increase engagement</SelectItem>
                    <SelectItem value="generate leads">Generate leads</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="style">Content Style</Label>
                <Select onValueChange={setStyle}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose your style" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Educational">Educational</SelectItem>
                    <SelectItem value="Entertaining">Entertaining</SelectItem>
                    <SelectItem value="Inspirational">Inspirational</SelectItem>
                    <SelectItem value="Behind-the-scenes">Behind-the-scenes</SelectItem>
                    <SelectItem value="Controversial">Controversial takes</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tone">Tone</Label>
                <Select onValueChange={setTone}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose your tone" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Professional">Professional</SelectItem>
                    <SelectItem value="Casual & friendly">Casual & friendly</SelectItem>
                    <SelectItem value="Bold & confident">Bold & confident</SelectItem>
                    <SelectItem value="Empathetic">Empathetic</SelectItem>
                    <SelectItem value="Humorous">Humorous</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={generateIdeas}
                disabled={!niche || loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Lightbulb className="mr-2 h-4 w-4" />
                    Generate 10 Ideas
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Generated Ideas</Label>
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
                placeholder="Your content ideas will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
