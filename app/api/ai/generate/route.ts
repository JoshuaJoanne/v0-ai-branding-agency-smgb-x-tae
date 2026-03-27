import { generateText } from "ai"
import { NextResponse } from "next/server"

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
        systemPrompt = `You are a viral content expert who specializes in creating attention-grabbing hooks for social media videos. 
You understand what makes people stop scrolling and engage with content on TikTok, Instagram Reels, and YouTube Shorts.`
        prompt = `Generate 10 unique, viral-worthy hooks for a ${data.niche} content creator.
Content topic: ${data.topic || "general content"}
Platform: ${data.platform || "TikTok/Instagram"}
Tone: ${data.tone || "engaging and conversational"}

The hooks should:
- Stop the scroll immediately
- Create curiosity or urgency
- Be under 10 words each
- Feel natural when spoken

Format your response as a JSON array with objects containing: hook, style (e.g., "Question", "Bold Claim", "Story Opener", etc.)`

        break

      case "captions":
        systemPrompt = `You are a social media marketing expert who writes engaging captions that drive engagement and conversions.
You understand platform algorithms and what makes people like, comment, and share.`
        prompt = `Generate 5 engaging social media captions for a ${data.niche} brand/creator.
Post topic: ${data.topic}
Platform: ${data.platform || "Instagram"}
Tone: ${data.tone || "professional yet friendly"}
Include CTA: ${data.includeCTA ? "yes" : "optional"}

Each caption should:
- Have an attention-grabbing opening line
- Include relevant context
- End with a call-to-action or question
- Be optimized for the platform

Format your response as a JSON array with objects containing: caption, style (e.g., "Storytelling", "Educational", "Promotional", etc.)`

        break

      case "bio":
        systemPrompt = `You are a personal branding expert who crafts compelling social media bios that convert visitors into followers.
You understand how to communicate value propositions clearly and create intrigue.`
        prompt = `Generate 5 unique social media bio options for:
Name/Brand: ${data.name || "a creator"}
Niche: ${data.niche}
Platform: ${data.platform || "Instagram"}
Key offerings/skills: ${data.offerings || "content creation"}
Personality: ${data.personality || "professional"}

Each bio should:
- Clearly state what they do/offer
- Include a unique value proposition
- Have personality that matches their brand
- Fit within platform character limits

Format your response as a JSON array with objects containing: bio, style (e.g., "Minimal", "Value-focused", "Personality-driven", etc.)`

        break

      case "content-ideas":
        systemPrompt = `You are a content strategist who generates viral-worthy content ideas for social media creators.
You understand trends, audience psychology, and what performs well on different platforms.`
        prompt = `Generate 10 content ideas for a ${data.niche} creator.
Platform: ${data.platform || "TikTok/Instagram"}
Content format: ${data.format || "short-form video"}
Goals: ${data.goals || "grow audience and engagement"}

For each idea, provide:
- The content concept
- A suggested hook to start with
- Why it would perform well

Format your response as a JSON array with objects containing: idea, hook, whyItWorks`

        break

      case "thread":
        systemPrompt = `You are a threads/Twitter expert who creates viral thread content that gets massive engagement.
You understand how to structure threads for maximum readability and shareability.`
        prompt = `Create a compelling thread about: ${data.topic}
Niche: ${data.niche || "general"}
Tone: ${data.tone || "informative and engaging"}
Thread length: ${data.length || "7-10"} posts

The thread should:
- Have a killer opening that hooks readers
- Break down the topic into digestible points
- Include actionable insights or surprising facts
- End with a strong conclusion and CTA

Format your response as a JSON array where each element is a single post in the thread`

        break

      default:
        return NextResponse.json({ error: "Invalid generation type" }, { status: 400 })
    }

    const result = await generateText({
      model: "openai/gpt-4o-mini",
      system: systemPrompt,
      prompt: prompt,
    })

    // Parse the JSON from the response
    let parsed
    try {
      // Extract JSON from the response (handle markdown code blocks)
      const text = result.text
      const jsonMatch = text.match(/\[[\s\S]*\]/)
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0])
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
