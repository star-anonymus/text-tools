"use client";
import { useState } from "react";
import { Copy, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const toTitleCase = (s: string) =>
  s.replace(/\w\S*/g, (t) => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase());

const toSentenceCase = (s: string) =>
  s.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, (c) => c.toUpperCase());

const toCamelCase = (s: string) =>
  s.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase());

const toPascalCase = (s: string) => {
  const camel = toCamelCase(s);
  return camel.charAt(0).toUpperCase() + camel.slice(1);
};

const toSnakeCase = (s: string) =>
  s.toLowerCase().replace(/[\s\-]+/g, "_").replace(/[^a-z0-9_]/g, "");

const toKebabCase = (s: string) =>
  s.toLowerCase().replace(/[\s_]+/g, "-").replace(/[^a-z0-9\-]/g, "");

const toAlternating = (s: string) =>
  s.split("").map((c, i) => i % 2 === 0 ? c.toLowerCase() : c.toUpperCase()).join("");

const conversions = [
  { label: "UPPER CASE",     fn: (s: string) => s.toUpperCase(),   color: "purple" },
  { label: "lower case",     fn: (s: string) => s.toLowerCase(),   color: "violet" },
  { label: "Title Case",     fn: toTitleCase,                      color: "purple" },
  { label: "Sentence case",  fn: toSentenceCase,                   color: "violet" },
  { label: "camelCase",      fn: toCamelCase,                      color: "purple" },
  { label: "PascalCase",     fn: toPascalCase,                     color: "violet" },
  { label: "snake_case",     fn: toSnakeCase,                      color: "purple" },
  { label: "kebab-case",     fn: toKebabCase,                      color: "violet" },
  { label: "aLtErNaTiNg",    fn: toAlternating,                    color: "purple" },
];

export default function CaseConverter() {
  const [input, setInput] = useState("");

  const copyResult = (result: string, label: string) => {
    navigator.clipboard.writeText(result);
    toast.success(`${label} copied!`);
  };

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 px-6 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">Case Converter</h1>
            <p className="text-slate-500">Type your text once — all case variants appear instantly below.</p>
          </div>

          {/* Input */}
          <div className="relative mb-8">
            <textarea
              className="textarea-base min-h-[180px]"
              placeholder="Type or paste your text here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <div className="absolute bottom-4 right-4 flex gap-2">
              <button onClick={() => { setInput(""); toast.success("Cleared!"); }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold btn-purple">
                <Trash2 size={13} /> Clear
              </button>
            </div>
          </div>

          {/* Results */}
          {input && (
            <div className="grid sm:grid-cols-2 gap-4">
              {conversions.map(({ label, fn, color }) => {
                const result = fn(input);
                return (
                  <div key={label} className={`rounded-xl border p-4 ${
                    color === "purple" ? "border-[#6c3fc5]/20 bg-white" : "border-[#9333ea]/20 bg-white"
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        color === "purple"
                          ? "bg-[#6c3fc5]/10 text-[#6c3fc5]"
                          : "bg-[#9333ea]/10 text-[#9333ea]"
                      }`}>{label}</span>
                      <button onClick={() => copyResult(result, label)}
                        className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-700 transition-colors">
                        <Copy size={12} /> Copy
                      </button>
                    </div>
                    <p className="text-slate-700 text-sm break-all leading-relaxed font-mono">{result || "—"}</p>
                  </div>
                );
              })}
            </div>
          )}

          {!input && (
            <div className="rounded-xl border border-dashed border-[#6c3fc5]/25 p-12 text-center text-slate-400">
              Type something above to see all case variants here
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
