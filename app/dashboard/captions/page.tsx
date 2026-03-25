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
import { MessageSquare, Copy, Check, Loader2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function CaptionsPage() {
  const [topic, setTopic] = useState("")
  const [cta, setCta] = useState("")
  const [tone, setTone] = useState("")
  const [length, setLength] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateCaption = async () => {
    if (!topic) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const caption = `Full Caption for "${topic}"

---

HOOK:
Stop doing ${topic} the hard way.

BODY:
I used to spend hours trying to figure this out. Countless late nights. Endless trial and error. Sound familiar?

Here's what changed everything:

VALUE POINT 1:
I stopped trying to do it alone. The fastest path to success is learning from someone who's already done it.

VALUE POINT 2:
I focused on systems, not willpower. When you build the right framework, results become inevitable.

VALUE POINT 3:
I embraced imperfect action. Progress beats perfection every single time.

The truth? Most people overcomplicate ${topic}. They think they need more information when what they really need is implementation.

CTA:
${cta || "Save this post and come back when you need a reminder."}

---

HASHTAGS:
#${topic.replace(/\s+/g, "")} #personalgrowth #mindset #successmindset #motivation #entrepreneurlife #growthmindset #selfimprovement #levelup #buildyourdream

---

Tone: ${tone || "Inspirational"}
Length: ${length || "Medium"}

PRO TIP: Break up text with line breaks every 1-2 sentences for mobile readability.`

    setResult(caption)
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
              <MessageSquare className="h-5 w-5 text-primary" />
            </div>
            Caption Generator
          </CardTitle>
          <CardDescription>
            Create complete captions with hook, body, value points, CTA, and hashtags.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="topic">Post Topic *</Label>
                <Input
                  id="topic"
                  placeholder="e.g., Morning routine tips, Product launch"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cta">Call to Action</Label>
                <Input
                  id="cta"
                  placeholder="e.g., Link in bio, Comment 'READY'"
                  value={cta}
                  onChange={(e) => setCta(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tone">Tone</Label>
                <Select onValueChange={setTone}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose tone" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Inspirational">Inspirational</SelectItem>
                    <SelectItem value="Educational">Educational</SelectItem>
                    <SelectItem value="Conversational">Conversational</SelectItem>
                    <SelectItem value="Bold & Direct">Bold & Direct</SelectItem>
                    <SelectItem value="Vulnerable & Honest">Vulnerable & Honest</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="length">Caption Length</Label>
                <Select onValueChange={setLength}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose length" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Short (1-2 lines)">Short (1-2 lines)</SelectItem>
                    <SelectItem value="Medium (paragraph)">Medium (paragraph)</SelectItem>
                    <SelectItem value="Long (story format)">Long (story format)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={generateCaption}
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
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Generate Caption
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Generated Caption</Label>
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
                placeholder="Your caption will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
