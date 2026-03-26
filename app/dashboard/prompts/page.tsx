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
import { ImageIcon, Video, Copy, Check, Loader2, ArrowRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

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

    const prompts = `AI IMAGE PROMPTS FOR: ${subject}
Style: ${style || "Photorealistic"}
Mood: ${mood || "Professional"}
Use Case: ${useCase || "Social media"}

---

PROMPT 1: Hero/Feature Image
"${subject}, ${style || "photorealistic"} style, ${mood || "professional"} mood, cinematic lighting, high detail, 8k resolution, centered composition, clean background, magazine quality photography"

---

PROMPT 2: Lifestyle Shot
"${subject} in a natural setting, lifestyle photography, warm natural lighting, shallow depth of field, authentic and relatable, ${mood || "professional"} atmosphere, editorial style"

---

PROMPT 3: Minimalist/Clean
"${subject}, minimalist composition, white background, soft shadows, product photography style, high-end aesthetic, clean lines, ${style || "modern"} design, studio lighting"

---

PROMPT 4: Dynamic/Action
"${subject} in motion, dynamic angle, energetic composition, ${mood || "vibrant"} colors, motion blur effect, action photography, high shutter speed feel, dramatic lighting"

---

PROMPT 5: Artistic/Creative
"${subject}, ${style || "artistic"} interpretation, creative composition, unique perspective, abstract elements, artistic photography, gallery-worthy, thought-provoking imagery"

---

MIDJOURNEY SPECIFIC:
Add to any prompt: "--ar 16:9 --v 6 --stylize 250"
For portrait: "--ar 4:5"
For square: "--ar 1:1"

DALL-E SPECIFIC:
Add: "digital art" or "photograph" at start
Specify: "high quality, detailed"

STABLE DIFFUSION:
Add: "(masterpiece, best quality:1.2)"
Negative prompt: "blurry, low quality, distorted"

---

STYLE MODIFIERS TO ADD:

Lighting: "golden hour" | "dramatic rim lighting" | "soft diffused" | "neon glow" | "cinematic"
Mood: "moody atmospheric" | "bright airy" | "dark mysterious" | "warm inviting"
Quality: "8k resolution" | "ultra detailed" | "sharp focus" | "award-winning"

---

Generated for: ${subject}
Optimized for: ${useCase || "Social media content"}`

    setImageResult(prompts)
    setLoadingImage(false)
    setImageGenerated(true)
  }

  const generateVideoPrompts = async () => {
    if (!imageGenerated) return
    setLoadingVideo(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const videoPrompts = `MATCHING VIDEO PROMPTS FOR: ${subject}
Based on your image concepts | Style: ${style || "Photorealistic"} | Mood: ${mood || "Professional"}

---

VIDEO 1: Hero Image Come to Life
Based on: Prompt 1 (Hero/Feature)
Title: "The ${subject} that changes everything"
Hook (0-3s): "Wait until you see this..."
Format: Slow reveal with dramatic music
Structure:
- Teaser shot (blurred or partial)
- Slow zoom reveal
- Full hero moment
- Text overlay with key message
Duration: 15-30 seconds
B-roll ideas: Close-up details, lighting transitions, 360 spin

---

VIDEO 2: Behind the Lifestyle
Based on: Prompt 2 (Lifestyle Shot)
Title: "A day with ${subject}"
Hook (0-3s): "POV: This is your sign"
Format: Vlog-style montage
Structure:
- Morning/setup scene
- Main activity with ${subject}
- Candid authentic moments
- Golden hour closing shot
Duration: 30-60 seconds
B-roll ideas: Hands-on moments, environmental shots, reactions

---

VIDEO 3: Clean & Satisfying
Based on: Prompt 3 (Minimalist/Clean)
Title: "The aesthetic of ${subject}"
Hook (0-3s): "Obsessed with this setup"
Format: ASMR/satisfying style
Structure:
- Clean white space intro
- Product/subject placement
- Smooth transitions
- Final minimal composition
Duration: 15-30 seconds
B-roll ideas: Overhead shots, symmetry, smooth pans

---

VIDEO 4: Dynamic Energy
Based on: Prompt 4 (Dynamic/Action)
Title: "${subject} in action"
Hook (0-3s): "Watch this"
Format: Fast-paced montage
Structure:
- Quick cuts (0.5s each)
- Speed ramps
- Action peak moment
- Freeze frame ending
Duration: 15-30 seconds
B-roll ideas: Multiple angles, slow-mo moments, movement trails

---

VIDEO 5: The Creative Story
Based on: Prompt 5 (Artistic/Creative)
Title: "The art of ${subject}"
Hook (0-3s): "You've never seen it like this"
Format: Artistic/experimental
Structure:
- Unconventional opening
- Creative transitions
- Artistic interpretation
- Thought-provoking close
Duration: 30-45 seconds
B-roll ideas: Reflections, shadows, abstract angles, double exposures

---

SCRIPT TEMPLATE FOR ANY VIDEO:

HOOK (0-3 seconds):
[Pattern interrupt about ${subject}]

VISUAL MATCH (3-10 seconds):
"Recreating that [image style] feel..."
[Match the mood: ${mood || "professional"}]

STORY/VALUE (10-40 seconds):
"Here's what makes this special..."
[Show the ${style || "photorealistic"} aesthetic in motion]

CTA (Last 5-10 seconds):
"Want more ${subject} content? Follow for daily inspo"

---

TRANSITION IDEAS (Image to Video):
• Photo comes to life (still to motion)
• Zoom into image, reveal video
• Split screen: image vs video
• Before (image) / After (video in action)

---

PLATFORM OPTIMIZATION:
Instagram Reels: Use trending audio, 7-15s for shares
TikTok: Hook in 1 second, use text overlays
YouTube Shorts: Clear thumbnail frame, subscribe CTA

---

Generated to match your image prompts for: ${subject}
Style consistency: ${style || "Photorealistic"} | Mood: ${mood || "Professional"}`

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
