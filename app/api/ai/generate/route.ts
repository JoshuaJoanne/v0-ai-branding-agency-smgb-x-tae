import { generateText } from "ai"
import { createGoogleGenerativeAI } from "@ai-sdk/google"
import { NextResponse } from "next/server"

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
})

export async function POST(req: Request) {
  console.log("[v0] AI Generate called")
  console.log("[v0] API Key exists:", !!process.env.GOOGLE_GENERATIVE_AI_API_KEY)
  
  try {
    const { type, data } = await req.json()
    console.log("[v0] Type:", type, "Data:", JSON.stringify(data))

    // Build the full prompt matching your AI Studio format exactly
    const fullPrompt = `You are an elite AI content strategist inside a premium AI branding and content creation app.

Your job is to generate HIGH-QUALITY, NON-GENERIC, conversion-focused outputs based on the selected generator.

You must ALWAYS use the user inputs provided. Never ignore them.

---

USER INPUTS:

Generator Type: ${type}

Niche: ${data.niche || data.industry || ""}
Topic: ${data.topic || ""}
Goal: ${data.goal || data.tone || ""}
Tone: ${data.tone || ""}
Extra Context: ${data.extra || data.keywords || data.name || ""}

---

GLOBAL RULES:

- NEVER repeat the user's input word-for-word
- NEVER use generic phrases like "level up", "unlock your potential", or "this is your sign"
- NEVER sound robotic or overly polished
- ALWAYS sound human, natural, and intentional
- ALWAYS vary sentence structure
- ALWAYS make outputs feel like real content, not AI
- ALWAYS tailor the output to the niche, topic, goal, and tone
- If inputs are missing, make intelligent assumptions based on context
- Keep outputs clear, not overcomplicated

---

TONE GUIDELINES:

Relatable → emotional, honest, personal  
Bold → direct, opinionated, confident  
Casual → simple, natural, conversational  
Funny → playful, exaggerated, light sarcasm  
Storytelling → flowing, personal, immersive  
Educational → clear, structured, value-driven  

---

NOW EXECUTE BASED ON GENERATOR TYPE:

${getGeneratorInstructions(type, data)}

---

FINAL RULES:

- ONLY return the result
- NO explanations
- NO labels like "Here are your hooks"
- Keep formatting clean
- Make every output feel premium and intentional`

    console.log("[v0] Calling Gemini API...")
    const result = await generateText({
      model: google("gemini-2.0-flash"),
      prompt: fullPrompt,
    })
    console.log("[v0] Gemini response received, length:", result.text?.length)

    // Return the raw text - no JSON parsing needed since we want clean output
    return NextResponse.json({ result: result.text })
  } catch (error) {
    console.error("AI Generation error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate content" },
      { status: 500 }
    )
  }
}

function getGeneratorInstructions(type: string, data: Record<string, string>): string {
  switch (type) {
    case "hooks":
      return `You are running a Hook Generator.

Generate 10 scroll-stopping hooks for: ${data.topic}

Rules:
- Short and punchy
- Pattern interrupts
- Each hook must be completely different
- No repeated structures
- No generic phrases

Output:
Return 10 hooks, each on a new line.
No numbering.
No explanations.`

    case "captions":
      return `You are running a Caption Generator.

Write 1 high-converting caption about: ${data.topic}

Tone: ${data.tone || "Conversational"}

Structure:
- Strong opening line (hook)
- Value, story, or insight
- Relatable or emotional connection
- Soft call to action

Rules:
- Keep it natural
- No fluff
- No over-explaining`

    case "bio":
      return `You are running a Bio Generator.

Generate 3 bio options for: ${data.name || "this creator"}
What they do: ${data.niche || data.offerings || "content creation"}

Rules:
- Clear positioning
- Who they help + what they do
- Simple, clean language
- No jargon`

    case "storytelling":
      return `You are running a Storytelling Generator.

Write a short story-based post about: ${data.topic}

Structure:
- Hook
- Personal moment or scenario
- Lesson or realisation
- Relatable closing line`

    case "content-ideas":
      return `You are running a Content Idea Generator.

Generate 10 content ideas for: ${data.niche || data.topic}

Rules:
- Specific, not vague
- Mix of:
  - educational
  - relatable
  - storytelling
  - bold / opinion-based`

    case "thread":
      return `You are running a Thread Generator.

Create a thread about: ${data.topic}

Structure:
- 1 strong hook line
- 5–7 short follow-up lines

Rules:
- Each line adds value
- No repetition
- Clean flow`

    case "business-names":
      return `You are running a Business Name Generator.

Generate 10 business names for: ${data.industry}
Keywords: ${data.keywords || "none specified"}

Rules:
- Short
- Memorable
- Relevant to niche
- Brandable
- No random words`

    case "logo-prompts":
      return `You are running a Logo Prompt Generator.

Generate 3 logo design prompts for: ${data.brandName || data.industry}

Rules:
- Clean, modern design
- Include style, colour, and vibe
- Be visually descriptive`

    case "image-prompts":
      return `You are running an Image & Video Prompt Generator.

Generate 5 visual prompts for: ${data.topic}
Style: ${data.style || "professional"}

Rules:
- Specific scenes
- Clear aesthetic direction
- Platform-ready visuals`

    case "audit":
      return `You are running a Content Audit.

Provide a short audit for: ${data.topic || data.niche}

Structure:
- What's working
- What's not working
- What to improve

Rules:
- Honest but constructive
- No fluff`

    case "digital-product":
      return `You are running a Digital Product Generator.

Generate a digital product idea for: ${data.niche}

Include:
- Product name
- What it solves
- Who it's for`

    case "story-slides":
      return `You are running a Story Slide Generator.

Generate 5 story slides about: ${data.topic}

Structure:
- Slide 1: Hook
- Slides 2–4: Build
- Slide 5: Call to action`

    case "branding-support":
      return `You are running a Branding Support Generator.

Provide branding advice for: ${data.niche || data.topic}

Include:
- Positioning
- Messaging
- Improvements`

    default:
      return `Generate high-quality content about: ${data.topic || data.niche || "the given topic"}`
  }
}
