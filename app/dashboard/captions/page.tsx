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

const pickRandom = <T,>(array: T[], count: number): T[] => {
  return shuffleArray(array).slice(0, count)
}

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

    // Hook templates by tone
    const hooks = {
      Inspirational: [
        `Your ${topic} journey starts with a single decision.`,
        `What if I told you ${topic} could change everything?`,
        `This ${topic} mindset shift hit different.`,
        `The moment I stopped fighting ${topic} and started flowing with it...`,
        `${topic} taught me something I'll never forget.`,
        `Ready to transform your relationship with ${topic}?`,
      ],
      Educational: [
        `Here's what ${randomItem(["99%", "95%", "most"])} of people get wrong about ${topic}.`,
        `${topic} breakdown: The simple version you needed.`,
        `The ${topic} framework that actually works.`,
        `Let's talk about ${topic}. This is important.`,
        `Save this ${topic} guide. You'll need it.`,
        `${topic} explained in a way that finally makes sense.`,
      ],
      Conversational: [
        `Can we talk about ${topic} for a second?`,
        `Okay but why is ${topic} so underrated?`,
        `Real talk: ${topic} isn't as complicated as people make it.`,
        `Hot take about ${topic} coming in...`,
        `Honestly? ${topic} used to stress me out too.`,
        `So I tried something new with ${topic}...`,
      ],
      "Bold & Direct": [
        `Stop overcomplicating ${topic}. Seriously.`,
        `${topic} advice that actually works (no fluff).`,
        `The ${topic} truth nobody wants to hear.`,
        `If you're not doing this with ${topic}, you're falling behind.`,
        `Forget everything you know about ${topic}.`,
        `This ${topic} approach will change your life.`,
      ],
      "Vulnerable & Honest": [
        `I used to really struggle with ${topic}. Here's what changed.`,
        `Being honest about my ${topic} journey...`,
        `${topic} brought me to tears. But here's the lesson.`,
        `I almost gave up on ${topic}. This kept me going.`,
        `The ${topic} mistake I'm embarrassed to admit.`,
        `What I wish I knew about ${topic} sooner.`,
      ],
    }

    // Body content templates
    const bodyTemplates = {
      Inspirational: [
        `Every single person you admire started exactly where you are right now.\n\nThey had doubts. They had fears. They had ${randomItem(["moments of wanting to quit", "days where nothing worked", "people telling them no"])}.\n\nThe difference? They kept going anyway.`,
        `Here's what changed everything for me:\n\nI stopped waiting for the ${randomItem(["perfect moment", "right time", "ideal conditions"])}.\nI stopped needing ${randomItem(["permission", "validation", "certainty"])}.\nI started ${randomItem(["taking imperfect action", "betting on myself", "trusting the process"])}.`,
        `The truth about ${topic}?\n\nIt's not about being perfect.\nIt's not about having it all figured out.\nIt's about showing up ${randomItem(["day after day", "consistently", "even when it's hard"])}.`,
      ],
      Educational: [
        `Let me break this down:\n\n1. ${randomItem(["Start with clarity", "Know your why", "Define your goal"])} - without this, everything else falls apart\n\n2. ${randomItem(["Build systems", "Create habits", "Develop routines"])} - motivation fades, systems last\n\n3. ${randomItem(["Track progress", "Measure results", "Review regularly"])} - what gets measured gets managed`,
        `Here's the ${randomItem(["3-step", "simple", "proven"])} framework:\n\nStep 1: ${randomItem(["Identify the problem", "Get clear on what you want", "Assess where you are"])}\nStep 2: ${randomItem(["Create a plan", "Map out the path", "Break it into chunks"])}\nStep 3: ${randomItem(["Execute consistently", "Take daily action", "Iterate and improve"])}`,
        `${randomItem(["Research shows", "Studies prove", "Data confirms"])} that ${topic} success comes down to ${randomItem(["consistency over intensity", "progress over perfection", "action over planning"])}.\n\nThe people who win aren't ${randomItem(["smarter", "luckier", "more talented"])}. They're just more ${randomItem(["consistent", "persistent", "committed"])}.`,
      ],
      Conversational: [
        `I know what you're thinking.\n\n"But does this actually work?"\n\nHonest answer: ${randomItem(["Yes, but only if you commit", "It did for me and hundreds of others", "See for yourself"])}.\n\nI was skeptical too. Then I ${randomItem(["tried it for 30 days", "gave it a real shot", "committed fully"])}.`,
        `Here's the thing nobody tells you about ${topic}...\n\nIt's not supposed to be ${randomItem(["easy", "perfect", "instant"])}.\n\nThe ${randomItem(["struggle", "challenge", "difficulty"]} is part of it. And that's actually ${randomItem(["okay", "normal", "where growth happens"])}.`,
        `Can I be real with you?\n\n${randomItem(["Most advice out there is garbage", "Everyone overcomplicates this", "The 'gurus' don't tell you the full story"])}.\n\nWhat actually matters: ${randomItem(["Doing the work", "Staying consistent", "Learning from failure"])}.`,
      ],
      "Bold & Direct": [
        `Here's the hard truth:\n\n${randomItem(["Nobody is coming to save you", "Your excuses are holding you back", "You already know what to do"])}.\n\nStop ${randomItem(["waiting", "planning", "overthinking"])}.\nStart ${randomItem(["doing", "executing", "taking action"])}.\n\nThat's it. That's the whole strategy.`,
        `I'm not going to sugarcoat this.\n\n${topic} requires ${randomItem(["sacrifice", "discipline", "uncomfortable action"])}.\n\nIf you're not willing to ${randomItem(["put in the work", "make changes", "get uncomfortable"])}, keep scrolling.\n\nBut if you're ready? Let's go.`,
        `Stop doing this:\n- ${randomItem(["Making excuses", "Waiting for motivation", "Comparing yourself to others"])}\n- ${randomItem(["Overcomplicating things", "Seeking perfection", "Needing validation"])}\n\nStart doing this:\n- ${randomItem(["Taking imperfect action", "Showing up daily", "Betting on yourself"])}`,
      ],
      "Vulnerable & Honest": [
        `I'm going to be vulnerable here...\n\n${randomItem(["I didn't always have it figured out", "I've failed more times than I can count", "There were days I wanted to quit"])}.\n\nWhat got me through: ${randomItem(["One small step at a time", "Surrounding myself with the right people", "Remembering why I started"])}.`,
        `Here's something I don't share often:\n\n${topic} nearly ${randomItem(["broke me", "made me give up", "crushed my confidence"])}.\n\nBut looking back, that ${randomItem(["struggle", "challenge", "failure"])} taught me ${randomItem(["everything I needed to know", "who I really was", "what truly matters"])}.`,
        `The truth is...\n\nI still ${randomItem(["have doubts", "struggle sometimes", "don't have all the answers"])}.\n\nBut I've learned that ${randomItem(["progress isn't linear", "vulnerability is strength", "it's okay to not be okay"])}.\n\nAnd that's actually ${randomItem(["freeing", "empowering", "beautiful"])}.`,
      ],
    }

    // Value points templates
    const valuePoints = shuffleArray([
      `${randomItem(["The key insight", "What matters most", "The real secret"])}: ${randomItem(["Consistency beats perfection", "Small steps lead to big results", "Action creates clarity"])}`,
      `${randomItem(["Remember this", "Don't forget", "Keep in mind"])}: ${randomItem(["Your pace is valid", "Comparison kills progress", "Every expert was once a beginner"])}`,
      `${randomItem(["Pro tip", "Quick tip", "Hot tip"])}: ${randomItem(["Start before you're ready", "Done is better than perfect", "Progress is progress, no matter how small"])}`,
    ]).slice(0, randomItem([1, 2]))

    // Default CTAs if none provided
    const defaultCTAs = [
      "Save this post and come back when you need it.",
      "Drop a comment if this resonated with you.",
      "Share this with someone who needs to hear it today.",
      "Follow for more content like this.",
      "Double tap if you agree.",
      "Which point hit hardest? Tell me below.",
      "Tag someone who's on this journey with you.",
      "Save now, thank me later.",
    ]

    // Hashtag pools by category
    const hashtagPools = {
      general: ["growth", "mindset", "motivation", "success", "entrepreneur", "personaldevelopment"],
      topic: topic.toLowerCase().replace(/\s+/g, ""),
      action: ["levelup", "grindmode", "nevergiveup", "keepgoing", "dailymotivation"],
      community: ["supportsmallbusiness", "communityovercompetition", "togetherwerise"],
    }

    // Build the caption based on tone and length
    const selectedTone = tone || randomItem(Object.keys(hooks))
    const hook = randomItem(hooks[selectedTone as keyof typeof hooks] || hooks.Inspirational)
    const body = randomItem(bodyTemplates[selectedTone as keyof typeof bodyTemplates] || bodyTemplates.Inspirational)
    const finalCTA = cta || randomItem(defaultCTAs)

    // Build hashtags
    const hashtags = [
      `#${hashtagPools.topic}`,
      ...pickRandom(hashtagPools.general, 3).map(h => `#${h}`),
      ...pickRandom(hashtagPools.action, 2).map(h => `#${h}`),
      ...pickRandom(hashtagPools.community, 1).map(h => `#${h}`),
    ].join(" ")

    // Adjust output based on length
    let fullCaption = ""
    if (length === "Short (1-2 lines)") {
      fullCaption = `${hook}\n\n${finalCTA}`
    } else if (length === "Long (story format)") {
      fullCaption = `${hook}\n\n${body}\n\n${valuePoints.join("\n\n")}\n\n${finalCTA}`
    } else {
      // Medium - default
      fullCaption = `${hook}\n\n${body}\n\n${finalCTA}`
    }

    const caption = `Full Caption for "${topic}"

---

${fullCaption}

---

HASHTAGS:
${hashtags}

---

Tone: ${selectedTone}
Length: ${length || "Medium"}

PRO TIP: ${randomItem([
      "Break up text with line breaks every 1-2 sentences for mobile readability.",
      "Your first line is your hook - make it count.",
      "End with a question to boost comments.",
      "Use emojis sparingly to break up text blocks.",
      "The algorithm favors posts that get saves and shares.",
    ])}`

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
