import { generateText } from "ai"
import { createGoogleGenerativeAI } from "@ai-sdk/google"
import { NextResponse } from "next/server"

// Use Google Gemini directly with your free Google AI Studio API key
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
        systemPrompt = `You are a creative branding expert who generates unique, memorable business names. 
You understand branding, marketing, and what makes names stick. 
Generate names that are easy to pronounce, memorable, and relevant to the industry.`
        prompt = `Generate 10 unique business name ideas for a ${data.industry} business.
Keywords to incorporate: ${data.keywords || "none specified"}
Brand style: ${data.style || "modern and professional"}
Target audience: ${data.audience || "general"}

For each name, provide:
1. The business name
2. A brief explanation of why it works (1-2 sentences)
3. The naming method used (e.g., Compound, Portmanteau, Metaphorical, etc.)

Format your response as a JSON array with objects containing: name, why, method`

        break

      case "hooks":
        systemPrompt = `You are a viral content strategist who has studied thousands of high-performing social media videos.
You create hooks that are DIRECTLY relevant to the specific topic given - not generic templates.
Every hook MUST specifically mention or directly relate to the exact topic/subject provided.
You understand psychology, curiosity gaps, and what makes people stop scrolling.`
        prompt = `Generate 10 unique, viral-worthy hooks about this SPECIFIC topic: "${data.topic}"

CRITICAL RULES:
1. Every single hook MUST be specifically about "${data.topic}" - NOT generic hooks
2. Each hook should directly mention or clearly relate to "${data.topic}"
3. Do NOT use generic templates - make each hook unique to this exact topic
4. The viewer should immediately know this video is about "${data.topic}"

Platform: ${data.platform || "TikTok/Instagram"}
Goal: ${data.tone || "engagement"}

Hook styles to include:
- Direct statement about ${data.topic}
- Question specifically about ${data.topic}
- Controversial take on ${data.topic}
- Personal story opener about ${data.topic}
- "Most people don't know this about ${data.topic}..."
- Numbered list about ${data.topic}

Each hook should:
- Be 5-15 words
- Create immediate curiosity about ${data.topic} specifically
- Sound natural when spoken aloud
- Make the viewer NEED to watch the rest

Format your response as a JSON array with objects containing: hook, style`

        break

      case "captions":
        systemPrompt = `You are an expert social media copywriter. You write captions that are SPECIFICALLY about the topic given.
Every caption MUST directly address and be about the exact topic provided. No generic templates.`
        prompt = `Write 3 engaging social media captions specifically about: "${data.topic}"

CRITICAL: Each caption MUST be specifically about "${data.topic}" - mention it directly or clearly relate to it.

Tone: ${data.tone || "Conversational"}
Platform: ${data.platform || "Instagram"}

Each caption should:
- Open with an attention-grabbing line about "${data.topic}"
- Provide value or insight specifically about "${data.topic}"
- Feel authentic and conversational
- Be 50-150 words

Format your response as a JSON array with objects containing: caption, style`

        break

      case "bio":
        systemPrompt = `You are a personal branding expert. You write bios that perfectly capture someone's unique identity and value.
Every bio MUST be tailored to the exact person/role described - no generic templates.`
        prompt = `Create 5 unique social media bio options for this person:

Name: ${data.name}
Role/What they do: ${data.niche}
Platform: ${data.platform || "Instagram"}
Key achievement or offering: ${data.offerings || data.niche}

CRITICAL: Each bio must specifically reflect "${data.name}" as a "${data.niche}"

Each bio should:
- Clearly communicate what ${data.name} does (${data.niche})
- Be unique and memorable
- Fit within 150 characters for Instagram
- Sound like a real person, not a template

Format your response as a JSON array with objects containing: bio, style`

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
        systemPrompt = `You are a storytelling expert who helps creators craft compelling narratives for their brand.
You understand story structure, emotional hooks, and how to connect with audiences.`
        prompt = `Create a storytelling framework for: "${data.topic}"

Niche/Brand: ${data.niche || "personal brand"}
Purpose: ${data.purpose || "connect with audience"}

Provide:
1. A compelling origin story angle
2. Key emotional beats to hit
3. A hero's journey framework for their content
4. 3 specific story ideas they can share

Format your response as a JSON object with: originStory, emotionalBeats (array), heroJourney, storyIdeas (array)`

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
        systemPrompt = `You are an AI art prompt expert. You create detailed, specific prompts that generate stunning images.`
        prompt = `Create 5 detailed AI image generation prompts for: "${data.topic}"

Style: ${data.style || "professional, high-quality"}
Purpose: ${data.purpose || "social media content"}
Mood: ${data.mood || "engaging and eye-catching"}

Each prompt should be 50-100 words with specific details about:
- Composition and framing
- Lighting and colors
- Style references
- Key visual elements

Format your response as a JSON array with objects containing: prompt, style`

        break

      default:
        return NextResponse.json({ error: "Invalid generation type" }, { status: 400 })
    }

    const result = await generateText({
      model: google("gemini-2.5-flash-preview-04-17"),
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
