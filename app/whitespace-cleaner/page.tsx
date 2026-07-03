"use client";
import { useState, useMemo } from "react";
import { Copy, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ops = [
  { id: "trimLines",       label: "Trim line whitespace",     desc: "Remove leading/trailing spaces from each line" },
  { id: "collapseSpaces",  label: "Collapse extra spaces",    desc: "Replace multiple spaces with a single space" },
  { id: "stripBlankLines", label: "Remove blank lines",       desc: "Delete empty lines from the text" },
  { id: "stripAllNewlines",label: "Remove all line breaks",   desc: "Join everything into a single paragraph" },
  { id: "replaceTabs",     label: "Replace tabs with spaces", desc: "Convert tab characters to 4 spaces" },
  { id: "removeNonPrint",  label: "Remove non-printable",     desc: "Strip invisible / control characters" },
];

function clean(text: string, enabled: Set<string>): string {
  let out = text;
  if (enabled.has("replaceTabs"))     out = out.replace(/\t/g, "    ");
  if (enabled.has("removeNonPrint"))  out = out.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, "");
  if (enabled.has("trimLines"))       out = out.split("\n").map((l) => l.trim()).join("\n");
  if (enabled.has("collapseSpaces"))  out = out.replace(/ {2,}/g, " ");
  if (enabled.has("stripBlankLines")) out = out.replace(/\n{2,}/g, "\n").trim();
  if (enabled.has("stripAllNewlines"))out = out.replace(/\n/g, " ").replace(/ {2,}/g, " ").trim();
  return out;
}

export default function WhitespaceCleaner() {
  const [input, setInput]   = useState("");
  const [enabled, setEnabled] = useState<Set<string>>(new Set(["trimLines", "collapseSpaces"]));

  const toggle = (id: string) => {
    setEnabled((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const output = useMemo(() => clean(input, enabled), [input, enabled]);

  const copy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  const saved = input.length - output.length;

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 px-6 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">Whitespace Cleaner</h1>
            <p className="text-slate-500">Remove unwanted spaces, tabs, and blank lines from any text instantly.</p>
          </div>

          {/* Options */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
            {ops.map(({ id, label, desc }) => (
              <button key={id} onClick={() => toggle(id)}
                className={`text-left p-4 rounded-xl border transition-all ${
                  enabled.has(id)
                    ? "border-[#1e5f74] bg-[#1e5f74]/08 text-[#1e5f74]"
                    : "border-slate-200 bg-white text-slate-600 hover:border-[#1e5f74]/30"
                }`}>
                <div className="flex items-start gap-3">
                  <span className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                    enabled.has(id) ? "border-[#1e5f74] bg-[#1e5f74]" : "border-slate-300"
                  }`}>
                    {enabled.has(id) && <span className="text-white text-[11px] font-bold">✓</span>}
                  </span>
                  <div>
                    <div className="text-sm font-semibold">{label}</div>
                    <div className="text-xs opacity-70 mt-0.5">{desc}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Stats */}
          {input && (
            <div className="flex flex-wrap gap-3 mb-5">
              <span className="stat-badge">{input.length} chars in</span>
              <span className="stat-badge">{output.length} chars out</span>
              {saved > 0 && (
                <span className="stat-badge" style={{ background: "rgba(34,197,94,0.08)", color: "#16a34a", borderColor: "rgba(34,197,94,0.2)" }}>
                  −{saved} chars saved
                </span>
              )}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-5">
            {/* Input */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-semibold text-slate-700">Input</label>
                <button onClick={() => { setInput(""); toast.success("Cleared!"); }}
                  className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-700">
                  <Trash2 size={12} /> Clear
                </button>
              </div>
              <textarea
                className="textarea-base min-h-[340px]"
                placeholder="Paste your messy text here..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
            </div>

            {/* Output */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-semibold text-slate-700">Cleaned Output</label>
                <button onClick={copy}
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#1e5f74] hover:text-[#1a5266]">
                  <Copy size={13} /> Copy
                </button>
              </div>
              <textarea
                readOnly
                className="textarea-base min-h-[340px] bg-[#f8f6ff] text-slate-700"
                value={output}
                placeholder="Cleaned text will appear here..."
              />
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <button onClick={copy}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold btn-purple">
              <Copy size={15} /> Copy Cleaned Text
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
