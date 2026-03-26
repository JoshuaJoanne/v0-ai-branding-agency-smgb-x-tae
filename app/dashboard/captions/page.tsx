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

    // Choose a completely random structure for the entire output
    const structures = ["classic", "story-first", "bullet-heavy", "conversational", "minimal"]
    const selectedStructure = randomItem(structures)

    // Massive hook bank by tone
    const hookBank = {
      Inspirational: [
        `Your ${topic} journey starts with a single decision.`,
        `What if I told you ${topic} could change everything?`,
        `This ${topic} mindset shift hit different.`,
        `The moment I stopped fighting ${topic} and started flowing with it...`,
        `${topic} taught me something I'll never forget.`,
        `Ready to transform your relationship with ${topic}?`,
        `Here's the ${topic} truth that set me free.`,
        `Everything changed when I stopped overthinking ${topic}.`,
        `${topic} isn't just a skill. It's a lifestyle.`,
        `The ${topic} breakthrough you've been waiting for.`,
        `What they don't tell you about ${topic}...`,
        `${topic} looked impossible until I started.`,
      ],
      Educational: [
        `Here's what ${randomItem(["99%", "95%", "most", "too many"])} people get wrong about ${topic}.`,
        `${topic} breakdown: The simple version you needed.`,
        `The ${topic} framework that actually works.`,
        `Let's talk about ${topic}. This is important.`,
        `Save this ${topic} guide. You'll need it.`,
        `${topic} explained in a way that finally makes sense.`,
        `The ${topic} truth nobody wants to share for free.`,
        `I spent ${randomItem(["hours", "months", "years"])} learning ${topic} so you don't have to.`,
        `${topic} 101: Everything you need in one post.`,
        `The ${topic} mistake even experts make.`,
        `Quick ${topic} breakdown (bookmark this).`,
        `Here's the ${topic} cheat code.`,
      ],
      Conversational: [
        `Can we talk about ${topic} for a second?`,
        `Okay but why is ${topic} so ${randomItem(["underrated", "complicated", "misunderstood"])}?`,
        `Real talk: ${topic} isn't as complicated as people make it.`,
        `Hot take about ${topic} coming in...`,
        `Honestly? ${topic} used to stress me out too.`,
        `So I tried something new with ${topic}...`,
        `Nobody asked but here's my ${topic} opinion.`,
        `${topic} thoughts while I have my coffee.`,
        `Hear me out about ${topic}...`,
        `Can we be real about ${topic}?`,
        `Random ${topic} thought that might help you.`,
        `Just some ${topic} things I've been thinking about.`,
      ],
      "Bold & Direct": [
        `Stop overcomplicating ${topic}. Seriously.`,
        `${topic} advice that actually works (no fluff).`,
        `The ${topic} truth nobody wants to hear.`,
        `If you're not doing this with ${topic}, you're falling behind.`,
        `Forget everything you know about ${topic}.`,
        `This ${topic} approach will change your life.`,
        `${topic} is simpler than you think. Here's proof.`,
        `The ${topic} BS nobody calls out.`,
        `Stop making ${topic} harder than it needs to be.`,
        `Your ${topic} approach is probably wrong. Here's why.`,
        `The only ${topic} advice you actually need.`,
        `${topic} myth that needs to die.`,
      ],
      "Vulnerable & Honest": [
        `I used to really struggle with ${topic}. Here's what changed.`,
        `Being honest about my ${topic} journey...`,
        `${topic} brought me to tears. But here's the lesson.`,
        `I almost gave up on ${topic}. This kept me going.`,
        `The ${topic} mistake I'm embarrassed to admit.`,
        `What I wish I knew about ${topic} sooner.`,
        `I wasn't always good at ${topic}. Far from it.`,
        `The ${topic} failure that taught me everything.`,
        `Here's something I don't share about ${topic}...`,
        `My honest ${topic} confession.`,
        `The ${topic} struggle nobody sees behind the posts.`,
        `I'm still figuring out ${topic}. And that's okay.`,
      ],
    }

    // Body content templates - completely different structures
    const bodyStyles = {
      story: [
        `I remember ${randomItem(["exactly", "vividly", "clearly"])} when ${topic} felt impossible.\n\nI'd wake up ${randomItem(["stressed", "anxious", "overwhelmed"])} thinking about it. Nothing seemed to work.\n\nThen something clicked.\n\nI stopped trying to be ${randomItem(["perfect", "an expert", "like everyone else"])} and started ${randomItem(["being consistent", "focusing on basics", "trusting the process"])}.`,
        
        `${randomItem(["Last year", "A few months ago", "Not long ago"])}, I was in a completely different place with ${topic}.\n\nI thought I needed ${randomItem(["more time", "more resources", "to be different"])} to make it work.\n\nTurns out, I just needed to ${randomItem(["start", "simplify", "commit"])}.`,
        
        `Here's what they don't show you:\n\nThe ${randomItem(["late nights", "early mornings", "failures", "doubts"])} that come with ${topic}.\n\nThe moments where you question everything.\n\nBut also? The moments where it all comes together.`,
      ],
      educational: [
        `Here's the thing about ${topic}:\n\n1. Most people overcomplicate it\n2. Consistency beats perfection\n3. The basics actually work\n\nThat's it. That's the whole secret.`,
        
        `Let me break down ${topic}:\n\nStep 1: Start before you're ready\nStep 2: Do it badly until you do it well\nStep 3: Adjust based on what works\n\nRepeat until results.`,
        
        `${topic} in a nutshell:\n\n${randomItem(["Research shows", "Studies prove", "Experience confirms"])} that ${randomItem(["consistency", "simplicity", "focus"])} beats ${randomItem(["intensity", "complexity", "trying everything"])} every time.\n\nThe people who win aren't ${randomItem(["smarter", "luckier", "more talented"])}. They're just more ${randomItem(["consistent", "patient", "committed"])}.`,
      ],
      conversational: [
        `I know what you're thinking.\n\n"But does this actually work?"\n\nHonest answer: it did for me.\n\nWill it work for you? Only one way to find out.`,
        
        `Can I be real with you for a second?\n\n${topic} isn't magic. There's no secret formula.\n\nBut there is a simple approach that works if you actually follow it.`,
        
        `Here's the thing nobody tells you about ${topic}...\n\nIt's not supposed to be ${randomItem(["easy", "quick", "perfect"])}.\n\nThe ${randomItem(["struggle", "learning curve", "challenges"])} is part of the process. And honestly? That's where growth happens.`,
      ],
      bold: [
        `Here's the hard truth:\n\n${randomItem(["Nobody is coming to save you", "Your excuses are holding you back", "You already know what to do"])}.\n\nStop ${randomItem(["waiting", "planning", "overthinking"])}. Start ${randomItem(["doing", "executing", "taking action"])}.\n\nThat's it. That's the whole strategy.`,
        
        `I'm not going to sugarcoat this.\n\n${topic} requires ${randomItem(["work", "commitment", "real effort"])}.\n\nIf you're not willing to ${randomItem(["show up daily", "put in the reps", "do the hard stuff"])}, keep scrolling.\n\nBut if you're ready? Let's go.`,
        
        `Stop doing this:\n- Making excuses\n- Waiting for motivation\n- Overcomplicating things\n\nStart doing this:\n- Taking action today\n- Being consistent\n- Trusting the process`,
      ],
      vulnerable: [
        `I'm going to be vulnerable here...\n\n${randomItem(["I didn't always have it figured out", "I've failed more times than I can count", "There were days I wanted to quit"])}.\n\nWhat got me through: ${randomItem(["One small step at a time", "Remembering why I started", "Believing it would get easier"])}.`,
        
        `Here's something I don't share often:\n\n${topic} nearly ${randomItem(["broke me", "made me give up", "crushed my confidence"])}.\n\nBut looking back, that ${randomItem(["struggle", "challenge", "season"])} taught me ${randomItem(["everything", "who I really am", "what I'm capable of"])}.`,
        
        `The truth is...\n\nI still ${randomItem(["have doubts", "struggle sometimes", "don't have all the answers"])}.\n\nBut I've learned that ${randomItem(["that's okay", "growth isn't linear", "imperfect action beats perfect planning"])}.`,
      ],
    }

    // CTA options - varied and fresh
    const ctaBank = [
      "Save this post and come back when you need it.",
      "Drop a comment if this resonated with you.",
      "Share this with someone who needs to hear it.",
      "Follow for more real talk about this stuff.",
      "Double tap if you agree.",
      "Which part hit hardest? Tell me below.",
      "Tag someone who's on this journey with you.",
      "Save now, thank me later.",
      "Bookmark this for when you need a reminder.",
      "Leave a comment with your biggest takeaway.",
      "Send this to a friend who needs it.",
      "Your turn - what's your experience?",
      "Agree? Disagree? Let's talk about it.",
      "Share your thoughts in the comments.",
      "This helped? There's more where this came from. Follow.",
    ]

    // Hashtag generation - more variety
    const hashtagCategories = {
      topic: `#${topic.toLowerCase().replace(/\s+/g, "")}`,
      growth: shuffleArray(["#growth", "#mindset", "#motivation", "#success", "#personaldevelopment", "#selfimprovement", "#dailyinspiration"]),
      content: shuffleArray(["#contentcreator", "#creatortips", "#contentstrategy", "#socialmedatips", "#instagramtips"]),
      community: shuffleArray(["#community", "#support", "#together", "#realtalk", "#authentic"]),
    }

    // Select tone or randomize
    const selectedTone = tone || randomItem(Object.keys(hookBank))
    const hook = randomItem(hookBank[selectedTone as keyof typeof hookBank] || hookBank.Inspirational)
    
    // Select body style based on tone mapping
    const toneToBodyMap: Record<string, keyof typeof bodyStyles> = {
      "Inspirational": randomItem(["story", "vulnerable"]),
      "Educational": "educational",
      "Conversational": "conversational",
      "Bold & Direct": "bold",
      "Vulnerable & Honest": "vulnerable",
    }
    const bodyStyle = toneToBodyMap[selectedTone] || randomItem(Object.keys(bodyStyles) as Array<keyof typeof bodyStyles>)
    const body = randomItem(bodyStyles[bodyStyle])
    
    const finalCTA = cta || randomItem(ctaBank)

    // Build hashtags
    const hashtags = [
      hashtagCategories.topic,
      ...pickRandom(hashtagCategories.growth, 2),
      ...pickRandom(hashtagCategories.content, 2),
      ...pickRandom(hashtagCategories.community, 1),
    ].join(" ")

    // Build caption based on length and structure
    let fullCaption = ""
    
    if (length === "Short (1-2 lines)") {
      // Super short - hook + cta
      const shortHooks = [
        `${topic} tip: ${randomItem(["Start before you're ready.", "Done beats perfect.", "Consistency over intensity."])}`,
        hook.split(".")[0] + ".",
        `${topic}? ${randomItem(["Simpler than you think.", "Stop overthinking it.", "Start today."])}`,
      ]
      fullCaption = `${randomItem(shortHooks)}\n\n${finalCTA}`
    } else if (length === "Long (story format)") {
      // Full story format with clear sections
      const valuePoint = randomItem([
        `The key insight: ${randomItem(["Consistency beats perfection", "Small steps lead to big results", "Action creates clarity"])}`,
        `Remember this: ${randomItem(["Your pace is valid", "Comparison kills progress", "Every expert was once a beginner"])}`,
        `Pro tip: ${randomItem(["Start before you're ready", "Done is better than perfect", "Progress is progress, no matter how small"])}`,
      ])
      
      fullCaption = `${hook}\n\n\n${body}\n\n\n${valuePoint}\n\n\n${finalCTA}`
    } else {
      // Medium - hook + body + cta (most common, varied structures)
      if (selectedStructure === "classic") {
        fullCaption = `${hook}\n\n${body}\n\n${finalCTA}`
      } else if (selectedStructure === "story-first") {
        fullCaption = `${body}\n\n${hook}\n\n${finalCTA}`
      } else if (selectedStructure === "bullet-heavy") {
        const bullets = pickRandom([
          "Consistency over intensity",
          "Progress over perfection",
          "Action over planning",
          "Start before you're ready",
          "Trust the process",
          "Keep showing up",
        ], 3)
        fullCaption = `${hook}\n\n- ${bullets.join("\n- ")}\n\n${finalCTA}`
      } else if (selectedStructure === "conversational") {
        fullCaption = `${hook}\n\n${body}\n\n...anyway, that's my ${topic} take.\n\n${finalCTA}`
      } else {
        fullCaption = `${hook}\n\n${body.split("\n\n")[0]}\n\n${finalCTA}`
      }
    }

    const proTips = [
      "Break up text with line breaks every 1-2 sentences for mobile readability.",
      "Your first line is your hook - make it count.",
      "End with a question to boost comments.",
      "The algorithm favors posts that get saves and shares.",
      "Authenticity beats polish. Don't overthink it.",
      "Post when your audience is active, not when you finish writing.",
      "Read it out loud before posting. If it sounds awkward, rewrite it.",
    ]

    const caption = `CAPTION FOR "${topic.toUpperCase()}"


---


${fullCaption}


---


HASHTAGS:

${hashtags}


---


Tone: ${selectedTone}
Length: ${length || "Medium"}
Structure: ${selectedStructure}


PRO TIP: ${randomItem(proTips)}`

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
            Create complete captions with hook, body, CTA, and hashtags.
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
