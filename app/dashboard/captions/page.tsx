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

// Utility functions
const randomItem = <T,>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)]
}

// GENERATOR PURPOSE: Create full captions that feel natural and engaging
// Must match tone selected, flow like real content, NO forced structure unless educational

// Generate caption based on ALL inputs - tone controls everything
function generateCaption(topic: string, tone: string, cta: string): string {
  const topicLower = topic.toLowerCase()
  const hasCTA = cta && cta.trim().length > 0
  
  // Tone-specific caption generation - each tone is completely different
  switch (tone) {
    case "Inspirational":
      return generateInspirationalCaption(topic, hasCTA ? cta : null)
    case "Educational":
      return generateEducationalCaption(topic, hasCTA ? cta : null)
    case "Conversational":
      return generateConversationalCaption(topic, hasCTA ? cta : null)
    case "Bold & Direct":
      return generateBoldCaption(topic, hasCTA ? cta : null)
    case "Vulnerable & Honest":
      return generateVulnerableCaption(topic, hasCTA ? cta : null)
    default:
      return generateConversationalCaption(topic, hasCTA ? cta : null)
  }
}

// Inspirational - uplifting, forward-looking, empowering
// CRITICAL: Don't copy the input - express the FEELING, not the topic
function generateInspirationalCaption(topic: string, cta: string | null): string {
  const captions = [
    `This changed how I see everything.

Not because it was easy. Because it wasn't.

The struggle taught me more than any success ever could. The doubt made the wins sweeter. The fear made me braver.

If you're in the middle of your own journey right now - keep going.

What feels impossible today becomes your story tomorrow.${cta ? `\n\n${cta}` : ""}`,

    `A year ago, this felt like a dream.

Today it's my reality.

Not because I was special or lucky. Because I decided to start before I was ready.

Every expert was once a beginner. Every success was once just an idea.

Your moment is coming. Just keep showing up.${cta ? `\n\n${cta}` : ""}`,

    `The journey isn't linear.

Some days you'll feel unstoppable. Others you'll want to quit.

Both are part of the process.

What matters isn't perfection. It's persistence.

You're closer than you think.${cta ? `\n\n${cta}` : ""}`,

    `This taught me something important:

Progress isn't always visible.

Sometimes growth happens in the quiet moments. In the small decisions. In choosing to try again.

Trust your process. Trust yourself.

The results will follow.${cta ? `\n\n${cta}` : ""}`,

    `Remember when this felt impossible?

Now look at you.

Still figuring it out? Sure. Still making mistakes? Absolutely. But you're HERE. You didn't quit.

That's not nothing. That's everything.

The version of you who started this would be proud.${cta ? `\n\n${cta}` : ""}`,

    `You don't need permission to pursue this.

You don't need to be ready. You don't need approval. You don't need to have it all figured out.

You just need to start.

And keep starting. Every single day.

That's how it works.${cta ? `\n\n${cta}` : ""}`
  ]
  
  return captions[Math.floor(Math.random() * captions.length)]
}

// Educational - ONLY tone with tips/steps structure
// CRITICAL: Teach the concept without copying the user's exact words
function generateEducationalCaption(topic: string, cta: string | null): string {
  const captions = [
    `This isn't as complicated as people make it.

Here's what actually works:

1. Start with the basics - don't skip them
2. Focus on one thing at a time
3. Apply immediately - knowledge without action is useless
4. Track what's working and what isn't
5. Adjust based on results, not feelings

That's it. Simple beats complex every time.${cta ? `\n\n${cta}` : "\n\nSave this for later."}`,

    `The biggest mistake I see:

Trying to do everything at once.

Here's a better approach:

Step 1: Pick ONE thing to focus on
Step 2: Do it consistently for 30 days
Step 3: Measure your results
Step 4: Adjust and repeat

Mastery comes from depth, not breadth.${cta ? `\n\n${cta}` : "\n\nBookmark this."}`,

    `Tips that actually work:

→ Start before you're ready
→ Consistency beats intensity
→ Learn by doing, not just consuming
→ Get feedback early and often
→ Iterate based on data, not feelings

The people winning aren't smarter. They're just more consistent.${cta ? `\n\n${cta}` : "\n\nWhich one are you focusing on?"}`,

    `Quick breakdown:

What works:
- Starting imperfect
- Daily small actions
- Learning from failures

What doesn't:
- Waiting for "ready"
- Inconsistent effort
- Giving up too early

Simple but not easy.${cta ? `\n\n${cta}` : "\n\nSave this."}`,

    `If I had to explain this to a beginner:

First, forget everything you think you know.

Now, here's what actually matters:

1. Foundation first (boring but necessary)
2. One skill at a time (resist the shiny objects)
3. Practice > theory (always)
4. Feedback loops (what gets measured improves)
5. Patience (there are no shortcuts)

That's the framework. Now go apply it.${cta ? `\n\n${cta}` : "\n\nSave this for when you need it."}`,

    `The framework that works:

PLAN (5 minutes)
- Define ONE clear outcome
- Identify your first action

DO (focused time)
- Execute without judgment
- Don't overthink

REVIEW (5 minutes)
- What worked?
- What's next?

Repeat daily. Results compound.${cta ? `\n\n${cta}` : "\n\nTry this today."}`
  ]
  
  return captions[Math.floor(Math.random() * captions.length)]
}

// Conversational - casual, like talking to a friend
// CRITICAL: Sound natural, not templated
function generateConversationalCaption(topic: string, cta: string | null): string {
  const captions = [
    `Can we talk about this for a second?

Because I feel like everyone makes it seem so easy online.

Meanwhile I'm over here like... still figuring it out.

And you know what? That's okay.

We're all just doing our best.${cta ? `\n\n${cta}` : ""}`,

    `Real talk: this is hard.

Not the kind of hard that makes you feel defeated. The kind that makes success feel earned.

Some days are great. Some days are a mess.

But I keep showing up anyway.${cta ? `\n\n${cta}` : ""}`,

    `Been thinking about this lately.

Not in an overthinking way. Just... noticing things.

How the small stuff matters. How consistency beats perfection. How everyone's path looks different.

Anyway, just wanted to share.${cta ? `\n\n${cta}` : ""}`,

    `Here's the thing:

Nobody really knows what they're doing.

We're all just trying stuff, seeing what works, and adjusting.

So if you feel like you're faking it? Same.

That's just part of the process.${cta ? `\n\n${cta}` : ""}`
  ]
  
  return randomItem(captions)
}

// Bold & Direct - confident, no hedging, strong opinions
// CRITICAL: Strong opinions, not topic insertion
function generateBoldCaption(topic: string, cta: string | null): string {
  const captions = [
    `Hard truth:

Most people won't succeed.

Not because they can't. Because they won't.

They'll make excuses. Wait for perfect timing. Give up too early.

Don't be most people.${cta ? `\n\n${cta}` : ""}`,

    `Stop overcomplicating this.

It's not that hard.

Show up. Do the work. Be consistent.

That's it. That's the whole secret.

Everything else is just noise.${cta ? `\n\n${cta}` : ""}`,

    `Unpopular opinion:

You don't need another course.
You don't need more information.
You don't need to wait until you're ready.

You need to start. Today.

Not tomorrow. Today.${cta ? `\n\n${cta}` : ""}`,

    `The advice nobody wants to hear:

Your strategy isn't the problem.

Your execution is.

You know what to do. You're just not doing it.

Time to be honest with yourself.${cta ? `\n\n${cta}` : ""}`
  ]
  
  return randomItem(captions)
}

// Vulnerable & Honest - authentic, personal, relatable
// CRITICAL: Be real and raw, not templated
function generateVulnerableCaption(topic: string, cta: string | null): string {
  const captions = [
    `Honest moment:

I almost quit so many times.

Not publicly. Quietly. In my head. Convincing myself it wasn't worth it.

But I kept going. Not because I was confident. Because I was stubborn.

If you're in that place right now - I get it. Keep going anyway.${cta ? `\n\n${cta}` : ""}`,

    `I used to pretend this came easily to me.

It didn't.

I struggled. I failed. I questioned everything.

And honestly? Sometimes I still do.

But I've learned that's normal. The doubt doesn't mean you're failing. It means you're trying.${cta ? `\n\n${cta}` : ""}`,

    `Something I don't share often:

Behind every win was a hundred small failures.

Behind every confident post was a moment of doubt.

Behind every success was someone who almost gave up.

It's okay to not have it all figured out. None of us do.${cta ? `\n\n${cta}` : ""}`,

    `Real talk: this has been humbling.

Every time I think I've got it figured out, something new challenges me.

And that's actually a good thing.

Growth happens in discomfort. Progress comes from persistence.

Still learning. Still growing.${cta ? `\n\n${cta}` : ""}`
  ]
  
  return randomItem(captions)
}

export default function CaptionsPage() {
  const [topic, setTopic] = useState("")
  const [cta, setCta] = useState("")
  const [tone, setTone] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleGenerate = async () => {
    if (!topic) return
    setLoading(true)

    const selectedTone = tone || "Conversational"

    // Try AI generation first
    try {
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "captions",
          data: { niche: selectedTone, topic, platform: "Instagram", tone: selectedTone, includeCTA: !!cta }
        })
      })
      
      if (response.ok) {
        const { result: aiResult } = await response.json()
        if (Array.isArray(aiResult) && aiResult.length > 0) {
          const caption = aiResult[0].caption + (cta ? `\n\n${cta}` : "")
          
          // Generate hashtags based on topic
          const topicWords = topic.toLowerCase().split(" ")
          const mainHashtag = `#${topicWords.join("")}`
          const secondaryHashtags = ["#contentcreator", "#growthmindset", "#realtalk", "#authenticity", "#personalbrand"]

          const output = `YOUR CAPTION


${caption}


---


HASHTAGS

${mainHashtag} ${secondaryHashtags.slice(0, 4).join(" ")}


---


TONE: ${selectedTone}

${selectedTone === "Educational" ? "Note: Educational tone includes tips/structure by design." : "Note: This caption flows naturally without forced structure."}`

          setResult(output)
          setLoading(false)
          return
        }
      }
    } catch (error) {
      console.error("AI generation failed, falling back to templates:", error)
    }

    // Fallback to template-based generation
    await new Promise((resolve) => setTimeout(resolve, 500))
    const caption = generateCaption(topic, selectedTone, cta)

    // Generate hashtags based on topic
    const topicWords = topic.toLowerCase().split(" ")
    const mainHashtag = `#${topicWords.join("")}`
    const secondaryHashtags = [
      "#contentcreator",
      "#growthmindset",
      "#realtalk",
      "#authenticity",
      "#personalbrand"
    ]

    const result = `YOUR CAPTION


${caption}


---


HASHTAGS

${mainHashtag} ${secondaryHashtags.slice(0, 4).join(" ")}


---


TONE: ${selectedTone}

${selectedTone === "Educational" ? "Note: Educational tone includes tips/structure by design." : "Note: This caption flows naturally without forced structure."}`

    setResult(result)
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
            Create natural, engaging captions that match your tone and topic.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="topic">Post Topic *</Label>
                <Input
                  id="topic"
                  placeholder="e.g., Morning routine, Product launch, My journey"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tone">Tone *</Label>
                <Select onValueChange={setTone}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose how it should sound" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Inspirational">Inspirational</SelectItem>
                    <SelectItem value="Educational">Educational (includes tips/steps)</SelectItem>
                    <SelectItem value="Conversational">Conversational</SelectItem>
                    <SelectItem value="Bold & Direct">Bold & Direct</SelectItem>
                    <SelectItem value="Vulnerable & Honest">Vulnerable & Honest</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cta">Call to Action (optional)</Label>
                <Input
                  id="cta"
                  placeholder="e.g., Save this post, Comment below"
                  value={cta}
                  onChange={(e) => setCta(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <Button
                onClick={handleGenerate}
                disabled={!topic || loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating Caption...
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
