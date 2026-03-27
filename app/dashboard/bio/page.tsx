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

// Utility functions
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

// GENERATOR PURPOSE: Create clear, high-converting social media bios
// Must clearly say what the user does + who it's for + feel simple to read
// THINKING PROCESS: What would make someone tap FOLLOW immediately?

// Intelligent bio generation based on ALL inputs - think strategically
function generateStrategicBio(name: string, role: string, achievement: string, platform: string): string[] {
  const roleLower = role.toLowerCase()
  const hasAchievement = achievement && achievement.trim().length > 0
  const nameShort = name.split(" ")[0] // Use first name for casual bios
  
  // Determine positioning type
  const isCoach = /coach|mentor|consultant|help|teach|guide/.test(roleLower)
  const isCreator = /creator|influencer|content|blog|vlog/.test(roleLower)
  const isFounder = /founder|ceo|owner|co-founder|started/.test(roleLower)
  const isFreelancer = /freelanc|design|develop|write|photograph/.test(roleLower)
  const isExpert = /expert|specialist|professional|certified/.test(roleLower)
  
  // Extract the core service/value from role
  const roleWords = role.split(" ")
  const coreValue = roleWords.length > 2 ? roleWords.slice(0, 2).join(" ") : role
  
  // Generate bios based on positioning - clean, simple, clear
  const bios: string[] = []
  
  if (isCoach) {
    // Coach/Service provider bios - focus on transformation
    bios.push(
      `${name}\n${role}\nHelping you get results that actually stick`,
      `${role}\n${hasAchievement ? achievement : "Turning confusion into clarity"}\nDM for info`,
      `${name} | ${role}\n${hasAchievement ? achievement : "Simple strategies. Real results."}`,
      `${role} for people who want ${randomItem(["real results", "actual change", "to level up"])}\n${hasAchievement ? achievement : "Let's work together"}`,
      `${nameShort} | ${role}\nI make ${coreValue.toLowerCase()} simple\n${hasAchievement ? achievement : "Follow for more"}`,
      `Making ${coreValue.toLowerCase()} make sense\n${role}\n${hasAchievement ? achievement : "DM me 'START'"}`
    )
  } else if (isCreator) {
    // Creator bios - personality forward
    bios.push(
      `${name}\nMaking ${coreValue.toLowerCase()} content\n${hasAchievement ? achievement : "Follow along"}`,
      `${coreValue} content that doesn't suck\n${hasAchievement ? achievement : "New stuff weekly"}`,
      `${name} | ${role}\n${hasAchievement ? achievement : randomItem(["Real talk only", "No gatekeeping", "Sharing what works"])}`,
      `Your favorite ${coreValue.toLowerCase()} creator\n${hasAchievement ? achievement : "Hit follow"}`
    )
  } else if (isFounder) {
    // Founder bios - credibility + mission
    bios.push(
      `${name}\nBuilding ${randomItem(["something meaningful", "what's next", "the future"])}\n${hasAchievement ? achievement : role}`,
      `Founder building in public\n${hasAchievement ? achievement : "Follow the journey"}`,
      `${name} | ${role}\n${hasAchievement ? achievement : "Building and sharing what I learn"}`,
      `${role}\n${hasAchievement ? achievement : randomItem(["Learning out loud", "One day at a time", "Making it happen"])}`
    )
  } else if (isFreelancer) {
    // Freelancer bios - what you do + for who
    bios.push(
      `${role}\n${hasAchievement ? achievement : "Available for projects"}\nDM to work together`,
      `${name} | ${role}\n${hasAchievement ? achievement : "Let's create something great"}`,
      `${role} who ${randomItem(["delivers", "gets it done", "makes it happen"])}\n${hasAchievement ? achievement : "Open for collabs"}`,
      `${coreValue} for ${randomItem(["brands that care", "businesses that get it", "people with vision"])}\n${hasAchievement ? achievement : "Link below"}`
    )
  } else if (isExpert) {
    // Expert bios - authority + approachability
    bios.push(
      `${name}\n${role}\n${hasAchievement ? achievement : "Making complex things simple"}`,
      `${role}\n${hasAchievement ? achievement : "Sharing what actually works"}\nFollow for more`,
      `${name} | ${role}\n${hasAchievement ? achievement : randomItem(["No fluff", "Real insights", "Practical advice"])}`,
      `Your go-to for ${coreValue.toLowerCase()}\n${hasAchievement ? achievement : "Follow along"}`
    )
  } else {
    // General/default bios
    bios.push(
      `${name}\n${role}\n${hasAchievement ? achievement : "Follow for more"}`,
      `${role}\n${hasAchievement ? achievement : "Sharing the journey"}`,
      `${name} | ${role}\n${hasAchievement ? achievement : "Let's connect"}`,
      `${coreValue}\n${hasAchievement ? achievement : randomItem(["Real talk", "No BS", "Keeping it simple"])}`
    )
  }
  
  // Platform-specific adjustments
  if (platform === "TikTok") {
    // TikTok - shorter, punchier
    return bios.map(bio => {
      const lines = bio.split("\n")
      if (lines.length > 3) {
        return lines.slice(0, 3).join("\n")
      }
      return bio
    })
  }
  
  return shuffleArray(bios).slice(0, 5)
}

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

    // Try AI generation first
    try {
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "bio",
          data: { name, niche: role, platform: platform || "Instagram", offerings: achievement || role, personality: "professional" }
        })
      })
      
      if (response.ok) {
        const { result: aiResult } = await response.json()
        if (Array.isArray(aiResult) && aiResult.length > 0) {
          const biosOutput = aiResult.map((b: { bio: string; style: string }, i: number) => 
            `OPTION ${i + 1} (${b.style}):\n\n${b.bio}`
          ).join("\n\n---\n\n")

          const output = `BIO OPTIONS FOR: ${name.toUpperCase()}

${platform ? `Platform: ${platform}` : ""}
Role: ${role}
${achievement ? `Achievement: ${achievement}` : ""}


---


${biosOutput}


---


HOW TO CHOOSE:

Pick the one that sounds most like you.
The best bio is one you'd actually say out loud.

Your bio should answer:
• Who are you?
• What do you do?
• Why follow you?

If those three are clear, you're set.`

          setResult(output)
          setLoading(false)
          return
        }
      }
    } catch (error) {
      console.error("AI generation failed, falling back to templates:", error)
    }

    // Fallback to template-based generation
    await new Promise((resolve) => setTimeout(resolve, 500))
    const bios = generateStrategicBio(name, role, achievement, platform)

    // Format output - clean and simple
    const biosOutput = bios.map((bio, i) => 
      `OPTION ${i + 1}:\n\n${bio}`
    ).join("\n\n---\n\n")

    const result = `BIO OPTIONS FOR: ${name.toUpperCase()}

${platform ? `Platform: ${platform}` : ""}
Role: ${role}
${achievement ? `Achievement: ${achievement}` : ""}


---


${biosOutput}


---


HOW TO CHOOSE:

Pick the one that sounds most like you.
The best bio is one you'd actually say out loud.

Your bio should answer:
• Who are you?
• What do you do?
• Why follow you?

If those three are clear, you're set.`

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
              <User className="h-5 w-5 text-primary" />
            </div>
            Bio Generator
          </CardTitle>
          <CardDescription>
            Create a clear, high-converting bio that says what you do and who it's for.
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
                <Label htmlFor="achievement">Key Achievement (optional)</Label>
                <Input
                  id="achievement"
                  placeholder="e.g., Helped 500+ clients, Featured in Forbes"
                  value={achievement}
                  onChange={(e) => setAchievement(e.target.value)}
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
                    Creating Bios...
                  </>
                ) : (
                  <>
                    <User className="mr-2 h-4 w-4" />
                    Generate Bio Options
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
