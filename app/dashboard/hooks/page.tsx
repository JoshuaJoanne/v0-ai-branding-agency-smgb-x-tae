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
import { Zap, Copy, Check, Loader2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HooksPage() {
  const [topic, setTopic] = useState("")
  const [hookType, setHookType] = useState("")
  const [platform, setPlatform] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateHooks = async () => {
    if (!topic) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const hooks = `10 Scroll-Stopping Hooks for "${topic}"

1. "Nobody talks about this, but..."
   Delivery: Start quiet, then build intensity

2. "I was today years old when I learned..."
   Delivery: Genuine surprise in your voice

3. "Stop scrolling if you..."
   Delivery: Direct eye contact, pause after "if you"

4. "This ${topic} hack saved me 10 hours a week"
   Delivery: Show the result first

5. "Here's why everyone is wrong about ${topic}"
   Delivery: Confident, slightly controversial tone

6. "POV: You just discovered the secret to ${topic}"
   Delivery: Lean in like sharing a secret

7. "I made $X doing this one thing with ${topic}"
   Delivery: Numbers grab attention - be specific

8. "The ${topic} mistake I wish I knew earlier"
   Delivery: Vulnerable, relatable energy

9. "Watch this before you [common action in your niche]"
   Delivery: Urgency in voice, hand gesture to screen

10. "If you're struggling with ${topic}, this is for you"
    Delivery: Empathetic, direct to camera

Platform: ${platform || "All platforms"}
Hook Type: ${hookType || "Mixed"}

PRO TIP: The first 3 seconds determine if people watch. Lead with emotion or curiosity, not context.`

    setResult(hooks)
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
              <Zap className="h-5 w-5 text-primary" />
            </div>
            Hook Generator
          </CardTitle>
          <CardDescription>
            Create 10 scroll-stopping hooks with delivery tips for maximum impact.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="topic">Topic / Subject *</Label>
                <Input
                  id="topic"
                  placeholder="e.g., Building a personal brand, Weight loss"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="hookType">Hook Type</Label>
                <Select onValueChange={setHookType}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose hook style" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Curiosity">Curiosity-based</SelectItem>
                    <SelectItem value="Controversial">Controversial</SelectItem>
                    <SelectItem value="Story">Story-based</SelectItem>
                    <SelectItem value="Question">Question-based</SelectItem>
                    <SelectItem value="Statistic">Statistic-based</SelectItem>
                    <SelectItem value="Challenge">Challenge-based</SelectItem>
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
                    <SelectItem value="Instagram Reels">Instagram Reels</SelectItem>
                    <SelectItem value="TikTok">TikTok</SelectItem>
                    <SelectItem value="YouTube Shorts">YouTube Shorts</SelectItem>
                    <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                    <SelectItem value="Twitter/X">Twitter/X</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={generateHooks}
                disabled={!topic || loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 h-4 w-4" />
                    Generate 10 Hooks
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Generated Hooks</Label>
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
                placeholder="Your hooks will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
