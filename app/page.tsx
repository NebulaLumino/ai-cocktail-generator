"use client";
import { useState } from "react";
const SPIRITS = ["Any","Whiskey/Bourbon","Gin","Vodka","Tequila/Mezcal","Rum","Brandy/Cognac","Liqueurs","Non-Alcoholic"];
const MOODS = ["Refreshing & Light","Dark & Complex","Sweet & Fruity","Citrusy & Bright","Herbal & Aromatic","Smoky & Bold","Creamy & Rich","Tropical"];
export default function CocktailGeneratorPage() {
  const [spirit, setSpirit] = useState("Any");
  const [mood, setMood] = useState("Refreshing & Light");
  const [ingredients, setIngredients] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleGenerate = async () => {
    setLoading(true); setError(""); setOutput("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ spirit, mood, ingredients }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOutput(data.output);
    } catch (err: any) { setError(err.message); } finally { setLoading(false); }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3" style={{ color: "hsl(105, 70%, 40%)" }}>AI Cocktail Recipe Generator & Bartending Guide</h1>
          <p className="text-gray-400 text-lg">Get cocktail recipes with technique notes, glassware, garnishes, and flavor balance explanations</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Spirit Preference</label>
              <select value={spirit} onChange={(e) => setSpirit(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-500">
                {SPIRITS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Flavor Mood</label>
              <select value={mood} onChange={(e) => setMood(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-500">
                {MOODS.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Available Ingredients (optional)</label>
              <textarea value={ingredients} onChange={(e) => setIngredients(e.target.value)} placeholder="e.g. whiskey, honey, lemon, bitters, thyme..." rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-500 resize-none" />
            </div>
            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-50" style={{ backgroundColor: "hsl(105, 70%, 40%)" }}>{loading ? "Mixing..." : "Generate Cocktail Recipe"}</button>
            {error && <p className="text-red-400 text-sm">{error}</p>}
          </div>
          <div className="lg:col-span-2">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 min-h-[500px]">
              <h2 className="text-lg font-semibold text-gray-300 mb-4">Cocktail Recipe</h2>
              {output ? <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: output.replace(/\n/g, "<br>") }} /> : <p className="text-gray-600 italic">Your cocktail recipe will appear here...</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
