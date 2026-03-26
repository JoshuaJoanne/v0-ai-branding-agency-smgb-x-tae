"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AtSign, Copy, Check, Loader2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const goals = ["More Engagement", "More Followers", "More Sales"]
const tones = ["Relatable", "Bold", "Educational", "Storytelling", "Funny", "Casual"]

// Strategic thread analysis
function analyzeThreadStrategy(niche: string, topic: string, goal: string, tone: string) {
  const topicLower = topic.toLowerCase()
  
  let strategicInsight = ""
  let toneRationale = ""
  let threadTip = ""
  
  // Goal-specific strategy
  if (goal === "More Engagement") {
    strategicInsight = "For engagement, your thread needs to create conversation, not just deliver information. Every tweet should make people want to respond, quote, or save."
    threadTip = "End 2-3 tweets with questions or hot takes that invite responses. Controversy (done thoughtfully) drives comments."
  } else if (goal === "More Followers") {
    strategicInsight = "For followers, you need to prove you're worth following through this single thread. Deliver undeniable value AND show personality."
    threadTip = "Make the thread feel complete but hint at more. End with a reason to follow for future value."
  } else if (goal === "More Sales") {
    strategicInsight = "For sales, the thread should solve a small problem completely while revealing a bigger problem only you can solve. Create the gap, then fill it."
    threadTip = "Don't pitch until you've delivered massive value. The CTA should feel like a logical next step, not a hard sell."
  }
  
  // Tone-specific rationale
  const toneInsights: Record<string, string> = {
    Relatable: "Relatable threads build parasocial connection. People follow people they see themselves in. Vulnerability is your superpower here.",
    Bold: "Bold threads polarize - and that's the point. You'll lose some people but the ones who stay become loyal fans. Commit to your stance.",
    Educational: "Educational threads position you as the expert. But don't just share info - share your unique angle on the info. That's what makes you irreplaceable.",
    Storytelling: "Story threads create emotional investment. People who feel something remember you. Focus on specific moments and sensory details.",
    Funny: "Funny threads spread fastest but are hardest to make work. If it doesn't make YOU laugh out loud, don't post it. Forced humor kills engagement.",
    Casual: "Casual threads feel like a peek inside your head. They work best for established audiences who already trust you. New followers might need more structure.",
  }
  toneRationale = toneInsights[tone] || toneInsights.Educational
  
  return { strategicInsight, toneRationale, threadTip }
}

// Tone variations for dynamic content
const toneStyles: Record<string, { quickVariations: string[]; threadStyles: string[]; useCta: boolean }> = {
  Relatable: {
    quickVariations: [
      "This is literally me trying to {topic} at 2am",
      "Nobody warned me {topic} would be this hard",
      "POV: You finally understand {topic}",
      "Me pretending I have {topic} figured out",
      "The {topic} struggle is real and I'm not okay",
      "When {topic} hits different at midnight",
    ],
    threadStyles: [
      "personal-story",
      "confession",
      "day-in-life",
    ],
    useCta: false,
  },
  Bold: {
    quickVariations: [
      "Hot take: Most people are doing {topic} completely wrong",
      "Unpopular opinion about {topic} that needs to be said",
      "I'm tired of pretending {topic} isn't broken",
      "The truth about {topic} nobody wants to hear",
      "Stop lying to yourself about {topic}",
      "This {topic} advice is keeping you stuck",
    ],
    threadStyles: [
      "controversial-take",
      "myth-busting",
      "reality-check",
    ],
    useCta: true,
  },
  Educational: {
    quickVariations: [
      "I spent 100+ hours learning {topic}. Here's everything:",
      "{topic} explained in under 60 seconds",
      "The complete beginner's guide to {topic}",
      "5 {topic} mistakes I wish I knew earlier",
      "How to master {topic} (step-by-step)",
      "Everything you need to know about {topic}:",
    ],
    threadStyles: [
      "step-by-step",
      "tips-list",
      "breakdown",
    ],
    useCta: true,
  },
  Storytelling: {
    quickVariations: [
      "6 months ago, I knew nothing about {topic}. Today...",
      "The moment {topic} changed everything for me",
      "I almost gave up on {topic}. Then this happened:",
      "From zero to {topic} expert: my journey",
      "What {topic} taught me about life",
      "The day I discovered {topic} was the day everything changed",
    ],
    threadStyles: [
      "transformation",
      "journey",
      "lessons-learned",
    ],
    useCta: false,
  },
  Funny: {
    quickVariations: [
      "Me explaining {topic} to my family at dinner",
      "{topic} is my toxic trait and I'm not sorry",
      "Nobody: ... Me: *obsessing over {topic}*",
      "My {topic} era is unhinged and I love it",
      "When someone asks about {topic} and I black out for 2 hours",
      "My therapist: So tell me about {topic}. Me:",
    ],
    threadStyles: [
      "exaggerated",
      "self-deprecating",
      "chaotic",
    ],
    useCta: false,
  },
  Casual: {
    quickVariations: [
      "Been thinking about {topic} lately",
      "Random {topic} thoughts while making coffee",
      "Just some {topic} things I've noticed",
      "Casual {topic} update for anyone interested",
      "Quick {topic} thought before I forget",
      "Nothing crazy, just some {topic} vibes",
    ],
    threadStyles: [
      "thoughts",
      "observations",
      "stream-of-consciousness",
    ],
    useCta: false,
  },
}

// Generate varied thread content based on tone
function generateThreadContent(niche: string, topic: string, goal: string, tone: string): { quick: string; thread: string[]; cta: string | null } {
  const toneConfig = toneStyles[tone]
  const randomIndex = Math.floor(Math.random() * toneConfig.quickVariations.length)
  const styleIndex = Math.floor(Math.random() * toneConfig.threadStyles.length)
  
  const quick = toneConfig.quickVariations[randomIndex].replace(/{topic}/g, topic)
  
  let thread: string[] = []
  let cta: string | null = null
  
  const style = toneConfig.threadStyles[styleIndex]
  
  // Generate thread based on tone and style
  switch (tone) {
    case "Relatable":
      thread = generateRelatableThread(niche, topic, style)
      break
    case "Bold":
      thread = generateBoldThread(niche, topic, style, goal)
      cta = `Ready to actually fix your ${topic}? DM me "START" and let's talk.`
      break
    case "Educational":
      thread = generateEducationalThread(niche, topic, style)
      cta = goal === "More Sales" 
        ? `Want the full ${topic} playbook? Link in bio.`
        : `Save this for later. Follow for more ${niche} content.`
      break
    case "Storytelling":
      thread = generateStorytellingThread(niche, topic, style)
      if (goal === "More Sales") {
        cta = `This journey led me to create something special. Check the link in bio.`
      }
      break
    case "Funny":
      thread = generateFunnyThread(niche, topic, style)
      break
    case "Casual":
      thread = generateCasualThread(niche, topic, style)
      break
  }
  
  return { quick, thread, cta: toneConfig.useCta ? cta : null }
}

function generateRelatableThread(niche: string, topic: string, style: string): string[] {
  const variations = [
    [
      `Started ${topic} thinking it would be easy.`,
      `Spoiler: it was not easy.`,
      `The amount of times I wanted to quit... honestly lost count.`,
      `But here's the thing nobody tells you—`,
      `The struggle IS the story.`,
      `Every "failure" was just data. Every setback was setup.`,
      `Now when I look back, I wouldn't change a thing.`,
      `If you're in the messy middle right now... keep going.`,
    ],
    [
      `Can we talk about how hard ${topic} actually is?`,
      `Because I feel like everyone online makes it look effortless.`,
      `Meanwhile I'm over here like... struggling.`,
      `The comparison game is real and it's exhausting.`,
      `But you know what I've realized?`,
      `Everyone's figuring it out as they go.`,
      `Nobody has it all together. Nobody.`,
      `We're all just doing our best with ${topic}.`,
    ],
    [
      `My ${topic} journey in a nutshell:`,
      `Week 1: "This is amazing I'm gonna crush it"`,
      `Week 2: "Okay this is harder than I thought"`,
      `Week 3: "Why did I start this"`,
      `Week 4: "Actually... I think I'm getting it"`,
      `Week 5+: The rollercoaster continues`,
      `Sound familiar? Yeah. Same.`,
    ],
    [
      `Nobody warns you about the ${topic} learning curve.`,
      `It's not just hard. It's "question your entire life choices" hard.`,
      `I've googled "is ${topic} worth it" at least 47 times.`,
      `The answer is always the same: yes, but also... pain.`,
      `Anyway, still here. Still trying.`,
      `If you're going through it too, you're not alone.`,
      `We're all just pretending we know what we're doing.`,
    ],
    [
      `Things I wish someone told me about ${topic}:`,
      `1. It takes longer than you think`,
      `2. Everyone else is also confused`,
      `3. The "overnight success" took 3 years`,
      `4. It's okay to rest (not quit, just rest)`,
      `5. You're doing better than you think`,
      `Save this for your bad days.`,
    ],
    [
      `Me vs ${topic}:`,
      `Round 1: ${topic} wins`,
      `Round 2: ${topic} wins again`,
      `Round 3: ...still ${topic}`,
      `Round 47: Wait... did I just figure something out?`,
      `Round 48: Yep. Progress is real.`,
      `The game isn't about winning every round. It's about staying in the ring.`,
    ],
  ]
  return variations[Math.floor(Math.random() * variations.length)]
}

function generateBoldThread(niche: string, topic: string, style: string, goal: string): string[] {
  const variations = [
    [
      `Unpopular opinion about ${topic}:`,
      `Most "experts" are teaching you outdated strategies.`,
      `I used to follow all the "rules" too.`,
      `Guess what happened? Nothing. Zero results.`,
      `Then I started questioning everything.`,
      `Tested what actually works vs what sounds good.`,
      `The difference? Night and day.`,
      `Stop blindly following. Start thinking critically.`,
    ],
    [
      `Hard truth about ${topic} nobody wants to admit:`,
      `Your strategy isn't the problem.`,
      `Your consistency isn't the problem.`,
      `Your execution is the problem.`,
      `You know what to do. You're just not doing it right.`,
      `Harsh? Maybe. True? Absolutely.`,
      `This isn't meant to hurt you. It's meant to wake you up.`,
    ],
    [
      `The ${topic} industry lied to you.`,
      `They said you need to [common advice].`,
      `They said it takes [unrealistic timeline].`,
      `They said you need [expensive thing].`,
      `All lies designed to keep you dependent.`,
      `Here's the actual truth:`,
      `You need less than you think. You just need the RIGHT things.`,
    ],
    [
      `Hot take: Most ${topic} advice is garbage.`,
      `I've tested it. I've tried it all.`,
      `The fancy strategies? Mostly noise.`,
      `The "secrets"? Usually common sense.`,
      `What actually moves the needle:`,
      `Doing the boring stuff. Consistently. For longer than is comfortable.`,
      `That's it. That's the whole thread.`,
    ],
    [
      `Stop asking for permission to succeed at ${topic}.`,
      `You don't need another course.`,
      `You don't need to wait until you're "ready."`,
      `You don't need anyone's approval.`,
      `You need to start. Today.`,
      `The people ahead of you? They just started before you.`,
      `Your move.`,
    ],
    [
      `I'm going to say the quiet part loud about ${topic}:`,
      `Most of you won't make it.`,
      `Not because you can't. Because you won't.`,
      `You'll get distracted. Give up too early. Chase shortcuts.`,
      `But some of you? Some of you will go all in.`,
      `This thread is for those people.`,
      `For everyone else: keep scrolling. This isn't for you.`,
    ],
  ]
  return variations[Math.floor(Math.random() * variations.length)]
}

function generateEducationalThread(niche: string, topic: string, style: string): string[] {
  const variations = [
    [
      `${topic} masterclass (save this):`,
      `Step 1: Start with the fundamentals. Don't skip this.`,
      `Step 2: Focus on one thing at a time. Depth > breadth.`,
      `Step 3: Apply immediately. Knowledge without action is useless.`,
      `Step 4: Get feedback. You can't improve what you can't measure.`,
      `Step 5: Iterate and refine. Progress, not perfection.`,
      `Step 6: Teach others. This solidifies your understanding.`,
      `Follow this framework and you'll be ahead of 90% of people.`,
    ],
    [
      `5 ${topic} mistakes that cost me months:`,
      `1. Trying to do everything at once (focus is everything)`,
      `2. Not tracking my results (data beats feelings)`,
      `3. Listening to too many voices (pick one mentor)`,
      `4. Waiting for "perfect" timing (it doesn't exist)`,
      `5. Giving up too early (compound results take time)`,
      `Learn from my mistakes. Don't repeat them.`,
    ],
    [
      `The ${topic} framework that changed everything:`,
      `I call it the 3P System:`,
      `PLAN: Know exactly what you're doing and why`,
      `PRACTICE: Execute consistently, even when you don't feel like it`,
      `PIVOT: Adjust based on results, not emotions`,
      `Simple? Yes. Easy? No.`,
      `But simple + consistent = unstoppable.`,
    ],
  ]
  return variations[Math.floor(Math.random() * variations.length)]
}

function generateStorytellingThread(niche: string, topic: string, style: string): string[] {
  const variations = [
    [
      `This time last year, I was completely lost with ${topic}.`,
      `I'd tried everything. Nothing worked.`,
      `I was ready to give up. Seriously.`,
      `Then something shifted.`,
      `I stopped chasing tactics and started building systems.`,
      `I stopped comparing and started creating.`,
      `I stopped waiting and started doing.`,
      `Today? Everything is different. And it started with that one decision.`,
    ],
    [
      `The moment I knew ${topic} was going to work:`,
      `It wasn't a big win. It was a tiny one.`,
      `Someone reached out and said my content helped them.`,
      `One person. That's all it took.`,
      `Because that one person proved it was possible.`,
      `That one person became ten. Then a hundred.`,
      `Never underestimate the power of helping one person.`,
    ],
    [
      `3 years of ${topic} taught me this:`,
      `Year 1: I thought I knew everything. I knew nothing.`,
      `Year 2: I realized how much I didn't know. Growth began.`,
      `Year 3: I learned the power of unlearning. Everything clicked.`,
      `The journey isn't linear. It's a spiral.`,
      `You keep revisiting the same lessons at deeper levels.`,
      `That's not failure. That's mastery in progress.`,
    ],
  ]
  return variations[Math.floor(Math.random() * variations.length)]
}

function generateFunnyThread(niche: string, topic: string, style: string): string[] {
  const variations = [
    [
      `My ${topic} journey as a movie:`,
      `Genre: Comedy/Horror`,
      `Runtime: Still going`,
      `Rating: "Would not recommend but can't stop"`,
      `Best scene: Me at 3am going "just one more try"`,
      `Worst scene: Explaining what I do to my relatives`,
      `Post-credits: There is no end. Send help.`,
    ],
    [
      `Things I say vs what I mean (${topic} edition):`,
      `"I'm taking a break" = I'll be back in 5 minutes`,
      `"Just testing something" = About to waste 3 hours`,
      `"I have a strategy" = I'm completely winging it`,
      `"It's fine" = It's not fine`,
      `"One more try" = 47 more tries`,
      `We're all in this chaos together tbh`,
    ],
    [
      `${topic} personality types:`,
      `The Over-Thinker: Plans for 6 months, executes for 6 minutes`,
      `The Chaotic Creator: No plan, pure vibes, somehow works`,
      `The Data Obsessed: Has 47 spreadsheets, analysis paralysis`,
      `The Early Bird: Posts at 4am, wonders why no engagement`,
      `The Night Owl: Best ideas at 2am, forgets them by morning`,
      `Tag yourself (I'm all of them depending on the day)`,
    ],
  ]
  return variations[Math.floor(Math.random() * variations.length)]
}

function generateCasualThread(niche: string, topic: string, style: string): string[] {
  const variations = [
    [
      `Some ${topic} thoughts while I have my coffee:`,
      `Been doing this for a while now.`,
      `Some days are great. Some days are meh.`,
      `But I keep showing up anyway.`,
      `That's really the whole secret, isn't it?`,
      `Just... keep going.`,
      `Anyway, hope you're having a good day.`,
    ],
    [
      `Random ${topic} observations lately:`,
      `Things don't have to be complicated.`,
      `Simple usually works better than clever.`,
      `Consistency beats intensity every time.`,
      `Taking breaks is actually productive.`,
      `Progress is progress, even when it's slow.`,
      `That's it. Just some thoughts.`,
    ],
    [
      `Quick ${topic} update for anyone who cares:`,
      `Still figuring things out.`,
      `Made some progress this week though.`,
      `Nothing groundbreaking, just steady.`,
      `Sometimes that's enough.`,
      `Thanks for being here.`,
    ],
  ]
  return variations[Math.floor(Math.random() * variations.length)]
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

  const generateThread = async () => {
    if (!niche || !topic || !goal || !tone) return
    setLoading(true)
    setResult(null)

  await new Promise((resolve) => setTimeout(resolve, 1500))
  
  // Get strategic analysis
  const strategy = analyzeThreadStrategy(niche, topic, goal, tone)
  
  const content = generateThreadContent(niche, topic, goal, tone)
  
  // Add strategy to content
  const enhancedContent = {
    ...content,
    strategy
  }
  
  setResult(enhancedContent)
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
            Create scroll-stopping threads that match your voice and goals.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="niche">Niche *</Label>
              <Input
                id="niche"
                placeholder="e.g., Fitness, Marketing, Tech"
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                className="bg-input border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="topic">What is your thread about? *</Label>
              <Input
                id="topic"
                placeholder="e.g., Building habits, Growing on social media"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="bg-input border-border"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Goal *</Label>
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
                      : "border-border hover:bg-secondary"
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
                      : "border-border hover:bg-secondary"
                  )}
                >
                  {t}
                </Button>
              ))}
            </div>
          </div>

          <Button
            onClick={generateThread}
            disabled={!niche || !topic || !goal || !tone || loading}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating your thread...
              </>
            ) : (
              <>
                <AtSign className="mr-2 h-4 w-4" />
                Generate Thread
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {result && (
        <div className="space-y-6 animate-in fade-in-0 duration-500">
          {/* Strategic Insight */}
          {result.strategy && (
            <Card className="bg-card border-border border-primary/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-foreground">Strategic Insight</CardTitle>
                <CardDescription>Why this approach works for your goal</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Strategy:</p>
                  <p className="text-foreground text-sm">{result.strategy.strategicInsight}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Tone Rationale:</p>
                  <p className="text-foreground text-sm">{result.strategy.toneRationale}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Pro Tip:</p>
                  <p className="text-foreground text-sm">{result.strategy.threadTip}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Quick Thread */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg text-foreground">Quick Thread</CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={copyQuickThread}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {copiedQuick ? (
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
              </div>
              <CardDescription>Short, scroll-stopping, punchy</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-foreground text-lg font-medium">{result.quick}</p>
            </CardContent>
          </Card>

          {/* Full Thread */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg text-foreground">Full Thread</CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={copyFullThread}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {copiedThread ? (
                    <>
                      <Check className="mr-1 h-4 w-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="mr-1 h-4 w-4" />
                      Copy Thread
                    </>
                  )}
                </Button>
              </div>
              <CardDescription>{result.thread.length} posts • {tone} tone</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {result.thread.map((post, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-secondary/50 border border-border"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 h-6 w-6 rounded-full bg-primary/10 text-primary text-xs font-medium flex items-center justify-center">
                      {index + 1}
                    </span>
                    <p className="text-foreground leading-relaxed">{post}</p>
                  </div>
                </div>
              ))}
              
              {result.cta && (
                <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-medium flex items-center justify-center">
                      CTA
                    </span>
                    <p className="text-foreground leading-relaxed font-medium">{result.cta}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
