"use client";
import { useState } from "react";
import { Copy, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const WORDS = [
  "lorem","ipsum","dolor","sit","amet","consectetur","adipiscing","elit","sed","do","eiusmod","tempor",
  "incididunt","ut","labore","et","dolore","magna","aliqua","enim","ad","minim","veniam","quis","nostrud",
  "exercitation","ullamco","laboris","nisi","aliquip","ex","ea","commodo","consequat","duis","aute","irure",
  "reprehenderit","voluptate","velit","esse","cillum","fugiat","nulla","pariatur","excepteur","sint","occaecat",
  "cupidatat","non","proident","sunt","culpa","qui","officia","deserunt","mollit","anim","id","est","laborum",
  "pellentesque","habitant","morbi","tristique","senectus","netus","malesuada","fames","turpis","egestas",
  "volutpat","lacus","laoreet","pellentesque","cras","ultricies","ligula","faucibus","vitae","ultricies",
  "mauris","pharetra","et","ultrices","neque","ornare","aenean","euismod","elementum","nisi","quis","eleifend",
];

function rnd<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }

function sentence(wordCount = 8 + Math.floor(Math.random() * 8)): string {
  const words = Array.from({ length: wordCount }, () => rnd(WORDS));
  words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
  return words.join(" ") + ".";
}

function paragraph(sentenceCount = 3 + Math.floor(Math.random() * 3)): string {
  return Array.from({ length: sentenceCount }, () => sentence()).join(" ");
}

function generate(type: "words" | "sentences" | "paragraphs", count: number): string {
  if (type === "words") {
    const words = Array.from({ length: count }, () => rnd(WORDS));
    words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
    return words.join(" ") + ".";
  }
  if (type === "sentences") {
    return Array.from({ length: count }, () => sentence()).join(" ");
  }
  return Array.from({ length: count }, () => paragraph()).join("\n\n");
}

export default function LoremIpsum() {
  const [type, setType]     = useState<"words" | "sentences" | "paragraphs">("paragraphs");
  const [count, setCount]   = useState(3);
  const [output, setOutput] = useState(() => generate("paragraphs", 3));

  const regen = () => {
    setOutput(generate(type, count));
  };

  const copy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 px-6 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">Lorem Ipsum Generator</h1>
            <p className="text-slate-500">Generate placeholder text by words, sentences, or paragraphs.</p>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-4 mb-6 p-4 rounded-xl border border-[#1e5f74]/15 bg-[#f8f6ff]">
            <div className="flex items-center gap-2">
              <label className="text-sm font-semibold text-slate-700">Generate</label>
              <input
                type="number"
                min={1} max={100}
                value={count}
                onChange={(e) => setCount(Math.max(1, Math.min(100, Number(e.target.value))))}
                className="w-20 border border-[#1e5f74]/25 rounded-lg px-3 py-1.5 text-sm text-slate-800 outline-none focus:border-[#1e5f74] focus:ring-2 focus:ring-[#1e5f74]/10 bg-white"
              />
            </div>

            <div className="flex gap-2">
              {(["words", "sentences", "paragraphs"] as const).map((t) => (
                <button key={t} onClick={() => setType(t)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize border transition-all ${
                    type === t
                      ? "border-[#1e5f74] bg-[#1e5f74] text-white"
                      : "border-slate-200 bg-white text-slate-600 hover:border-[#1e5f74]/40"
                  }`}>
                  {t}
                </button>
              ))}
            </div>

            <div className="flex gap-2 ml-auto">
              <button onClick={regen}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold btn-outline">
                <RefreshCw size={14} /> Generate
              </button>
              <button onClick={copy}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold btn-purple">
                <Copy size={14} /> Copy
              </button>
            </div>
          </div>

          {/* Output */}
          <div className="relative">
            <textarea
              readOnly
              className="textarea-base min-h-[420px] bg-white text-slate-700 leading-7"
              value={output}
            />
            <button onClick={copy}
              className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold btn-purple">
              <Copy size={13} /> Copy All
            </button>
          </div>

          <p className="text-xs text-slate-400 mt-3 text-right">
            {output.trim().split(/\s+/).length} words · {output.length} characters
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
