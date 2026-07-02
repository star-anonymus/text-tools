import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TextCraftLogo from "@/components/TextCraftLogo";
import { Hash, Type, Copy, FileText, Eraser, Zap, Shield, Globe, Star } from "lucide-react";

const tools = [
  {
    href: "/word-counter",
    icon: Hash,
    color: "purple",
    title: "Word & Character Counter",
    description: "Count words, characters, sentences, paragraphs, and reading time. Paste any text and get instant stats.",
    tags: ["Words", "Characters", "Reading Time"],
    popular: true,
  },
  {
    href: "/case-converter",
    icon: Type,
    color: "violet",
    title: "Case Converter",
    description: "Convert text between UPPER CASE, lower case, Title Case, camelCase, snake_case, and more in one click.",
    tags: ["UPPER", "lower", "Title", "camelCase"],
    popular: true,
  },
  {
    href: "/duplicate-remover",
    icon: Copy,
    color: "purple",
    title: "Duplicate Line Remover",
    description: "Remove duplicate lines from any list or text block. Keep unique lines, sort them, or count duplicates.",
    tags: ["Remove Dupes", "Sort", "Unique"],
    popular: false,
  },
  {
    href: "/lorem-ipsum",
    icon: FileText,
    color: "violet",
    title: "Lorem Ipsum Generator",
    description: "Generate Lorem Ipsum placeholder text — by words, sentences, or paragraphs. One-click copy to clipboard.",
    tags: ["Paragraphs", "Sentences", "Words"],
    popular: true,
  },
  {
    href: "/whitespace-cleaner",
    icon: Eraser,
    color: "purple",
    title: "Whitespace Cleaner",
    description: "Remove extra spaces, trim lines, strip blank lines, and normalise whitespace. Clean messy text instantly.",
    tags: ["Trim", "Strip Spaces", "Normalize"],
    popular: false,
  },
];

const colorMap: Record<string, { card: string; icon: string; badge: string; tag: string; arrow: string }> = {
  purple: {
    card:  "border-[#6c3fc5]/18 hover:border-[#6c3fc5]/50 hover:shadow-[0_12px_36px_rgba(108,63,197,0.12)]",
    icon:  "bg-[#6c3fc5]/10 text-[#6c3fc5]",
    badge: "bg-[#6c3fc5]/10 text-[#6c3fc5] font-semibold",
    tag:   "bg-[#6c3fc5]/08 text-[#6c3fc5] border-[#6c3fc5]/20",
    arrow: "text-[#6c3fc5]",
  },
  violet: {
    card:  "border-[#9333ea]/18 hover:border-[#9333ea]/50 hover:shadow-[0_12px_36px_rgba(147,51,234,0.12)]",
    icon:  "bg-[#9333ea]/10 text-[#9333ea]",
    badge: "bg-[#9333ea]/10 text-[#9333ea] font-semibold",
    tag:   "bg-[#9333ea]/08 text-[#9333ea] border-[#9333ea]/20",
    arrow: "text-[#9333ea]",
  },
};

const features = [
  { icon: Shield, title: "100% Private",  desc: "Text is processed entirely in your browser. Nothing is sent to any server.", color: "violet" },
  { icon: Zap,    title: "Instant",       desc: "Results appear as you type. No loading, no waiting.",                       color: "purple" },
  { icon: Globe,  title: "Free Forever",  desc: "No account, no subscription, no limits. Always free.",                     color: "purple" },
  { icon: Star,   title: "All-in-One",    desc: "Everything a writer, dev, or student needs in one place.",                 color: "violet" },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 px-6">
        <div className="max-w-6xl mx-auto">

          {/* Hero */}
          <div className="text-center mb-20">
            <div className="flex justify-center mb-7">
              <TextCraftLogo size={60} />
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#6c3fc5]/25 bg-[#6c3fc5]/06 text-[#6c3fc5] text-sm font-medium mb-6">
              <Shield size={14} /> 100% Free · No Signup · Works Offline
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight text-slate-900">
              Text Tools for<br />
              <span className="gradient-text">Everyone, Instantly</span>
            </h1>
            <p className="text-slate-500 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
              Count words, convert cases, remove duplicates, generate placeholder text, and clean whitespace — all free, all in your browser.
            </p>
          </div>

          {/* Tools Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
            {tools.map((tool) => {
              const c = colorMap[tool.color];
              const Icon = tool.icon;
              return (
                <a key={tool.href} href={tool.href}
                  className={`group relative rounded-2xl border bg-white p-7 tool-card flex flex-col gap-5 transition-all duration-300 ${c.card}`}>
                  {tool.popular && (
                    <span className={`absolute top-4 right-4 text-xs px-2.5 py-1 rounded-full ${c.badge}`}>Popular</span>
                  )}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${c.icon}`}>
                    <Icon size={22} />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-slate-900 font-bold text-xl mb-2">{tool.title}</h2>
                    <p className="text-slate-500 text-sm leading-relaxed">{tool.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {tool.tags.map((tag) => (
                      <span key={tag} className={`text-xs font-medium px-2.5 py-1 rounded-full border ${c.tag}`}>{tag}</span>
                    ))}
                  </div>
                  <div className={`text-sm font-semibold ${c.arrow} flex items-center gap-1.5 group-hover:gap-2.5 transition-all duration-200`}>
                    Open Tool <span>→</span>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Features */}
          <div className="rounded-2xl border border-[#6c3fc5]/15 bg-[#f1edf9] p-8 mb-12">
            <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">Why TextCraft?</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map(({ icon: Icon, title, desc, color }) => (
                <div key={title} className="text-center">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 ${
                    color === "purple"
                      ? "bg-[#6c3fc5]/12 border border-[#6c3fc5]/20 text-[#6c3fc5]"
                      : "bg-[#9333ea]/12 border border-[#9333ea]/20 text-[#9333ea]"
                  }`}>
                    <Icon size={18} />
                  </div>
                  <h3 className="text-slate-800 font-semibold text-sm mb-1.5">{title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
