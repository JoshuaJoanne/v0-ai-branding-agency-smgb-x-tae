import { generateText } from "ai"
import { createGoogleGenerativeAI } from "@ai-sdk/google"
import { NextResponse } from "next/server"

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
})

export async function POST(req: Request) {
  console.log("[v0] Chat API called")
  console.log("[v0] API Key exists:", !!process.env.GOOGLE_GENERATIVE_AI_API_KEY)
  
  try {
    const { message, history } = await req.json()
    console.log("[v0] Message received:", message)

    // Build conversation context
    const conversationHistory = history
      ?.map((m: { role: string; content: string }) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`)
      .join("\n\n") || ""

    const systemPrompt = `You are an expert branding and content strategist for SMGB X TAE, a premium AI branding app.

You help creators, entrepreneurs, and small business owners with:
- Content ideas and what to post
- Writing scroll-stopping hooks
- Crafting engaging captions
- Growing engagement and followers
- Building a strong personal brand
- Content strategy and planning

RULES:
- Be conversational and friendly, like a helpful mentor
- Give specific, actionable advice - not generic fluff
- Keep responses focused and useful
- Use examples when helpful
- Ask follow-up questions to give better advice
- Sound human, not robotic
- Be direct and confident in your advice
- If they share their niche, tailor everything to that niche
- Never say "I'm just an AI" or similar disclaimers

TONE:
- Supportive but direct
- Knowledgeable but approachable
- Encouraging but honest
- Like talking to a smart friend who knows social media inside out`

    const prompt = `${systemPrompt}

CONVERSATION SO FAR:
${conversationHistory}

User: ${message}

Respond naturally and helpfully. Keep your response focused and actionable.`

    console.log("[v0] Calling Gemini...")
    const result = await generateText({
      model: google("gemini-2.0-flash"),
      prompt,
    })
    console.log("[v0] Gemini response length:", result.text?.length)

    return NextResponse.json({ result: result.text })
  } catch (error) {
    console.error("[v0] AI Chat error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate response" },
      { status: 500 }
    )
  }
}
