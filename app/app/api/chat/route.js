import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
  const { businessType, goal, style } = await req.json();

const topic = req.body.input;
  const prompt = `
You are an expert AI content creator.

Create highly specific content based on:

Tool: ${businessType}
Topic: ${topic}
Style: ${style}

IMPORTANT:
- The content MUST be about the topic
- Do NOT be generic
- Mention the topic clearly
- Adapt to the tool (hooks, captions, bio, etc.)

Return only the final result.
`;
  const response = await openai.chat.completions.create({
    model: "gpt-4.1",
    messages: [{ role: "user", content: prompt }],
  });

  return Response.json({
    reply: response.choices[0].message.content,
  });
}