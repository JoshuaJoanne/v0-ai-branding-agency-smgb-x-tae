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
import { BookOpen, Copy, Check, Loader2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function StorytellingPage() {
  const [transformation, setTransformation] = useState("")
  const [struggle, setStruggle] = useState("")
  const [lesson, setLesson] = useState("")
  const [format, setFormat] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateStory = async () => {
    if (!transformation) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const story = `Story Framework: ${transformation}

---

PROBLEM / BEFORE STATE:
I used to ${struggle || "struggle with this exact thing"}.

Every day felt like an uphill battle. I'd wake up and immediately feel the weight of [specific feeling]. The worst part? I thought this was just how life was supposed to be.

I tried everything:
- [Solution 1 that didn't work]
- [Solution 2 that failed]
- [Solution 3 that made things worse]

Nothing worked. I was stuck.

---

TURNING POINT:
Then something shifted.

It wasn't a single moment - it was a series of small realizations that built up over time. The biggest one? I realized I was solving the wrong problem.

I wasn't failing because I lacked [what you thought you lacked]. I was failing because I didn't understand [the real issue].

---

TRANSFORMATION / AFTER STATE:
Now, I ${transformation}.

The journey wasn't easy, but it was worth it. Looking back, I can see exactly what needed to change - and it wasn't what I expected.

---

THE LESSON:
${lesson || "The biggest obstacles aren't external. They're the stories we tell ourselves about what's possible."}

If you're where I was, know this: change is possible. But it starts with questioning everything you think you know about your situation.

---

CTA:
If this resonates, drop a comment. I'd love to hear your story.

---

Format: ${format || "Video/Reel"}

STORY FORMULA:
1. HOOK: Start with a bold before/after statement
2. PROBLEM: Make it relatable and specific
3. TURNING POINT: What changed?
4. TRANSFORMATION: Show the result
5. LESSON: Universal takeaway
6. CTA: Engagement driver`

    setResult(story)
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
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            Storytelling Generator
          </CardTitle>
          <CardDescription>
            Create a complete story framework with problem, turning point, transformation, and lesson.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="transformation">Your Transformation *</Label>
                <Input
                  id="transformation"
                  placeholder="e.g., run a 7-figure business, lost 50 pounds"
                  value={transformation}
                  onChange={(e) => setTransformation(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="struggle">The Struggle / Before</Label>
                <Input
                  id="struggle"
                  placeholder="e.g., work 80-hour weeks, hate looking in the mirror"
                  value={struggle}
                  onChange={(e) => setStruggle(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="lesson">Key Lesson</Label>
                <Textarea
                  id="lesson"
                  placeholder="What's the main takeaway you want people to remember?"
                  value={lesson}
                  onChange={(e) => setLesson(e.target.value)}
                  className="bg-input border-border min-h-[80px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="format">Content Format</Label>
                <Select onValueChange={setFormat}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose format" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Video/Reel">Video/Reel</SelectItem>
                    <SelectItem value="Carousel">Carousel</SelectItem>
                    <SelectItem value="Long-form post">Long-form post</SelectItem>
                    <SelectItem value="Thread">Thread</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={generateStory}
                disabled={!transformation || loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <BookOpen className="mr-2 h-4 w-4" />
                    Generate Story
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Generated Story</Label>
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
                placeholder="Your story framework will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
