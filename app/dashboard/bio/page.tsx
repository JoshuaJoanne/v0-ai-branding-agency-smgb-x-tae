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
import { User, Copy, Check, Loader2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function BioPage() {
  const [name, setName] = useState("")
  const [role, setRole] = useState("")
  const [achievement, setAchievement] = useState("")
  const [platform, setPlatform] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateBio = async () => {
    if (!name || !role) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const bios = `5 Bio Options for ${name}

---

BIO 1: The Authority Bio
${name} | ${role}
${achievement ? `${achievement}` : "Helping thousands transform their lives"}
Building in public | DM for collabs

Formula: Name + Title + Credibility + CTA

---

BIO 2: The Relatable Bio
Just a ${role.toLowerCase()} who figured some stuff out.
Sharing what actually works (not theory)
${achievement || "Results speak louder than followers"}
Free resources below

Formula: Humble intro + Value prop + Social proof + CTA

---

BIO 3: The Bold Bio
${name}
I help [audience] achieve [result] without [pain point]
${achievement || "Built a 6-figure business from scratch"}
Link = your shortcut to success

Formula: Name + Clear offer + Proof + Urgency CTA

---

BIO 4: The Story Bio
From [old identity] to ${role}
${achievement || "Now living the life I designed"}
Showing you the blueprint daily
Follow for no-BS advice

Formula: Transformation + Current state + Value + CTA

---

BIO 5: The Minimal Bio
${name}
${role}
${achievement || "Making the complex simple"}
Link in bio for resources

Formula: Name + Role + One-liner + CTA

---

Platform: ${platform || "All platforms"}

PRO TIP: Your bio should answer three questions:
1. Who are you?
2. What do you do?
3. Why should someone follow you?`

    setResult(bios)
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
              <User className="h-5 w-5 text-primary" />
            </div>
            Bio Generator
          </CardTitle>
          <CardDescription>
            Create 5 different bio options with clear formula breakdowns.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Your Name / Brand *</Label>
                <Input
                  id="name"
                  placeholder="e.g., Alex Chen, FitLife Co."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">What You Do *</Label>
                <Input
                  id="role"
                  placeholder="e.g., Business Coach, Fitness Trainer"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="achievement">Key Achievement</Label>
                <Input
                  id="achievement"
                  placeholder="e.g., Helped 500+ clients, $1M in sales"
                  value={achievement}
                  onChange={(e) => setAchievement(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="platform">Platform</Label>
                <Select onValueChange={setPlatform}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose platform" />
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

              <Button
                onClick={generateBio}
                disabled={!name || !role || loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <User className="mr-2 h-4 w-4" />
                    Generate 5 Bios
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Generated Bios</Label>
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
                placeholder="Your bio options will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
