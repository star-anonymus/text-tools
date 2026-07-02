"use client";
import { useState, useMemo } from "react";
import { Copy, Trash2, ArrowDownUp } from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function DuplicateRemover() {
  const [input, setInput]         = useState("");
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [sort, setSort]           = useState(false);
  const [trim, setTrim]           = useState(true);

  const result = useMemo(() => {
    const lines = input.split("\n");
    const seen = new Set<string>();
    const unique: string[] = [];
    let removed = 0;

    for (const raw of lines) {
      const line = trim ? raw.trim() : raw;
      const key  = caseSensitive ? line : line.toLowerCase();
      if (seen.has(key)) {
        removed++;
      } else {
        seen.add(key);
        unique.push(line);
      }
    }

    const output = sort
      ? [...unique].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: caseSensitive ? "variant" : "base" }))
      : unique;

    return { lines: output, removed, total: lines.length };
  }, [input, caseSensitive, sort, trim]);

  const outputText = result.lines.join("\n");

  const copy = () => {
    navigator.clipboard.writeText(outputText);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 px-6 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">Duplicate Line Remover</h1>
            <p className="text-slate-500">Paste a list or block of text. Duplicates are removed automatically.</p>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-3 mb-5">
            <span className="stat-badge">{result.total} total lines</span>
            <span className="stat-badge">{result.lines.length} unique</span>
            <span className="stat-badge" style={{ background: "rgba(239,68,68,0.08)", color: "#dc2626", borderColor: "rgba(239,68,68,0.2)" }}>
              {result.removed} removed
            </span>
          </div>

          {/* Options */}
          <div className="flex flex-wrap gap-4 mb-5">
            {([
              { label: "Case sensitive", state: caseSensitive, toggle: () => setCaseSensitive(!caseSensitive) },
              { label: "Sort A–Z",       state: sort,          toggle: () => setSort(!sort) },
              { label: "Trim whitespace",state: trim,          toggle: () => setTrim(!trim) },
            ] as const).map(({ label, state, toggle }) => (
              <button key={label} onClick={toggle}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                  state
                    ? "border-[#6c3fc5] bg-[#6c3fc5]/10 text-[#6c3fc5]"
                    : "border-slate-200 bg-white text-slate-500 hover:border-[#6c3fc5]/40"
                }`}>
                <span className={`w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 ${
                  state ? "border-[#6c3fc5] bg-[#6c3fc5]" : "border-slate-300"
                }`}>
                  {state && <span className="text-white text-[10px] font-bold">✓</span>}
                </span>
                {label}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {/* Input */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-semibold text-slate-700">Input</label>
                <button onClick={() => { setInput(""); toast.success("Cleared!"); }}
                  className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-700 transition-colors">
                  <Trash2 size={12} /> Clear
                </button>
              </div>
              <textarea
                className="textarea-base min-h-[360px]"
                placeholder={"apple\nbanana\napple\norange\nbanana"}
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
            </div>

            {/* Output */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-semibold text-slate-700">Output</label>
                <button onClick={copy}
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#6c3fc5] hover:text-[#7c4fd5] transition-colors">
                  <Copy size={13} /> Copy result
                </button>
              </div>
              <textarea
                readOnly
                className="textarea-base min-h-[360px] bg-[#f8f6ff] text-slate-700"
                value={outputText}
                placeholder="Output will appear here..."
              />
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <button onClick={copy}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold btn-purple">
              <Copy size={15} /> Copy Output
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
