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
import { Building2, Copy, Check, Loader2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function BusinessNamePage() {
  const [industry, setIndustry] = useState("")
  const [keywords, setKeywords] = useState("")
  const [style, setStyle] = useState("")
  const [audience, setAudience] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateNames = async () => {
    if (!industry) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const keywordList = keywords.split(",").map(k => k.trim()).filter(Boolean)
    const keywordText = keywordList.length > 0 ? keywordList.join(", ") : "growth, success, innovation"

    const names = `10 Business Name Ideas for ${industry}

Keywords: ${keywordText}
Style: ${style || "Modern & Professional"}
Target Audience: ${audience || "General"}

---

CATEGORY 1: MODERN & MINIMAL

1. ${keywordList[0] ? keywordList[0].charAt(0).toUpperCase() + keywordList[0].slice(1) : "Peak"}Forge
   Why it works: Combines aspiration with action

2. ${industry.split(" ")[0]}ly
   Why it works: Clean, tech-forward, easy to remember

3. The ${keywordList[0] || "Growth"} Co.
   Why it works: Classic, trustworthy, scalable

---

CATEGORY 2: CREATIVE & UNIQUE

4. ${keywordList[1] ? keywordList[1].charAt(0).toUpperCase() + keywordList[1].slice(1) : "Nova"}mind
   Why it works: Innovative, memorable, brandable

5. ${industry.split(" ")[0]}Shift
   Why it works: Implies transformation and change

6. Wild${keywordList[0] ? keywordList[0].charAt(0).toUpperCase() + keywordList[0].slice(1) : "Card"} Studio
   Why it works: Bold, creative, stands out

---

CATEGORY 3: PROFESSIONAL & TRUSTWORTHY

7. ${keywordList[0] ? keywordList[0].charAt(0).toUpperCase() + keywordList[0].slice(1) : "Prime"} & Associates
   Why it works: Established, credible, B2B friendly

8. ${industry.split(" ")[0]} Collective
   Why it works: Community-focused, collaborative feel

9. True${keywordList[1] ? keywordList[1].charAt(0).toUpperCase() + keywordList[1].slice(1) : "Path"} ${industry.split(" ")[0]}
   Why it works: Authentic, values-driven

---

CATEGORY 4: BOLD & MEMORABLE

10. ${keywordList[0] ? keywordList[0].toUpperCase() : "APEX"} ${industry.toUpperCase().split(" ")[0]}
    Why it works: Strong, confident, industry leader vibe

---

NAMING CHECKLIST:

[ ] Easy to spell and pronounce
[ ] Domain available (.com preferred)
[ ] Social handles available
[ ] No trademark conflicts
[ ] Works internationally
[ ] Tells a story or evokes emotion

---

PRO TIPS:

1. Say it out loud - Does it sound good?
2. Write it in a logo - Does it look good?
3. The "radio test" - Can someone spell it after hearing it?
4. Check domain availability before falling in love with a name
5. Get feedback from your target audience, not just friends/family`

    setResult(names)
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
              <Building2 className="h-5 w-5 text-primary" />
            </div>
            Business Name Generator
          </CardTitle>
          <CardDescription>
            Generate creative, memorable business name ideas with availability checklist.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="industry">Industry / Niche *</Label>
                <Input
                  id="industry"
                  placeholder="e.g., Fitness Coaching, Digital Marketing"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="keywords">Keywords (comma separated)</Label>
                <Input
                  id="keywords"
                  placeholder="e.g., growth, transform, elite, bold"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="style">Brand Style</Label>
                <Select onValueChange={setStyle}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose style" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Modern & Minimal">Modern & Minimal</SelectItem>
                    <SelectItem value="Bold & Edgy">Bold & Edgy</SelectItem>
                    <SelectItem value="Professional & Corporate">Professional & Corporate</SelectItem>
                    <SelectItem value="Playful & Creative">Playful & Creative</SelectItem>
                    <SelectItem value="Luxury & Premium">Luxury & Premium</SelectItem>
                    <SelectItem value="Friendly & Approachable">Friendly & Approachable</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="audience">Target Audience</Label>
                <Input
                  id="audience"
                  placeholder="e.g., Entrepreneurs, Women 25-40"
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <Button
                onClick={generateNames}
                disabled={!industry || loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Building2 className="mr-2 h-4 w-4" />
                    Generate 10 Names
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Generated Names</Label>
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
                placeholder="Your business name ideas will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
