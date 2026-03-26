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
import { Lightbulb, Copy, Check, Loader2 } from "lucide-react"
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

// Generate random number in range
const randomBetween = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export default function ContentIdeasPage() {
  const [niche, setNiche] = useState("")
  const [goal, setGoal] = useState("")
  const [style, setStyle] = useState("")
  const [tone, setTone] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateIdeas = async () => {
    if (!niche) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Different output formats - the entire structure changes
    const outputFormats = [
      "detailed", // Title + Format + Angle + Why it works
      "quick-fire", // Just punchy titles with emoji indicators
      "strategic", // Title + Hook + Target emotion + Best time to post
      "story-driven", // Title + The story behind it + Execution tip
      "mixed" // Combination of formats for variety
    ]

    const selectedFormat = randomItem(outputFormats)

    // Massive pool of idea templates by style with MULTIPLE variations
    const ideaBank = {
      Educational: {
        titles: [
          `The ${niche} mistake that's costing you ${randomItem(["money", "time", "clients", "results", "opportunities"])}`,
          `${niche} 101: Everything you need to know ${randomItem(["(finally explained)", "in plain English", "without the jargon", ""])}`,
          `How to ${randomItem(["master", "understand", "finally get", "actually learn", "stop struggling with"])} ${niche} in ${randomItem(["5 simple steps", "one week", "30 days", "less time than you think"])}`,
          `The ${niche} framework I ${randomItem(["wish I knew", "discovered", "learned the hard way", "paid $5K to learn"])} ${randomItem(["5 years ago", "when I started", "sooner", "earlier"])}`,
          `${randomBetween(3, 7)} ${niche} myths that are ${randomItem(["holding you back", "killing your results", "completely wrong", "wasting your time"])}`,
          `${niche} terms explained ${randomItem(["(save this)", "(bookmark this one)", "in under 60 seconds", ""]}`,
          `The science behind ${niche} ${randomItem(["(simplified)", "that nobody explains", "you need to understand", ""]}`,
          `${randomItem(["Common", "Embarrassing", "Rookie", "Costly"])} ${niche} questions answered ${randomItem(["honestly", "without judgment", "finally", ""]}`,
          `${niche} tools ${randomItem(["I use daily", "that changed my workflow", "worth every penny", "you're sleeping on"]}`,
          `The ${niche} checklist ${randomItem(["you didn't know you needed", "I use every time", "that saves me hours", ""]}`,
          `How ${niche} ${randomItem(["actually works", "really works", "works behind the scenes", "works (the real version)"]}`,
          `${niche} dos and don'ts ${randomItem(["from someone who learned the hard way", "(real talk)", "you need to hear", ""]}`,
          `Why ${randomItem(["most", "90%", "so many", "too many"])} people fail at ${niche}`,
          `The ${niche} roadmap ${randomItem(["nobody gives you", "I wish existed when I started", "for complete beginners", ""]}`,
          `${randomItem(["Stop", "Please stop", "Seriously, stop"])} doing this in ${niche}`,
        ],
        formats: ["Carousel (10 slides)", "Quick tips video", "Talking head explainer", "Screen recording tutorial", "Infographic post", "Voiceover with text"],
        angles: ["Problem-solution", "Before/after comparison", "Step-by-step breakdown", "Myth vs reality", "Expert insight", "Personal experience"],
      },
      Entertaining: {
        titles: [
          `POV: You ${randomItem(["finally understand", "just discovered", "can't stop thinking about", "become obsessed with"])} ${niche}`,
          `Things ${niche} people ${randomItem(["never say", "are tired of hearing", "wish others understood", "think but don't say"]}`,
          `${niche} expectations vs ${randomItem(["reality", "the actual reality", "what actually happens", "real life"]}`,
          `When someone asks ${randomItem(["about", "me about", "why I love", "to explain"])} ${niche}...`,
          `${niche} in ${randomItem(["60 seconds", "under a minute", "one breath", "10 seconds"]}`,
          `Rating ${niche} ${randomItem(["advice I found online", "tips from TikTok", "hacks I tried", "trends"]}`,
          `Day in the life: ${niche} ${randomItem(["edition", "version", "energy", ""]}`,
          `${niche} bingo - ${randomItem(["how many can you check?", "tag yourself", "be honest", "no cheating"]}`,
          `Things I'd ${randomItem(["never do", "always do", "secretly do", "finally stopped doing"])} in ${niche}`,
          `${niche} stereotypes - ${randomItem(["are they true?", "let's discuss", "guilty as charged", "I plead the fifth"]}`,
          `If ${niche} was a ${randomItem(["person", "relationship", "text conversation", "group chat"]}...`,
          `The ${niche} struggle ${randomItem(["is real", "nobody warns you about", "that keeps me up at night", ""]}`,
          `Me explaining ${niche} to ${randomItem(["my family", "my friends", "people at parties", "anyone who will listen"]}`,
          `${niche} ${randomItem(["red flags", "green flags", "beige flags", "plot twists"]}`,
          `When the ${niche} ${randomItem(["hits different", "finally clicks", "goes wrong", "goes right for once"]}`,
        ],
        formats: ["Trending audio Reel", "Comedy sketch", "POV video", "Duet/stitch format", "Skit with characters", "Reaction video"],
        angles: ["Relatable humor", "Industry inside jokes", "Self-deprecating comedy", "Hot takes", "Parody content", "Day-in-life comedy"],
      },
      Inspirational: {
        titles: [
          `My ${niche} journey: From ${randomItem(["zero", "nothing", "rock bottom", "complete beginner", "clueless"])} to ${randomItem(["here", "now", "where I am", "living proof"]}`,
          `The ${niche} lesson that ${randomItem(["changed everything", "I'll never forget", "took years to learn", "nobody taught me"]}`,
          `Why I ${randomItem(["never", "refused to", "almost", "wanted to"])} gave up on ${niche}`,
          `${niche} proof: What's possible when you ${randomItem(["commit", "stop doubting", "actually try", "bet on yourself"]}`,
          `The moment I knew ${niche} was ${randomItem(["for me", "my calling", "worth it", "going to change my life"]}`,
          `${randomItem(["6 months", "1 year", "2 years", "365 days"])} of ${niche}: ${randomItem(["What I've learned", "The honest truth", "Everything changed", "No regrets"]}`,
          `To everyone ${randomItem(["starting", "struggling with", "doubting", "afraid of"]} ${niche}...`,
          `The ${niche} mindset ${randomItem(["nobody talks about", "that changed everything", "shift you need", "I wish I had sooner"]}`,
          `What ${niche} taught me about ${randomItem(["life", "myself", "success", "failure", "patience"]}`,
          `The ${niche} ${randomItem(["failure", "rejection", "setback", "mistake"])} that became my biggest ${randomItem(["win", "lesson", "turning point", "blessing"]}`,
          `Signs ${randomItem(["you're meant for", "you belong in", "you should pursue", "you can't ignore"])} ${niche}`,
          `The future of ${niche} ${randomItem(["(and your role in it)", "starts now", "is bright", "needs you"]}`,
          `${randomItem(["Permission granted:", "Reminder:", "This is your sign:", "Hear me out:"]} You can do ${niche}`,
          `The ${niche} comeback ${randomItem(["story", "era", "chapter", "season"])} nobody saw coming`,
          `${niche} isn't just ${randomItem(["a job", "a skill", "work", "content"]} - it's ${randomItem(["freedom", "purpose", "everything", "who I am"]}`,
        ],
        formats: ["Personal story Reel", "Talking head video", "Montage with voiceover", "Letter format", "Before/after transformation", "Reflection video"],
        angles: ["Personal transformation", "Overcoming obstacles", "Unexpected lessons", "Gratitude reflection", "Future vision", "Permission giving"],
      },
      "Behind-the-scenes": {
        titles: [
          `A ${randomItem(["real", "raw", "unfiltered", "honest"])} day in my ${niche} life`,
          `How I ${randomItem(["actually", "really", "honestly", "truly"])} ${randomItem(["do", "approach", "handle", "manage"])} ${niche}`,
          `My ${niche} ${randomItem(["setup", "workspace", "workflow", "system"])} ${randomItem(["tour", "reveal", "breakdown", ""]}`,
          `Making ${niche} content: ${randomItem(["Behind the scenes", "The real version", "What you don't see", "Unedited"]}`,
          `The ${niche} process ${randomItem(["nobody shows you", "I hide from camera", "that's actually messy", "behind the perfect posts"]}`,
          `${niche} ${randomItem(["workspace", "setup", "workflow", "routine"])} organization ${randomItem(["(finally)", "that took 2 years", "after the chaos", ""]}`,
          `My ${randomItem(["chaotic", "realistic", "actual", "messy"])} ${niche} ${randomItem(["morning", "work", "creative", "daily"]} routine`,
          `${niche} ${randomItem(["prep work", "preparation", "groundwork", "foundation"]} ${randomItem(["you never see", "nobody talks about", "that makes it work", ""]}`,
          `Real talk: ${niche} ${randomItem(["struggles", "challenges", "hard parts", "reality"]} ${randomItem(["nobody shows", "I hide", "behind the highlight reel", ""]}`,
          `My ${niche} ${randomItem(["monthly reset", "weekly review", "planning session", "organization day"]}`,
          `What I ${randomItem(["actually spend on", "invest in", "budget for", "pay for"])} ${niche}`,
          `The ${niche} ${randomItem(["tools", "equipment", "resources", "essentials"])} I ${randomItem(["can't live without", "use every day", "recommend to everyone", "wish I bought sooner"]}`,
          `${randomItem(["Honest", "Transparent", "Real", "Raw"])} ${niche} ${randomItem(["income report", "numbers breakdown", "behind the scenes", "truth"]}`,
          `What ${niche} ${randomItem(["really looks like", "looks like at 2am", "looks like off camera", "is actually like"]}`,
          `The ${niche} ${randomItem(["fails", "mistakes", "bloopers", "outtakes"])} you never see`,
        ],
        formats: ["Vlog style", "Day-in-life", "Tour video", "Time-lapse", "Raw footage", "Commentary over B-roll"],
        angles: ["Authentic glimpse", "Process reveal", "Workspace tour", "Routine breakdown", "Tool showcase", "Money transparency"],
      },
      Controversial: {
        titles: [
          `${randomItem(["Unpopular", "Controversial", "Hot", "Spicy"])} ${niche} opinion that ${randomItem(["needs to be said", "might get me cancelled", "nobody agrees with", "I'm tired of hiding"]}`,
          `Why ${randomItem(["most", "almost all", "90% of", "so much"])} ${niche} advice is ${randomItem(["wrong", "outdated", "garbage", "keeping you stuck"]}`,
          `The ${niche} truth ${randomItem(["nobody wants to hear", "that hurts", "I avoided for years", "we need to discuss"]}`,
          `${randomItem(["Stop", "Please stop", "I'm begging you to stop", "Can we stop"])} doing this in ${niche}`,
          `${niche} hot takes that ${randomItem(["might get me cancelled", "I stand by", "you'll either love or hate", "need to be said"]}`,
          `Why I ${randomItem(["disagree with", "stopped following", "ignore", "question"])} [popular ${niche} advice]`,
          `The ${niche} industry is ${randomItem(["broken", "lying to you", "not what it seems", "hiding something"]}. ${randomItem(["Here's why.", "Let's discuss.", "Fight me.", "Change my mind."]}`,
          `${randomItem(["Overrated", "Overhyped", "Overpriced", "Unnecessary"])} ${niche} things ${randomItem(["(sorry not sorry)", "I said what I said", "fight me", ""]}`,
          `${niche} gatekeeping ${randomItem(["needs to stop", "is killing the industry", "we need to talk about", "I'm calling out"]}`,
          `The ${niche} ${randomItem(["lie", "myth", "misconception", "delusion"])} ${randomItem(["everyone believes", "I used to believe", "that's holding you back", "we need to debunk"]}`,
          `Why [popular ${niche} trend] ${randomItem(["doesn't work", "is a waste of time", "isn't for everyone", "needs context"]}`,
          `${niche} advice I ${randomItem(["completely ignore", "refuse to follow", "stopped believing", "think is overrated"]}`,
          `The ${niche} conversation nobody's ${randomItem(["having", "brave enough to have", "willing to start", "ready for"]}`,
          `I'm ${randomItem(["done", "tired", "over", "finished"]]} pretending ${niche} is ${randomItem(["easy", "glamorous", "for everyone", "what it looks like online"]}`,
          `${randomItem(["Calling out", "Exposing", "Addressing", "Finally talking about"])} ${niche} ${randomItem(["BS", "problems", "toxicity", "issues"]}`,
        ],
        formats: ["Hot take video", "Commentary with receipts", "Rant-style", "Debate format", "Storytime expose", "Reaction to bad advice"],
        angles: ["Industry critique", "Myth busting", "Unpopular opinions", "Calling out problems", "Counter-argument", "Hard truths"],
      },
    }

    // Goal-specific modifications
    const goalModifiers: Record<string, string> = {
      "grow followers": "Focus on broad appeal and shareability",
      "drive sales": "Include subtle product/service tie-ins and CTAs",
      "build authority": "Lead with expertise and unique insights",
      "increase engagement": "Ask questions and create conversation starters",
      "generate leads": "Offer value that leads to your services/products",
    }

    // Tone adjustments with actual tone indicators
    const toneIndicators: Record<string, string[]> = {
      Professional: ["polished delivery", "industry expertise", "credible presentation", "authoritative tone"],
      "Casual & friendly": ["conversational vibe", "like talking to a friend", "approachable energy", "relaxed delivery"],
      "Bold & confident": ["strong opinions", "unapologetic stance", "direct communication", "no sugarcoating"],
      Empathetic: ["understanding approach", "emotional connection", "supportive tone", "validation-focused"],
      Humorous: ["comedic timing", "witty delivery", "playful energy", "entertainment value"],
    }

    // Select ideas based on style
    const selectedStyle = style || randomItem(Object.keys(ideaBank))
    const styleData = ideaBank[selectedStyle as keyof typeof ideaBank] || ideaBank.Educational
    
    // Get style-specific ideas
    const styleIdeas = pickRandom(styleData.titles, 6)
    
    // Mix in ideas from other styles for variety
    const otherStyles = Object.keys(ideaBank).filter(s => s !== selectedStyle)
    const otherIdeas = pickRandom(
      otherStyles.flatMap(s => ideaBank[s as keyof typeof ideaBank].titles),
      4
    )
    
    const allIdeas = shuffleArray([...styleIdeas, ...otherIdeas]).slice(0, 10)
    const allFormats = [...styleData.formats, "Short-form video", "Long-form content", "Interactive poll"]
    const allAngles = [...styleData.angles, "Unique perspective", "Personal take", "Community discussion"]

    // Build output based on format
    let ideasOutput = ""
    
    if (selectedFormat === "detailed") {
      ideasOutput = allIdeas.map((idea, i) => {
        const format = randomItem(allFormats)
        const angle = randomItem(allAngles)
        return `${i + 1}. ${idea}\n\n   Format: ${format}\n   Angle: ${angle}`
      }).join("\n\n\n")
    } else if (selectedFormat === "quick-fire") {
      const emojis = ["🔥", "💡", "⚡", "🎯", "💪", "🚀", "✨", "💎", "🎬", "📈"]
      ideasOutput = allIdeas.map((idea, i) => {
        return `${emojis[i]} ${idea}`
      }).join("\n\n")
      ideasOutput += "\n\n\n(Pick your favorites and run with them!)"
    } else if (selectedFormat === "strategic") {
      const emotions = ["Curiosity", "FOMO", "Validation", "Hope", "Frustration relief", "Inspiration", "Entertainment", "Connection"]
      const times = ["Monday morning", "Mid-week", "Weekend", "Evening", "Lunch break", "Any time", "Peak hours", "Off-peak for testing"]
      ideasOutput = allIdeas.map((idea, i) => {
        const emotion = randomItem(emotions)
        const time = randomItem(times)
        const hooks = [
          `Open with a question`,
          `Start with "Nobody talks about..."`,
          `Lead with a bold statement`,
          `Begin with your story`,
          `Hit them with a stat`,
        ]
        return `${i + 1}. ${idea}\n\n   Hook approach: ${randomItem(hooks)}\n   Target emotion: ${emotion}\n   Best posted: ${time}`
      }).join("\n\n\n")
    } else if (selectedFormat === "story-driven") {
      ideasOutput = allIdeas.map((idea, i) => {
        const stories = [
          `Share the moment this clicked for you`,
          `Tell the story of your biggest fail with this`,
          `Reveal what you wish you knew earlier`,
          `Connect it to a personal experience`,
          `Explain why this matters to you specifically`,
        ]
        const tips = [
          `Film it in one take for authenticity`,
          `Use trending audio to boost reach`,
          `Add text overlays for scroll-stopping`,
          `Keep it under 30 seconds`,
          `End with a question to drive comments`,
        ]
        return `${i + 1}. ${idea}\n\n   The story: ${randomItem(stories)}\n   Execution tip: ${randomItem(tips)}`
      }).join("\n\n\n")
    } else {
      // Mixed format - different structure for each
      const formats = [
        (idea: string, i: number) => `${i + 1}. ${idea}\n\n   Format: ${randomItem(allFormats)}`,
        (idea: string, i: number) => `${i + 1}. 🎯 ${idea}`,
        (idea: string, i: number) => `${i + 1}. ${idea}\n\n   Best for: ${goal || "general growth"}`,
        (idea: string, i: number) => `${i + 1}. ${idea}\n\n   Angle: ${randomItem(allAngles)}\n   Why it works: Taps into ${randomItem(["curiosity", "relatability", "aspiration", "entertainment"])}`,
        (idea: string, i: number) => `${i + 1}. ${idea}`,
      ]
      ideasOutput = allIdeas.map((idea, i) => {
        const formatFn = randomItem(formats)
        return formatFn(idea, i)
      }).join("\n\n\n")
    }

    const goalTip = goal && goalModifiers[goal] 
      ? `\nGOAL ALIGNMENT: ${goalModifiers[goal]}` 
      : ""
    
    const toneTip = tone && toneIndicators[tone] 
      ? `\nTONE REMINDER: ${randomItem(toneIndicators[tone])}` 
      : ""

    const proTips = [
      "Your best content idea is the one you actually make. Start with your favorite, not the 'best' one.",
      "Repurpose winners across formats - a carousel that works becomes a video, a thread, a story series.",
      "Ideas are free. Execution is everything. Pick one and post it today.",
      "The algorithm rewards consistency. One good post per day beats one perfect post per week.",
      "Save your unused ideas. Your next viral post might be sitting in your drafts.",
      "Test hooks before fully producing - sometimes the hook IS the content.",
      "Your audience tells you what to make more of. Watch your comments and DMs.",
      "The best ideas come from real conversations. Screenshot questions you get and turn them into content.",
    ]

    const closingLine = randomItem([
      "Now stop planning and start creating.",
      "Pick one. Make it. Post it. Repeat.",
      "Your content calendar just got a whole lot easier.",
      "Time to turn these ideas into engagement.",
      "Your next viral post is in this list somewhere.",
      "The only bad content is the content you never make.",
    ])

    const result = `10 CONTENT IDEAS FOR ${niche.toUpperCase()}


${ideasOutput}


---


PRIMARY STYLE: ${selectedStyle}
CONTENT TONE: ${tone || "Flexible"}
${goalTip}${toneTip}


---


PRO TIP: ${randomItem(proTips)}


${closingLine}`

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
              <Lightbulb className="h-5 w-5 text-primary" />
            </div>
            Content Ideas Generator
          </CardTitle>
          <CardDescription>
            Generate 10 viral content ideas tailored to your niche, goals, and style.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="niche">Niche / Industry *</Label>
                <Input
                  id="niche"
                  placeholder="e.g., Fitness coaching, SaaS, Real estate"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  className="bg-input border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal">Content Goal</Label>
                <Select onValueChange={setGoal}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="What do you want to achieve?" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="grow followers">Grow followers</SelectItem>
                    <SelectItem value="drive sales">Drive sales</SelectItem>
                    <SelectItem value="build authority">Build authority</SelectItem>
                    <SelectItem value="increase engagement">Increase engagement</SelectItem>
                    <SelectItem value="generate leads">Generate leads</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="style">Content Style</Label>
                <Select onValueChange={setStyle}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose your style" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Educational">Educational</SelectItem>
                    <SelectItem value="Entertaining">Entertaining</SelectItem>
                    <SelectItem value="Inspirational">Inspirational</SelectItem>
                    <SelectItem value="Behind-the-scenes">Behind-the-scenes</SelectItem>
                    <SelectItem value="Controversial">Controversial takes</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tone">Tone</Label>
                <Select onValueChange={setTone}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose your tone" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="Professional">Professional</SelectItem>
                    <SelectItem value="Casual & friendly">Casual & friendly</SelectItem>
                    <SelectItem value="Bold & confident">Bold & confident</SelectItem>
                    <SelectItem value="Empathetic">Empathetic</SelectItem>
                    <SelectItem value="Humorous">Humorous</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={generateIdeas}
                disabled={!niche || loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Lightbulb className="mr-2 h-4 w-4" />
                    Generate 10 Ideas
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Generated Ideas</Label>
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
                placeholder="Your content ideas will appear here..."
                className="min-h-[350px] bg-input border-border font-mono text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
