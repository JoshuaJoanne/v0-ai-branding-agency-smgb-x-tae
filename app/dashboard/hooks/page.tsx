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

// Utility functions
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

const pickRandom = <T,>(array: T[], count: number): T[] => {
  return shuffleArray(array).slice(0, count)
}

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

    // Different output formats for variety
    const outputFormats = ["with-delivery", "quick-list", "categorized", "strategic"]
    const selectedFormat = randomItem(outputFormats)

    // Massive hook bank organized by type with tons of variation
    const hookBank = {
      Curiosity: {
        templates: [
          `Nobody is talking about this ${topic} secret...`,
          `I discovered something about ${topic} that changed everything`,
          `The ${topic} trick that took me ${randomItem(["2", "3", "5"])} years to figure out`,
          `What if everything you knew about ${topic} was wrong?`,
          `There's a hidden side to ${topic} no one shows you`,
          `I wasn't supposed to share this about ${topic}...`,
          `The ${topic} method experts don't want you to know`,
          `Wait until you hear what I found about ${topic}`,
          `This ${topic} discovery is going to shock you`,
          `I finally cracked the code on ${topic}`,
          `Here's the ${topic} truth they're hiding from you`,
          `This changes everything about ${topic}...`,
          `The ${topic} secret I discovered at ${randomItem(["2am", "3am", "midnight"])}`,
          `Why is nobody talking about this ${topic} hack?`,
          `I found a ${topic} loophole that actually works`,
          `The ${topic} strategy hidden in plain sight`,
          `Something weird happens when you try this with ${topic}`,
          `I tested every ${topic} method. Here's what actually works.`,
          `The ${topic} pattern I can't unsee now`,
          `What ${topic} experts do differently (that they don't teach)`,
        ],
        deliveries: [
          "Start quiet, then build intensity with each word",
          "Lean in like sharing a secret, pause for effect",
          "Raise eyebrows, genuine curiosity in voice",
          "Lower voice slightly, create intrigue",
          "Wide eyes, pause before the reveal",
          "Confident but mysterious energy",
          "Like you just discovered something huge",
        ]
      },
      Controversial: {
        templates: [
          `Hot take: ${topic} is ${randomItem(["completely overrated", "not what you think", "being done wrong"])}`,
          `I'm going to get hate for this ${topic} opinion`,
          `Unpopular opinion about ${topic} that needs to be said`,
          `Everyone in ${topic} is doing it wrong. Here's proof.`,
          `This ${topic} advice is actually terrible. ${randomItem(["Fight me.", "Change my mind.", "I said what I said."]}`,
          `${topic} gurus are lying to you. Here's why.`,
          `The ${topic} industry doesn't want you to see this`,
          `Stop believing these ${topic} myths`,
          `I'm tired of pretending this ${topic} thing works`,
          `This ${topic} trend needs to ${randomItem(["die", "stop", "end"])}`,
          `Controversial ${topic} take incoming...`,
          `${topic} hot take that might get me cancelled`,
          `Why I stopped following ${topic} "rules"`,
          `The ${topic} advice I completely ignore (and why)`,
          `Unpopular ${topic} opinion: ${randomItem(["This doesn't matter", "You're overcomplicating it", "It's all BS"]}`,
          `I disagree with every ${topic} expert on this`,
          `The ${topic} lie we all pretend is true`,
          `Why popular ${topic} advice is keeping you stuck`,
          `${topic} gatekeeping has got to stop`,
          `The uncomfortable truth about ${topic}`,
        ],
        deliveries: [
          "Confident, slight smirk, own your opinion",
          "Unapologetic tone, shrug at the end",
          "Direct eye contact, firm voice",
          "Bold statement energy, arms crossed",
          "Frustrated but informed energy",
          "Challenge accepted energy",
          "Standing your ground confidently",
        ]
      },
      Story: {
        templates: [
          `I was ${randomItem(["broke", "struggling", "lost", "stuck", "clueless"])} until I learned this about ${topic}`,
          `${randomItem(["6 months", "1 year", "2 years"])} ago, I almost gave up on ${topic}. Then this happened.`,
          `My ${topic} journey started with a ${randomItem(["complete failure", "massive mistake", "total disaster"])}`,
          `I made every mistake possible with ${topic}. Learn from me.`,
          `This ${topic} moment changed my entire perspective`,
          `I went from ${randomItem(["zero", "nothing", "rock bottom"])} to ${randomItem(["$10K", "100K followers", "6-figures"])} with ${topic}`,
          `The day I almost quit ${topic} was the day everything changed`,
          `My biggest ${topic} regret taught me ${randomItem(["everything", "this lesson", "more than any course"])}`,
          `I was today years old when ${topic} finally clicked`,
          `Here's the ${topic} story I've never told anyone`,
          `My first ${topic} attempt was ${randomItem(["embarrassing", "a disaster", "humiliating"])}. Watch this.`,
          `The ${topic} mistake that cost me ${randomItem(["$5K", "6 months", "my sanity", "everything"])}`,
          `The moment I knew ${topic} was going to work`,
          `Plot twist: ${topic} changed my life in ways I didn't expect`,
          `From ${randomItem(["failing at", "hating", "struggling with"])} ${topic} to this...`,
          `I didn't believe in ${topic} until this happened`,
          `The ${topic} failure that became my biggest win`,
          `Real talk: Here's how ${topic} actually started for me`,
          `${randomItem(["3", "5", "10"])} years of ${topic} taught me this one thing`,
          `If I could restart ${topic}, here's what I'd change`,
        ],
        deliveries: [
          "Vulnerable opening, let emotion show",
          "Reflective start, build to hope",
          "Self-deprecating, genuine laugh",
          "Thoughtful pause, wisdom earned",
          "Excited recap energy, show transformation",
          "Intimate, like telling a close friend",
          "Looking back with knowing smile",
        ]
      },
      Question: {
        templates: [
          `Why is no one talking about this ${topic} problem?`,
          `Have you ever wondered why ${topic} feels so ${randomItem(["hard", "complicated", "impossible"])}?`,
          `What if ${topic} could actually be ${randomItem(["easy", "simple", "fun", "profitable"])}?`,
          `Am I the only one who ${randomItem(["struggles with", "gets frustrated by", "doesn't understand"])} ${topic}?`,
          `Why do ${randomItem(["most", "so many", "90% of"])} people fail at ${topic}?`,
          `What's ${randomItem(["stopping you from", "holding you back from", "keeping you from"])} mastering ${topic}?`,
          `Is your ${topic} approach actually working?`,
          `Want to know the real secret to ${topic}?`,
          `Ready to transform your ${topic} results?`,
          `What would change if you finally nailed ${topic}?`,
          `Still struggling with ${topic}? Here's why.`,
          `How long have you been stuck with ${topic}?`,
          `Can we be honest about ${topic} for a second?`,
          `Does anyone else feel this way about ${topic}?`,
          `Why does everyone overcomplicate ${topic}?`,
          `What if ${topic} is simpler than you think?`,
          `Who else needs to hear this about ${topic}?`,
          `Ever had that moment where ${topic} just clicks?`,
          `What's your biggest ${topic} struggle?`,
          `Ready for a ${topic} breakthrough?`,
        ],
        deliveries: [
          "Genuinely puzzled, seeking answers",
          "Empathetic, nodding knowingly",
          "Hopeful, eyes bright with possibility",
          "Direct challenge, supportive energy",
          "Relatable frustration, then offer hope",
          "Conspiratorial whisper, like sharing a secret",
          "Excited to finally have the answer",
        ]
      },
      Statistic: {
        templates: [
          `${randomItem(["97%", "93%", "89%", "95%"])} of people fail at ${topic}. Don't be one of them.`,
          `I ${randomItem(["tripled", "doubled", "10x'd", "5x'd"])} my ${topic} results in ${randomItem(["30 days", "2 weeks", "90 days"])}`,
          `${randomItem(["$50K", "$100K", "$10K", "$25K"])} in ${randomItem(["30 days", "6 months", "1 year"])} with this ${topic} method`,
          `This ${topic} hack saves ${randomItem(["10", "5", "15", "20"])} hours every week`,
          `Only ${randomItem(["3%", "5%", "1%", "7%"])} know this ${topic} strategy`,
          `${randomItem(["1000+", "500+", "5000+", "10,000+"])} people transformed their ${topic} with this`,
          `After ${randomItem(["100", "50", "500", "200"])} hours of ${topic} research, I found this`,
          `The ${topic} method with a ${randomItem(["95%", "90%", "87%", "92%"])} success rate`,
          `I analyzed ${randomItem(["100", "50", "1000", "500"])} ${topic} accounts. Here's what worked.`,
          `This ${topic} strategy got me ${randomItem(["1M", "500K", "100K", "250K"])} views`,
          `From ${randomItem(["0", "100", "1K"])} to ${randomItem(["10K", "50K", "100K"])} followers using ${topic}`,
          `The ${topic} formula that generates ${randomItem(["$1K", "$5K", "$10K"])} per ${randomItem(["week", "month", "day"])}`,
          `${randomItem(["7 out of 10", "8 out of 10", "9 out of 10"])} ${topic} attempts fail because of this`,
          `I tested ${randomItem(["50", "100", "27"])} ${topic} strategies. Only ${randomItem(["3", "5", "7"])} work.`,
          `This ${topic} approach increased my results by ${randomItem(["300%", "500%", "10x"])}`,
          `The ${randomItem(["$0", "free", "no-cost"])} ${topic} method that outperforms ${randomItem(["paid", "expensive", "$997"])} courses`,
          `${randomItem(["73%", "82%", "91%"])} of ${topic} success comes from this one thing`,
          `I went from ${randomItem(["$0", "broke", "nothing"])} to ${randomItem(["$10K/month", "six figures", "financial freedom"])} with ${topic}`,
          `The ${topic} stat that changed how I do everything`,
          `Research shows ${topic} works ${randomItem(["3x", "5x", "10x"])} better when you do this`,
        ],
        deliveries: [
          "Serious stat delivery, then encouragement",
          "Proud but not bragging, show proof",
          "Numbers grab attention, be specific",
          "Authority earned through data",
          "Research-backed, analytical tone",
          "Results-focused, proof ready",
          "Confident in the numbers",
        ]
      },
      Challenge: {
        templates: [
          `I dare you to try this ${topic} method for ${randomItem(["7 days", "30 days", "1 week"])}`,
          `Can you handle the truth about ${topic}?`,
          `Most people can't do this ${topic} exercise. Can you?`,
          `Try this ${topic} technique and ${randomItem(["thank me later", "watch what happens", "see for yourself"])}`,
          `I bet you've been doing ${topic} wrong this whole time`,
          `Take this ${topic} challenge if you're serious about results`,
          `Prove me wrong about ${topic}. ${randomItem(["I'll wait.", "I dare you.", "Go ahead."]}`,
          `Watch this ${topic} tip and do it TODAY`,
          `This ${topic} test reveals everything about your approach`,
          `Only ${randomItem(["real ones", "serious people", "the committed"])} will try this ${topic} method`,
          `Your ${topic} game is about to level up. Ready?`,
          `Stop scrolling and try this ${topic} hack ${randomItem(["right now", "immediately", "this second"])}`,
          `${topic} challenge: Do this for ${randomItem(["7", "14", "30"])} days straight`,
          `If you can't do this ${topic} exercise, you're not ready`,
          `The ${topic} challenge that separates beginners from pros`,
          `Try this ${topic} approach for ONE ${randomItem(["week", "day", "month"])}. Report back.`,
          `This ${topic} test will show you exactly where you're at`,
          `Warning: This ${topic} method is not for everyone`,
          `Do this ${topic} thing. ${randomItem(["Now.", "Immediately.", "Don't wait."]}`,
          `Ready to test your ${topic} skills?`,
        ],
        deliveries: [
          "Playful challenge, encouraging energy",
          "Competitive energy, friendly dare",
          "Confident recommendation, nodding",
          "Filter for committed people energy",
          "Urgent call to action, leaning in",
          "Game face on, ready to go",
          "Pattern interrupt, grabbing attention",
        ]
      },
    }

    // Platform-specific tips with more variety
    const platformTips: Record<string, string[]> = {
      "Instagram Reels": [
        "Hook in first 3 seconds. Use text overlay for reinforcement.",
        "Visual hook + verbal hook = unstoppable combination.",
        "The first frame is your thumbnail. Make it count.",
        "Start mid-action or mid-sentence for instant engagement.",
      ],
      "TikTok": [
        "Hook in first 1 second. Trending sounds can boost impact.",
        "Pattern interrupts work best on TikTok.",
        "Green screen + hook text = high performance combo.",
        "Start talking before you appear on screen.",
      ],
      "YouTube Shorts": [
        "Clear thumbnail-worthy frame. Works with or without sound.",
        "Front-load value - assume they'll scroll at 3 seconds.",
        "Repeat the hook in text overlay for silent viewers.",
        "End with a reason to check your other content.",
      ],
      "LinkedIn": [
        "Professional tone but still engaging. Lead with insight.",
        "Start with a bold statement or surprising stat.",
        "Pattern interrupt the professional scroll.",
        "Ask a question that makes them think.",
      ],
      "Twitter/X": [
        "Text-based hooks work best. Create reply-bait.",
        "Incomplete thought = irresistible click.",
        "Controversial opener + thread = engagement gold.",
        "Numbers and specifics stop the scroll.",
      ],
    }

    // Select hooks based on type or mix all types
    let selectedHooks: { hook: string; delivery: string }[] = []
    
    if (hookType && hookBank[hookType as keyof typeof hookBank]) {
      const typeData = hookBank[hookType as keyof typeof hookBank]
      const hooks = pickRandom(typeData.templates, 10)
      selectedHooks = hooks.map(hook => ({
        hook,
        delivery: randomItem(typeData.deliveries)
      }))
    } else {
      // Mix from all types
      const allTypes = Object.keys(hookBank)
      selectedHooks = allTypes.flatMap(type => {
        const typeData = hookBank[type as keyof typeof hookBank]
        const hooks = pickRandom(typeData.templates, 2)
        return hooks.map(hook => ({
          hook,
          delivery: randomItem(typeData.deliveries)
        }))
      }).slice(0, 10)
      selectedHooks = shuffleArray(selectedHooks)
    }

    // Build output based on format
    let hooksOutput = ""

    if (selectedFormat === "with-delivery") {
      hooksOutput = selectedHooks.map((h, i) => 
        `${i + 1}. "${h.hook}"\n\n   Delivery: ${h.delivery}`
      ).join("\n\n\n")
    } else if (selectedFormat === "quick-list") {
      hooksOutput = selectedHooks.map((h, i) => 
        `${i + 1}. ${h.hook}`
      ).join("\n\n")
      hooksOutput += "\n\n\n(Pick your favorites - delivery is everything!)"
    } else if (selectedFormat === "categorized") {
      const strong = selectedHooks.slice(0, 3)
      const creative = selectedHooks.slice(3, 6)
      const safe = selectedHooks.slice(6, 10)
      
      hooksOutput = `BOLD & ATTENTION-GRABBING:\n\n${strong.map((h, i) => `${i + 1}. "${h.hook}"`).join("\n\n")}\n\n\n---\n\n\nCREATIVE & UNIQUE:\n\n${creative.map((h, i) => `${i + 4}. "${h.hook}"`).join("\n\n")}\n\n\n---\n\n\nTRIED & TRUE:\n\n${safe.map((h, i) => `${i + 7}. "${h.hook}"`).join("\n\n")}`
    } else {
      // strategic
      hooksOutput = selectedHooks.map((h, i) => {
        const scrollStoppers = ["Visual pattern interrupt", "Unexpected statement", "Direct address", "Numbers/specifics", "Question that lingers"]
        const followUps = ["...then immediately deliver value", "...pause before the reveal", "...let them lean in", "...build the tension", "...release the answer"]
        return `${i + 1}. "${h.hook}"\n\n   Scroll-stopper: ${randomItem(scrollStoppers)}\n   Then: ${randomItem(followUps)}`
      }).join("\n\n\n")
    }

    const platformTip = platform && platformTips[platform] 
      ? `\n\nPLATFORM TIP (${platform}):\n${randomItem(platformTips[platform])}` 
      : ""

    const proTips = [
      "The first 3 seconds determine if people watch. Lead with emotion or curiosity, not context.",
      "Pattern interrupts work best - say something unexpected immediately.",
      "Your delivery matters as much as the words. Practice your hook out loud.",
      "Test multiple hooks on the same content to see what resonates with YOUR audience.",
      "The best hooks create an open loop that can only be closed by watching.",
      "Match your energy to the hook style - curiosity needs mystery, stats need confidence.",
      "Film your hook 3 different ways. You'll know which one hits when you watch them back.",
      "A mediocre hook with great delivery beats a great hook with boring delivery.",
    ]

    const result = `10 SCROLL-STOPPING HOOKS FOR "${topic.toUpperCase()}"


${hooksOutput}


---


Platform: ${platform || "All platforms"}
Hook Type: ${hookType || "Mixed styles"}
${platformTip}


---


PRO TIP: ${randomItem(proTips)}


Now pick your favorite and film it today.`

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
