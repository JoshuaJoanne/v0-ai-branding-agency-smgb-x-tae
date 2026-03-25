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

    const audit = `CONTENT & ACCOUNT AUDIT
Account: @${handle}
Platform: ${platform || "Instagram"}
Niche: ${niche || "General"}

---

PROFILE OPTIMIZATION

Bio Checklist:
[ ] Clear value proposition (what you do)
[ ] Target audience identified (who you help)
[ ] Social proof/credibility element
[ ] Clear CTA (what to do next)
[ ] Link in bio optimized

Profile Picture:
[ ] High quality and well-lit
[ ] Face clearly visible (for personal brands)
[ ] Consistent with brand identity
[ ] Works as small thumbnail

Highlights:
[ ] Organized by topic/category
[ ] Custom covers matching brand
[ ] Updated with recent content
[ ] Include: About, Services, Testimonials, FAQ

---

CONTENT STRATEGY AUDIT

Content Pillars (aim for 3-5):
1. Educational content (how-to, tips)
2. Personal/behind-the-scenes
3. Social proof (results, testimonials)
4. Engagement content (questions, polls)
5. Promotional (offers, CTAs)

Content Mix Analysis:
- Are you posting consistently? (aim for daily)
- Balance of content types?
- Using all formats? (Reels, carousels, stories)
- Hooks grabbing attention in first 3 seconds?

---

ENGAGEMENT AUDIT

Current State Check:
[ ] Responding to all comments within 1 hour
[ ] Engaging with similar accounts daily
[ ] Using relevant hashtags (mix of sizes)
[ ] Posting at optimal times
[ ] Using engagement stickers in stories

Community Building:
[ ] DM strategy in place
[ ] Replying with value, not just emojis
[ ] Creating saveable/shareable content
[ ] Encouraging UGC (user-generated content)

---

ACTION ITEMS (Priority Order)

IMMEDIATE (This Week):
1. Update bio with clear value prop + CTA
2. Create 3 highlight categories
3. Batch create 7 pieces of content
4. Set up posting schedule

SHORT-TERM (This Month):
1. Develop 3 content pillars
2. Create hook templates for each pillar
3. Engage 30 mins daily minimum
4. Test Reels vs Carousels performance

LONG-TERM (90 Days):
1. Build email list from social
2. Develop signature content series
3. Create collaboration strategy
4. Implement content repurposing system

---

QUICK WINS TO IMPLEMENT TODAY:

1. Add "DM me [KEYWORD]" to your bio
2. Pin your best-performing post
3. Reply to 10 accounts in your niche
4. Share 3 stories with engagement stickers
5. Update your profile picture if needed

---

Audit generated for @${handle}
Platform: ${platform || "Instagram"}
Niche: ${niche || "General"}`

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
