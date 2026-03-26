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
import { BookOpen, Copy, Check, Loader2 } from "lucide-react"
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

const pickRandom = <T,>(array: T[], count: number): T[] => {
  return shuffleArray(array).slice(0, count)
}

// Strategic story analysis
function analyzeStoryStrategy(transformation: string, struggle: string, format: string) {
  const transformLower = transformation.toLowerCase()
  
  // Determine story type
  const isFinancial = /money|income|salary|business|revenue|client|sales|k\b|figure/.test(transformLower)
  const isHealth = /weight|fitness|health|body|pounds|kg|fat|muscle|workout/.test(transformLower)
  const isCareer = /job|career|business|quit|promotion|role|position|company/.test(transformLower)
  const isPersonal = /confidence|mindset|relationship|happy|peace|anxiety|fear/.test(transformLower)
  
  let storyStrategy = ""
  let audienceInsight = ""
  let emotionalArc = ""
  
  if (isFinancial) {
    storyStrategy = "Financial transformations need specificity to be credible. Include actual numbers and timeframes. Show the emotional toll, not just the financial one."
    audienceInsight = "Your audience wants to believe it's possible for them. Emphasize the 'average person' parts of your journey, not just the wins."
    emotionalArc = "Start with desperation/fear, move through doubt, land on freedom and possibility."
  } else if (isHealth) {
    storyStrategy = "Health stories resonate when they go beyond the physical. What changed mentally? Emotionally? That's the real transformation."
    audienceInsight = "Most people have tried and failed multiple times. Acknowledge this. Show why THIS time was different."
    emotionalArc = "Start with shame/frustration, move through small wins, land on self-acceptance and strength."
  } else if (isCareer) {
    storyStrategy = "Career stories work best when they reveal the invisible struggles. The self-doubt, imposter syndrome, fear of failure."
    audienceInsight = "Your audience is likely stuck and afraid to make a move. Give them permission to take the leap."
    emotionalArc = "Start with feeling trapped, move through uncertainty, land on purpose and fulfillment."
  } else if (isPersonal) {
    storyStrategy = "Personal growth stories need vulnerability to land. The more specific and honest, the more universal they feel."
    audienceInsight = "Personal transformation stories attract people at rock bottom. Speak directly to that pain."
    emotionalArc = "Start with isolation/struggle, move through breakthrough moments, land on peace and self-awareness."
  } else {
    storyStrategy = "Your transformation story is unique. Focus on the specific moment everything changed - that's your hook."
    audienceInsight = "People remember stories that make them feel something. Don't hold back on the emotions."
    emotionalArc = "Start with the problem at its peak, move through the turning point, land on transformation."
  }
  
  // Format-specific guidance
  let formatGuidance = ""
  if (format === "Video/Reel") {
    formatGuidance = "For video: Hook in first 2 seconds, maintain eye contact, let pauses land. Show emotion on your face - viewers mirror what they see."
  } else if (format === "Carousel") {
    formatGuidance = "For carousel: One story beat per slide. End each slide with a hook for the next. Save the transformation reveal for slide 6-8."
  } else if (format === "Long-form post") {
    formatGuidance = "For long-form: Hook first line. Use short paragraphs and white space. Build tension before the breakthrough."
  } else if (format === "Thread") {
    formatGuidance = "For threads: Each tweet must stand alone AND drive to the next. The turning point tweet should be the most shareable."
  }
  
  return {
    storyStrategy,
    audienceInsight,
    emotionalArc,
    formatGuidance,
    storyType: isFinancial ? "Financial" : isHealth ? "Health" : isCareer ? "Career" : isPersonal ? "Personal Growth" : "General"
  }
}

export default function StorytellingPage() {
  const [transformation, setTransformation] = useState("")
  const [struggle, setStruggle] = useState("")
  const [lesson, setLesson] = useState("")
  const [format, setFormat] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateStory = async () => {
    if (!transformation) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Strategic analysis
    const strategy = analyzeStoryStrategy(transformation, struggle, format)

    // Different story structures for variety
    const storyStructures = ["classic", "in-medias-res", "lesson-first", "conversational", "cinematic"]
    const selectedStructure = randomItem(storyStructures)

    // Dynamic story elements - massive variation pools
    const emotionalStates = [
      "the weight of failure crushing my chest",
      "complete overwhelm clouding every decision",
      "paralyzing doubt that kept me frozen",
      "crushing anxiety about the future",
      "suffocating pressure from every direction",
      "endless frustration at my own limitations",
      "bone-deep exhaustion that never lifted",
      "the constant hum of inadequacy",
      "fear that I was running out of time",
      "the loneliness of struggling in silence",
    ]

    const failedAttempts = [
      `Following every ${randomItem(["guru's", "expert's", "influencer's"])} advice blindly`,
      `Reading ${randomItem(["book after book", "countless articles", "every course I could find"])} without action`,
      `Copying what ${randomItem(["seemed to work", "looked good", "everyone else was doing"])} for others`,
      `Trying to do ${randomItem(["everything at once", "too much too fast", "it all myself"])}`,
      `Waiting for the ${randomItem(["perfect moment", "right time", "stars to align"])}`,
      `Overthinking ${randomItem(["every decision", "every move", "instead of doing"])}`,
      `Seeking ${randomItem(["validation", "permission", "approval"])} instead of results`,
      `Chasing ${randomItem(["shortcuts", "hacks", "quick fixes"])} that led nowhere`,
      `Blaming ${randomItem(["circumstances", "timing", "others"])} for my lack of progress`,
      `Comparing myself to ${randomItem(["people 10 years ahead", "highlight reels", "impossible standards"])}`,
    ]

    const turningPoints = [
      `Then something shifted.`,
      `But then, everything changed.`,
      `That's when it hit me.`,
      `The breakthrough came unexpectedly.`,
      `One conversation changed my trajectory.`,
      `A single realization rewired my thinking.`,
      `And then the light bulb moment happened.`,
      `What happened next surprised even me.`,
      `Then I reached my breaking point.`,
      `Something inside me finally snapped.`,
      `I woke up one day and knew things had to change.`,
      `The moment of clarity came out of nowhere.`,
    ]

    const realizations = [
      "I was solving the wrong problem entirely",
      "I had been focusing on symptoms, not root causes",
      "My biggest obstacle was my own limiting beliefs",
      "Success wasn't about adding more, but subtracting",
      "The answers were always inside me, just buried",
      "I needed to unlearn before I could learn",
      "My approach was fundamentally flawed",
      "I was my own biggest barrier",
      "I was playing by rules that didn't serve me",
      "I had been listening to the wrong voices",
      "I was overthinking what should be simple",
      "The path forward was actually obvious all along",
    ]

    const changeActions = [
      `I stopped ${randomItem(["trying to be perfect", "waiting for permission", "caring what others thought"])} and started ${randomItem(["taking imperfect action", "trusting my instincts", "betting on myself"])}`,
      `I ${randomItem(["simplified everything", "cut out the noise", "focused on one thing"])} and ${randomItem(["committed fully", "went all in", "stopped looking back"])}`,
      `I ${randomItem(["asked for help", "found a mentor", "joined a community"])} and ${randomItem(["everything accelerated", "the fog lifted", "suddenly it clicked"])}`,
      `I ${randomItem(["changed my environment", "removed toxic inputs", "rebuilt from scratch"])} and ${randomItem(["growth followed naturally", "progress became inevitable", "momentum took over"])}`,
    ]

    const lessons = [
      "The biggest obstacles aren't external. They're the stories we tell ourselves about what's possible.",
      "Change doesn't require perfection. It requires commitment to imperfect action.",
      "Your past doesn't define your future. Your decisions do.",
      "The path forward is rarely straight, but it's always forward.",
      "What feels like an ending is often just the beginning in disguise.",
      "Growth happens in the discomfort. Embrace it.",
      "You don't have to have it all figured out. You just have to start.",
      "The only failure is giving up. Everything else is feedback.",
      "Your timeline is your timeline. Stop comparing.",
      "The thing you're avoiding is probably the thing you need most.",
      "Consistency beats intensity every single time.",
      "Who you become matters more than what you achieve.",
    ]

    const ctaOptions = [
      "If this resonates, drop a comment. I'd love to hear your story.",
      "Which part hit you the hardest? Let me know below.",
      "Save this for when you need a reminder that change is possible.",
      "Share this with someone who needs to hear it today.",
      "Tag someone on this same journey.",
      "What's your story? I want to hear it.",
      "Follow for more real talk about transformation.",
      "DM me if you're ready to start your own journey.",
      "Leave a comment if you've felt this way.",
      "Your story matters too. Share it below.",
    ]

    // Format-specific structures
    const formatStyles: Record<string, { name: string; tip: string }> = {
      "Video/Reel": { name: "Visual narrative", tip: "Direct eye contact, pauses between key moments, emotional expression" },
      "Carousel": { name: "Slide-by-slide reveal", tip: "Each slide = one beat, punchy text, progressive tension build" },
      "Long-form post": { name: "Immersive narrative", tip: "Hook first line, paint the picture, let them feel it" },
      "Thread": { name: "Bite-sized tension", tip: "Each tweet = complete thought + cliffhanger, thread the needle" },
    }

    const selectedFormat = format || randomItem(Object.keys(formatStyles))
    const formatInfo = formatStyles[selectedFormat]

    // Build the story based on structure
    let storyContent = ""
    const selectedStruggle = struggle || randomItem(["finding my path", "making it work", "believing in myself"])
    const selectedLesson = lesson || randomItem(lessons)
    const selectedFailures = pickRandom(failedAttempts, 3)
    const selectedEmotion = randomItem(emotionalStates)
    const selectedTurning = randomItem(turningPoints)
    const selectedRealization = randomItem(realizations)
    const selectedAction = randomItem(changeActions)
    const selectedCta = randomItem(ctaOptions)

    if (selectedStructure === "classic") {
      // Traditional story arc
      const problemOpeners = [
        `I used to ${selectedStruggle}.`,
        `${randomItem(["Not long ago", "A few years back", "Before this transformation"])}, I was ${selectedStruggle}.`,
        `If you had told me ${randomItem(["a year ago", "back then", "in my worst moments"])} that I would ${transformation}, I would have laughed.`,
        `The old me? ${randomItem(["A mess", "Completely lost", "Barely surviving", "Stuck in a loop"])}.`,
      ]

      const problemDetails = [
        `Every day felt like ${randomItem(["an uphill battle", "swimming against the current", "running on empty", "fighting invisible walls"])}. I'd wake up and immediately feel ${selectedEmotion}.`,
        `I was ${randomItem(["exhausted", "burnt out", "running on fumes", "barely holding on"])}. The weight of ${randomItem(["expectations", "failure", "uncertainty", "endless trying"])} was crushing me.`,
        `Looking back, I was ${randomItem(["in survival mode", "just going through the motions", "completely disconnected", "lost in the noise"])}. I thought this was just how life was supposed to be.`,
      ]

      storyContent = `${randomItem(problemOpeners)}

${randomItem(problemDetails)} The worst part? I thought this was just how things were supposed to be.


I tried everything:

- ${selectedFailures[0]}
- ${selectedFailures[1]}
- ${selectedFailures[2]}

Nothing worked. I was ${randomItem(["stuck", "trapped", "spinning my wheels", "going nowhere fast"])}.


${selectedTurning}

${randomItem([
  `It wasn't a single moment - it was a series of small realizations that built up over time. The biggest one? ${selectedRealization}.`,
  `${randomItem(["A mentor", "A friend", "A random conversation", "A book", "A podcast"])} said something that shattered my assumptions: ${selectedRealization}.`,
  `After ${randomItem(["months", "years", "countless attempts"])} of banging my head against the wall, clarity emerged: ${selectedRealization}.`,
])}


${selectedAction}.


Now, I ${transformation}.

${randomItem([
  `The journey wasn't ${randomItem(["easy", "linear", "pretty", "comfortable"])}. But it was ${randomItem(["worth every struggle", "exactly what I needed", "the best decision I ever made"])}.`,
  `I won't pretend it happened ${randomItem(["overnight", "without setbacks", "magically"])}. But each step brought me closer.`,
  `Looking back, I can see exactly what needed to change - and it wasn't what I expected.`,
])}`
    } else if (selectedStructure === "in-medias-res") {
      // Start in the middle of the action
      storyContent = `${selectedTurning}

${randomItem([
  `There I was, at rock bottom with ${selectedStruggle}, when everything clicked.`,
  `Standing at the crossroads, I finally understood: ${selectedRealization}.`,
  `In my darkest moment with ${selectedStruggle}, the light appeared.`,
])}


Let me back up.


${randomItem(["Six months earlier", "Before this moment", "Not long before"])}, I was ${randomItem(["drowning", "lost", "barely surviving"])}. The kind of ${selectedStruggle} that makes you question everything.

${randomItem([
  `I'd tried ${selectedFailures[0].toLowerCase()}. ${selectedFailures[1]}. Even ${selectedFailures[2].toLowerCase()}.`,
  `Nothing worked. Not ${selectedFailures[0].toLowerCase()}, not ${selectedFailures[1].toLowerCase()}.`,
])}

All of it led nowhere.


But back to that moment of clarity.

${selectedAction}.


Fast forward to today: I ${transformation}.

The struggle? It was the setup for everything that came after.`
    } else if (selectedStructure === "lesson-first") {
      // Lead with the wisdom
      storyContent = `Here's what I wish someone told me about ${selectedStruggle}:

${selectedLesson}


I learned this the hard way.


There was a time when I ${randomItem(["couldn't imagine", "never believed", "doubted I could ever"])} ${transformation}. I felt ${selectedEmotion}.

${randomItem([
  `My approach? ${selectedFailures[0]}. ${selectedFailures[1]}. The usual stuff that never works.`,
  `I did what everyone does: ${selectedFailures[0].toLowerCase()}. ${selectedFailures[1]}.`,
])}


${selectedTurning}

${randomItem([
  `The realization that ${selectedRealization} changed everything.`,
  `I finally understood: ${selectedRealization}.`,
])}


${selectedAction}.


Now? I ${transformation}.

And that lesson I started with? I live it every single day.`
    } else if (selectedStructure === "conversational") {
      // Casual, like talking to a friend
      storyContent = `Can I be honest with you for a second?

${transformation.charAt(0).toUpperCase() + transformation.slice(1)} wasn't always the plan. In fact, I used to ${selectedStruggle}.


Like, really struggle. The kind where you feel ${selectedEmotion} and wonder if it's ever going to get better.


I tried everything the "experts" said:
- ${selectedFailures[0]}
- ${selectedFailures[1]}

Spoiler: none of it worked.


${selectedTurning}

${randomItem([
  `Turns out, ${selectedRealization}. Who knew?`,
  `The thing is, ${selectedRealization}. Simple, but it took me forever to see it.`,
  `Here's the kicker: ${selectedRealization}.`,
])}


So I ${selectedAction.toLowerCase().replace("I ", "")}.


And now? I ${transformation}.

Honestly, if I can figure this out, so can you.`
    } else {
      // Cinematic - visual, scene-setting
      storyContent = `Picture this:

${randomItem([
  `It's 2am. I'm staring at the ceiling, ${selectedEmotion} weighing on me like concrete.`,
  `Another day of ${selectedStruggle}. Another night of wondering if anything will ever change.`,
  `The moment I hit rock bottom. ${selectedEmotion}. Total exhaustion.`,
])}


I'd tried everything:

${selectedFailures[0]}
${selectedFailures[1]}
${selectedFailures[2]}

Nothing. Worked.


Then ${selectedTurning.toLowerCase()}


${randomItem([
  `Cut to: ${selectedRealization}. The fog lifts.`,
  `The realization hits: ${selectedRealization}.`,
])}


${selectedAction}.


Fast forward to now:

I ${transformation}.

Same person. Completely different story.`
    }

    const hookOptions = [
      "Start with a bold before/after statement",
      "Lead with your lowest point",
      "Open with the transformation",
      "Begin with a question that hooks them",
      "Drop them into a scene",
    ]

    const deliveryTips = [
      "Let emotion show in your voice/face",
      "Pause at key moments for impact",
      "Don't rush the vulnerability",
      "Match energy to story beats",
      "End strong - the last line lingers",
    ]

    const result = `STRATEGIC STORY FRAMEWORK: ${transformation.toUpperCase()}


ASSISTANT INSIGHT:

${strategy.storyStrategy}

Audience Psychology: ${strategy.audienceInsight}

Emotional Arc: ${strategy.emotionalArc}

${strategy.formatGuidance ? `\nFormat Tip: ${strategy.formatGuidance}` : ""}


---


STORY FRAMEWORK: ${transformation.toUpperCase()}


---


PROBLEM / BEFORE STATE:

${storyContent.split("\n\n\n")[0]}


---


THE STRUGGLE:

${storyContent.split("\n\n\n")[1] || storyContent.split("\n\n")[1]}


---


TURNING POINT:

${storyContent.split("\n\n\n")[2] || storyContent.split("\n\n")[2]}


---


TRANSFORMATION / NOW:

${storyContent.split("\n\n\n").slice(-1)[0] || storyContent.split("\n\n").slice(-1)[0]}


---


THE LESSON:

${selectedLesson}


If you're where I was, know this: change is possible. But it starts with ${randomItem(["questioning everything you think you know", "taking that first imperfect step", "believing you deserve more", "giving yourself permission to try"])}.


---


CTA:

${selectedCta}


---


FORMAT: ${selectedFormat}
STRUCTURE: ${selectedStructure}
DELIVERY: ${formatInfo.tip}


---


STORY FORMULA:

1. HOOK: ${randomItem(hookOptions)}
2. PROBLEM: Make it relatable, let them feel the struggle
3. TURNING POINT: The moment of clarity
4. TRANSFORMATION: Paint the new reality
5. LESSON: Universal takeaway they can apply
6. CTA: Invite connection


---


DELIVERY TIP: ${randomItem(deliveryTips)}`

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
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            Storytelling Generator
          </CardTitle>
          <CardDescription>
            Create a complete story framework with problem, turning point, transformation, and lesson.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="transformation">Your Transformation *</Label>
                <Input
                  id="transformation"
                  placeholder="e.g., run a 7-figure business, lost 50 pounds"
                  value={transformation}
                  onChange={(e) => setTransformation(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="struggle">The Struggle / Before</Label>
                <Input
                  id="struggle"
                  placeholder="e.g., work 80-hour weeks, hate looking in the mirror"
                  value={struggle}
                  onChange={(e) => setStruggle(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="lesson">Key Lesson</Label>
                <Textarea
                  id="lesson"
                  placeholder="What's the main takeaway you want people to remember?"
                  value={lesson}
                  onChange={(e) => setLesson(e.target.value)}
                  className="bg-input border-border min-h-[80px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="format">Content Format</Label>
                <Select onValueChange={setFormat}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose format" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Video/Reel">Video/Reel</SelectItem>
                    <SelectItem value="Carousel">Carousel</SelectItem>
                    <SelectItem value="Long-form post">Long-form post</SelectItem>
                    <SelectItem value="Thread">Thread</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={generateStory}
                disabled={!transformation || loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <BookOpen className="mr-2 h-4 w-4" />
                    Generate Story
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Generated Story</Label>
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
                placeholder="Your story framework will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
