import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { mood, spirit, type } = body;

    if (!mood) {
      return NextResponse.json({ error: "Mood or occasion is required" }, { status: 400 });
    }

    const { OpenAI } = await import("openai");
    const client = new OpenAI({
      baseURL: "https://api.deepseek.com/v1",
      apiKey: process.env.OPENAI_API_KEY,
    });

    const prompt = `You are an expert mixologist and cocktail historian. Create cocktail recipes or recommendations for the following:

**Mood / Occasion:** ${mood}
**Preferred Spirits:** ${spirit || "Any spirit"}
**Cocktail Type:** ${type || "Any type"}

Please provide 2-3 cocktail options, each including:
1. Cocktail name and brief origin/story
2. Full ingredient list with precise measurements (oz or ml)
3. Step-by-step mixing instructions
4. Glassware recommendation
5. Garnish suggestions
6. Flavor profile description (sweet, sour, bitter, etc.)
7. Difficulty level (beginner / intermediate / advanced)

If the spirit is specified, work with it creatively. Be creative with the occasion.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are an expert mixologist and cocktail historian with deep knowledge of classic and contemporary cocktails, spirits, and bar techniques." },
        { role: "user", content: prompt },
      ],
      temperature: 0.85,
      max_tokens: 2500,
    });

    const result = completion.choices[0]?.message?.content || "No cocktail generated.";

    return NextResponse.json({ result });
  } catch (error: unknown) {
    console.error("Generate error:", error);
    const message = error instanceof Error ? error.message : "Generation failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
