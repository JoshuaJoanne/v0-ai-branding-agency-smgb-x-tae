"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AtSign, Copy, Check, Loader2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

// Utility
const randomItem = <T,>(array: T[]): T => array[Math.floor(Math.random() * array.length)]

// GENERATOR PURPOSE: Create engaging Threads-style posts
// Must feel platform-native, not overly structured
// QUICK THREAD = 1 line only, FULL THREAD = 5-8 posts
// CTA ONLY if tone/goal fits

const goals = ["More Engagement", "More Followers", "More Sales"]
const tones = ["Relatable", "Bold", "Educational", "Storytelling", "Funny", "Casual"]

// Generate thread content based on ALL inputs together
function generateThread(niche: string, topic: string, goal: string, tone: string): { quick: string; thread: string[]; cta: string | null } {
  
  // Quick thread - ONE LINE ONLY based on tone
  const quick = generateQuickThread(topic, tone)
  
  // Full thread - 5-8 posts based on tone (tone controls everything)
  const thread = generateFullThread(niche, topic, goal, tone)
  
  // CTA - ONLY for certain tone/goal combos
  const needsCTA = (tone === "Educational" || tone === "Bold") && (goal === "More Sales" || goal === "More Followers")
  const cta = needsCTA ? generateCTA(topic, goal) : null
  
  return { quick, thread, cta }
}

// Quick thread - punchy one-liners that DON'T directly copy the input
function generateQuickThread(topic: string, tone: string): string {
  // Stand-alone hooks that sound like real social content
  const templates: Record<string, string[]> = {
    Relatable: [
      "Me trying to figure this out at 2am",
      "Nobody warned me it would be this hard",
      "The struggle is real today",
      "When it finally clicks after months of confusion",
      "Expectations vs what actually happened",
      "Why is this harder than it looks",
      "The learning curve nobody talks about",
    ],
    Bold: [
      "Hot take: most advice on this is wrong",
      "Stop overcomplicating it",
      "The truth nobody wants to hear",
      "Unpopular opinion incoming",
      "Gurus hate this take",
      "Everything you've been told is backwards",
      "This isn't what you think it is",
    ],
    Educational: [
      "Let me break this down in 60 seconds",
      "The framework that actually works",
      "Everything you need to know (finally explained)",
      "Simplified for people who are tired of confusion",
      "Quick breakdown that makes sense",
      "Save this for later",
      "The only guide you need",
    ],
    Storytelling: [
      "This moment changed everything for me",
      "My journey in a nutshell",
      "What this taught me about life",
      "From zero to here",
      "The lesson I'll never forget",
      "How it started vs how it's going",
      "The turning point nobody saw",
    ],
    Funny: [
      "My current era is unhinged",
      "This is my toxic trait",
      "Me explaining this to people who don't get it:",
      "Personality types (I'm all of them)",
      "Things only we understand",
      "It's giving chaos",
      "No thoughts just vibes",
    ],
    Casual: [
      "Some thoughts with my morning coffee",
      "Been thinking about this lately",
      "Quick observation",
      "Random update from my brain",
      "Current vibes",
      "Just something I noticed",
      "Sharing this while it's on my mind",
    ],
  }
  
  return randomItem(templates[tone] || templates.Casual)
}

// Full thread - tone controls everything
function generateFullThread(niche: string, topic: string, goal: string, tone: string): string[] {
  switch (tone) {
    case "Relatable":
      return generateRelatableThread(topic)
    case "Bold":
      return generateBoldThread(topic)
    case "Educational":
      return generateEducationalThread(topic)
    case "Storytelling":
      return generateStorytellingThread(topic)
    case "Funny":
      return generateFunnyThread(topic)
    case "Casual":
      return generateCasualThread(topic)
    default:
      return generateCasualThread(topic)
  }
}

function generateRelatableThread(topic: string): string[] {
  // Threads that DON'T directly copy the input - they express universal experiences
  const threads = [
    [
      "Started this thinking it would be easy.",
      "Spoiler: it was not easy.",
      "The amount of times I wanted to quit...",
      "But here's the thing nobody tells you:",
      "The struggle IS the story.",
      "Every setback was setup for something better.",
      "If you're in the messy middle right now - keep going.",
    ],
    [
      "Can we talk about this for a second?",
      "Everyone makes it look effortless online.",
      "Meanwhile I'm over here... struggling.",
      "The comparison game is exhausting.",
      "But you know what I've realized?",
      "Everyone's figuring it out as they go.",
      "Nobody has it all together. We're all just doing our best.",
    ],
    [
      "My journey so far:",
      "Week 1: \"I've got this\"",
      "Week 2: \"This is harder than I thought\"",
      "Week 3: \"Why did I start this\"",
      "Week 4: \"Wait... it's clicking\"",
      "Sound familiar?",
      "The rollercoaster never really stops. You just get better at riding it.",
    ],
    [
      "Nobody warned me about the learning curve.",
      "It's not the hard work that gets you.",
      "It's the feeling that everyone else has it figured out except you.",
      "The doubt. The comparison. The \"am I even cut out for this?\"",
      "But here's what I've learned:",
      "That feeling doesn't mean you're failing.",
      "It means you're growing. Keep going.",
    ],
    [
      "Honest confession:",
      "I have no idea what I'm doing half the time.",
      "I just show up. Try stuff. Adjust.",
      "Some days it works. Some days it doesn't.",
      "But showing up imperfectly beats waiting for perfection.",
      "We're all figuring this out together.",
    ],
    [
      "Things I wish someone told me earlier:",
      "1. It takes longer than you think",
      "2. Everyone is winging it",
      "3. Comparison will destroy you",
      "4. Small progress is still progress",
      "5. The people ahead of you just started earlier",
      "Save this for your hard days.",
    ],
  ]
  return threads[Math.floor(Math.random() * threads.length)]
}

function generateBoldThread(topic: string): string[] {
  // Bold threads that express strong opinions without copying the input
  const threads = [
    [
      "Unpopular opinion:",
      "Most \"experts\" are teaching outdated strategies.",
      "I followed all the rules. Got zero results.",
      "Then I started questioning everything.",
      "Tested what actually works vs what sounds good.",
      "The difference? Night and day.",
      "Stop blindly following. Start thinking critically.",
    ],
    [
      "Hard truth you need to hear:",
      "Your strategy isn't the problem.",
      "Your consistency isn't the problem.",
      "Your execution is.",
      "You know what to do. You're just not doing it right.",
      "Harsh? Maybe. True? Absolutely.",
    ],
    [
      "Stop asking for permission to succeed.",
      "You don't need another course.",
      "You don't need to wait until you're \"ready.\"",
      "You need to start. Today.",
      "The people ahead of you just started before you.",
      "Your move.",
    ],
    [
      "The industry doesn't want you to know this:",
      "You don't need expensive tools.",
      "You don't need fancy strategies.",
      "You need to do the boring stuff. Consistently.",
      "That's it. That's the whole secret.",
      "Everyone's selling complexity. I'm giving you the truth.",
    ],
    [
      "Most people will never succeed.",
      "Not because they can't.",
      "Because they won't.",
      "They'll make excuses. Chase shortcuts. Give up early.",
      "Don't be most people.",
      "Be the one who actually does the work.",
    ],
    [
      "Hot take: this isn't hard.",
      "It's simple. Not easy, but simple.",
      "The problem? People want complex.",
      "They want \"secrets\" and \"hacks.\"",
      "But the real answer is boring: consistency wins.",
      "Do the basics. Do them well. Do them often.",
    ],
  ]
  return threads[Math.floor(Math.random() * threads.length)]
}

function generateEducationalThread(topic: string): string[] {
  // Educational threads with value - no direct input copying
  const threads = [
    [
      "Masterclass (save this):",
      "Step 1: Start with the fundamentals. Don't skip this.",
      "Step 2: Focus on one thing at a time.",
      "Step 3: Apply immediately. Knowledge without action is useless.",
      "Step 4: Get feedback. Track what works.",
      "Step 5: Iterate and refine.",
      "Follow this and you'll be ahead of 90% of people.",
    ],
    [
      "5 mistakes I made (so you don't have to):",
      "1. Trying to do everything at once",
      "2. Not tracking my results",
      "3. Listening to too many voices",
      "4. Waiting for \"perfect\" timing",
      "5. Giving up too early",
      "Learn from my mistakes.",
    ],
    [
      "The framework that works:",
      "PLAN: Know what you're doing and why",
      "PRACTICE: Execute consistently",
      "PIVOT: Adjust based on results",
      "Simple? Yes. Easy? No.",
      "But simple + consistent = unstoppable.",
    ],
  ]
  return randomItem(threads)
}

function generateStorytellingThread(topic: string): string[] {
  // Story-based threads that feel personal without copying input
  const threads = [
    [
      "This time last year, I was completely lost.",
      "Tried everything. Nothing worked.",
      "Ready to give up. Seriously.",
      "Then something shifted.",
      "I stopped chasing tactics and started building systems.",
      "Today? Everything is different.",
      "It started with one decision to keep going.",
    ],
    [
      "The moment I knew this would work:",
      "It wasn't a big win. It was a tiny one.",
      "Someone said my content helped them.",
      "One person. That's all it took.",
      "Because that one person proved it was possible.",
      "That one person became ten. Then a hundred.",
      "Never underestimate helping one person.",
    ],
    [
      "3 years of doing this taught me:",
      "Year 1: Thought I knew everything. Knew nothing.",
      "Year 2: Realized how much I didn't know. Growth began.",
      "Year 3: Learned the power of unlearning.",
      "The journey isn't linear. It's a spiral.",
      "You revisit lessons at deeper levels.",
      "That's mastery in progress.",
    ],
  ]
  return randomItem(threads)
}

function generateFunnyThread(topic: string): string[] {
  // Funny threads that don't need topic insertion
  const threads = [
    [
      "My journey as a movie:",
      "Genre: Comedy/Horror",
      "Runtime: Still going",
      "Rating: \"Would not recommend but can't stop\"",
      "Best scene: Me at 3am going \"just one more try\"",
      "Post-credits: There is no end. Send help.",
    ],
    [
      "Things I say vs what I mean:",
      "\"I'm taking a break\" = Back in 5 minutes",
      "\"Just testing something\" = About to waste 3 hours",
      "\"I have a strategy\" = Completely winging it",
      "\"It's fine\" = It's not fine",
      "\"One more try\" = 47 more tries",
    ],
    [
      "Personality types:",
      "The Over-Thinker: Plans for 6 months, executes for 6 minutes",
      "The Chaotic Creator: No plan, pure vibes, somehow works",
      "The Data Obsessed: 47 spreadsheets, analysis paralysis",
      "The Night Owl: Best ideas at 2am, forgets by morning",
      "Tag yourself (I'm all of them)",
    ],
  ]
  return randomItem(threads)
}

function generateCasualThread(topic: string): string[] {
  // Casual, conversational threads
  const threads = [
    [
      "Some thoughts with my morning coffee:",
      "Been doing this for a while now.",
      "Some days are great. Some days are meh.",
      "But I keep showing up anyway.",
      "That's really the whole secret.",
      "Just keep going.",
    ],
    [
      "Random observations:",
      "Things don't have to be complicated.",
      "Simple usually beats clever.",
      "Consistency beats intensity.",
      "Taking breaks is productive.",
      "Progress is progress, even when it's slow.",
    ],
    [
      "Quick update:",
      "Still figuring things out.",
      "Made some progress this week.",
      "Nothing groundbreaking. Just steady.",
      "Sometimes that's enough.",
      "Thanks for being here.",
    ],
  ]
  return randomItem(threads)
}

function generateCTA(topic: string, goal: string): string {
  if (goal === "More Sales") {
    return "Want the full system? Link in bio."
  } else if (goal === "More Followers") {
    return "Follow for more content like this."
  }
  return "Save this for later."
}

export default function ThreadPage() {
  const [niche, setNiche] = useState("")
  const [topic, setTopic] = useState("")
  const [goal, setGoal] = useState("")
  const [tone, setTone] = useState("")
  const [result, setResult] = useState<{ quick: string; thread: string[]; cta: string | null } | null>(null)
  const [loading, setLoading] = useState(false)
  const [copiedQuick, setCopiedQuick] = useState(false)
  const [copiedThread, setCopiedThread] = useState(false)

  const handleGenerate = async () => {
    if (!niche || !topic || !tone) return
    setLoading(true)
    setResult(null)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const selectedGoal = goal || "More Engagement"
    const content = generateThread(niche, topic, selectedGoal, tone)
    setResult(content)
    setLoading(false)
  }

  const copyQuickThread = async () => {
    if (!result) return
    await navigator.clipboard.writeText(result.quick)
    setCopiedQuick(true)
    setTimeout(() => setCopiedQuick(false), 2000)
  }

  const copyFullThread = async () => {
    if (!result) return
    const fullThread = result.thread.join("\n\n") + (result.cta ? `\n\n${result.cta}` : "")
    await navigator.clipboard.writeText(fullThread)
    setCopiedThread(true)
    setTimeout(() => setCopiedThread(false), 2000)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <AtSign className="h-5 w-5 text-primary" />
            </div>
            Thread Generator
          </CardTitle>
          <CardDescription>
            Create platform-native threads. Quick thread = 1 line. Full thread = 5-8 posts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="niche">Your Niche *</Label>
                <Input
                  id="niche"
                  placeholder="e.g., Business coaching, Fitness"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="topic">Thread Topic *</Label>
                <Input
                  id="topic"
                  placeholder="e.g., Building habits, Client results"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label>Goal</Label>
                <div className="flex flex-wrap gap-2">
                  {goals.map((g) => (
                    <Button
                      key={g}
                      type="button"
                      variant={goal === g ? "default" : "outline"}
                      size="sm"
                      onClick={() => setGoal(g)}
                      className={cn(
                        goal === g
                          ? "bg-primary text-primary-foreground"
                          : "border-border hover:bg-muted"
                      )}
                    >
                      {g}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Tone *</Label>
                <div className="flex flex-wrap gap-2">
                  {tones.map((t) => (
                    <Button
                      key={t}
                      type="button"
                      variant={tone === t ? "default" : "outline"}
                      size="sm"
                      onClick={() => setTone(t)}
                      className={cn(
                        tone === t
                          ? "bg-primary text-primary-foreground"
                          : "border-border hover:bg-muted"
                      )}
                    >
                      {t}
                    </Button>
                  ))}
                </div>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={!niche || !topic || !tone || loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <AtSign className="mr-2 h-4 w-4" />
                    Generate Thread
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-4">
              {result && (
                <>
                  {/* Quick Thread */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-sm font-medium">Quick Thread (1 line)</Label>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={copyQuickThread}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        {copiedQuick ? (
                          <><Check className="mr-1 h-3 w-3" /> Copied</>
                        ) : (
                          <><Copy className="mr-1 h-3 w-3" /> Copy</>
                        )}
                      </Button>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-lg border border-border">
                      <p className="text-sm text-foreground">{result.quick}</p>
                    </div>
                  </div>

                  {/* Full Thread */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-sm font-medium">Full Thread ({result.thread.length} posts{result.cta ? " + CTA" : ""})</Label>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={copyFullThread}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        {copiedThread ? (
                          <><Check className="mr-1 h-3 w-3" /> Copied</>
                        ) : (
                          <><Copy className="mr-1 h-3 w-3" /> Copy</>
                        )}
                      </Button>
                    </div>
                    <div className="space-y-2 max-h-[300px] overflow-y-auto">
                      {result.thread.map((post, i) => (
                        <div key={i} className="p-3 bg-muted/50 rounded-lg border border-border">
                          <p className="text-xs text-muted-foreground mb-1">Post {i + 1}</p>
                          <p className="text-sm text-foreground">{post}</p>
                        </div>
                      ))}
                      {result.cta && (
                        <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
                          <p className="text-xs text-primary mb-1">CTA</p>
                          <p className="text-sm text-foreground">{result.cta}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground mt-2">
                    Tone: {tone} • No CTA added for {tone} tone unless goal requires it
                  </p>
                </>
              )}

              {!result && !loading && (
                <div className="flex items-center justify-center h-[300px] text-muted-foreground text-sm">
                  Fill in the form and generate your thread
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
