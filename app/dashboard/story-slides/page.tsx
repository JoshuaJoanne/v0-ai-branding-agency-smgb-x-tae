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
import { Layers, Copy, Check, Loader2 } from "lucide-react"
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

export default function StorySlidesPage() {
  const [topic, setTopic] = useState("")
  const [goal, setGoal] = useState("")
  const [slideCount, setSlideCount] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateSlides = async () => {
    if (!topic) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const selectedGoal = goal || "Engagement"
    const selectedCount = slideCount || "5-7"

    // Hook slide templates
    const hookSlides = [
      { text: `The ${topic} secret nobody told you...`, sticker: `Add poll - "Want to know?" Yes/No`, design: "Bold text on solid background, high contrast" },
      { text: `Stop scrolling if you need help with ${topic}...`, sticker: `Add quiz - "Do you struggle with this?"`, design: "Eye-catching color, pattern interrupt" },
      { text: `I was doing ${topic} wrong for years. Here's what I learned...`, sticker: `Add emoji slider - "How much do you relate?"`, design: "Personal photo with text overlay" },
      { text: `${randomItem(["Unpopular", "Hot", "Spicy"])} opinion about ${topic}...`, sticker: `Add poll - "Agree or disagree?"`, design: "Controversial, attention-grabbing" },
      { text: `3 ${topic} mistakes costing you ${randomItem(["time", "money", "results", "growth"])}...`, sticker: `Add countdown to reveal`, design: "Numbers in bold, curiosity gap" },
      { text: `POV: You finally figured out ${topic}...`, sticker: `Add poll - "Is this you?"`, design: "Trendy format, relatable energy" },
      { text: `This ${topic} tip changed everything for me...`, sticker: `Add question box - "What's your biggest struggle?"`, design: "Warm, inviting, personal" },
      { text: `Why most people fail at ${topic}...`, sticker: `Add poll - "Been there?"`, design: "Direct, slightly provocative" },
    ]

    // Problem slide templates
    const problemSlides = [
      { text: "Most people struggle with this because they try to do too much at once...", tip: 'Use "Add Yours" sticker for engagement', design: "Empathetic, understanding tone" },
      { text: "Here's what I was getting wrong...", tip: "Show a 'before' moment or old screenshot", design: "Vulnerable, relatable energy" },
      { text: "The old way vs. the new way...", tip: "Use split comparison format", design: "Clear contrast, visual proof" },
      { text: `Sound familiar? ${randomItem(["Same.", "I felt that.", "We've all been there."])}`, tip: "Use a relatable image or meme", design: "Community bonding, validation" },
      { text: `The ${randomItem(["frustrating", "annoying", "common"])} part about ${topic}...`, tip: "Add question sticker asking for their experience", design: "Acknowledging pain points" },
    ]

    // Insight/Value slide templates
    const insightSlides = [
      { text: "Here's what actually works:", points: `${randomItem(["3", "4", "5"])} bullet points max`, design: "Clean, easy to read" },
      { text: "The simple framework that changed my results:", points: "Numbered steps or acronym", design: "Structured, memorable" },
      { text: `The ${randomItem(["real", "honest", "actual"])} secret?`, points: "One powerful insight", design: "Minimal text, maximum impact" },
      { text: "What the pros know that beginners don't:", points: "Insider tip format", design: "Exclusive, valuable feeling" },
      { text: "Once I learned this, everything clicked:", points: "Breakthrough moment", design: "Aha moment energy" },
    ]

    // Step slides templates
    const stepSlides = [
      { format: "Step 1: [Foundation]\nStep 2: [Action]\nStep 3: [Result]", sticker: "Quiz sticker about the steps", design: "Numbered, scannable" },
      { format: "Do this: [Action]\nNot this: [Mistake]\nWhy: [Reason]", sticker: "Poll on which they've tried", design: "Comparison format" },
      { format: "Morning: [Action]\nAfternoon: [Action]\nEvening: [Action]", sticker: "Emoji slider for which is hardest", design: "Time-based framework" },
      { format: "Beginner: [Tip]\nIntermediate: [Tip]\nAdvanced: [Tip]", sticker: "Poll to identify their level", design: "Level-based progression" },
      { format: "Free option: [Tool]\nPaid option: [Tool]\nMy pick: [Tool]", sticker: "Question box for their favorites", design: "Resource recommendation" },
    ]

    // Proof slide templates
    const proofSlides = [
      { text: `This helped ${randomItem(["100+", "500+", "1000+", "countless"])} people achieve ${randomItem(["amazing", "incredible", "real"])} results`, tip: "Use real numbers when possible", design: "Social proof focused" },
      { text: "Don't just take my word for it...", tip: "Share a testimonial screenshot", design: "Third-party validation" },
      { text: `Here's what happened when I tried this...`, tip: "Show before/after or results", design: "Personal case study" },
      { text: `From [Before State] to [After State] in ${randomItem(["30 days", "2 weeks", "3 months"])}...`, tip: "Transformation story", design: "Journey-focused" },
    ]

    // CTA slides by goal
    const ctaSlides: Record<string, string[]> = {
      DMs: [
        `DM me "${randomItem(["START", "READY", "INFO", "YES", topic.toUpperCase().split(" ")[0]])}" to get started`,
        `Reply to this story with "${randomItem(["SEND IT", "I'M IN", "HELP", "READY"])}" for the full guide`,
        "Drop a comment below and I'll send you everything you need",
        "Send me any questions - I reply to every DM",
      ],
      Sales: [
        "Tap the link to grab yours before it's gone",
        `Link in bio for the full ${topic} system`,
        `Get instant access - link in stories`,
        "Swipe up (or tap the link) to start today",
      ],
      Followers: [
        `Follow for more ${topic} content like this`,
        "Hit follow if this was helpful - more coming soon",
        "Follow along for the full journey",
        `New here? Follow for daily ${topic} tips`,
      ],
      Engagement: [
        "Save this for later - you'll need it",
        "Share this with someone who needs to see it",
        "Double tap if this resonated with you",
        "Comment your biggest takeaway below",
      ],
      Saves: [
        "SAVE this so you can reference it later",
        "Bookmark this - you'll want it when you need it",
        "Screenshot or save - this is gold",
        "Save this post and come back when you're ready",
      ],
    }

    // Reminder slide templates
    const reminderSlides = [
      { text: "Don't forget to save this series", sticker: "Countdown for upcoming content", design: "Friendly, casual" },
      { text: `More ${topic} content coming ${randomItem(["tomorrow", "this week", "soon"])}...`, sticker: "Countdown to next post", design: "Anticipation building" },
      { text: "That's the whole framework - now go implement it", sticker: "Motivation sticker", design: "Action-oriented" },
      { text: `Remember: ${randomItem(["Progress > perfection", "Start before you're ready", "You've got this"])}`, sticker: "Encouragement sticker", design: "Motivational close" },
    ]

    // Pro tips pool
    const proTips = [
      "Post stories between 9-11am or 7-9pm for best engagement",
      "Use 2-3 stickers max per story to avoid clutter",
      "Reply to every DM within 1 hour to boost algorithm favor",
      "Add captions for accessibility and sound-off viewers",
      "Use brand colors consistently across all slides",
      "First story of the day gets shown to more followers",
      "Question stickers drive 2x more DMs than polls",
      "Countdown stickers create urgency and notifications",
    ]

    // Engagement boosters pool
    const engagementBoosters = [
      "Poll stickers increase views by 20%",
      "Question boxes drive more DMs than any other sticker",
      "Countdown stickers create urgency and send notifications",
      "Quiz stickers boost watch time significantly",
      "Emoji sliders get high engagement with minimal effort",
      "Add Yours stickers can make content go viral",
      "Location and hashtag stickers increase discoverability",
      "Music stickers increase completion rate",
    ]

    // Build slides based on count
    const numSlides = selectedCount === "3-4" ? 4 : selectedCount === "8-10" ? 9 : 7
    
    const selectedHook = randomItem(hookSlides)
    const selectedProblem = randomItem(problemSlides)
    const selectedInsight = randomItem(insightSlides)
    const selectedSteps = randomItem(stepSlides)
    const selectedProof = randomItem(proofSlides)
    const selectedCTA = randomItem(ctaSlides[selectedGoal] || ctaSlides.Engagement)
    const selectedReminder = randomItem(reminderSlides)

    let slidesContent = `SLIDE 1: THE HOOK
Visual: ${selectedHook.design}
Text: "${selectedHook.text}"
Sticker: ${selectedHook.sticker}

---

SLIDE 2: THE PROBLEM
Visual: ${selectedProblem.design}
Text: "${selectedProblem.text}"
Tip: ${selectedProblem.tip}

---

SLIDE 3: THE INSIGHT
Visual: ${selectedInsight.design}
Text: "${selectedInsight.text}"
Include: ${selectedInsight.points}

---

SLIDE 4: THE VALUE
Visual: ${selectedSteps.design}
Text: 
"${selectedSteps.format}"
Sticker: ${selectedSteps.sticker}`

    if (numSlides >= 5) {
      slidesContent += `

---

SLIDE 5: THE PROOF
Visual: ${selectedProof.design}
Text: "${selectedProof.text}"
Tip: ${selectedProof.tip}`
    }

    if (numSlides >= 6) {
      slidesContent += `

---

SLIDE 6: THE CTA
Visual: Simple, one clear action
Text: "${selectedCTA}"
Sticker: ${selectedGoal === "DMs" ? "DM prompt or question box" : selectedGoal === "Sales" ? "Link sticker" : "Engagement sticker"}
Design: Clear, urgent`
    }

    if (numSlides >= 7) {
      slidesContent += `

---

SLIDE 7: THE REMINDER
Visual: ${selectedReminder.design}
Text: "${selectedReminder.text}"
Sticker: ${selectedReminder.sticker}`
    }

    if (numSlides >= 8) {
      const bonusInsight = randomItem(insightSlides.filter(i => i !== selectedInsight))
      slidesContent += `

---

SLIDE 8: BONUS VALUE
Visual: ${bonusInsight.design}
Text: "One more thing... ${bonusInsight.text}"
Include: ${bonusInsight.points}`
    }

    if (numSlides >= 9) {
      slidesContent += `

---

SLIDE 9: ENGAGEMENT BOOSTER
Visual: Interactive, casual
Text: "What part was most helpful?"
Sticker: Poll with options from your content
Design: Community engagement focus`
    }

    const selectedProTips = pickRandom(proTips, 4)
    const selectedBoosters = pickRandom(engagementBoosters, 4)

    const slides = `INSTAGRAM STORY SLIDES: ${topic}
Goal: ${selectedGoal}
Slides: ${selectedCount}

---

${slidesContent}

---

PRO TIPS:
${selectedProTips.map(tip => `• ${tip}`).join("\n")}

ENGAGEMENT BOOSTERS:
${selectedBoosters.map(booster => `• ${booster}`).join("\n")}`

    setResult(slides)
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
              <Layers className="h-5 w-5 text-primary" />
            </div>
            Story Slides Generator
          </CardTitle>
          <CardDescription>
            Create Instagram story slides that convert for sales, engagement, or DMs.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="topic">Story Topic *</Label>
                <Input
                  id="topic"
                  placeholder="e.g., Productivity tips, Product launch"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal">Story Goal</Label>
                <Select onValueChange={setGoal}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="What's your goal?" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="DMs">Drive DMs</SelectItem>
                    <SelectItem value="Sales">Drive sales</SelectItem>
                    <SelectItem value="Followers">Grow followers</SelectItem>
                    <SelectItem value="Engagement">Boost engagement</SelectItem>
                    <SelectItem value="Saves">Get saves</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="slideCount">Number of Slides</Label>
                <Select onValueChange={setSlideCount}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="How many slides?" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="3-4">3-4 slides (quick tip)</SelectItem>
                    <SelectItem value="5-7">5-7 slides (standard)</SelectItem>
                    <SelectItem value="8-10">8-10 slides (deep dive)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={generateSlides}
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
                    <Layers className="mr-2 h-4 w-4" />
                    Generate Story Slides
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Generated Slides</Label>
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
                placeholder="Your story slides will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
