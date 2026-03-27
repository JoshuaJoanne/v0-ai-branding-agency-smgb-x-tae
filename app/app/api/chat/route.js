import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
  const { businessType, goal, style } = await req.json();

  const prompt = `
You are an expert AI branding strategist.

Create a tailored branding strategy based on:

Business Type: ${businessType}
Goal: ${goal}
Style: ${style}

Make the response clear, high-quality, and professional.
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4.1",
    messages: [{ role: "user", content: prompt }],
  });

  return Response.json({
    reply: response.choices[0].message.content,
  });
}