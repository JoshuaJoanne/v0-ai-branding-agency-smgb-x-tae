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

// Utility functions
const randomItem = <T,>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)]
}

// GENERATOR PURPOSE: Turn ideas into relatable, engaging story-based content
// Focus on experience, not teaching. Must feel real and human. Natural flow.
// NO forced structure, NO generic lessons
// THINKING PROCESS: What would make someone FEEL something when reading this?

// Generate story based on transformation, struggle, and tone - be a storyteller
function generateStory(transformation: string, struggle: string, tone: string): string {
  const hasStruggle = struggle && struggle.trim().length > 0
  const struggleText = hasStruggle ? struggle : "figuring it all out"
  
  // Tone controls the entire feel - no mixing
  switch (tone) {
    case "Raw & Honest":
      return generateRawStory(transformation, struggleText)
    case "Inspirational":
      return generateInspirationalStory(transformation, struggleText)
    case "Conversational":
      return generateConversationalStory(transformation, struggleText)
    case "Dramatic":
      return generateDramaticStory(transformation, struggleText)
    default:
      return generateConversationalStory(transformation, struggleText)
  }
}

// Raw & Honest - vulnerable, unfiltered, real
function generateRawStory(transformation: string, struggle: string): string {
  const stories = [
    `I need to be honest about ${transformation}.

It wasn't pretty. It wasn't some Instagram highlight reel moment.

I was ${struggle}. Really struggling. The kind where you question everything and wonder if you're wasting your time.

There were days I wanted to quit. Not dramatically - just quietly. Stop trying. Go back to how things were.

But I didn't.

Not because I was motivated or had some breakthrough moment. I just... kept going. Out of stubbornness more than anything.

And somewhere along the way, things started clicking.

Not all at once. Slowly. Messily. With plenty of setbacks mixed in.

Now I look back and barely recognize where I started.

${transformation} wasn't the goal I thought it was. It was just the first step toward something bigger I couldn't see yet.`,

    `Here's the truth about ${transformation} nobody tells you:

It's lonely.

When you're ${struggle}, everyone has advice. When you're making progress, people assume you've got it figured out.

Neither is true.

The middle part - the part where you're trying and failing and trying again - that's the part you do alone.

I spent months there. Questioning everything. Wondering if I was making progress or just spinning my wheels.

Turns out that feeling never fully goes away. You just learn to move forward with it.

${transformation} taught me more about myself than I expected. Not all of it comfortable.

But real? Yeah. It was real.`,

    `Can I share something vulnerable?

${transformation} almost broke me.

I know that sounds dramatic. But ${struggle} was harder than I let anyone see.

I kept showing up online like everything was fine. Meanwhile I was falling apart behind the scenes.

The turning point wasn't some inspiring moment. It was hitting rock bottom and realizing I had two choices: quit or change my approach.

I chose to change.

Not my goals. Not my dreams. My approach. How I was doing things wasn't working, and pretending otherwise was making it worse.

That shift changed everything.

${transformation} happened after that. But the real transformation was internal.`
  ]
  
  return randomItem(stories)
}

// Inspirational - hopeful, forward-looking, empowering
function generateInspirationalStory(transformation: string, struggle: string): string {
  const stories = [
    `A year ago, ${transformation} felt like a dream.

I was ${struggle}. Every day felt like an uphill climb with no end in sight.

But here's what I've learned:

Progress isn't always visible. Some days you're planting seeds. Some days you're pulling weeds. Some days you're just surviving.

All of it counts.

The person you become while pursuing something matters as much as achieving it.

I didn't just reach ${transformation}. I became someone capable of maintaining it.

That's the part nobody tells you about transformation - it changes who you are, not just what you have.

And that version of yourself? Worth every hard day.`,

    `If you're in the middle of ${struggle} right now, I see you.

I was there. For longer than I'd like to admit.

${transformation} felt impossible. Like something that happened to other people, not me.

But here's what I wish someone told me then:

Your timeline is your timeline. Comparison will steal your joy and slow your progress. The only person you need to be better than is who you were yesterday.

Small steps still get you there. Imperfect action beats perfect planning. Showing up counts, even when you don't feel like it.

You're closer than you think. Keep going.

${transformation} is waiting for you on the other side of consistency.`,

    `${transformation} didn't happen overnight.

It was hundreds of small decisions while ${struggle}.

Deciding to keep going when I wanted to quit.
Choosing consistency over perfection.
Taking action before I felt ready.

None of those moments felt significant at the time.

Looking back, they were everything.

Your journey to ${transformation} - whatever that looks like for you - is made of the same small decisions.

The daily choice to show up matters more than any single breakthrough.

Trust the process. Trust yourself. The results will follow.`
  ]
  
  return randomItem(stories)
}

// Conversational - casual, relatable, like talking to a friend
function generateConversationalStory(transformation: string, struggle: string): string {
  const stories = [
    `Okay so I have to tell you about ${transformation}.

Because I was definitely ${struggle}. Like, struggling struggling.

And I kept seeing people online making it look easy and thinking "what am I doing wrong?"

Turns out? Everyone's figuring it out as they go. Nobody has it all together.

The people who succeed aren't smarter or luckier. They just don't quit.

That's really it. That's the whole secret.

I wish someone had told me that earlier. Would've saved me a lot of comparison spirals.

Anyway, ${transformation} happened. Not because I had some magic formula. Because I kept showing up.

You can too.`,

    `So here's a story I don't usually share.

Before ${transformation}, I was ${struggle}. Bad.

Not the cute "hustle culture" kind of struggling. The "questioning all my life choices" kind.

I tried everything. Read all the books. Followed all the advice. Nothing was working.

Then one day I just... stopped trying to do it "right" and started doing what felt natural.

That's when things started clicking.

Not immediately. But gradually. In ways I couldn't have predicted.

${transformation} wasn't the goal anymore. It was just what happened when I stopped fighting against myself.

Weird how that works, right?`,

    `Real talk about ${transformation}:

I had no idea what I was doing for most of it.

Like, ${struggle} was real. And I was basically just throwing spaghetti at the wall seeing what stuck.

Some things worked. Most didn't. I adjusted and kept going.

That's literally it. There's no secret formula.

The people crushing it at ${transformation}? They failed more than you. They just didn't broadcast it.

So if you're in the messy middle right now, feeling like everyone else has it figured out except you?

They don't. We're all winging it.

Keep going. You'll figure it out too.`
  ]
  
  return randomItem(stories)
}

// Dramatic - cinematic, emotional, scene-setting
function generateDramaticStory(transformation: string, struggle: string): string {
  const stories = [
    `The moment I knew everything had to change:

3am. Staring at the ceiling. ${struggle} weighing on me like concrete.

I'd been here before. Too many times to count.

Something was different that night though. Not inspiration. Not motivation.

Exhaustion. I was tired of being tired.

That's when I made a decision. Not a dramatic one. A quiet one.

Tomorrow would be different. Not because I'd have more energy or more answers. Because I'd stop waiting for those things.

From that moment, everything shifted.

Not immediately. But irreversibly.

${transformation} started that night. In the dark. With nothing but a decision.`,

    `They say transformation happens in moments.

Mine happened in a parking lot.

I'd just failed at something I'd been ${struggle} for months. Sitting in my car, not ready to go home and explain why.

That's when it hit me.

I wasn't failing because I wasn't good enough. I was failing because I was playing small. Half-committed. One foot in, one foot out.

The version of myself capable of ${transformation} didn't exist yet. I had to build that person first.

So I did.

Not all at once. Piece by piece. Decision by decision.

The parking lot version of me wouldn't recognize who I am now.

And that's exactly the point.`,

    `Picture this:

One year ago. ${struggle}. Wondering if I'd ever figure it out.

The gap between where I was and where I wanted to be felt impossible.

Every morning I'd wake up with good intentions. Every night I'd go to bed disappointed in myself.

Then something broke.

Not in a bad way. The part of me that kept accepting mediocrity. The voice that said "good enough" when it wasn't.

That break was the beginning of ${transformation}.

It hurt. Growth always does.

But on the other side of that pain was someone I'm proud to be.

Someone who doesn't just dream about ${transformation}.

Someone who lives it.`
  ]
  
  return randomItem(stories)
}

export default function StorytellingPage() {
  const [transformation, setTransformation] = useState("")
  const [struggle, setStruggle] = useState("")
  const [tone, setTone] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleGenerate = async () => {
    if (!transformation) return
    setLoading(true)

    const selectedTone = tone || "Conversational"

    // Try AI generation first
    try {
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "storytelling",
          data: { 
            topic: transformation, 
            niche: transformation,
            purpose: `Tell my story about ${transformation}`,
            struggle: struggle || "the journey",
            tone: selectedTone
          }
        })
      })
      
      if (response.ok) {
        const { result: aiResult } = await response.json()
        if (aiResult && aiResult.originStory) {
          const output = `YOUR STORY: ${transformation.toUpperCase()}


---


ORIGIN STORY ANGLE:

${aiResult.originStory}


---


EMOTIONAL BEATS TO HIT:

${aiResult.emotionalBeats?.map((beat: string, i: number) => `${i + 1}. ${beat}`).join("\n") || ""}


---


HERO'S JOURNEY FRAMEWORK:

${aiResult.heroJourney || ""}


---


STORY IDEAS TO SHARE:

${aiResult.storyIdeas?.map((idea: string, i: number) => `${i + 1}. ${idea}`).join("\n\n") || ""}


---


TONE: ${selectedTone}

This framework gives you multiple angles to tell your story authentically.`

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
    const story = generateStory(transformation, struggle, selectedTone)

    const result = `YOUR STORY: ${transformation.toUpperCase()}


---


${story}


---


TONE: ${selectedTone}

This story flows naturally from problem → shift → outcome.
No forced structure. Just real, human storytelling.

Tip: Read it out loud. If it sounds stiff, adjust until it sounds like you.`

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
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            Storytelling Generator
          </CardTitle>
          <CardDescription>
            Turn your experience into relatable, engaging story content. No forced structure.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="transformation">Your Transformation *</Label>
                <Input
                  id="transformation"
                  placeholder="e.g., Built my business, Got in shape, Found clarity"
                  value={transformation}
                  onChange={(e) => setTransformation(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="struggle">What You Struggled With (optional)</Label>
                <Input
                  id="struggle"
                  placeholder="e.g., Self-doubt, Lack of direction, Overwhelm"
                  value={struggle}
                  onChange={(e) => setStruggle(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tone">Story Tone</Label>
                <Select onValueChange={setTone}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="How should it feel?" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Raw & Honest">Raw & Honest</SelectItem>
                    <SelectItem value="Inspirational">Inspirational</SelectItem>
                    <SelectItem value="Conversational">Conversational</SelectItem>
                    <SelectItem value="Dramatic">Dramatic</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={!transformation || loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating Story...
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
                placeholder="Your story will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
