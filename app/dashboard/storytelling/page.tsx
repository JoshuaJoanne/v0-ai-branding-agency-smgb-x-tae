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

// Utility functions for randomization
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

const randomItem = <T,>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)]
}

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

    // Dynamic story elements
    const feelings = ["the weight of failure", "complete overwhelm", "paralyzing doubt", "crushing anxiety", "suffocating pressure", "endless frustration"]
    const failedSolutions = [
      "Following every guru's advice blindly",
      "Reading book after book without action",
      "Copying what seemed to work for others",
      "Trying to do everything at once",
      "Waiting for the perfect moment",
      "Overthinking every decision",
      "Seeking validation instead of results",
      "Chasing shortcuts that led nowhere",
    ]
    const turningPointTriggers = [
      "Then something shifted.",
      "But then, everything changed.",
      "That's when it hit me.",
      "The breakthrough came unexpectedly.",
      "One conversation changed my trajectory.",
      "A single realization rewired my thinking.",
      "And then the light bulb moment happened.",
      "What happened next surprised even me.",
    ]
    const realizations = [
      "I was solving the wrong problem entirely",
      "I had been focusing on symptoms, not root causes",
      "My biggest obstacle was my own limiting beliefs",
      "Success wasn't about adding more, but subtracting",
      "The answers were always inside me, just buried",
      "I needed to unlearn before I could learn",
      "My approach was fundamentally flawed",
      "I was my own biggest barrier",
    ]
    const ctaOptions = [
      "If this resonates, drop a comment. I'd love to hear your story.",
      "Which part hit you the hardest? Let me know below.",
      "Save this for when you need a reminder that change is possible.",
      "Share this with someone who needs to hear it today.",
      "Tag someone on this same journey.",
      "What's your story? I want to hear it.",
      "Follow for more real talk about transformation.",
      "DM me if you're ready to start your own journey.",
    ]
    const lessonDefaults = [
      "The biggest obstacles aren't external. They're the stories we tell ourselves about what's possible.",
      "Change doesn't require perfection. It requires commitment to imperfect action.",
      "Your past doesn't define your future. Your decisions do.",
      "The path forward is rarely straight, but it's always forward.",
      "What feels like an ending is often just the beginning in disguise.",
      "Growth happens in the discomfort. Embrace it.",
      "You don't have to have it all figured out. You just have to start.",
      "The only failure is giving up. Everything else is feedback.",
    ]

    // Format-specific adjustments
    const formatStructures: Record<string, { intro: string; style: string }> = {
      "Video/Reel": {
        intro: "Start with direct eye contact, pauses between key moments",
        style: "Personal, conversational, emotionally expressive"
      },
      "Carousel": {
        intro: "Each slide = one key beat of the story",
        style: "Punchy text, visual breaks, progressive revelation"
      },
      "Long-form post": {
        intro: "Hook in first line, then immersive narrative",
        style: "Detailed, descriptive, paint the full picture"
      },
      "Thread": {
        intro: "Each tweet = one complete thought with cliffhanger",
        style: "Bite-sized, tension-building, retweet-worthy moments"
      },
    }

    const selectedFormat = format || randomItem(Object.keys(formatStructures))
    const formatInfo = formatStructures[selectedFormat]

    // Build unique problem section
    const problemIntros = [
      `I used to ${struggle || "struggle with this exact thing"}.`,
      `${randomItem(["Not long ago", "A few years back", "Once upon a time"])}, I was ${struggle || "completely stuck"}.`,
      `If you had told me ${randomItem(["a year ago", "back then", "in those days"])} that I would ${transformation}, I would have laughed.`,
      `The old me? ${randomItem(["A mess", "Completely lost", "Barely surviving"])}.`,
    ]

    const problemDetails = [
      `Every day felt like ${randomItem(["an uphill battle", "swimming against the current", "running on empty", "fighting invisible walls"])}. I'd wake up and immediately feel ${randomItem(feelings)}.`,
      `I was ${randomItem(["exhausted", "burnt out", "running on fumes", "barely holding on"])}. The weight of ${randomItem(["expectations", "failure", "uncertainty", "endless trying"])} was crushing me.`,
      `Looking back, I was ${randomItem(["in survival mode", "just going through the motions", "completely disconnected", "lost in the noise"])}. I thought this was just how life was supposed to be.`,
    ]

    const selectedFailures = shuffleArray(failedSolutions).slice(0, 3)

    // Build unique turning point
    const turningPointMoment = randomItem(turningPointTriggers)
    const turningPointDetail = [
      `It wasn't a single moment - it was a series of small realizations that built up over time. The biggest one? ${randomItem(realizations)}.`,
      `${randomItem(["A mentor", "A friend", "A random conversation", "A book", "A podcast"])} said something that shattered my assumptions. They told me I was ${randomItem(realizations)}.`,
      `I ${randomItem(["hit rock bottom", "reached my breaking point", "finally got fed up", "had enough"])} and realized that ${randomItem(realizations)}.`,
      `After ${randomItem(["months", "years", "countless attempts"])} of banging my head against the wall, clarity emerged: ${randomItem(realizations)}.`,
    ]

    // Build unique transformation section
    const transformationIntros = [
      `Now, I ${transformation}.`,
      `Fast forward to today: I ${transformation}.`,
      `These days? I ${transformation}.`,
      `The new reality: I ${transformation}.`,
    ]
    const transformationDetails = [
      `The journey wasn't ${randomItem(["easy", "linear", "pretty", "comfortable"])}. But it was ${randomItem(["worth every struggle", "exactly what I needed", "the best decision I ever made"])}.`,
      `I won't pretend it happened ${randomItem(["overnight", "without setbacks", "magically"])}. But each step, even the painful ones, ${randomItem(["built the foundation", "taught me something crucial", "brought me closer"])}.`,
      `Looking back, I can see exactly what needed to change - and it wasn't what I expected. The transformation happened ${randomItem(["from the inside out", "when I stopped fighting", "once I surrendered to the process"])}.`,
    ]

    // Build the full story
    const story = `Story Framework: ${transformation}

---

PROBLEM / BEFORE STATE:
${randomItem(problemIntros)}

${randomItem(problemDetails)} The worst part? I thought this was just how things were supposed to be.

I tried everything:
- ${selectedFailures[0]}
- ${selectedFailures[1]}
- ${selectedFailures[2]}

Nothing worked. I was ${randomItem(["stuck", "trapped", "spinning my wheels", "going nowhere fast"])}.

---

TURNING POINT:
${turningPointMoment}

${randomItem(turningPointDetail)}

---

TRANSFORMATION / AFTER STATE:
${randomItem(transformationIntros)}

${randomItem(transformationDetails)}

---

THE LESSON:
${lesson || randomItem(lessonDefaults)}

If you're where I was, know this: change is possible. But it starts with ${randomItem(["questioning everything you think you know", "taking that first imperfect step", "believing you deserve more", "giving yourself permission to try"])}.

---

CTA:
${randomItem(ctaOptions)}

---

Format: ${selectedFormat}
Delivery Style: ${formatInfo.style}
Structure Tip: ${formatInfo.intro}

STORY FORMULA:
1. HOOK: ${randomItem(["Start with a bold before/after statement", "Lead with your lowest point", "Open with the transformation"])}
2. PROBLEM: ${randomItem(["Make it relatable and specific", "Let them feel your struggle", "Don't sugarcoat it"])}
3. TURNING POINT: ${randomItem(["What changed?", "The moment of clarity", "The catalyst"])}
4. TRANSFORMATION: ${randomItem(["Show the result", "Paint the new reality", "Make them see the possibility"])}
5. LESSON: ${randomItem(["Universal takeaway", "What you learned", "The gift from the pain"])}
6. CTA: ${randomItem(["Engagement driver", "Connection point", "Community builder"])}`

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
