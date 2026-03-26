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

// Strategic thinking function - analyzes user input and returns tailored recommendations
function thinkStrategically(topic: string, hookType: string, platform: string) {
  const topicLower = topic.toLowerCase()
  
  // Analyze topic category
  const isBusinessTopic = /business|money|income|sales|marketing|client|revenue|entrepreneur|startup/.test(topicLower)
  const isPersonalDev = /mindset|growth|habit|motivation|confidence|self|improve|goal|success/.test(topicLower)
  const isCreative = /content|creative|design|art|write|create|brand|aesthetic/.test(topicLower)
  const isHealth = /fitness|health|workout|diet|weight|nutrition|exercise|wellness/.test(topicLower)
  const isRelationship = /relationship|dating|love|marriage|partner|connection|friend/.test(topicLower)
  
  // Determine best hook approach based on topic
  let recommendedTypes: string[] = []
  let strategicInsight = ""
  let audienceInsight = ""
  
  if (isBusinessTopic) {
    recommendedTypes = ["Statistic", "Story", "Controversial"]
    strategicInsight = "Business topics perform best with proof-based hooks (stats, results) or contrarian takes that challenge common advice."
    audienceInsight = "Your audience likely values practical, results-oriented content. Lead with outcomes, not theory."
  } else if (isPersonalDev) {
    recommendedTypes = ["Story", "Question", "Curiosity"]
    strategicInsight = "Personal development content resonates when it feels relatable. Start with shared struggles or universal questions."
    audienceInsight = "This audience wants transformation, not information. Hook with emotion before education."
  } else if (isCreative) {
    recommendedTypes = ["Curiosity", "Challenge", "Controversial"]
    strategicInsight = "Creative audiences appreciate fresh perspectives. Challenge conventional wisdom or reveal hidden processes."
    audienceInsight = "Creatives scroll fast - your hook needs a visual or conceptual surprise in the first 2 seconds."
  } else if (isHealth) {
    recommendedTypes = ["Statistic", "Challenge", "Story"]
    strategicInsight = "Health content works best when it challenges common myths or offers quick-win challenges people can try today."
    audienceInsight = "Health audience is skeptical of hype. Ground hooks in science or personal transformation."
  } else if (isRelationship) {
    recommendedTypes = ["Story", "Question", "Controversial"]
    strategicInsight = "Relationship content thrives on relatability and emotional truth. Start with 'that thing everyone feels but nobody says.'"
    audienceInsight = "This audience seeks validation and understanding. Hooks that say 'you're not alone' perform well."
  } else {
    recommendedTypes = ["Curiosity", "Story", "Question"]
    strategicInsight = "For general topics, curiosity-driven hooks or relatable stories create the strongest connection."
    audienceInsight = "Universal hooks (curiosity, transformation, shared experience) work across niches."
  }
  
  // Platform-specific adjustments
  let platformStrategy = ""
  if (platform === "TikTok") {
    platformStrategy = "TikTok rewards pattern interrupts. Your first 0.5 seconds should feel different from everything else on the FYP. Consider starting mid-sentence or with unexpected visuals."
  } else if (platform === "Instagram Reels") {
    platformStrategy = "Reels favor polished but authentic hooks. Text overlay + verbal hook together creates maximum stopping power. Start with your face, not text alone."
  } else if (platform === "YouTube Shorts") {
    platformStrategy = "Shorts viewers often watch silently. Your hook needs to work with AND without sound. Strong text and visual storytelling win."
  } else if (platform === "LinkedIn") {
    platformStrategy = "LinkedIn rewards insight over entertainment. Lead with a perspective-shifting statement or counterintuitive insight."
  } else if (platform === "Twitter/X") {
    platformStrategy = "Twitter hooks need to create incomplete loops - make them NEED to click/read more. Questions and bold claims work best."
  }
  
  return {
    recommendedTypes,
    strategicInsight,
    audienceInsight,
    platformStrategy,
    topicCategory: isBusinessTopic ? "Business" : isPersonalDev ? "Personal Development" : isCreative ? "Creative" : isHealth ? "Health & Fitness" : isRelationship ? "Relationships" : "General"
  }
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

    // Strategic analysis of user's situation
    const strategy = thinkStrategically(topic, hookType, platform)
    
    // Hook templates organized by effectiveness for different goals
    const hookBank = {
      Curiosity: {
        templates: [
          `Nobody is talking about this ${topic} secret...`,
          `I discovered something about ${topic} that changed everything`,
          `The ${topic} trick that took me years to figure out`,
          `What if everything you knew about ${topic} was wrong?`,
          `There's a hidden side to ${topic} no one shows you`,
          `The ${topic} method experts don't want you to know`,
          `This ${topic} discovery is going to shock you`,
          `I finally cracked the code on ${topic}`,
          `Here's the ${topic} truth they're hiding from you`,
          `Why is nobody talking about this ${topic} hack?`,
        ],
        delivery: "Lower your voice slightly, lean in like sharing a secret. Pause before the reveal.",
        bestFor: "Audiences who feel like they're missing something. Works when you have genuine insight to share."
      },
      Controversial: {
        templates: [
          `Hot take: ${topic} is completely overrated`,
          `I'm going to get hate for this ${topic} opinion`,
          `Unpopular opinion about ${topic} that needs to be said`,
          `Everyone in ${topic} is doing it wrong. Here's proof.`,
          `This ${topic} advice is actually terrible.`,
          `${topic} gurus are lying to you. Here's why.`,
          `Stop believing these ${topic} myths`,
          `The ${topic} truth nobody wants to hear`,
          `Why I disagree with every ${topic} expert on this`,
          `The uncomfortable truth about ${topic}`,
        ],
        delivery: "Confident, unapologetic. Own your opinion fully. A slight smirk shows you expect pushback.",
        bestFor: "Building authority by challenging status quo. Only use when you can back up your claim."
      },
      Story: {
        templates: [
          `I was broke until I learned this about ${topic}`,
          `6 months ago, I almost gave up on ${topic}. Then this happened.`,
          `My ${topic} journey started with a complete failure`,
          `I made every mistake possible with ${topic}. Learn from me.`,
          `This ${topic} moment changed my entire perspective`,
          `The day I almost quit ${topic} was the day everything changed`,
          `My biggest ${topic} regret taught me everything`,
          `Here's the ${topic} story I've never told anyone`,
          `The ${topic} failure that became my biggest win`,
          `From hating ${topic} to this...`,
        ],
        delivery: "Vulnerable opening - let genuine emotion show. Build from struggle to hope.",
        bestFor: "Building deep connection. Use when you have authentic experience to share."
      },
      Question: {
        templates: [
          `Why is no one talking about this ${topic} problem?`,
          `Have you ever wondered why ${topic} feels so hard?`,
          `What if ${topic} could actually be simple?`,
          `Am I the only one who struggles with ${topic}?`,
          `Why do most people fail at ${topic}?`,
          `What's stopping you from mastering ${topic}?`,
          `Is your ${topic} approach actually working?`,
          `What would change if you finally nailed ${topic}?`,
          `Can we be honest about ${topic} for a second?`,
          `What's your biggest ${topic} struggle?`,
        ],
        delivery: "Genuinely curious tone. Ask like you're starting a real conversation, not performing.",
        bestFor: "Driving engagement and comments. Use when you want audience interaction."
      },
      Statistic: {
        templates: [
          `97% of people fail at ${topic}. Don't be one of them.`,
          `I 10x'd my ${topic} results in 90 days`,
          `This ${topic} hack saves 10 hours every week`,
          `Only 3% know this ${topic} strategy`,
          `After 100 hours of ${topic} research, I found this`,
          `The ${topic} method with a 95% success rate`,
          `I analyzed 100 ${topic} accounts. Here's what worked.`,
          `From 0 to 100K followers using ${topic}`,
          `I tested 50 ${topic} strategies. Only 3 work.`,
          `The free ${topic} method that outperforms expensive courses`,
        ],
        delivery: "Confident, backed by data. Be specific - vague stats feel fake. Ready to show proof.",
        bestFor: "Establishing credibility. Only use with real numbers you can verify."
      },
      Challenge: {
        templates: [
          `I dare you to try this ${topic} method for 7 days`,
          `Can you handle the truth about ${topic}?`,
          `Most people can't do this ${topic} exercise. Can you?`,
          `Try this ${topic} technique and thank me later`,
          `Take this ${topic} challenge if you're serious`,
          `Prove me wrong about ${topic}. I'll wait.`,
          `Watch this ${topic} tip and do it TODAY`,
          `Only serious people will try this ${topic} method`,
          `Stop scrolling and try this ${topic} hack right now`,
          `This ${topic} test will show you exactly where you're at`,
        ],
        delivery: "Playful challenge energy. Friendly dare, not aggressive. Nod like you believe in them.",
        bestFor: "Driving action and saves. Use when you have something simple people can try immediately."
      },
    }

    // Select hook type based on strategy or user selection
    const effectiveType = hookType || randomItem(strategy.recommendedTypes)
    const typeData = hookBank[effectiveType as keyof typeof hookBank] || hookBank.Curiosity
    
    // Generate hooks with strategic variety
    let selectedHooks = pickRandom(typeData.templates, 5)
    
    // Add hooks from other recommended types for variety
    const otherTypes = strategy.recommendedTypes.filter(t => t !== effectiveType)
    otherTypes.forEach(type => {
      const otherTypeData = hookBank[type as keyof typeof hookBank]
      if (otherTypeData) {
        selectedHooks.push(...pickRandom(otherTypeData.templates, 2))
      }
    })
    
    selectedHooks = shuffleArray(selectedHooks).slice(0, 10)

    // Build strategic output
    const hooksOutput = selectedHooks.map((hook, i) => 
      `${i + 1}. "${hook}"`
    ).join("\n\n")

    const result = `STRATEGIC HOOK ANALYSIS FOR: "${topic.toUpperCase()}"


ASSISTANT INSIGHT:
${strategy.strategicInsight}

Audience Psychology: ${strategy.audienceInsight}
${strategy.platformStrategy ? `\nPlatform Strategy: ${strategy.platformStrategy}` : ""}


---


YOUR TOP 10 HOOKS:

${hooksOutput}


---


DELIVERY GUIDANCE:

Primary Style: ${effectiveType}
${typeData.delivery}

Best Use Case: ${typeData.bestFor}


---


STRATEGIC RECOMMENDATION:

Based on your topic "${topic}", I'd suggest leading with hooks #1, #3, or #5. These create the strongest open loop for your audience.

${hookType ? "" : `I noticed you didn't select a hook type, so I optimized for ${effectiveType} hooks based on what typically performs best for ${strategy.topicCategory.toLowerCase()} content.`}

Remember: The hook is only as good as the content that follows. Make sure your first 10 seconds deliver on the promise.


---


QUICK ACTION:

Pick ONE hook. Film it THREE ways. Post the best one TODAY.

The best hook is the one you actually use.`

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
            Create scroll-stopping hooks with strategic delivery guidance.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="topic">Topic / Subject *</Label>
                <Input
                  id="topic"
                  placeholder="e.g., personal branding, fitness routine"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="hookType">Hook Style</Label>
                <Select onValueChange={setHookType}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Auto-optimize for your topic" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Curiosity">Curiosity (Mystery & intrigue)</SelectItem>
                    <SelectItem value="Controversial">Controversial (Bold takes)</SelectItem>
                    <SelectItem value="Story">Story (Personal journey)</SelectItem>
                    <SelectItem value="Question">Question (Engagement driver)</SelectItem>
                    <SelectItem value="Statistic">Statistic (Proof & data)</SelectItem>
                    <SelectItem value="Challenge">Challenge (Call to action)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="platform">Platform</Label>
                <Select onValueChange={setPlatform}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Select platform" />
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
                    Analyzing & Generating...
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 h-4 w-4" />
                    Generate Strategic Hooks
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
                placeholder="Your strategic hooks will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
