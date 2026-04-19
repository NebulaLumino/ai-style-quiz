"use client";
import React, { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";

interface FormData { [key: string]: string; }

export default function Home() {
  const [form, setForm] = useState<FormData>({});
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const appTitle = "AI Style Quiz";
  const accent = "from-purple-500 via-fuchsia-500 to-pink-500";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const filled = `Determine style archetype. Lifestyle: {q1}, Comfort: {q2}, Inspiration: {q3}, Color: {q4}, Investment: {q5}. Name the archetype, describe its characteristics, list signature pieces, suggest 3 mood board references, and provide a starter wardrobe checklist.`.replace(/\{\{(q1|q2|q3|q4|q5)\}\}/g, (_, k) => form[k] || "");
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: filled, ...form })
      });
      const data = await res.json();
      setResult(data.result || "No result generated.");
    } catch { setResult("Error generating result."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className={`text-center mb-10 bg-gradient-to-r ${accent} bg-clip-text text-transparent`}>
          <h1 className="text-4xl font-bold mb-2">{appTitle}</h1>
          <p className="text-gray-400">AI-powered fashion assistant</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 mb-8">
          <div key="q1">
            <label className="block text-sm font-medium text-gray-300 mb-1">Lifestyle</label>
            <input type="text" value={form["q1"] || ""} onChange={e => setForm({...form, "q1": e.target.value})}
              placeholder="e.g. creative, corporate, active outdoors" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="q2">
            <label className="block text-sm font-medium text-gray-300 mb-1">Comfort vs Style</label>
            <input type="text" value={form["q2"] || ""} onChange={e => setForm({...form, "q2": e.target.value})}
              placeholder="e.g. comfort first, balanced, style first" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="q3">
            <label className="block text-sm font-medium text-gray-300 mb-1">Inspiration</label>
            <input type="text" value={form["q3"] || ""} onChange={e => setForm({...form, "q3": e.target.value})}
              placeholder="e.g. old Hollywood, Scandinavian minimalism" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="q4">
            <label className="block text-sm font-medium text-gray-300 mb-1">Color Preference</label>
            <input type="text" value={form["q4"] || ""} onChange={e => setForm({...form, "q4": e.target.value})}
              placeholder="e.g. neutrals, jewel tones, pastels" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="q5">
            <label className="block text-sm font-medium text-gray-300 mb-1">Investment Priority</label>
            <input type="text" value={form["q5"] || ""} onChange={e => setForm({...form, "q5": e.target.value})}
              placeholder="e.g. timeless pieces, trendy updates" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <button type="submit" disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 bg-gradient-to-r ${accent} text-white hover:opacity-90 disabled:opacity-50 transition`}>
            {loading ? <><Loader2 className="animate-spin w-5 h-5"/>Generating...</> : <><Sparkles className="w-5 h-5"/>Generate</>}
          </button>
        </form>
        {result && (
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-3 text-pink-400">Result</h3>
            <div className="prose prose-invert prose-pink max-w-none whitespace-pre-wrap text-gray-300">{result}</div>
          </div>
        )}
      </div>
    </div>
  );
}
