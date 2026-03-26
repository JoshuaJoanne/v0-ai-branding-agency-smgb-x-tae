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

export default function AuditPage() {
  const [handle, setHandle] = useState("")
  const [platform, setPlatform] = useState("")
  const [niche, setNiche] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateAudit = async () => {
    if (!handle) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const selectedPlatform = platform || "Instagram"
    const selectedNiche = niche || "General"

    // Platform-specific bio tips
    const bioTips: Record<string, string[]> = {
      Instagram: [
        "Use line breaks strategically for readability",
        "Add a clear value prop in the first line",
        "Include relevant keywords for search",
        "Use a strong CTA (DM keyword, link, etc.)",
        "Add a credibility element (results, features, etc.)",
      ],
      TikTok: [
        "Keep it short and punchy - max 80 characters",
        "Lead with personality over credentials",
        "Use a simple, memorable CTA",
        "Include your content niche clearly",
        "Consider adding a catchphrase or signature line",
      ],
      LinkedIn: [
        "Lead with your professional value proposition",
        "Include industry keywords for search visibility",
        "Add measurable achievements when possible",
        "Mention who you help and how",
        "End with a connection invitation",
      ],
      "Twitter/X": [
        "Every character counts - be concise",
        "Show personality in limited space",
        "Include your main topic/expertise",
        "Consider a pinned tweet strategy",
        "Use the website field strategically",
      ],
      YouTube: [
        "First 100 characters are most visible",
        "Include posting schedule if consistent",
        "Mention your content categories",
        "Add a collaboration/business email",
        "Link to other social platforms",
      ],
    }

    // Content pillar suggestions by niche type
    const contentPillars = {
      educational: [
        "How-to tutorials and guides",
        "Industry news and trends",
        "Tool and resource reviews",
        "Common mistakes and fixes",
        "Expert interviews and insights",
      ],
      personal: [
        "Behind-the-scenes content",
        "Personal story and journey",
        "Day in the life",
        "Wins and lessons learned",
        "Q&A and community engagement",
      ],
      promotional: [
        "Product/service showcases",
        "Testimonials and case studies",
        "Offers and announcements",
        "Results and transformations",
        "FAQ and objection handling",
      ],
      engagement: [
        "Polls and questions",
        "Hot takes and opinions",
        "Memes and relatable content",
        "Community spotlights",
        "Interactive challenges",
      ],
    }

    // Immediate action items pool
    const immediateActions = [
      `Update your bio with a clear "${selectedNiche}" value proposition`,
      "Create or update 3-5 highlight categories",
      "Batch create 7 pieces of content for the week",
      "Set up a consistent posting schedule",
      "Pin your best-performing recent post",
      "Add a clear CTA to your bio (DM keyword, link, etc.)",
      "Reply to your last 20 comments with value",
      "Update your profile picture if it's been 6+ months",
      `Engage with 10 accounts in the ${selectedNiche} space`,
      "Create a welcome story sequence for new followers",
    ]

    // Short-term action items pool
    const shortTermActions = [
      "Develop 3-4 distinct content pillars",
      "Create hook templates for each content pillar",
      "Engage authentically for 30+ mins daily",
      "Test different content formats (Reels vs Carousels vs Stories)",
      "Build an engagement pod or community group",
      "Create a content repurposing system",
      "Set up analytics tracking and review weekly",
      "Develop a collaboration strategy with similar accounts",
      "Create a series or recurring content format",
      "Build an email list from your social following",
    ]

    // Long-term action items pool
    const longTermActions = [
      "Develop a signature content series people associate with you",
      "Create a monetization strategy (products, services, sponsors)",
      "Build strategic partnerships with complementary brands",
      "Implement a content repurposing system across platforms",
      "Create and launch a lead magnet or free resource",
      "Develop a community (Discord, Circle, etc.)",
      "Build a referral or affiliate program",
      "Create user-generated content opportunities",
      "Establish thought leadership in your niche",
      "Scale content production with systems and/or team",
    ]

    // Quick wins pool
    const quickWins = [
      `Add "DM me ${randomItem(["START", "READY", "INFO", "YES", selectedNiche.toUpperCase().split(" ")[0]])}" to your bio`,
      "Pin your best-performing post from the last month",
      "Reply to 10 accounts in your niche with valuable comments",
      "Share 3-5 stories with engagement stickers today",
      "Update your profile picture if it doesn't match your brand",
      "Create a simple link-in-bio landing page",
      "Send a value-add DM to 5 engaged followers",
      "Post a question sticker asking what content they want",
      "Respond to every comment from the last 48 hours",
      `Save 10 viral posts in your ${selectedNiche} niche for inspiration`,
      "Create a 'Start Here' or 'About Me' highlight",
      "Repost your best evergreen content with a fresh angle",
    ]

    // Platform-specific content mix suggestions
    const contentMix: Record<string, string> = {
      Instagram: "Reels (60%), Carousels (25%), Single posts (10%), Stories daily",
      TikTok: "Trending sounds (40%), Original content (40%), Duets/Stitches (20%)",
      LinkedIn: "Text posts (50%), Carousels/Docs (30%), Videos (15%), Polls (5%)",
      "Twitter/X": "Threads (30%), Single tweets (40%), Replies/Quotes (25%), Media (5%)",
      YouTube: "Long-form (40%), Shorts (40%), Community posts (20%)",
    }

    // Engagement strategies pool
    const engagementStrategies = [
      "Reply to all comments within 1 hour of posting",
      "Use the 'first 30 minutes' rule - engage heavily right after posting",
      "Create 'save-worthy' content (tutorials, lists, templates)",
      "Ask questions that invite personal responses",
      "Use engagement stickers strategically in stories",
      "Create controversy-free hot takes in your niche",
      "Respond with questions to keep conversations going",
      "DM thank-you notes to engaged followers",
      "Create inside jokes or references for your community",
      "Host regular Q&A or AMA sessions",
    ]

    // Select random items for each section
    const selectedBioTips = pickRandom(bioTips[selectedPlatform] || bioTips.Instagram, 4)
    const selectedPillars = [
      ...pickRandom(contentPillars.educational, 2),
      ...pickRandom(contentPillars.personal, 1),
      ...pickRandom(contentPillars.engagement, 1),
      ...pickRandom(contentPillars.promotional, 1),
    ].slice(0, 5)
    const selectedImmediate = pickRandom(immediateActions, 4)
    const selectedShortTerm = pickRandom(shortTermActions, 4)
    const selectedLongTerm = pickRandom(longTermActions, 3)
    const selectedQuickWins = pickRandom(quickWins, 5)
    const selectedEngagement = pickRandom(engagementStrategies, 4)

    const audit = `CONTENT & ACCOUNT AUDIT
Account: @${handle}
Platform: ${selectedPlatform}
Niche: ${selectedNiche}

---

PROFILE OPTIMIZATION

Bio Checklist:
${selectedBioTips.map(tip => `[ ] ${tip}`).join("\n")}

Profile Picture:
[ ] High quality and well-lit
[ ] Face clearly visible (for personal brands)
[ ] Consistent with brand identity
[ ] Works as small thumbnail

Highlights (if applicable):
[ ] ${randomItem(["Organized by topic/category", "Clear, descriptive titles", "Updated with recent content"])}
[ ] Custom covers matching brand aesthetic
[ ] Include: ${randomItem(["About, Services, Results, FAQ", "Start Here, Tips, Behind-the-Scenes, Contact", "Intro, Value, Testimonials, Offers"])}

---

CONTENT STRATEGY AUDIT

Recommended Content Pillars for ${selectedNiche}:
${selectedPillars.map((pillar, i) => `${i + 1}. ${pillar}`).join("\n")}

Ideal Content Mix (${selectedPlatform}):
${contentMix[selectedPlatform]}

Content Questions to Ask:
- Are you posting ${randomItem(["consistently", "at optimal times", "with strategic hashtags"])}?
- Balance of ${randomItem(["value and promotion", "education and entertainment", "depth and quick hits"])}?
- Using ${randomItem(["all available formats", "trending features", "native tools"]} effectively?
- Hooks grabbing attention in first ${randomItem(["3 seconds", "2-3 words", "opening frame"])}?

---

ENGAGEMENT AUDIT

Priority Strategies:
${selectedEngagement.map(strategy => `[ ] ${strategy}`).join("\n")}

Community Building:
[ ] ${randomItem(["DM strategy in place for leads and fans", "Clear response system for comments/DMs", "Automated welcome sequence for new followers"])}
[ ] ${randomItem(["Creating saveable/shareable content", "Encouraging UGC (user-generated content)", "Building genuine relationships in niche"])}
[ ] ${randomItem(["Engaging with similar accounts daily", "Participating in niche conversations", "Supporting and promoting others authentically"])}

---

ACTION ITEMS (Priority Order)

IMMEDIATE (This Week):
${selectedImmediate.map((action, i) => `${i + 1}. ${action}`).join("\n")}

SHORT-TERM (This Month):
${selectedShortTerm.map((action, i) => `${i + 1}. ${action}`).join("\n")}

LONG-TERM (90 Days):
${selectedLongTerm.map((action, i) => `${i + 1}. ${action}`).join("\n")}

---

QUICK WINS TO IMPLEMENT TODAY:

${selectedQuickWins.map((win, i) => `${i + 1}. ${win}`).join("\n")}

---

Audit generated for @${handle}
Platform: ${selectedPlatform}
Niche: ${selectedNiche}

PRO TIP: ${randomItem([
  "Focus on one improvement at a time rather than trying to fix everything at once.",
  "Track your metrics before and after changes to see what actually works.",
  "Consistency beats perfection - a good-enough post today beats a perfect post never.",
  "Engagement is a two-way street - the more you give, the more you get.",
  "Your bio is your first impression - test different versions and track follower growth.",
])}`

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
            Get a simple content and account audit with actionable steps to improve.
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
                  placeholder="e.g., Fitness, Business coaching"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <Button
                onClick={generateAudit}
                disabled={!handle || loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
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
