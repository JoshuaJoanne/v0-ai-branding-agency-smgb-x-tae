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

// Strategic analysis for caption generation
function analyzeCaption(topic: string, tone: string, length: string, cta: string) {
  const topicLower = topic.toLowerCase()
  
  // Determine topic type and best approach
  const isAnnouncement = /launch|new|announce|introducing|excited/.test(topicLower)
  const isEducational = /tip|how|learn|guide|mistake|hack/.test(topicLower)
  const isPersonal = /journey|story|learn|realize|my/.test(topicLower)
  const isPromotional = /offer|discount|sale|free|limited/.test(topicLower)
  
  let captionStrategy = ""
  let hookRecommendation = ""
  let ctaRecommendation = ""
  
  if (isAnnouncement) {
    captionStrategy = "Announcements work best when you build anticipation before the reveal. Don't lead with the news - lead with why they should care."
    hookRecommendation = "Start with the transformation/benefit, not the announcement itself."
    ctaRecommendation = "Create urgency or exclusivity in your CTA."
  } else if (isEducational) {
    captionStrategy = "Educational content should hook with the problem before presenting the solution. Make them feel the pain first."
    hookRecommendation = "Open with a common mistake or struggle they'll immediately recognize."
    ctaRecommendation = "Ask them to save the post or share what they learned."
  } else if (isPersonal) {
    captionStrategy = "Personal stories connect deepest when they're specific, not generic. Details make it real."
    hookRecommendation = "Start in the middle of the story, not the beginning. Drop them into a moment."
    ctaRecommendation = "Invite them to share their own experience."
  } else if (isPromotional) {
    captionStrategy = "Promotional content needs to lead with value, not the offer. What problem does this solve?"
    hookRecommendation = "Start with their desired outcome, then reveal how your offer gets them there."
    ctaRecommendation = "Make the next step crystal clear and low-friction."
  } else {
    captionStrategy = "General content benefits from a strong opinion or unexpected angle. Don't just inform - intrigue."
    hookRecommendation = "Lead with your hottest take or most surprising insight."
    ctaRecommendation = "End with a question that invites genuine response."
  }
  
  // Tone-specific guidance
  let toneGuidance = ""
  if (tone === "Inspirational") {
    toneGuidance = "Inspirational doesn't mean generic. Ground your message in specific experience. Avoid clichés like 'believe in yourself' - show, don't tell."
  } else if (tone === "Educational") {
    toneGuidance = "Teach one thing well rather than everything poorly. The best educational content makes complex things feel simple."
  } else if (tone === "Conversational") {
    toneGuidance = "Write like you talk. Read it out loud - if it sounds stiff, rewrite it. Use contractions. Start sentences with 'And' or 'But'."
  } else if (tone === "Bold & Direct") {
    toneGuidance = "Commit to your stance. Hedging language ('I think maybe', 'kind of', 'sort of') kills bold content. Say it like you mean it."
  } else if (tone === "Vulnerable & Honest") {
    toneGuidance = "Vulnerability isn't oversharing - it's sharing what's relevant with intention. The goal is connection, not sympathy."
  }
  
  return {
    captionStrategy,
    hookRecommendation,
    ctaRecommendation,
    toneGuidance,
    contentType: isAnnouncement ? "Announcement" : isEducational ? "Educational" : isPersonal ? "Personal" : isPromotional ? "Promotional" : "General"
  }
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

    const strategy = analyzeCaption(topic, tone, length, cta)
    const selectedTone = tone || "Conversational"

    // Dynamic hook generation based on topic and tone
    const generateHook = () => {
      const hooks: Record<string, string[]> = {
        Inspirational: [
          `This ${topic} truth took me years to learn.`,
          `What if I told you ${topic} doesn't have to be hard?`,
          `The moment everything changed with ${topic}...`,
          `I stopped fighting ${topic} and started flowing with it.`,
          `${topic} taught me something I'll never forget.`,
          `Here's what nobody tells you about ${topic}.`,
          `The ${topic} mindset shift that changed everything.`,
        ],
        Educational: [
          `Here's what most people get wrong about ${topic}.`,
          `${topic} simplified: The version you actually need.`,
          `The ${topic} mistake that's costing you results.`,
          `Let me save you months of ${topic} frustration.`,
          `${topic} in 60 seconds (bookmark this).`,
          `Stop overcomplicating ${topic}. Here's the simple version.`,
          `The ${topic} framework that actually works.`,
        ],
        Conversational: [
          `Can we talk about ${topic} for a second?`,
          `Okay but why does nobody talk about ${topic} like this?`,
          `Real talk: ${topic} doesn't have to be complicated.`,
          `So I've been thinking about ${topic}...`,
          `Hot take about ${topic} incoming.`,
          `Here's my honest ${topic} opinion.`,
          `${topic} thoughts while I have my coffee.`,
        ],
        "Bold & Direct": [
          `Stop overcomplicating ${topic}. Seriously.`,
          `The ${topic} truth you need to hear.`,
          `If you're still struggling with ${topic}, read this.`,
          `${topic} advice that actually works (no fluff).`,
          `Forget everything you know about ${topic}.`,
          `The only ${topic} advice you actually need.`,
          `Your ${topic} approach is probably wrong.`,
        ],
        "Vulnerable & Honest": [
          `I used to really struggle with ${topic}.`,
          `Being honest about my ${topic} journey...`,
          `${topic} almost made me give up. Here's what changed.`,
          `The ${topic} mistake I'm embarrassed to admit.`,
          `What I wish I knew about ${topic} sooner.`,
          `Here's something I don't share about ${topic}...`,
          `My honest ${topic} confession.`,
        ],
      }
      return randomItem(hooks[selectedTone] || hooks.Conversational)
    }

    // Dynamic body generation
    const generateBody = () => {
      const bodies: Record<string, string[]> = {
        Inspirational: [
          `I remember when ${topic} felt impossible.\n\nWaking up stressed. Nothing working. Feeling like everyone else had it figured out except me.\n\nThen something clicked.\n\nI stopped trying to be perfect and started being consistent.`,
          `The thing about ${topic}?\n\nIt's not about knowing more. It's about doing more with what you know.\n\nI spent so long collecting information when I should have been taking action.`,
          `Here's what ${topic} taught me:\n\nThe struggle is part of the process. The confusion is normal. The slow progress is still progress.\n\nEveryone figuring it out started exactly where you are.`,
        ],
        Educational: [
          `Here's the thing about ${topic}:\n\n1. Most people overcomplicate it\n2. Consistency beats perfection\n3. The basics actually work\n\nThat's it. That's the whole secret.`,
          `Let me break ${topic} down simply:\n\n→ Start before you're ready\n→ Do it badly until you do it well\n→ Adjust based on what works\n\nRepeat until results.`,
          `${topic} in a nutshell:\n\nThe people who win aren't smarter or luckier.\n\nThey're just more consistent. They show up when they don't feel like it. They iterate when others quit.`,
        ],
        Conversational: [
          `I know what you're thinking.\n\n"Does this actually work?"\n\nHonest answer: it did for me.\n\nWill it work for you? Only one way to find out.`,
          `Can I be real with you?\n\n${topic} isn't magic. There's no secret formula.\n\nBut there IS a simple approach that works if you actually follow it.\n\nHere's what I mean:`,
          `Here's the thing nobody tells you...\n\n${topic} is supposed to be hard at first.\n\nThe confusion? Normal. The slow progress? Expected. The wanting to quit? Everyone feels that.`,
        ],
        "Bold & Direct": [
          `Here's the hard truth:\n\nNobody is coming to save you.\n\nStop waiting. Stop planning. Stop overthinking.\n\nThe only way through ${topic} is through it.`,
          `I'm not going to sugarcoat this.\n\n${topic} requires work. Real, consistent, showing-up-when-you-don't-want-to work.\n\nIf that's not you, keep scrolling.`,
          `Stop doing this:\n→ Making excuses\n→ Waiting for motivation\n→ Overcomplicating things\n\nStart doing this:\n→ Taking action today\n→ Being consistent\n→ Trusting the process`,
        ],
        "Vulnerable & Honest": [
          `I'm going to be vulnerable here...\n\nI didn't always have ${topic} figured out.\n\nI've failed more times than I can count. There were days I wanted to quit.\n\nWhat got me through: remembering why I started.`,
          `Here's something I don't share often:\n\n${topic} nearly broke me at one point.\n\nBut looking back, that struggle taught me everything I know now.\n\nThe hard season became my biggest teacher.`,
          `The truth is...\n\nI still don't have all the answers with ${topic}.\n\nBut I've learned that's okay. Growth isn't linear. Imperfect action beats perfect planning.`,
        ],
      }
      return randomItem(bodies[selectedTone] || bodies.Conversational)
    }

    // CTA generation
    const generateCTA = () => {
      if (cta) return cta
      
      const ctas = [
        "Save this for when you need it.",
        "Drop a comment if this resonated.",
        "Share with someone who needs to hear this.",
        "Which part hit hardest? Tell me below.",
        "Tag someone on this journey with you.",
        "Save now, thank me later.",
        "What's your experience with this?",
        "Agree? Disagree? Let's discuss.",
        "Your turn - what would you add?",
        "Follow for more real talk like this.",
      ]
      return randomItem(ctas)
    }

    // Generate hashtags
    const topicHashtag = `#${topic.toLowerCase().replace(/[^a-z0-9]/g, "")}`
    const nicheHashtags = shuffleArray([
      "#contentcreator", "#growthmindset", "#motivation", "#success",
      "#entrepreneur", "#personaldevelopment", "#mindset", "#inspiration",
      "#businesstips", "#realtalk", "#authenticcontent", "#creatortips"
    ]).slice(0, 5)

    const hook = generateHook()
    const body = generateBody()
    const ctaText = generateCTA()

    // Build caption based on length
    let fullCaption = ""
    
    if (length === "Short (1-2 lines)") {
      fullCaption = `${hook.split(".")[0]}.\n\n${ctaText}`
    } else if (length === "Long (story format)") {
      fullCaption = `${hook}\n\n${body}\n\n---\n\n${ctaText}`
    } else {
      // Medium
      fullCaption = `${hook}\n\n${body.split("\n\n").slice(0, 2).join("\n\n")}\n\n${ctaText}`
    }

    const result = `STRATEGIC CAPTION FOR: "${topic.toUpperCase()}"


ASSISTANT INSIGHT:

${strategy.captionStrategy}

${strategy.hookRecommendation ? `Hook Tip: ${strategy.hookRecommendation}` : ""}
${strategy.toneGuidance ? `\nTone Tip: ${strategy.toneGuidance}` : ""}


---


YOUR CAPTION:

${fullCaption}


---


HASHTAGS:

${topicHashtag} ${nicheHashtags.join(" ")}


---


CAPTION BREAKDOWN:

Tone: ${selectedTone}
Length: ${length || "Medium"}
Content Type: ${strategy.contentType}


---


STRATEGIC NOTES:

• Your first line is your hook - it determines if people expand the caption
• Line breaks improve readability on mobile (break every 1-2 sentences)
• End with engagement drivers: questions, saves, shares
• Read it out loud before posting - awkward phrasing will show


---


QUICK REFINEMENT:

If this doesn't feel quite right, try adjusting the tone. The same message lands differently when said casually vs boldly.

Trust your gut - you know your audience best.`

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
            Create strategic captions with hook, body, and CTA.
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
                <Label htmlFor="cta">Call to Action (optional)</Label>
                <Input
                  id="cta"
                  placeholder="e.g., Save this post, Comment 'READY'"
                  value={cta}
                  onChange={(e) => setCta(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tone">Tone</Label>
                <Select onValueChange={setTone}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Auto-match to topic" />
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
                    <SelectValue placeholder="Medium (recommended)" />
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
                    Crafting Caption...
                  </>
                ) : (
                  <>
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Generate Strategic Caption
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
                placeholder="Your strategic caption will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
