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
  const [topic, setTopic] = useState("")
  const [goal, setGoal] = useState("")
  const [slideCount, setSlideCount] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateSlides = async () => {
    if (!topic) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const slides = `INSTAGRAM STORY SLIDES: ${topic}
Goal: ${goal || "Engagement"}
Slides: ${slideCount || "5-7"}

---

SLIDE 1: THE HOOK
Visual: Bold text on solid background
Text: "The ${topic} secret nobody told you..."
Sticker: Add poll - "Want to know?" Yes/No
Design: High contrast, attention-grabbing

---

SLIDE 2: THE PROBLEM
Visual: You talking to camera OR text overlay
Text: "Most people struggle with ${topic} because..."
Tip: Use "Add Yours" sticker for engagement
Design: Relatable, empathetic tone

---

SLIDE 3: THE INSIGHT
Visual: Text carousel or infographic style
Text: "Here's what actually works:"
Include: 3 bullet points max
Design: Clean, easy to read

---

SLIDE 4: THE VALUE
Visual: Tips or steps format
Text: 
"Step 1: [Action]
Step 2: [Action]  
Step 3: [Action]"
Sticker: Quiz sticker about the content
Design: Numbered, scannable

---

SLIDE 5: THE PROOF
Visual: Screenshot, testimonial, or result
Text: "This helped [X people] achieve [result]"
Tip: Use real numbers when possible
Design: Social proof focused

---

SLIDE 6: THE CTA
Visual: Clear call-to-action slide
Text: ${goal === "DMs" ? '"DM me the word READY to get started"' :
goal === "Sales" ? '"Tap the link in bio to grab yours"' :
goal === "Followers" ? '"Follow for more tips like this"' :
'"Save this for later"'}
Sticker: Link sticker or DM prompt
Design: Simple, one clear action

---

SLIDE 7: THE REMINDER
Visual: Soft ask / value reminder
Text: "Don't forget to save this series"
Sticker: Countdown for upcoming content
Design: Friendly, casual

---

PRO TIPS:
• Post stories between 11am-1pm or 7pm-9pm
• Use 2-3 stickers max per story
• Reply to every DM within 1 hour
• Add captions for accessibility
• Use brand colors consistently

ENGAGEMENT BOOSTERS:
• Poll stickers increase views by 20%
• Question boxes drive DMs
• Countdown stickers create urgency
• Quiz stickers boost watch time`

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
            Story Slides Generator
          </CardTitle>
          <CardDescription>
            Create Instagram story slides that convert for sales, engagement, or DMs.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="topic">Story Topic *</Label>
                <Input
                  id="topic"
                  placeholder="e.g., Productivity tips, Product launch"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal">Story Goal</Label>
                <Select onValueChange={setGoal}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="What's your goal?" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="DMs">Drive DMs</SelectItem>
                    <SelectItem value="Sales">Drive sales</SelectItem>
                    <SelectItem value="Followers">Grow followers</SelectItem>
                    <SelectItem value="Engagement">Boost engagement</SelectItem>
                    <SelectItem value="Saves">Get saves</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="slideCount">Number of Slides</Label>
                <Select onValueChange={setSlideCount}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="How many slides?" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="3-4">3-4 slides (quick tip)</SelectItem>
                    <SelectItem value="5-7">5-7 slides (standard)</SelectItem>
                    <SelectItem value="8-10">8-10 slides (deep dive)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={generateSlides}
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
