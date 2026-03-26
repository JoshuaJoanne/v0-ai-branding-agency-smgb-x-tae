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
import { ClipboardCheck, Copy, Check, Loader2 } from "lucide-react"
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

const randomItem = <T,>(array: T[]): T => array[Math.floor(Math.random() * array.length)]
const pickRandom = <T,>(array: T[], count: number): T[] => shuffleArray(array).slice(0, count)

// GENERATOR PURPOSE: Give realistic feedback on content or brand
// Must feel honest and useful, identify real gaps, give simple improvements
// Output: What's working, What's not, What to improve

// Generate audit based on ALL inputs together
function generateAudit(handle: string, platform: string, niche: string): string {
  const selectedPlatform = platform || "Instagram"
  const selectedNiche = niche || "General"
  
  // What's working - realistic positives based on niche
  const whatsWorking = generateWhatsWorking(selectedNiche)
  
  // What's not working - honest gaps
  const whatsNot = generateWhatsNot(selectedNiche, selectedPlatform)
  
  // What to improve - actionable steps
  const improvements = generateImprovements(selectedNiche, selectedPlatform)
  
  return `AUDIT FOR @${handle}
Platform: ${selectedPlatform}
Niche: ${selectedNiche}


---


WHAT'S WORKING:

${whatsWorking.map((item, i) => `${i + 1}. ${item}`).join("\n\n")}


---


WHAT NEEDS WORK:

${whatsNot.map((item, i) => `${i + 1}. ${item}`).join("\n\n")}


---


WHAT TO IMPROVE (Priority Order):

${improvements.map((item, i) => `${i + 1}. ${item}`).join("\n\n")}


---


QUICK WINS (Do This Week):

${generateQuickWins(selectedNiche, selectedPlatform).join("\n")}


---


BOTTOM LINE:

${generateBottomLine(selectedNiche)}`
}

function generateWhatsWorking(niche: string): string[] {
  const generalPositives = [
    "You're showing up consistently - that alone puts you ahead of most",
    "Your niche focus is clear - people know what you're about",
    "You're creating content (many talk about it, you're doing it)",
    "Your profile has a clear direction",
    "You're putting yourself out there - that takes courage",
  ]
  
  const nicheSpecific: Record<string, string[]> = {
    coaching: [
      "Your expertise comes through in your content",
      "You're positioning yourself as helpful, not salesy",
      "Your content shows you understand your audience's pain points",
    ],
    fitness: [
      "Your content shows real experience, not just theory",
      "You're demonstrating rather than just telling",
      "Your authenticity shows - not overly polished, just real",
    ],
    business: [
      "You're sharing real insights, not just motivational fluff",
      "Your content has substance over style",
      "You're building credibility through your posts",
    ],
    creative: [
      "Your work showcases your unique style",
      "You're showing process, not just results",
      "Your personality comes through in your content",
    ],
  }
  
  const nicheLower = niche.toLowerCase()
  let specific: string[] = []
  
  if (/coach|consult|mentor/.test(nicheLower)) specific = nicheSpecific.coaching
  else if (/fitness|health|workout/.test(nicheLower)) specific = nicheSpecific.fitness
  else if (/business|marketing|entrepreneur/.test(nicheLower)) specific = nicheSpecific.business
  else if (/design|creative|art|photo/.test(nicheLower)) specific = nicheSpecific.creative
  else specific = []
  
  return [
    ...pickRandom(generalPositives, 2),
    ...pickRandom(specific.length > 0 ? specific : generalPositives, 1),
  ]
}

function generateWhatsNot(niche: string, platform: string): string[] {
  const gaps = [
    "Bio could be clearer about what you actually do and who it's for",
    "Hooks aren't stopping the scroll - first line needs more punch",
    "Content format is repetitive - mixing it up would help",
    "No clear call-to-action - people don't know what to do next",
    "Posting consistency is inconsistent - algorithm rewards regularity",
    "Engagement with others is low - social media is a two-way street",
    "Value-to-promotion ratio feels off - more giving, less asking",
    "Not leveraging all platform features (stories, reels, etc.)",
    "No clear content pillars - posts feel scattered",
    "Captions are too short/long - match platform expectations",
  ]
  
  const platformSpecific: Record<string, string[]> = {
    Instagram: [
      "Not using all format types (Reels, Carousels, Stories)",
      "Hashtag strategy seems random or outdated",
      "No highlights organized or outdated highlights",
    ],
    TikTok: [
      "Not using trending sounds/formats",
      "Videos could hook faster - TikTok needs instant attention",
      "Not engaging with comments enough",
    ],
    LinkedIn: [
      "Posts feel too promotional for the platform",
      "Not commenting on others' content enough",
      "Not leveraging long-form or document posts",
    ],
    "Twitter/X": [
      "Not threading content effectively",
      "Tweet frequency could be higher for the algorithm",
      "Not engaging in relevant conversations",
    ],
    YouTube: [
      "Thumbnails could be more click-worthy",
      "Titles don't create enough curiosity",
      "Not using Shorts to drive channel growth",
    ],
  }
  
  return [
    ...pickRandom(gaps, 2),
    ...pickRandom(platformSpecific[platform] || platformSpecific.Instagram, 1),
  ]
}

function generateImprovements(niche: string, platform: string): string[] {
  const improvements = [
    "Rewrite your bio: [What you do] + [Who you help] + [Clear CTA]",
    "Create 3-5 content pillars and rotate between them",
    "Spend 15-30 min daily engaging with accounts in your niche",
    "Strengthen your hooks - test curiosity, controversy, or story openings",
    "Add a clear CTA to every piece of content",
    "Batch create content so you can post consistently",
    "Study what's working for similar accounts - adapt, don't copy",
    "Reply to every comment within the first hour of posting",
    "Create a signature content series people associate with you",
    "Focus on saves and shares as metrics, not just likes",
  ]
  
  const nicheLower = niche.toLowerCase()
  let nicheSpecific: string[] = []
  
  if (/coach|consult/.test(nicheLower)) {
    nicheSpecific = [
      "Share more client transformations (with permission)",
      "Create a free resource that showcases your expertise",
      "Position your DMs as a service, not just a contact point",
    ]
  } else if (/fitness|health/.test(nicheLower)) {
    nicheSpecific = [
      "Show more 'day in the life' content - people want to see the real stuff",
      "Create before/after content (your own or clients)",
      "Make your routines easy to follow and save-worthy",
    ]
  } else if (/business|marketing/.test(nicheLower)) {
    nicheSpecific = [
      "Share more real numbers and case studies",
      "Create frameworks and templates people can use",
      "Position yourself with a unique take, not generic advice",
    ]
  }
  
  return [
    ...pickRandom(improvements, 3),
    ...pickRandom(nicheSpecific.length > 0 ? nicheSpecific : improvements, 1),
  ]
}

function generateQuickWins(niche: string, platform: string): string[] {
  const quickWins = [
    `• Update your bio with a clear value proposition`,
    `• Pin your best-performing or most important post`,
    `• Reply to your last 20 comments with value, not just "thanks"`,
    `• Engage with 10 accounts in your niche today`,
    `• Add a clear CTA to your bio (DM keyword, link, etc.)`,
    `• Post one piece of content that addresses your audience's #1 struggle`,
  ]
  
  return pickRandom(quickWins, 4)
}

function generateBottomLine(niche: string): string {
  const bottomLines = [
    "You have the foundation. Now it's about consistency and refinement. Focus on one improvement at a time rather than trying to fix everything at once.",
    "Your content has potential. The key is optimizing what's already there, not starting from scratch. Small tweaks, big results.",
    "The basics are in place. Now it's about standing out. Find your unique angle and lean into it harder.",
    "You're doing more than most people. The difference between where you are and where you want to be is consistent, strategic action.",
    "Progress over perfection. A good post today beats a perfect post never. Keep showing up and iterating.",
  ]
  
  return randomItem(bottomLines)
}

export default function AuditPage() {
  const [handle, setHandle] = useState("")
  const [platform, setPlatform] = useState("")
  const [niche, setNiche] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleGenerate = async () => {
    if (!handle) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const audit = generateAudit(handle, platform, niche)
    setResult(audit)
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
              <ClipboardCheck className="h-5 w-5 text-primary" />
            </div>
            Content & Account Audit
          </CardTitle>
          <CardDescription>
            Get honest feedback: what's working, what's not, and what to improve.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="handle">Your Handle *</Label>
                <Input
                  id="handle"
                  placeholder="e.g., yourbrand (without @)"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="platform">Platform</Label>
                <Select onValueChange={setPlatform}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Select platform" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Instagram">Instagram</SelectItem>
                    <SelectItem value="TikTok">TikTok</SelectItem>
                    <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                    <SelectItem value="Twitter/X">Twitter/X</SelectItem>
                    <SelectItem value="YouTube">YouTube</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="niche">Your Niche</Label>
                <Input
                  id="niche"
                  placeholder="e.g., Fitness coaching, Business marketing"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <Button
                onClick={handleGenerate}
                disabled={!handle || loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating Audit...
                  </>
                ) : (
                  <>
                    <ClipboardCheck className="mr-2 h-4 w-4" />
                    Generate Audit
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Your Audit</Label>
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
                placeholder="Your audit will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
