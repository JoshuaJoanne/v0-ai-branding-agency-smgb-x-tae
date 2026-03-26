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
import { Zap, Copy, Check, Loader2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// Utility function to shuffle array
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

// Pick random items from array
const pickRandom = <T,>(array: T[], count: number): T[] => {
  return shuffleArray(array).slice(0, count)
}

// Get random item from array
const randomItem = <T,>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)]
}

export default function HooksPage() {
  const [topic, setTopic] = useState("")
  const [hookType, setHookType] = useState("")
  const [platform, setPlatform] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateHooks = async () => {
    if (!topic) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Hook templates organized by type
    const hookTemplates = {
      Curiosity: [
        { hook: `Nobody is talking about this ${topic} secret...`, delivery: "Start quiet, then build intensity with each word" },
        { hook: `I discovered something about ${topic} that changed everything`, delivery: "Lean in like sharing a secret, pause for effect" },
        { hook: `The ${topic} trick that took me 3 years to figure out`, delivery: "Confident but approachable, nod as you speak" },
        { hook: `What if everything you knew about ${topic} was wrong?`, delivery: "Raise eyebrows, genuine curiosity in voice" },
        { hook: `There's a hidden side to ${topic} no one shows you`, delivery: "Lower voice slightly, create intrigue" },
        { hook: `I wasn't supposed to share this about ${topic}...`, delivery: "Look around conspiratorially, then lean in" },
        { hook: `The ${topic} method experts don't want you to know`, delivery: "Serious face, direct eye contact" },
        { hook: `Wait until you hear what I found about ${topic}`, delivery: "Excited energy, animated hand gestures" },
        { hook: `This ${topic} discovery is going to shock you`, delivery: "Wide eyes, pause before the reveal" },
        { hook: `I finally cracked the code on ${topic}`, delivery: "Proud but humble, slight smile" },
        { hook: `Here's the ${topic} truth they're hiding from you`, delivery: "Intense gaze, lower voice" },
        { hook: `This changes everything about ${topic}...`, delivery: "Start slow, build momentum" },
      ],
      Controversial: [
        { hook: `Hot take: ${topic} is completely overrated`, delivery: "Confident, slight smirk, own your opinion" },
        { hook: `I'm going to get hate for this ${topic} opinion`, delivery: "Unapologetic tone, shrug at the end" },
        { hook: `Unpopular opinion about ${topic} that needs to be said`, delivery: "Direct eye contact, firm voice" },
        { hook: `Everyone in ${topic} is doing it wrong. Here's proof.`, delivery: "Bold statement, cross arms" },
        { hook: `This ${topic} advice is actually terrible. Fight me.`, delivery: "Playful but serious challenge" },
        { hook: `I said what I said about ${topic}`, delivery: "Confident, no hesitation, stand your ground" },
        { hook: `${topic} gurus are lying to you. Here's why.`, delivery: "Frustrated energy, shake head" },
        { hook: `The ${topic} industry doesn't want you to see this`, delivery: "Investigative journalist energy" },
        { hook: `Stop believing these ${topic} myths`, delivery: "Hands up, dismissive of bad advice" },
        { hook: `I'm tired of pretending this ${topic} thing works`, delivery: "Exasperated, genuine frustration" },
        { hook: `This ${topic} trend needs to die`, delivery: "Strong conviction, unwavering eye contact" },
        { hook: `Controversial ${topic} take incoming...`, delivery: "Warning energy, then dive in confidently" },
      ],
      Story: [
        { hook: `I was ${randomItem(["broke", "struggling", "lost", "stuck"])} until I learned this about ${topic}`, delivery: "Vulnerable opening, let emotion show" },
        { hook: `${randomItem(["6 months", "1 year", "2 years"])} ago, I almost gave up on ${topic}. Then this happened.`, delivery: "Reflective start, build to hope" },
        { hook: `My ${topic} journey started with a complete failure`, delivery: "Humble beginning, knowing smile" },
        { hook: `I made every mistake possible with ${topic}. Learn from me.`, delivery: "Self-deprecating, genuine" },
        { hook: `This ${topic} moment changed my entire perspective`, delivery: "Thoughtful, pause for impact" },
        { hook: `I went from zero to ${randomItem(["$10K", "100K followers", "6-figures", "dream life"])} with ${topic}`, delivery: "Excited recap energy, show transformation" },
        { hook: `The day I almost quit ${topic} was the day everything changed`, delivery: "Emotional, let the irony land" },
        { hook: `My biggest ${topic} regret taught me this lesson`, delivery: "Reflective, wisdom earned" },
        { hook: `I was today years old when ${topic} finally clicked`, delivery: "Genuine surprise in voice" },
        { hook: `Here's the ${topic} story I've never told anyone`, delivery: "Intimate, vulnerable energy" },
        { hook: `My first ${topic} attempt was embarrassing. Watch this.`, delivery: "Self-aware humor, relatable" },
        { hook: `The ${topic} mistake that cost me ${randomItem(["$5K", "6 months", "my sanity", "everything"])}`, delivery: "Honest confession, slight wince" },
      ],
      Question: [
        { hook: `Why is no one talking about this ${topic} problem?`, delivery: "Genuinely puzzled, frustrated" },
        { hook: `Have you ever wondered why ${topic} feels so hard?`, delivery: "Empathetic, nodding" },
        { hook: `What if ${topic} could actually be ${randomItem(["easy", "simple", "fun", "profitable"])}?`, delivery: "Hopeful, eyes bright" },
        { hook: `Am I the only one who struggles with ${topic}?`, delivery: "Seeking connection, vulnerable" },
        { hook: `Why do most people fail at ${topic}?`, delivery: "Thoughtful, analytical tone" },
        { hook: `What's stopping you from mastering ${topic}?`, delivery: "Direct challenge, supportive" },
        { hook: `Is your ${topic} approach actually working?`, delivery: "Gentle confrontation" },
        { hook: `Want to know the real secret to ${topic}?`, delivery: "Excited to share, leaning forward" },
        { hook: `Ready to transform your ${topic} results?`, delivery: "Energetic, inspiring" },
        { hook: `What would change if you finally nailed ${topic}?`, delivery: "Future-focused, dreamy" },
        { hook: `Still struggling with ${topic}? Here's why.`, delivery: "Understanding, solution-oriented" },
        { hook: `How long have you been stuck with ${topic}?`, delivery: "Relatable frustration, then hope" },
      ],
      Statistic: [
        { hook: `${randomItem(["97%", "93%", "89%", "95%"])} of people fail at ${topic}. Don't be one of them.`, delivery: "Serious stat delivery, then encouragement" },
        { hook: `I ${randomItem(["tripled", "doubled", "10x'd", "5x'd"])} my ${topic} results in ${randomItem(["30 days", "2 weeks", "90 days"])}`, delivery: "Proud but not bragging, show proof" },
        { hook: `${randomItem(["$50K", "$100K", "$10K", "$25K"])} in ${randomItem(["30 days", "6 months", "1 year"])} with this ${topic} method`, delivery: "Numbers grab attention, be specific" },
        { hook: `This ${topic} hack saves ${randomItem(["10", "5", "15", "20"])} hours every week`, delivery: "Time-saving energy, relief" },
        { hook: `Only ${randomItem(["3%", "5%", "1%", "7%"])} know this ${topic} strategy`, delivery: "Exclusive knowledge tone" },
        { hook: `${randomItem(["1000+", "500+", "5000+", "10,000+"])} people transformed their ${topic} with this`, delivery: "Social proof energy, testimonial vibe" },
        { hook: `After ${randomItem(["100", "50", "500", "200"])} hours of ${topic} research, I found this`, delivery: "Authority earned through work" },
        { hook: `The ${topic} method with a ${randomItem(["95%", "90%", "87%", "92%"])} success rate`, delivery: "Confident in the data" },
        { hook: `I analyzed ${randomItem(["100", "50", "1000", "500"])} ${topic} accounts. Here's what worked.`, delivery: "Research-backed, analytical" },
        { hook: `This ${topic} strategy got me ${randomItem(["1M", "500K", "100K", "250K"])} views`, delivery: "Results-focused, proof ready" },
        { hook: `From ${randomItem(["0", "100", "1K"])} to ${randomItem(["10K", "50K", "100K"])} followers using ${topic}`, delivery: "Transformation in numbers" },
        { hook: `The ${topic} formula that generates ${randomItem(["$1K", "$5K", "$10K"])} per ${randomItem(["week", "month", "day"])}`, delivery: "Income potential energy" },
      ],
      Challenge: [
        { hook: `I dare you to try this ${topic} method for ${randomItem(["7 days", "30 days", "1 week"])}`, delivery: "Playful challenge, encouraging" },
        { hook: `Can you handle the truth about ${topic}?`, delivery: "Direct confrontation, intense" },
        { hook: `Most people can't do this ${topic} exercise. Can you?`, delivery: "Competitive energy" },
        { hook: `Try this ${topic} technique and thank me later`, delivery: "Confident recommendation" },
        { hook: `I bet you've been doing ${topic} wrong this whole time`, delivery: "Friendly bet, slight tease" },
        { hook: `Take this ${topic} challenge if you're serious about results`, delivery: "Filter for committed people" },
        { hook: `Prove me wrong about ${topic}. I'll wait.`, delivery: "Arms crossed, waiting" },
        { hook: `Watch this ${topic} tip and do it TODAY`, delivery: "Urgent call to action" },
        { hook: `This ${topic} test reveals everything about your approach`, delivery: "Diagnostic energy" },
        { hook: `Only ${randomItem(["real ones", "serious people", "dedicated learners"])} will try this ${topic} method`, delivery: "Exclusive club energy" },
        { hook: `Your ${topic} game is about to level up. Ready?`, delivery: "Hype energy, game face" },
        { hook: `Stop scrolling and try this ${topic} hack right now`, delivery: "Pattern interrupt, urgent" },
      ],
    }

    // Platform-specific adjustments
    const platformAdjustments: Record<string, string> = {
      "Instagram Reels": "Best hooks are under 3 seconds. Use text overlay for reinforcement.",
      "TikTok": "Hook in first 1 second. Trending sounds can boost the hook's impact.",
      "YouTube Shorts": "Clear thumbnail-worthy frame. Hook should work with or without sound.",
      "LinkedIn": "Professional tone but still engaging. Lead with insight over entertainment.",
      "Twitter/X": "Text-based hooks work best. Create reply-bait with opinions or questions.",
    }

    // Select hooks based on type or mix all types
    let selectedHooks: { hook: string; delivery: string }[] = []
    
    if (hookType && hookTemplates[hookType as keyof typeof hookTemplates]) {
      selectedHooks = pickRandom(hookTemplates[hookType as keyof typeof hookTemplates], 10)
    } else {
      // Mix from all types
      const allHooks = Object.values(hookTemplates).flat()
      selectedHooks = pickRandom(allHooks, 10)
    }

    // Build the result
    const hooksOutput = selectedHooks.map((h, i) => 
      `${i + 1}. "${h.hook}"\n   Delivery: ${h.delivery}`
    ).join("\n\n")

    const platformTip = platform && platformAdjustments[platform] 
      ? `\nPLATFORM TIP (${platform}): ${platformAdjustments[platform]}` 
      : ""

    const proTips = [
      "The first 3 seconds determine if people watch. Lead with emotion or curiosity, not context.",
      "Pattern interrupts work best - say something unexpected immediately.",
      "Your delivery matters as much as the words. Practice your hook out loud.",
      "Test multiple hooks on the same content to see what resonates with YOUR audience.",
      "The best hooks create an open loop that can only be closed by watching.",
      "Match your energy to the hook style - curiosity needs mystery, stats need confidence.",
    ]

    const result = `10 Scroll-Stopping Hooks for "${topic}"

${hooksOutput}

---

Platform: ${platform || "All platforms"}
Hook Type: ${hookType || "Mixed styles"}
${platformTip}

PRO TIP: ${randomItem(proTips)}`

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
              <Zap className="h-5 w-5 text-primary" />
            </div>
            Hook Generator
          </CardTitle>
          <CardDescription>
            Create 10 scroll-stopping hooks with delivery tips for maximum impact.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="topic">Topic / Subject *</Label>
                <Input
                  id="topic"
                  placeholder="e.g., Building a personal brand, Weight loss"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="hookType">Hook Type</Label>
                <Select onValueChange={setHookType}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose hook style" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Curiosity">Curiosity-based</SelectItem>
                    <SelectItem value="Controversial">Controversial</SelectItem>
                    <SelectItem value="Story">Story-based</SelectItem>
                    <SelectItem value="Question">Question-based</SelectItem>
                    <SelectItem value="Statistic">Statistic-based</SelectItem>
                    <SelectItem value="Challenge">Challenge-based</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="platform">Platform</Label>
                <Select onValueChange={setPlatform}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose platform" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Instagram Reels">Instagram Reels</SelectItem>
                    <SelectItem value="TikTok">TikTok</SelectItem>
                    <SelectItem value="YouTube Shorts">YouTube Shorts</SelectItem>
                    <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                    <SelectItem value="Twitter/X">Twitter/X</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={generateHooks}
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
                    <Zap className="mr-2 h-4 w-4" />
                    Generate 10 Hooks
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Generated Hooks</Label>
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
                placeholder="Your hooks will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
