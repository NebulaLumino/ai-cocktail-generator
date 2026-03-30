import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
export async function POST(req: NextRequest) {
  try {
    const { spirit, mood, ingredients } = await req.json();
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
    const prompt = `Generate a creative cocktail recipe with these preferences:\n- Spirit: ${spirit}\n- Flavor mood: ${mood}\n${ingredients ? `- Available ingredients: ${ingredients}` : ""}\n\nInclude:\n1. **Cocktail Name** - Creative and evocative\n2. **Recipe** - Full ingredient list with specific measurements (oz/ml)\n3. **Method** - Mixing technique (shake, stir, build, float, etc.)\n4. **Glassware** - Appropriate glass type and any special preparation\n5. **Garnish** - Exact garnish with placement instructions\n6. **Flavor Balance Explanation** - How sweet/sour/bitter/strong elements balance\n7. **Bartending Tips** - Technique notes, common mistakes, variations\n8. **Food Pairing** - What foods complement this cocktail\n\nUse bartender-standard formatting.`;
    const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 1200, temperature: 0.8 });
    return NextResponse.json({ output: completion.choices[0]?.message?.content || "No recipe generated." });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Generation failed" }, { status: 500 });
  }
}
