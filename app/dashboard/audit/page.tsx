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
  const [niche, setNiche] = useState("")
  const [struggle, setStruggle] = useState("")
  const [goal, setGoal] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateAudit = async () => {
    if (!niche || !struggle) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const goalText = goal || "Growth"

    const audit = `Content & Account Audit for "${niche}"

Goal: ${goalText}
Main Challenge: ${struggle}

---

SECTION 1: WHAT YOU'RE DOING WELL

✅ You've identified your niche (${niche}) — this gives you clarity
✅ You're aware of your struggles — self-awareness is the first step
✅ You have a clear goal (${goalText}) — direction matters

Keep building on these foundations. Consistency in your niche will compound over time.

---

SECTION 2: WHAT'S MISSING / COMMON MISTAKES

❌ Likely not posting consistently enough (aim for 4-7x per week minimum)
❌ Content might be too broad — niching down creates superfans
❌ Hook game needs work — first 3 seconds determine everything
❌ No clear call-to-action on posts — tell people what to do next
❌ Profile may not be optimized — bio should answer "why follow?"

Related to "${struggle}":
This usually stems from lack of strategy, not lack of effort. You need a content system, not just content ideas.

---

SECTION 3: WHAT TO FIX IMMEDIATELY

🔧 PRIORITY 1: Optimize your bio
   - Clear statement of who you help
   - What result you deliver
   - One clear CTA

🔧 PRIORITY 2: Create a content pillar system
   - 3-4 main topics you rotate through
   - This prevents burnout and builds authority

🔧 PRIORITY 3: Improve your hooks
   - Study what's working in your niche
   - Lead with curiosity or controversy

---

SECTION 4: SIMPLE ACTION STEPS

📋 This Week:
1. Rewrite your bio using the formula above
2. List your 3-4 content pillars
3. Batch create 7 pieces of content
4. Post daily for the next 7 days

📋 This Month:
1. Analyze your top 3 performing posts — double down on what works
2. Engage 30 mins/day with ideal followers
3. Test different content formats (carousels, reels, stories)
4. Track your ${goalText.toLowerCase()} metrics weekly

---

Remember: ${goalText === "Growth" ? "Growth comes from consistency + value. Focus on helping, not selling." : ""}${goalText === "Engagement" ? "Engagement comes from conversation. Ask questions, be relatable, respond to every comment." : ""}${goalText === "Sales" ? "Sales come from trust. Build authority first, then make offers to a warm audience."}

You've got this! 💪`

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
            Audit Generator
          </CardTitle>
          <CardDescription>
            Get a simple content and account audit with actionable steps.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="niche">What is your niche? *</Label>
                <Input
                  id="niche"
                  placeholder="e.g., Fitness coaching, Beauty, Tech reviews"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="struggle">What are you currently struggling with? *</Label>
                <Textarea
                  id="struggle"
                  placeholder="e.g., Not getting enough engagement, slow follower growth, low conversions..."
                  value={struggle}
                  onChange={(e) => setStruggle(e.target.value)}
                  className="bg-input border-border min-h-[100px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal">What is your goal?</Label>
                <Select onValueChange={setGoal}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose your goal" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Growth">Growth</SelectItem>
                    <SelectItem value="Engagement">Engagement</SelectItem>
                    <SelectItem value="Sales">Sales</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={generateAudit}
                disabled={!niche || !struggle || loading}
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
                <Label>Generated Audit</Label>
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
