"use client";
import { useState, useMemo } from "react";
import { Copy, Trash2, Hash, Clock, AlignLeft, BookOpen } from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function WordCounter() {
  const [text, setText] = useState("");

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed === "" ? 0 : trimmed.split(/\s+/).length;
    const chars = text.length;
    const charsNoSpace = text.replace(/\s/g, "").length;
    const sentences = trimmed === "" ? 0 : trimmed.split(/[.!?]+/).filter(Boolean).length;
    const paragraphs = trimmed === "" ? 0 : text.split(/\n\s*\n/).filter((p) => p.trim()).length || (trimmed ? 1 : 0);
    const readingTime = Math.max(1, Math.ceil(words / 200));
    return { words, chars, charsNoSpace, sentences, paragraphs, readingTime };
  }, [text]);

  const copy = () => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  const clear = () => {
    setText("");
    toast.success("Cleared!");
  };

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 px-6 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">Word & Character Counter</h1>
            <p className="text-slate-500">Paste or type your text below — stats update instantly.</p>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
            {[
              { icon: Hash,      label: "Words",          value: stats.words,        color: "purple" },
              { icon: AlignLeft, label: "Characters",     value: stats.chars,        color: "violet" },
              { icon: AlignLeft, label: "No Spaces",      value: stats.charsNoSpace, color: "purple" },
              { icon: BookOpen,  label: "Sentences",      value: stats.sentences,    color: "violet" },
              { icon: AlignLeft, label: "Paragraphs",     value: stats.paragraphs,   color: "purple" },
              { icon: Clock,     label: "Min Read",        value: stats.readingTime,  color: "violet" },
            ].map(({ icon: Icon, label, value, color }) => (
              <div key={label} className={`rounded-xl border p-4 text-center ${
                color === "purple"
                  ? "border-[#6c3fc5]/20 bg-[#6c3fc5]/05"
                  : "border-[#9333ea]/20 bg-[#9333ea]/05"
              }`}>
                <Icon size={16} className={`mx-auto mb-1 ${color === "purple" ? "text-[#6c3fc5]" : "text-[#9333ea]"}`} />
                <div className={`text-2xl font-bold ${color === "purple" ? "text-[#6c3fc5]" : "text-[#9333ea]"}`}>{value}</div>
                <div className="text-xs text-slate-500 mt-0.5">{label}</div>
              </div>
            ))}
          </div>

          {/* Textarea */}
          <div className="relative">
            <textarea
              className="textarea-base min-h-[340px]"
              placeholder="Paste or type your text here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <div className="absolute bottom-4 right-4 flex gap-2">
              <button onClick={copy} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold btn-outline">
                <Copy size={13} /> Copy
              </button>
              <button onClick={clear} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold btn-purple">
                <Trash2 size={13} /> Clear
              </button>
            </div>
          </div>

          {/* Keyword density */}
          {stats.words > 0 && (
            <div className="mt-6 rounded-xl border border-[#6c3fc5]/15 bg-white p-5">
              <h2 className="font-semibold text-slate-800 mb-3 text-sm">Top Keywords</h2>
              <div className="flex flex-wrap gap-2">
                {Object.entries(
                  text.toLowerCase().replace(/[^a-z\s]/g, "").split(/\s+/)
                    .filter((w) => w.length > 3)
                    .reduce((acc: Record<string, number>, w) => { acc[w] = (acc[w] || 0) + 1; return acc; }, {})
                )
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 15)
                  .map(([word, count]) => (
                    <span key={word} className="stat-badge">
                      {word} <span className="opacity-60">×{count}</span>
                    </span>
                  ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
