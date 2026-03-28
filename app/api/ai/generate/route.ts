import { generateText } from "ai"
import { createGoogleGenerativeAI } from "@ai-sdk/google"
import { NextResponse } from "next/server"

// Use Google Gemini with your API key (free tier)
const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
})

export async function POST(req: Request) {
  try {
    const { type, data } = await req.json()

    let prompt = ""
    let systemPrompt = ""

    switch (type) {
      case "business-names":
        systemPrompt = `You create unique, memorable business names. No generic or overused names.`
        
        const nameFinalPrompt = `
Do NOT repeat the industry name directly.
Make each name completely unique.
No generic suffixes like "Hub", "Pro", "Solutions".
Be creative and memorable.
Names should be easy to say and spell.`

        prompt = `Create 10 business names for: ${data.industry}
Keywords: ${data.keywords || "none"}
Style: ${data.style || "modern"}
Audience: ${data.audience || "general"}

${nameFinalPrompt}

Return ONLY a JSON array: [{"name": "BusinessName", "why": "brief reason it works", "method": "naming technique used"}]`

        break

      case "hooks":
        systemPrompt = `You are a viral content creator who writes scroll-stopping hooks. You write like a real person, not a marketer.`
        
        const hookFinalPrompt = `
Do NOT repeat the input.
Make each hook completely different from the others.
Keep them short and punchy (under 12 words).
Do NOT use generic phrases like "Here's the truth" or "Nobody talks about this".
Write like you're actually talking to someone.
No clickbait - just genuine, interesting hooks.`

        prompt = `Write 10 hooks for a video about: ${data.topic}

Each hook must:
- Be specifically about ${data.topic} (mention it or clearly reference it)
- Sound like something a real person would say
- Make someone curious enough to keep watching
- Be completely different from the other hooks

${hookFinalPrompt}

Return ONLY a JSON array: [{"hook": "your hook here", "style": "Question/Statement/Story/etc"}]`

        break

      case "captions":
        systemPrompt = `You write social media captions that sound human and relatable. No corporate speak.`
        
        const captionFinalPrompt = `
Do NOT repeat the input back.
Make each caption sound different.
Write like a real person, not a brand.
No cliches or overused phrases.
Be specific to the topic.`

        prompt = `Write 3 captions about: ${data.topic}

Tone: ${data.tone || "Conversational"}
Platform: ${data.platform || "Instagram"}

Each caption should:
- Talk specifically about ${data.topic}
- Sound like a real person wrote it
- Be engaging without being salesy
- 50-150 words

${captionFinalPrompt}

Return ONLY a JSON array: [{"caption": "your caption here", "style": "Storytelling/Educational/etc"}]`

        break

      case "bio":
        systemPrompt = `You write social media bios that are memorable and personal. No generic templates.`
        
        const bioFinalPrompt = `
Do NOT repeat their name multiple times.
Make each bio completely different in style.
Keep under 150 characters.
Sound human, not robotic.
Be specific to what they actually do.`

        prompt = `Write 5 Instagram bios for:
Name: ${data.name}
What they do: ${data.niche}
Key thing: ${data.offerings || data.niche}

${bioFinalPrompt}

Return ONLY a JSON array: [{"bio": "your bio here", "style": "Minimal/Bold/Friendly/etc"}]`

        break

      case "content-ideas":
        systemPrompt = `You are a viral content strategist. You generate content ideas that are SPECIFIC to the niche and audience given.
Every idea must be actionable, specific, and directly relevant to the niche provided.`
        prompt = `Generate 10 specific content ideas for a "${data.niche}" creator.

CRITICAL: Every idea MUST be specifically about "${data.niche}" - not generic content tips.

Platform: ${data.platform || "TikTok/Instagram"}
Content format: ${data.format || "short-form video"}
Goals: ${data.goals || "grow audience"}

Each idea should:
- Be specific to ${data.niche} (mention specific topics in that niche)
- Include a ready-to-use hook
- Explain why it would perform well for ${data.niche} audience

Format your response as a JSON array with objects containing: idea, hook, whyItWorks`

        break

      case "thread":
        systemPrompt = `You are a thread expert who creates educational, engaging threads. 
Every thread must be specifically about the exact topic given - well-researched and valuable.`
        prompt = `Create a compelling thread specifically about: "${data.topic}"

CRITICAL: Every post in this thread MUST be about "${data.topic}" - provide real value and insights.

Tone: ${data.tone || "informative and engaging"}
Thread length: ${data.length || "7"} posts

Structure:
1. Hook that makes people want to read about ${data.topic}
2-6. Key insights, tips, or facts about ${data.topic}
7. Conclusion with actionable takeaway about ${data.topic}

Format your response as a JSON array where each element is a single post (string)`

        break

      case "storytelling":
        systemPrompt = `You help people tell their story in a compelling way. Be specific and actionable.`
        
        const storyFinalPrompt = `
Do NOT be generic.
Give specific, actionable advice for their exact topic.
Make it feel personal to them.
No vague platitudes.`

        prompt = `Create a storytelling framework for: ${data.topic}

${storyFinalPrompt}

Return a JSON object with:
- originStory: a specific angle for their origin story
- emotionalBeats: array of 4 key moments to include
- heroJourney: how to frame their content journey
- storyIdeas: array of 3 specific story ideas`

        break

      case "logo-prompts":
        systemPrompt = `You are a design expert who creates detailed AI image generation prompts for logos.
You understand design principles, typography, and what makes logos memorable.`
        prompt = `Create 5 detailed AI image generation prompts for a logo for:

Business/Brand: ${data.brandName || "the brand"}
Industry: ${data.industry}
Style: ${data.style || "modern and professional"}
Key elements to include: ${data.elements || "relevant to industry"}

Each prompt should be detailed enough for Midjourney/DALL-E to create a professional logo.
Include specific colors, typography style, and visual elements.

Format your response as a JSON array with objects containing: prompt, style, description`

        break

      case "image-prompts":
        systemPrompt = `You write detailed AI image prompts. Be specific and visual.`
        
        const imageFinalPrompt = `
Do NOT be vague.
Include specific visual details.
Each prompt should be unique.
Be descriptive about lighting, colors, composition.`

        prompt = `Write 5 AI image prompts for: ${data.topic}
Style: ${data.style || "professional"}
Mood: ${data.mood || "engaging"}

${imageFinalPrompt}

Return ONLY a JSON array: [{"prompt": "detailed prompt here", "style": "Style name"}]`

        break

      default:
        return NextResponse.json({ error: "Invalid generation type" }, { status: 400 })
    }

    const result = await generateText({
      model: google("gemini-2.0-flash"),
      system: systemPrompt,
      prompt: prompt,
    })

    // Parse the JSON from the response
    let parsed
    try {
      // Extract JSON from the response (handle markdown code blocks)
      const text = result.text
      // Try to find array first
      const arrayMatch = text.match(/\[[\s\S]*\]/)
      // Try to find object if no array
      const objectMatch = text.match(/\{[\s\S]*\}/)
      
      if (arrayMatch) {
        parsed = JSON.parse(arrayMatch[0])
      } else if (objectMatch) {
        parsed = JSON.parse(objectMatch[0])
      } else {
        parsed = JSON.parse(text)
      }
    } catch {
      // If parsing fails, return the raw text
      parsed = { raw: result.text }
    }

    return NextResponse.json({ result: parsed })
  } catch (error) {
    console.error("AI Generation error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate content" },
      { status: 500 }
    )
  }
}
