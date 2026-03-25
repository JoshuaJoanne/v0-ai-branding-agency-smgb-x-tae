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
  const [goal, setGoal] = useState("")
  const [tone, setTone] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generatePrompts = async () => {
    if (!topic) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const goalText = goal || "Views"
    const toneText = tone || "Relatable"

    const prompts = `Video Content Ideas for "${topic}"

Goal: ${goalText} | Tone: ${toneText}

---

VIDEO IDEA 1: The "Wait, What?" Hook

📝 Concept: Start with something unexpected or controversial about ${topic}

🎣 Hook: "Everything you know about ${topic} is wrong..."

📣 What to say/do:
- Open with a bold statement that challenges common beliefs
- Share 3 things people get wrong
- End with the "real" way to approach it
- Keep each point under 10 seconds

📐 Suggested angle: Direct to camera, confident energy, quick cuts

---

VIDEO IDEA 2: The "Day in My Life" Format

📝 Concept: Show your routine/process related to ${topic}

🎣 Hook: "POV: You finally figure out ${topic}..."

📣 What to say/do:
- Start mid-action (no intros)
- Show behind-the-scenes moments
- Include one "aha" moment or tip
- ${toneText === "Relatable" ? "Keep it real — show mistakes too" : toneText === "Bold" ? "Flex your results confidently" : toneText === "Educational" ? "Explain your reasoning at each step" : "Tell the story with emotion and detail"}

📐 Suggested angle: Mix of POV shots and talking head, natural lighting

---

VIDEO IDEA 3: The "Storytime" Format

📝 Concept: Share a personal story about ${topic}

🎣 Hook: "The moment that changed everything about how I see ${topic}..."

📣 What to say/do:
- Set the scene quickly (who, what, where)
- Build tension with a problem/challenge
- Reveal the turning point
- Share the lesson learned
- ${goalText === "Views" ? "End with a cliffhanger or twist" : goalText === "Engagement" ? "Ask viewers if they've experienced this" : "Tie it back to your offer/solution"}

📐 Suggested angle: Close-up talking head, emotional connection, slower pacing

---

VIDEO IDEA 4: The "Quick Tips" Format

📝 Concept: Rapid-fire value about ${topic}

🎣 Hook: "3 ${topic} tips in 30 seconds — save this"

📣 What to say/do:
- Jump straight into tip #1
- Use text on screen for each tip
- Keep energy high and pace fast
- End with "follow for more" or CTA

📐 Suggested angle: Dynamic, multiple angles, trending audio

---

VIDEO IDEA 5: The "Before/After" Format

📝 Concept: Show transformation related to ${topic}

🎣 Hook: "I tried ${topic} for 30 days. Here's what happened."

📣 What to say/do:
- Show the "before" state quickly
- Document key moments of the journey
- Reveal the "after" with impact
- Share what you learned

📐 Suggested angle: Split screen or transition effects, documentary style

---

FILMING TIPS:

🎬 For ${goalText}:
${goalText === "Views" ? "• Use trending sounds\n• Hook in first 1 second\n• Keep under 15 seconds for max reach" : ""}${goalText === "Engagement" ? "• Ask questions throughout\n• Use polls/quizzes in stories\n• End with conversation starter" : ""}${goalText === "Sales" ? "• Focus on transformation/results\n• Include social proof\n• Clear CTA with urgency" : ""}

🎤 For ${toneText} tone:
${toneText === "Relatable" ? "• Be imperfect on purpose\n• Share struggles, not just wins\n• Use casual language" : ""}${toneText === "Bold" ? "• Strong eye contact\n• Confident body language\n• Make declarative statements" : ""}${toneText === "Educational" ? "• Use visual aids/examples\n• Break down complex ideas\n• Repeat key points" : ""}${toneText === "Storytelling" ? "• Build suspense\n• Use pauses for effect\n• Show emotion" : ""}`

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
            Video Prompt Generator
          </CardTitle>
          <CardDescription>
            Generate ideas and prompts for video content that gets views, engagement, or sales.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="topic">What is your video about? *</Label>
                <Input
                  id="topic"
                  placeholder="e.g., Morning routine, Product review, Tutorial"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal">Goal</Label>
                <Select onValueChange={setGoal}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose your goal" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Views">Views</SelectItem>
                    <SelectItem value="Engagement">Engagement</SelectItem>
                    <SelectItem value="Sales">Sales</SelectItem>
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
                    <SelectItem value="Relatable">Relatable</SelectItem>
                    <SelectItem value="Bold">Bold</SelectItem>
                    <SelectItem value="Educational">Educational</SelectItem>
                    <SelectItem value="Storytelling">Storytelling</SelectItem>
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
                    Generate Video Prompts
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
                placeholder="Your video prompts will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
