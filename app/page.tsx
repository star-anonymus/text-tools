import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";
import Link from "next/link";
import {
  Hash,
  Type,
  Copy,
  FileText,
  Eraser,
  Zap,
  Shield,
  Globe,
  ArrowRight,
  Check,
  BookOpen,
  Code2,
  PenTool,
  Star,
  Sparkles,
} from "lucide-react";

const tools = [
  {
    href: "/word-counter",
    Icon: Hash,
    color: "purple",
    title: "Word & Character Counter",
    desc: "Count words, characters, sentences, paragraphs, and reading time instantly.",
    tags: ["Words", "Characters", "Reading Time"],
    popular: true,
  },
  {
    href: "/case-converter",
    Icon: Type,
    color: "violet",
    title: "Case Converter",
    desc: "Convert text between 9 formats: UPPER, lower, Title Case, camelCase, snake_case and more.",
    tags: ["UPPER", "lower", "Title", "camelCase"],
    popular: true,
  },
  {
    href: "/duplicate-remover",
    Icon: Copy,
    color: "purple",
    title: "Duplicate Line Remover",
    desc: "Remove duplicate lines from any list or text. Keep uniques, sort, or count duplicates.",
    tags: ["Remove Dupes", "Sort", "Unique"],
    popular: false,
  },
  {
    href: "/lorem-ipsum",
    Icon: FileText,
    color: "violet",
    title: "Lorem Ipsum Generator",
    desc: "Generate placeholder text by words, sentences, or paragraphs with one-click copy.",
    tags: ["Paragraphs", "Sentences", "Words"],
    popular: true,
  },
  {
    href: "/whitespace-cleaner",
    Icon: Eraser,
    color: "purple",
    title: "Whitespace Cleaner",
    desc: "Remove extra spaces, trim lines, strip blank lines, normalize whitespace instantly.",
    tags: ["Trim", "Strip Spaces", "Normalize"],
    popular: false,
  },
];

const faqItems = [
  {
    q: "Is TextCraft free to use?",
    a: "Yes, completely free. All 5 tools are free with no usage limits, no watermarks, and no sign-up required.",
  },
  {
    q: "Does TextCraft store my text?",
    a: "No. Your text is processed entirely in your browser and never sent to any server. We have no database of user content.",
  },
  {
    q: "How accurate is the word counter?",
    a: "Our word counter splits text by whitespace, matching the method used by Microsoft Word and Google Docs. It counts words, characters (with and without spaces), sentences, and paragraphs.",
  },
  {
    q: "What cases does the Case Converter support?",
    a: "Nine formats: UPPER CASE, lower case, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, and aLtErNaTiNg case.",
  },
  {
    q: "Can I use TextCraft offline?",
    a: "Yes. Once the page has loaded, all tools work without an internet connection because processing happens entirely in your browser.",
  },
  {
    q: "What is Lorem Ipsum used for?",
    a: "Lorem Ipsum is standard placeholder text used by designers, developers, and publishers when laying out a page before real content is available. It prevents readers from being distracted by readable content during design reviews.",
  },
];

function colorClasses(color: string) {
  if (color === "violet") {
    return {
      border: "border-[#5ca834]/18 hover:border-[#5ca834]/50",
      iconBg: "bg-[#5ca834]/10 text-[#5ca834]",
      badge: "bg-[#5ca834]/10 text-[#5ca834] font-semibold",
      tag: "bg-[#5ca834]/08 text-[#5ca834] border border-[#5ca834]/20",
      arrow: "text-[#5ca834]",
      accent: "from-[#5ca834] to-[#1e5f74]",
    };
  }
  return {
    border: "border-[#1e5f74]/18 hover:border-[#1e5f74]/50",
    iconBg: "bg-[#1e5f74]/10 text-[#1e5f74]",
    badge: "bg-[#1e5f74]/10 text-[#1e5f74] font-semibold",
    tag: "bg-[#1e5f74]/08 text-[#1e5f74] border border-[#1e5f74]/20",
    arrow: "text-[#1e5f74]",
    accent: "from-[#1e5f74] to-[#5ca834]",
  };
}

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* ── SECTION 1: HERO ── */}
      <section className="relative overflow-hidden bg-white pt-32 pb-24 px-6">
        {/* Dot grid */}
        <div className="hero-pattern absolute inset-0 z-0 pointer-events-none" />
        {/* Orb top-right */}
        <div className="pointer-events-none absolute -top-32 -right-20 w-[480px] h-[480px] rounded-full bg-[#1e5f74]/10 blur-[110px]" />
        {/* Orb bottom-left */}
        <div className="pointer-events-none absolute bottom-0 -left-20 w-[280px] h-[280px] bg-[#5ca834]/08 blur-[90px]" />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#1e5f74]/20 shadow-sm text-[#1e5f74] text-xs font-bold mb-6">
            ✦ 5 Free Tools · No Signup · Works Offline
          </div>

          {/* Headline */}
          <h1 className="text-6xl sm:text-7xl font-black tracking-tight leading-[1.08] mb-6 text-slate-900">
            Text Tools for<br />
            <span className="gradient-text">Everyone.</span>
          </h1>

          {/* Subheading */}
          <p className="text-slate-500 text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            Count words, convert cases, remove duplicates, generate placeholder text, and clean whitespace — all free, all instant, all in your browser.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="#tools"
              className="btn-purple px-8 py-4 rounded-2xl text-base font-bold shadow-lg shadow-[#1e5f74]/25 hover:shadow-xl transition-all inline-flex items-center gap-2"
            >
              Explore Tools <ArrowRight size={18} />
            </Link>
            <Link
              href="#how-it-works"
              className="border border-slate-200 text-slate-600 hover:border-[#1e5f74]/40 hover:text-[#1e5f74] px-8 py-4 rounded-2xl text-base font-semibold bg-white transition-all inline-flex items-center gap-2"
            >
              See How It Works
            </Link>
          </div>

          {/* Trust strip */}
          <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {["5 Text Tools", "No Data Collected", "100% Free Forever", "Works Offline"].map((item) => (
              <span key={item} className="flex items-center gap-2 text-sm text-slate-500">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5ca834] inline-block" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 2: STATS ── */}
      <section className="bg-[#eaf6f4] border-y border-[#1e5f74]/12 py-10 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#1e5f74]/12">
          {[
            { icon: <Sparkles size={20} />, num: "5", label: "Text Tools" },
            { icon: <Shield size={20} />, num: "0", label: "Data Collected" },
            { icon: <Star size={20} />, num: "∞", label: "Free Forever" },
            { icon: <Zap size={20} />, num: "<1s", label: "Instant Results" },
          ].map(({ icon, num, label }) => (
            <div key={label} className="flex flex-col items-center gap-1 py-4 px-6 text-center">
              <span className="text-[#1e5f74] mb-1">{icon}</span>
              <span className="text-4xl font-black text-[#1e5f74]">{num}</span>
              <span className="text-sm text-slate-500">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 3: TOOLS GRID ── */}
      <section id="tools" className="bg-white py-24 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-[#1e5f74] bg-[#1e5f74]/08 px-4 py-1.5 rounded-full uppercase tracking-widest mb-4 inline-block">
              All Tools
            </span>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Five Tools. Zero Friction.</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Every tool you need to work with text, all in one place. No signup, no limits, no nonsense.
            </p>
          </div>

          {/* Tools grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map(({ href, Icon, color, title, desc, tags, popular }) => {
              const c = colorClasses(color);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`tool-card relative group border-2 ${c.border} rounded-2xl p-6 bg-white overflow-hidden flex flex-col`}
                >
                  {/* Top accent line */}
                  <div className={`absolute top-0 left-6 right-6 h-[3px] rounded-b-full bg-gradient-to-r ${c.accent}`} />

                  <div className="flex items-start justify-between mb-4 mt-1">
                    <div className={`w-12 h-12 rounded-xl ${c.iconBg} flex items-center justify-center`}>
                      <Icon size={22} />
                    </div>
                    {popular && (
                      <span className={`text-xs px-2.5 py-1 rounded-full ${c.badge}`}>Popular</span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug">{title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-4 flex-1">{desc}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {tags.map((tag) => (
                      <span key={tag} className={`text-xs px-2 py-0.5 rounded-full font-medium ${c.tag}`}>{tag}</span>
                    ))}
                  </div>

                  <div className={`flex items-center gap-1.5 text-sm font-semibold ${c.arrow} group-hover:gap-2.5 transition-all`}>
                    Open Tool <ArrowRight size={15} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: HOW IT WORKS ── */}
      <section id="how-it-works" className="bg-[#eaf6f4] py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-[#1e5f74] bg-[#1e5f74]/08 px-4 py-1.5 rounded-full uppercase tracking-widest mb-4 inline-block">
              How It Works
            </span>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Get Results in Seconds</h2>
            <p className="text-slate-500 max-w-xl mx-auto">No learning curve required — just paste and go.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                num: "1",
                Icon: PenTool,
                title: "Paste Your Text",
                desc: "Copy any text from your document, email, or web page and paste it directly into the tool. No account needed.",
              },
              {
                num: "2",
                Icon: Zap,
                title: "Choose Your Action",
                desc: "Select the transformation you want — convert case, count words, remove duplicates, or clean up whitespace.",
              },
              {
                num: "3",
                Icon: Copy,
                title: "Copy & Use",
                desc: "Results appear instantly as you type. Click copy to grab the output and paste it wherever you need it.",
              },
            ].map(({ num, Icon, title, desc }) => (
              <div key={num} className="flex flex-col items-center gap-4 text-center">
                <div className="step-num">{num}</div>
                <div className="w-10 h-10 rounded-xl bg-[#1e5f74]/10 text-[#1e5f74] flex items-center justify-center">
                  <Icon size={20} />
                </div>
                <h3 className="font-bold text-slate-800 text-base">{title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: WHO USES TEXTCRAFT ── */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-[#1e5f74] bg-[#1e5f74]/08 px-4 py-1.5 rounded-full uppercase tracking-widest mb-4 inline-block">
              For Everyone
            </span>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Who Uses TextCraft?</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Built for everyone who works with text.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                emoji: "✍️",
                title: "Writers & Bloggers",
                desc: "Track word count against submission limits. Use Lorem Ipsum for layout planning. Clean up copy-pasted text from research.",
              },
              {
                emoji: "💻",
                title: "Developers",
                desc: "Convert variable names between camelCase, snake_case, and PascalCase in one click. Remove duplicate config lines.",
              },
              {
                emoji: "🎓",
                title: "Students",
                desc: "Check essay word counts. Remove duplicate references. Clean up text copied from PDFs. Generate placeholder content.",
              },
              {
                emoji: "📈",
                title: "SEO & Marketing",
                desc: "Count characters for meta descriptions (155 chars). Check title tag length. Clean and normalise bulk text data.",
              },
            ].map(({ emoji, title, desc }) => (
              <div key={title} className="persona-card">
                <div className="text-4xl mb-4">{emoji}</div>
                <h3 className="font-bold text-slate-800 text-sm mb-2">{title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 6: WRITING REFERENCE ── */}
      <section className="bg-[#eaf6f4] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-[#1e5f74] bg-[#1e5f74]/08 px-4 py-1.5 rounded-full uppercase tracking-widest mb-4 inline-block">
              Reference
            </span>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Writing Word Count Reference</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Know your target before you write.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { emoji: "🐦", type: "Tweet / X Post", count: "280 characters max", badge: "≤280 chars", note: "No spaces are counted differently" },
              { emoji: "📸", type: "Instagram Caption", count: "2,200 characters, first 125 shown", badge: "≤2,200 chars", note: "First 125 chars visible without tap" },
              { emoji: "📰", type: "Blog Post", count: "1,500 – 2,500 words", badge: "7–12 min read", note: "Ideal for SEO and reader engagement" },
              { emoji: "🎓", type: "University Essay", count: "1,500 – 3,000 words", badge: "Check your brief", note: "Always verify your specific requirements" },
              { emoji: "📧", type: "Marketing Email", count: "200 – 500 words", badge: "Optimal click rate", note: "Shorter emails get higher engagement" },
              { emoji: "📖", type: "Short Story", count: "1,000 – 7,500 words", badge: "Flash to short story", note: "Flash fiction to full short story" },
            ].map(({ emoji, type, count, badge, note }) => (
              <div key={type} className="ref-card">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{emoji}</span>
                  <span className="font-bold text-slate-800 text-sm">{type}</span>
                </div>
                <div className="text-2xl font-black text-[#1e5f74] mb-1">{count}</div>
                <div className="inline-block text-xs bg-[#1e5f74]/08 text-[#1e5f74] font-semibold px-2.5 py-0.5 rounded-full mb-2">{badge}</div>
                <div className="text-xs text-slate-400">{note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 7: FEATURES ── */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-[#1e5f74] bg-[#1e5f74]/08 px-4 py-1.5 rounded-full uppercase tracking-widest mb-4 inline-block">
              Why TextCraft
            </span>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Simple, Fast, and Private</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Designed from the ground up to get out of your way.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { Icon: Shield, title: "100% Private", desc: "Your text is never sent to any server. Everything processes in your browser." },
              { Icon: Zap, title: "Instant Results", desc: "No loading, no waiting. Results appear as you type in real time." },
              { Icon: Globe, title: "Works Anywhere", desc: "Any device, any browser. No software to install, no account to create." },
              { Icon: BookOpen, title: "All-in-One", desc: "Word counter, case converter, duplicate remover, Lorem Ipsum, whitespace cleaner — all in one place." },
              { Icon: Check, title: "Free Forever", desc: "No free trial, no premium tier, no limits. TextCraft is and always will be free." },
              { Icon: Code2, title: "Developer Friendly", desc: "camelCase, snake_case, kebab-case and more — every naming convention developers use." },
            ].map(({ Icon, title, desc }) => (
              <div key={title} className="border border-[#1e5f74]/12 rounded-2xl p-6 bg-white hover:border-[#1e5f74]/30 hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-xl bg-[#1e5f74]/08 text-[#1e5f74] flex items-center justify-center mb-4">
                  <Icon size={20} />
                </div>
                <h3 className="font-bold text-slate-800 text-base mb-2">{title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 8: FAQ ── */}
      <section className="bg-[#eaf6f4] py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-[#1e5f74] bg-[#1e5f74]/08 px-4 py-1.5 rounded-full uppercase tracking-widest mb-4 inline-block">
              FAQ
            </span>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-500">Everything you need to know about TextCraft.</p>
          </div>
          <FAQSection items={faqItems} />
        </div>
      </section>

      {/* ── SECTION 9: CTA BANNER ── */}
      <section className="cta-gradient py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block bg-white/20 text-white border border-white/25 rounded-full px-4 py-1.5 text-xs font-bold mb-6">
            Free Forever
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-5 leading-tight">
            Start Working With Text, Instantly.
          </h2>
          <p className="text-white/80 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Five powerful text tools. No signup. No limits. Just paste your text and get results in seconds.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="#tools"
              className="bg-white text-[#1e5f74] font-bold px-8 py-4 rounded-2xl hover:bg-white/95 transition-all inline-flex items-center gap-2 shadow-lg"
            >
              Try TextCraft Free <ArrowRight size={18} />
            </Link>
            <Link
              href="#tools"
              className="border border-white/40 text-white font-semibold px-8 py-4 rounded-2xl hover:bg-white/10 transition-all inline-flex items-center gap-2"
            >
              View All Tools
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-6 text-white/60 text-sm">
            {["5 free tools", "No data collected", "Works offline"].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-white/40 inline-block" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
