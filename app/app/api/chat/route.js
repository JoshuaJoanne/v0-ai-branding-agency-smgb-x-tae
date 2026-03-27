import OpenAI from "openai";

let openai;

function getOpenAI() {
  if (!openai) {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return openai;
}

export async function POST(req) {
  const { businessType, goal, style, input } = await req.json();

  const prompt = `
You are an expert AI content creator.

Create highly specific content based on:

Tool: ${businessType}
Topic: ${input}
Style: ${style}

IMPORTANT:
- The content MUST be about the topic
- Do NOT be generic
- Mention the topic clearly
- Adapt to the tool (hooks, captions, bio, etc.)

Return only the final result.
`;

  const response = await getOpenAI().chat.completions.create({
    model: "gpt-4.1",
    messages: [{ role: "user", content: prompt }],
  });

  return Response.json({
    reply: response.choices[0].message.content,
  });
}