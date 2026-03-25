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
import { Video, Copy, Check, Loader2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function VideoPromptsPage() {
  const [topic, setTopic] = useState("")
  const [format, setFormat] = useState("")
  const [platform, setPlatform] = useState("")
  const [duration, setDuration] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generatePrompts = async () => {
    if (!topic) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const prompts = `VIDEO CONTENT IDEAS FOR: ${topic}
Format: ${format || "Reel/Short"}
Platform: ${platform || "Instagram"}
Duration: ${duration || "30-60 seconds"}

---

VIDEO IDEA 1: The Quick Tip
Title: "One ${topic} hack that changed everything"
Hook (0-3s): "Stop doing ${topic} wrong"
Format: Talking head with text overlay
Structure:
- Hook: Bold claim
- Problem: What most people do
- Solution: Your quick tip
- CTA: "Follow for more"
Duration: 30 seconds

---

VIDEO IDEA 2: The Behind-the-Scenes
Title: "Day in my life doing ${topic}"
Hook (0-3s): "POV: You're finally getting results"
Format: Vlog style with voiceover
Structure:
- Morning routine setup
- Main activity montage
- Key moment/insight
- Results/outcome
Duration: 60 seconds

---

VIDEO IDEA 3: The Tutorial
Title: "How to ${topic} in 60 seconds"
Hook (0-3s): "Save this for later"
Format: Screen recording or demonstration
Structure:
- State the goal
- Step 1 (quick)
- Step 2 (quick)
- Step 3 (quick)
- Final result
Duration: 45-60 seconds

---

VIDEO IDEA 4: The Story
Title: "How I went from [before] to [after] with ${topic}"
Hook (0-3s): "I used to [struggle], now I [success]"
Format: Talking head with B-roll
Structure:
- Before state (pain)
- Turning point
- What changed
- After state (gain)
- How you can too
Duration: 60-90 seconds

---

VIDEO IDEA 5: The Trend Remix
Title: "[Trending sound] but make it ${topic}"
Hook (0-3s): Use trending audio
Format: Trend format with your twist
Structure:
- Follow trend structure
- Add your niche angle
- Include value
- Soft CTA
Duration: 15-30 seconds

---

SCRIPT TEMPLATE:

HOOK (0-3 seconds):
[Pattern interrupt or bold statement about ${topic}]

CONTEXT (3-10 seconds):
"Here's the thing about ${topic}..."
[Brief setup of the problem or situation]

VALUE (10-40 seconds):
"What actually works is..."
[Your main points, tips, or story]

CTA (Last 5-10 seconds):
"Follow for more ${topic} tips"
OR "Comment [word] if you want the full breakdown"
OR "Link in bio for the complete guide"

---

PLATFORM-SPECIFIC TIPS:

${platform === "TikTok" ? `
TikTok Best Practices:
• Use trending sounds (check daily)
• Text on screen is essential
• Hook in first 1 second
• Loop your ending to beginning
• Use 3-5 relevant hashtags
• Post 1-3x per day` : ""}

${platform === "Instagram" ? `
Instagram Reels Best Practices:
• Original audio performs well
• High-quality visuals matter
• Use text overlays
• 7-15 seconds gets most shares
• Use 3-5 hashtags
• Share to Stories after posting` : ""}

${platform === "YouTube" ? `
YouTube Shorts Best Practices:
• Vertical 9:16 ratio
• Under 60 seconds
• Add #Shorts to title
• Clear thumbnail frame
• End with subscribe CTA
• Repurpose from long-form` : ""}

---

ENGAGEMENT BOOSTERS:
• Ask a question in the first 3 seconds
• Use "You" language (not "I")
• Include numbers (3 tips, 5 ways)
• Create curiosity gaps
• End with open loops

Generated for: ${topic}
Optimized for: ${platform || "All platforms"}`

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
              <Video className="h-5 w-5 text-primary" />
            </div>
            Video Prompts Generator
          </CardTitle>
          <CardDescription>
            Ideas and prompts for video content that gets views on any platform.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="topic">Video Topic *</Label>
                <Input
                  id="topic"
                  placeholder="e.g., Morning routines, Building a business"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="format">Video Format</Label>
                <Select onValueChange={setFormat}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose format" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Talking head">Talking head</SelectItem>
                    <SelectItem value="Tutorial">Tutorial</SelectItem>
                    <SelectItem value="Vlog style">Vlog style</SelectItem>
                    <SelectItem value="Trend/Meme">Trend/Meme</SelectItem>
                    <SelectItem value="Story time">Story time</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="platform">Platform</Label>
                <Select onValueChange={setPlatform}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Where will you post?" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Instagram">Instagram Reels</SelectItem>
                    <SelectItem value="TikTok">TikTok</SelectItem>
                    <SelectItem value="YouTube">YouTube Shorts</SelectItem>
                    <SelectItem value="All platforms">All platforms</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Duration</Label>
                <Select onValueChange={setDuration}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="How long?" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="15-30 seconds">15-30 seconds (quick tip)</SelectItem>
                    <SelectItem value="30-60 seconds">30-60 seconds (standard)</SelectItem>
                    <SelectItem value="60-90 seconds">60-90 seconds (in-depth)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={generatePrompts}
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
                    <Video className="mr-2 h-4 w-4" />
                    Generate Video Ideas
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Generated Video Ideas</Label>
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
                placeholder="Your video ideas will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
