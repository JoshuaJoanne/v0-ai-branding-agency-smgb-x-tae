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

// Quick thread - punchy one-liners
function generateQuickThread(topic: string, tone: string): string {
  const templates: Record<string, string[]> = {
    Relatable: [
      `Me trying to figure out ${topic} at 2am`,
      `Nobody warned me ${topic} would be this hard`,
      `The ${topic} struggle is real`,
      `When ${topic} finally clicks after months`,
      `${topic} expectations vs what actually happened`,
    ],
    Bold: [
      `Hot take: Most ${topic} advice is wrong`,
      `Stop overcomplicating ${topic}`,
      `The ${topic} truth nobody wants to hear`,
      `Unpopular ${topic} opinion incoming`,
      `${topic} gurus hate this`,
    ],
    Educational: [
      `${topic} in 60 seconds`,
      `The ${topic} framework that works`,
      `Everything you need to know about ${topic}`,
      `${topic} simplified`,
      `Quick ${topic} breakdown`,
    ],
    Storytelling: [
      `This ${topic} moment changed everything`,
      `My ${topic} journey in a nutshell`,
      `What ${topic} taught me about life`,
      `From zero to ${topic}`,
      `The ${topic} lesson I'll never forget`,
    ],
    Funny: [
      `My ${topic} era is unhinged`,
      `${topic} is my toxic trait`,
      `Me explaining ${topic} to my friends:`,
      `${topic} personality types (I'm all of them)`,
      `Things ${topic} people understand`,
    ],
    Casual: [
      `Some ${topic} thoughts`,
      `Been thinking about ${topic} lately`,
      `Quick ${topic} observation`,
      `Random ${topic} update`,
      `${topic} vibes today`,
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
  const threads = [
    [
      `Started ${topic} thinking it would be easy.`,
      `Spoiler: it was not easy.`,
      `The amount of times I wanted to quit...`,
      `But here's the thing nobody tells you:`,
      `The struggle IS the story.`,
      `Every setback was setup for something better.`,
      `If you're in the messy middle right now - keep going.`,
    ],
    [
      `Can we talk about ${topic}?`,
      `Because everyone makes it look effortless online.`,
      `Meanwhile I'm over here... struggling.`,
      `The comparison game is exhausting.`,
      `But you know what I've realized?`,
      `Everyone's figuring it out as they go.`,
      `Nobody has it all together. We're all just doing our best.`,
    ],
    [
      `My ${topic} journey:`,
      `Week 1: "I've got this"`,
      `Week 2: "This is harder than I thought"`,
      `Week 3: "Why did I start this"`,
      `Week 4: "Wait... it's clicking"`,
      `Sound familiar?`,
      `The rollercoaster never really stops. You just get better at riding it.`,
    ],
    [
      `Nobody warned me about the ${topic} learning curve.`,
      `It's not the hard work that gets you.`,
      `It's the feeling that everyone else has it figured out except you.`,
      `The doubt. The comparison. The "am I even cut out for this?"`,
      `But here's what I've learned:`,
      `That feeling doesn't mean you're failing.`,
      `It means you're growing. Keep going.`,
    ],
    [
      `Honest ${topic} confession:`,
      `I have no idea what I'm doing half the time.`,
      `I just show up. Try stuff. Adjust.`,
      `Some days it works. Some days it doesn't.`,
      `But showing up imperfectly beats waiting for perfection.`,
      `We're all figuring this out together.`,
    ],
    [
      `Things I wish someone told me about ${topic}:`,
      `1. It takes longer than you think`,
      `2. Everyone is winging it`,
      `3. Comparison will destroy you`,
      `4. Small progress is still progress`,
      `5. The people ahead of you just started earlier`,
      `Save this for your hard days.`,
    ],
  ]
  return threads[Math.floor(Math.random() * threads.length)]
}

function generateBoldThread(topic: string): string[] {
  const threads = [
    [
      `Unpopular opinion about ${topic}:`,
      `Most "experts" are teaching outdated strategies.`,
      `I followed all the rules. Got zero results.`,
      `Then I started questioning everything.`,
      `Tested what actually works vs what sounds good.`,
      `The difference? Night and day.`,
      `Stop blindly following. Start thinking critically.`,
    ],
    [
      `Hard truth about ${topic}:`,
      `Your strategy isn't the problem.`,
      `Your consistency isn't the problem.`,
      `Your execution is.`,
      `You know what to do. You're just not doing it right.`,
      `Harsh? Maybe. True? Absolutely.`,
    ],
    [
      `Stop asking for permission to succeed at ${topic}.`,
      `You don't need another course.`,
      `You don't need to wait until you're "ready."`,
      `You need to start. Today.`,
      `The people ahead of you just started before you.`,
      `Your move.`,
    ],
    [
      `The ${topic} industry doesn't want you to know this:`,
      `You don't need expensive tools.`,
      `You don't need fancy strategies.`,
      `You need to do the boring stuff. Consistently.`,
      `That's it. That's the whole secret.`,
      `Everyone's selling complexity. I'm giving you the truth.`,
    ],
    [
      `Most people will never succeed at ${topic}.`,
      `Not because they can't.`,
      `Because they won't.`,
      `They'll make excuses. Chase shortcuts. Give up early.`,
      `Don't be most people.`,
      `Be the one who actually does the work.`,
    ],
    [
      `Hot take: ${topic} isn't hard.`,
      `It's simple. Not easy, but simple.`,
      `The problem? People want complex.`,
      `They want "secrets" and "hacks."`,
      `But the real answer is boring: consistency wins.`,
      `Do the basics. Do them well. Do them often.`,
    ],
  ]
  return threads[Math.floor(Math.random() * threads.length)]
}

function generateEducationalThread(topic: string): string[] {
  const threads = [
    [
      `${topic} masterclass (save this):`,
      `Step 1: Start with the fundamentals. Don't skip this.`,
      `Step 2: Focus on one thing at a time.`,
      `Step 3: Apply immediately. Knowledge without action is useless.`,
      `Step 4: Get feedback. Track what works.`,
      `Step 5: Iterate and refine.`,
      `Follow this and you'll be ahead of 90% of people.`,
    ],
    [
      `5 ${topic} mistakes I made:`,
      `1. Trying to do everything at once`,
      `2. Not tracking my results`,
      `3. Listening to too many voices`,
      `4. Waiting for "perfect" timing`,
      `5. Giving up too early`,
      `Learn from my mistakes.`,
    ],
    [
      `The ${topic} framework that works:`,
      `PLAN: Know what you're doing and why`,
      `PRACTICE: Execute consistently`,
      `PIVOT: Adjust based on results`,
      `Simple? Yes. Easy? No.`,
      `But simple + consistent = unstoppable.`,
    ],
  ]
  return randomItem(threads)
}

function generateStorytellingThread(topic: string): string[] {
  const threads = [
    [
      `This time last year, I was lost with ${topic}.`,
      `Tried everything. Nothing worked.`,
      `Ready to give up. Seriously.`,
      `Then something shifted.`,
      `I stopped chasing tactics and started building systems.`,
      `Today? Everything is different.`,
      `It started with one decision to keep going.`,
    ],
    [
      `The moment I knew ${topic} would work:`,
      `It wasn't a big win. It was a tiny one.`,
      `Someone said my content helped them.`,
      `One person. That's all it took.`,
      `Because that one person proved it was possible.`,
      `That one person became ten. Then a hundred.`,
      `Never underestimate helping one person.`,
    ],
    [
      `3 years of ${topic} taught me:`,
      `Year 1: Thought I knew everything. Knew nothing.`,
      `Year 2: Realized how much I didn't know. Growth began.`,
      `Year 3: Learned the power of unlearning.`,
      `The journey isn't linear. It's a spiral.`,
      `You revisit lessons at deeper levels.`,
      `That's mastery in progress.`,
    ],
  ]
  return randomItem(threads)
}

function generateFunnyThread(topic: string): string[] {
  const threads = [
    [
      `My ${topic} journey as a movie:`,
      `Genre: Comedy/Horror`,
      `Runtime: Still going`,
      `Rating: "Would not recommend but can't stop"`,
      `Best scene: Me at 3am going "just one more try"`,
      `Post-credits: There is no end. Send help.`,
    ],
    [
      `Things I say vs what I mean (${topic} edition):`,
      `"I'm taking a break" = Back in 5 minutes`,
      `"Just testing something" = About to waste 3 hours`,
      `"I have a strategy" = Completely winging it`,
      `"It's fine" = It's not fine`,
      `"One more try" = 47 more tries`,
    ],
    [
      `${topic} personality types:`,
      `The Over-Thinker: Plans for 6 months, executes for 6 minutes`,
      `The Chaotic Creator: No plan, pure vibes, somehow works`,
      `The Data Obsessed: 47 spreadsheets, analysis paralysis`,
      `The Night Owl: Best ideas at 2am, forgets by morning`,
      `Tag yourself (I'm all of them)`,
    ],
  ]
  return randomItem(threads)
}

function generateCasualThread(topic: string): string[] {
  const threads = [
    [
      `Some ${topic} thoughts with my coffee:`,
      `Been doing this for a while now.`,
      `Some days are great. Some days are meh.`,
      `But I keep showing up anyway.`,
      `That's really the whole secret.`,
      `Just keep going.`,
    ],
    [
      `Random ${topic} observations:`,
      `Things don't have to be complicated.`,
      `Simple usually beats clever.`,
      `Consistency beats intensity.`,
      `Taking breaks is productive.`,
      `Progress is progress, even when it's slow.`,
    ],
    [
      `Quick ${topic} update:`,
      `Still figuring things out.`,
      `Made some progress this week.`,
      `Nothing groundbreaking. Just steady.`,
      `Sometimes that's enough.`,
      `Thanks for being here.`,
    ],
  ]
  return randomItem(threads)
}

function generateCTA(topic: string, goal: string): string {
  if (goal === "More Sales") {
    return `Want the full ${topic} system? Link in bio.`
  } else if (goal === "More Followers") {
    return `Follow for more ${topic} content like this.`
  }
  return `Save this for later.`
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
