"use client"

// Prompts Generator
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
import { ImageIcon, Video, Copy, Check, Loader2, ArrowRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// Utility functions for randomization
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

function pickRandom<T>(array: T[], count: number): T[] {
  return shuffleArray(array).slice(0, count)
}

function getRandomItem<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)]
}

export default function ImageVideoPromptsPage() {
  const [subject, setSubject] = useState("")
  const [style, setStyle] = useState("")
  const [mood, setMood] = useState("")
  const [useCase, setUseCase] = useState("")
  const [imageResult, setImageResult] = useState("")
  const [videoResult, setVideoResult] = useState("")
  const [loadingImage, setLoadingImage] = useState(false)
  const [loadingVideo, setLoadingVideo] = useState(false)
  const [copiedImage, setCopiedImage] = useState(false)
  const [copiedVideo, setCopiedVideo] = useState(false)
  const [imageGenerated, setImageGenerated] = useState(false)

  const generateImagePrompts = async () => {
    if (!subject) return
    setLoadingImage(true)
    setVideoResult("")
    setImageGenerated(false)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const selectedStyle = style || "Photorealistic"
    const selectedMood = mood || "Professional"
    const selectedUseCase = useCase || "Social media"

    // Randomized composition options
    const compositions = shuffleArray([
      "centered composition", "rule of thirds", "symmetrical framing", "dynamic diagonal",
      "golden ratio placement", "minimalist negative space", "layered depth", "frame within frame",
      "leading lines", "triangular composition", "radial balance", "asymmetrical balance"
    ])

    // Randomized lighting options
    const lightingOptions = shuffleArray([
      "golden hour sunlight", "soft diffused studio lighting", "dramatic rim lighting",
      "natural window light", "moody low-key lighting", "bright high-key lighting",
      "cinematic three-point lighting", "ethereal backlight glow", "neon accent lighting",
      "warm candlelight ambiance", "cool blue hour tones", "harsh contrast shadows"
    ])

    // Randomized quality modifiers
    const qualityMods = shuffleArray([
      "8K ultra HD resolution", "photorealistic detail", "crystal clear sharpness",
      "masterpiece quality", "award-winning photography", "magazine editorial quality",
      "hyperrealistic rendering", "professional studio finish", "gallery-worthy detail",
      "premium commercial grade", "ultra-fine textures", "exceptional clarity"
    ])

    // Randomized style-specific modifiers
    const styleModifiers: Record<string, string[]> = {
      "Photorealistic": ["true-to-life colors", "natural skin tones", "authentic textures", "lifelike depth", "realistic shadows", "genuine material finish"],
      "Cinematic": ["anamorphic lens quality", "film grain texture", "color graded tones", "widescreen composition", "movie still aesthetic", "blockbuster visual style"],
      "Illustration": ["hand-drawn quality", "artistic brushstrokes", "illustrated charm", "stylized rendering", "artistic interpretation", "creative linework"],
      "3D Render": ["ray-traced lighting", "subsurface scattering", "ambient occlusion", "realistic reflections", "volumetric effects", "physically-based materials"],
      "Watercolor": ["soft color bleeds", "paper texture visible", "gentle washes", "organic edges", "translucent layers", "artistic imperfection"],
      "Digital Art": ["polished digital finish", "vibrant color palette", "clean vector quality", "modern aesthetic", "bold graphic style", "contemporary design"]
    }

    // Randomized mood-specific modifiers
    const moodModifiers: Record<string, string[]> = {
      "Professional": ["corporate polish", "trustworthy presentation", "clean execution", "refined sophistication", "business-appropriate", "credible aesthetic"],
      "Warm & Inviting": ["cozy atmosphere", "welcoming feel", "comfortable warmth", "friendly ambiance", "approachable styling", "nurturing tone"],
      "Dramatic": ["intense contrast", "powerful presence", "striking impact", "bold statement", "commanding attention", "theatrical flair"],
      "Playful": ["fun energy", "whimsical touch", "cheerful vibe", "lighthearted mood", "joyful expression", "spirited character"],
      "Moody": ["atmospheric depth", "contemplative tone", "emotional weight", "mysterious allure", "introspective feel", "brooding intensity"],
      "Energetic": ["dynamic movement", "vibrant energy", "action-packed feel", "lively spirit", "explosive motion", "vigorous enthusiasm"]
    }

    // Randomized prompt titles
    const promptTitles = shuffleArray([
      ["Hero Shot", "Feature Image", "Showcase Visual", "Signature Image", "Primary Visual"],
      ["Lifestyle Capture", "In-Context Shot", "Real-World Scene", "Authentic Moment", "Natural Setting"],
      ["Clean Aesthetic", "Minimalist View", "Simplified Beauty", "Pure Composition", "Stripped-Back Style"],
      ["Dynamic Angle", "Action Frame", "Movement Shot", "Energetic Capture", "Motion Study"],
      ["Creative Vision", "Artistic Take", "Unique Perspective", "Experimental View", "Abstract Approach"]
    ])

    const selectedStyleMods = pickRandom(styleModifiers[selectedStyle] || styleModifiers["Photorealistic"], 5)
    const selectedMoodMods = pickRandom(moodModifiers[selectedMood] || moodModifiers["Professional"], 5)
    const selectedComps = pickRandom(compositions, 5)
    const selectedLighting = pickRandom(lightingOptions, 5)
    const selectedQuality = pickRandom(qualityMods, 5)

    // Generate unique prompts
    const promptSections: string[] = []

    for (let i = 0; i < 5; i++) {
      const titleOptions = promptTitles[i]
      const title = getRandomItem(titleOptions)
      
      const promptVariations = [
        `"${subject}, ${selectedComps[i]}, ${selectedLighting[i]}, ${selectedStyleMods[i]}, ${selectedMoodMods[i]} atmosphere, ${selectedQuality[i]}"`,
        `"${selectedStyle.toLowerCase()} ${subject}, ${selectedMoodMods[i]} mood, ${selectedComps[i]}, featuring ${selectedLighting[i]}, ${selectedStyleMods[i]}, ${selectedQuality[i]}"`,
        `"${subject} with ${selectedMoodMods[i]} aesthetic, ${selectedComps[i]}, ${selectedLighting[i]}, ${selectedStyle.toLowerCase()} style, ${selectedStyleMods[i]}, ${selectedQuality[i]}"`,
        `"${selectedMood.toLowerCase()} ${subject}, captured in ${selectedComps[i]}, ${selectedLighting[i]}, ${selectedStyleMods[i]}, ${selectedQuality[i]}, ${selectedStyle.toLowerCase()} quality"`
      ]

      promptSections.push(`PROMPT ${i + 1}: ${title}\n${getRandomItem(promptVariations)}`)
    }

    // Randomized tips
    const midjourneyParams = shuffleArray(["--ar 16:9", "--ar 4:5", "--ar 1:1", "--ar 9:16"])
    const midjourneyVersions = shuffleArray(["--v 6", "--v 6.1", "--niji 6"])
    const midjourneyStyles = shuffleArray(["--stylize 250", "--stylize 500", "--stylize 750", "--stylize 100"])

    const dalleStarts = shuffleArray(["A photograph of", "A detailed image of", "Professional photo of", "High-quality capture of"])
    const dalleEnds = shuffleArray(["high quality, detailed", "sharp focus, professional", "stunning detail, crisp", "exceptional quality, precise"])

    const sdPositive = shuffleArray(["(masterpiece, best quality:1.2)", "(high resolution, detailed:1.3)", "(professional, stunning:1.2)", "(premium quality, sharp:1.4)"])
    const sdNegative = shuffleArray(["blurry, low quality, distorted", "poorly drawn, bad anatomy, ugly", "low resolution, pixelated, noise", "amateur, oversaturated, artifacts"])

    const lightingTips = pickRandom(["golden hour", "dramatic rim lighting", "soft diffused", "neon glow", "cinematic", "studio softbox", "natural overcast", "harsh directional"], 4)
    const moodTips = pickRandom(["moody atmospheric", "bright airy", "dark mysterious", "warm inviting", "cool minimal", "vibrant energetic", "serene peaceful", "bold dramatic"], 4)
    const qualityTips = pickRandom(["8k resolution", "ultra detailed", "sharp focus", "award-winning", "magazine quality", "hyperrealistic", "pristine clarity", "exceptional depth"], 4)

    const prompts = `AI IMAGE PROMPTS FOR: ${subject}
Style: ${selectedStyle}
Mood: ${selectedMood}
Use Case: ${selectedUseCase}

---

${promptSections.join("\n\n---\n\n")}

---

MIDJOURNEY SPECIFIC:
Add to any prompt: "${getRandomItem(midjourneyParams)} ${getRandomItem(midjourneyVersions)} ${getRandomItem(midjourneyStyles)}"
For portrait: "--ar 4:5"
For square: "--ar 1:1"
For widescreen: "--ar 16:9"

DALL-E SPECIFIC:
Start with: "${getRandomItem(dalleStarts)}"
End with: "${getRandomItem(dalleEnds)}"

STABLE DIFFUSION:
Positive: "${getRandomItem(sdPositive)}"
Negative: "${getRandomItem(sdNegative)}"

---

STYLE MODIFIERS TO MIX & MATCH:

Lighting: "${lightingTips.join('" | "')}"
Mood: "${moodTips.join('" | "')}"
Quality: "${qualityTips.join('" | "')}"

---

Generated for: ${subject}
Optimized for: ${selectedUseCase}`

    setImageResult(prompts)
    setLoadingImage(false)
    setImageGenerated(true)
  }

  const generateVideoPrompts = async () => {
    if (!imageGenerated) return
    setLoadingVideo(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const selectedStyle = style || "Photorealistic"
    const selectedMood = mood || "Professional"

    // Randomized video hooks
    const hooks = shuffleArray([
      "Wait until you see this...", "You're not ready for this", "Stop scrolling, trust me",
      "This changes everything", "POV: Your new obsession", "The secret nobody talks about",
      "I can't stop watching this", "This is what peak looks like", "You need to see this",
      "The moment that broke me", "Watch till the end", "This hits different"
    ])

    // Randomized video titles
    const titleFormats = shuffleArray([
      `The ${subject} that changes everything`,
      `${subject}: A visual story`,
      `Why ${subject} hits different`,
      `The art of ${subject}`,
      `${subject} like you've never seen`,
      `Inside the world of ${subject}`,
      `${subject}: The reveal`,
      `Obsessed with ${subject}`
    ])

    // Randomized camera movements
    const cameraMovements = shuffleArray([
      "slow cinematic pan", "smooth dolly push-in", "dynamic tracking shot",
      "elegant crane movement", "intimate handheld", "sweeping aerial view",
      "precise slider motion", "dramatic reveal pull-back", "circular orbit shot",
      "rack focus transition", "whip pan energy", "steady gimbal glide"
    ])

    // Randomized transitions
    const transitions = shuffleArray([
      "seamless morph cut", "creative wipe transition", "zoom punch-in",
      "match cut on action", "light leak overlay", "smooth cross dissolve",
      "graphic shape transition", "parallax slide", "quick flash cut",
      "elegant fade through black", "momentum-based cut", "rhythmic beat sync"
    ])

    // Randomized B-roll ideas
    const brollIdeas = shuffleArray([
      "close-up texture details", "environmental context shots", "hands-on interaction",
      "atmospheric mood shots", "behind-the-scenes glimpses", "reaction moments",
      "product in motion", "lifestyle integration", "artistic abstract angles",
      "slow-motion highlights", "time-lapse sequences", "POV perspectives"
    ])

    // Randomized CTAs
    const ctas = shuffleArray([
      "Follow for more", "Save this for later", "Share with someone who needs this",
      "Comment your thoughts below", "Link in bio for more", "Turn on notifications",
      "Drop a fire emoji if you agree", "Tag someone who'd love this", "Part 2 coming soon"
    ])

    // Randomized platforms and formats
    const platforms = shuffleArray([
      { name: "Instagram Reels", duration: "15-30s", tip: "Hook in first 2 seconds, use trending audio" },
      { name: "TikTok", duration: "15-60s", tip: "Fast-paced, authentic feel, text overlays essential" },
      { name: "YouTube Shorts", duration: "30-60s", tip: "Strong thumbnail moment, clear value proposition" },
      { name: "Stories", duration: "15s", tip: "Swipe-up ready, create urgency, personal connection" },
      { name: "Feed Video", duration: "30-90s", tip: "Captions required, square or vertical format" }
    ])

    // Generate 5 unique video concepts
    const videoSections: string[] = []
    const usedTitles = pickRandom(titleFormats, 5)
    const usedHooks = pickRandom(hooks, 5)
    const usedCamera = pickRandom(cameraMovements, 5)
    const usedTransitions = pickRandom(transitions, 5)
    const usedBroll = pickRandom(brollIdeas, 5)
    const usedCtas = pickRandom(ctas, 5)
    const usedPlatforms = pickRandom(platforms, 5)

    const conceptTypes = shuffleArray([
      "Hero Reveal", "Lifestyle Story", "Clean Aesthetic", "Dynamic Energy", "Creative Vision"
    ])

    for (let i = 0; i < 5; i++) {
      const openingStyles = ["blurred", "silhouette", "partial", "mysterious"]
      const timeStyles = ["Morning", "Setup", "Preparation", "Behind-the-scenes"]
      const bgStyles = ["white", "minimal", "simple", "pure"]
      const cutSpeeds = ["0.3s", "0.5s", "0.7s", "beat-synced"]
      const endingStyles = ["Freeze frame", "Slow-mo", "Time freeze", "Pause"]
      const artStyles = ["abstract", "artistic", "creative", "experimental"]
      const lightStyles = ["Golden hour", "Magic hour", "Perfect light", "Ambient"]
      const compStyles = ["symmetrical", "balanced", "perfect", "satisfying"]
      const closeStyles = ["close", "ending", "finale", "conclusion"]
      
      const structures = [
        `- Teaser opening (${getRandomItem(openingStyles)} view)\n- ${usedCamera[i]} reveal\n- Full hero moment with ${usedTransitions[i]}\n- Text overlay: key message\n- ${usedCtas[i]}`,
        `- ${getRandomItem(timeStyles)} sequence\n- Main ${subject} showcase with ${usedCamera[i]}\n- ${usedBroll[i]} B-roll inserts\n- ${getRandomItem(lightStyles)} closing\n- ${usedCtas[i]}`,
        `- Clean ${getRandomItem(bgStyles)} background intro\n- Product/subject placement with ${usedCamera[i]}\n- ${usedTransitions[i]} between angles\n- Final ${getRandomItem(compStyles)} composition\n- ${usedCtas[i]}`,
        `- Quick cuts (${getRandomItem(cutSpeeds)} each)\n- ${usedCamera[i]} main action\n- Speed ramp to highlight moment\n- ${getRandomItem(endingStyles)} ending\n- ${usedCtas[i]}`,
        `- Unconventional ${getRandomItem(artStyles)} opening\n- ${usedCamera[i]} exploration\n- ${usedTransitions[i]} creative flow\n- Thought-provoking ${getRandomItem(closeStyles)}\n- ${usedCtas[i]}`
      ]

      videoSections.push(`VIDEO ${i + 1}: ${conceptTypes[i]}
Title: "${usedTitles[i]}"
Hook (0-3s): "${usedHooks[i]}"
Platform: ${usedPlatforms[i].name} (${usedPlatforms[i].duration}) - ${usedPlatforms[i].tip}
Structure:
${structures[i]}
B-roll ideas: ${pickRandom(brollIdeas, 3).join(", ")}`)
    }

    // Randomized script template elements
    const patternInterrupts = shuffleArray([
      "What if I told you...", "Nobody's talking about this but...", "The truth about...",
      "Here's what changed my mind about...", "I used to think... until I discovered..."
    ])

    const valueStatements = shuffleArray([
      "Here's what makes this different...", "The secret is in the details...",
      "What most people miss is...", "The game-changer is...", "Pay attention to this part..."
    ])

    const videoPrompts = `MATCHING VIDEO PROMPTS FOR: ${subject}
Based on your image concepts | Style: ${selectedStyle} | Mood: ${selectedMood}

---

${videoSections.join("\n\n---\n\n")}

---

SCRIPT TEMPLATE FOR ANY VIDEO:

HOOK (0-3 seconds):
"${getRandomItem(patternInterrupts)}" [about ${subject}]

VISUAL MATCH (3-10 seconds):
"${getRandomItem(valueStatements)}"
[Match the ${selectedMood.toLowerCase()} mood]

STORY/VALUE (10-40 seconds):
Show the ${selectedStyle.toLowerCase()} aesthetic in motion
Highlight what makes ${subject} special

CTA (Last 5-10 seconds):
"${getRandomItem(ctas)}"

---

TRANSITION IDEAS (Image to Video):
• ${getRandomItem(["Photo comes to life", "Still to motion reveal", "Freeze to movement"])}
• ${getRandomItem(["Zoom into image, reveal video", "Push through photo into scene", "Photo frame breaks into video"])}
• ${getRandomItem(["Split screen comparison", "Side-by-side evolution", "Before/after format"])}
• ${getRandomItem(["Match cut from photo to video", "Seamless blend transition", "Creative morph effect"])}

---

PLATFORM OPTIMIZATION:
Instagram Reels: ${getRandomItem(["Trending audio crucial", "Hook in 1 second", "Use native features"])}
TikTok: ${getRandomItem(["Authentic over polished", "Text overlays essential", "Duet-friendly format"])}
YouTube Shorts: ${getRandomItem(["Clear thumbnail moment", "Subscribe CTA", "Value-packed content"])}

---

Generated to match your image prompts for: ${subject}
Style consistency: ${selectedStyle} | Mood: ${selectedMood}`

    setVideoResult(videoPrompts)
    setLoadingVideo(false)
  }

  const copyToClipboard = async (text: string, type: "image" | "video") => {
    await navigator.clipboard.writeText(text)
    if (type === "image") {
      setCopiedImage(true)
      setTimeout(() => setCopiedImage(false), 2000)
    } else {
      setCopiedVideo(true)
      setTimeout(() => setCopiedVideo(false), 2000)
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <ImageIcon className="h-5 w-5 text-primary" />
            </div>
            Image & Video Prompts Generator
          </CardTitle>
          <CardDescription>
            Generate AI image prompts first, then create matching video concepts that bring your images to life.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="subject">Subject/Idea *</Label>
              <Input
                id="subject"
                placeholder="e.g., Luxury skincare product"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="bg-input border-border"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="style">Visual Style</Label>
              <Select onValueChange={setStyle}>
                <SelectTrigger className="bg-input border-border">
                  <SelectValue placeholder="Choose style" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="Photorealistic">Photorealistic</SelectItem>
                  <SelectItem value="Cinematic">Cinematic</SelectItem>
                  <SelectItem value="Illustration">Illustration</SelectItem>
                  <SelectItem value="3D Render">3D Render</SelectItem>
                  <SelectItem value="Watercolor">Watercolor</SelectItem>
                  <SelectItem value="Digital Art">Digital Art</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="mood">Mood/Atmosphere</Label>
              <Select onValueChange={setMood}>
                <SelectTrigger className="bg-input border-border">
                  <SelectValue placeholder="Choose mood" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="Professional">Professional</SelectItem>
                  <SelectItem value="Warm & Inviting">Warm & Inviting</SelectItem>
                  <SelectItem value="Dramatic">Dramatic</SelectItem>
                  <SelectItem value="Playful">Playful</SelectItem>
                  <SelectItem value="Moody">Moody</SelectItem>
                  <SelectItem value="Energetic">Energetic</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="useCase">Use Case</Label>
              <Select onValueChange={setUseCase}>
                <SelectTrigger className="bg-input border-border">
                  <SelectValue placeholder="What's it for?" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="Social media">Social media</SelectItem>
                  <SelectItem value="Website hero">Website hero</SelectItem>
                  <SelectItem value="Product photography">Product photography</SelectItem>
                  <SelectItem value="Blog/Article">Blog/Article</SelectItem>
                  <SelectItem value="Ad creative">Ad creative</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-6">
            <Button
              onClick={generateImagePrompts}
              disabled={!subject || loadingImage}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {loadingImage ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating Image Prompts...
                </>
              ) : (
                <>
                  <ImageIcon className="mr-2 h-4 w-4" />
                  Generate Image Prompts
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Image Prompts Result */}
      {(imageResult || loadingImage) && (
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-foreground text-lg">
                <ImageIcon className="h-5 w-5 text-primary" />
                Generated Image Prompts
              </CardTitle>
              {imageResult && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(imageResult, "image")}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {copiedImage ? (
                    <>
                      <Check className="mr-1 h-4 w-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="mr-1 h-4 w-4" />
                      Copy All
                    </>
                  )}
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <Textarea
              readOnly
              value={imageResult}
              placeholder="Generating your image prompts..."
              className="min-h-[300px] bg-input border-border font-mono text-sm resize-none"
            />
            
            {imageGenerated && (
              <div className="mt-6 p-4 bg-secondary/50 rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-foreground">Ready for Video Prompts?</h3>
                    <p className="text-sm text-muted-foreground">
                      Generate matching video concepts based on your image prompts above.
                    </p>
                  </div>
                  <Button
                    onClick={generateVideoPrompts}
                    disabled={loadingVideo}
                    className="bg-[#8C52FF] text-white hover:bg-[#7B45E0]"
                  >
                    {loadingVideo ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        Generate Matching Video Prompts
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Video Prompts Result */}
      {(videoResult || loadingVideo) && (
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-foreground text-lg">
                <Video className="h-5 w-5 text-[#8C52FF]" />
                Matching Video Prompts
              </CardTitle>
              {videoResult && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(videoResult, "video")}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {copiedVideo ? (
                    <>
                      <Check className="mr-1 h-4 w-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="mr-1 h-4 w-4" />
                      Copy All
                    </>
                  )}
                </Button>
              )}
            </div>
            <CardDescription>
              Video concepts designed to match and complement your image prompts.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              readOnly
              value={videoResult}
              placeholder="Generating your matching video prompts..."
              className="min-h-[400px] bg-input border-border font-mono text-sm resize-none"
            />
          </CardContent>
        </Card>
      )}
    </div>
  )
}
