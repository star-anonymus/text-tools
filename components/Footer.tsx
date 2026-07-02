import { Shield, Zap, Globe } from "lucide-react";
import TextCraftLogo from "./TextCraftLogo";

export default function Footer() {
  return (
    <footer className="border-t border-[#6c3fc5]/12 bg-[#f1edf9] py-12 px-6 mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          <div>
            <div className="mb-3">
              <TextCraftLogo size={28} />
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">Free text manipulation tools for writers, developers, and students. No signup, no limits.</p>
          </div>
          <div>
            <h4 className="text-slate-800 font-semibold text-sm mb-3">Tools</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              {[
                ["Word Counter",        "/word-counter"],
                ["Case Converter",      "/case-converter"],
                ["Duplicate Remover",   "/duplicate-remover"],
                ["Lorem Ipsum",         "/lorem-ipsum"],
                ["Whitespace Cleaner",  "/whitespace-cleaner"],
              ].map(([l, h]) => (
                <li key={h}><a href={h} className="hover:text-[#6c3fc5] transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-slate-800 font-semibold text-sm mb-3">Why TextCraft?</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              {([
                ["shield", "100% Private — text never leaves your browser"],
                ["globe",  "Works on any device, no install needed"],
                ["zap",    "Instant results, no waiting"],
              ] as const).map(([type, t], i) => (
                <li key={i} className="flex items-start gap-2">
                  {type === "shield" && <Shield size={14} className="mt-0.5 shrink-0" style={{ color: "#9333ea" }} />}
                  {type === "globe"  && <Globe  size={14} className="mt-0.5 shrink-0" style={{ color: "#6c3fc5" }} />}
                  {type === "zap"    && <Zap    size={14} className="mt-0.5 shrink-0" style={{ color: "#6c3fc5" }} />}
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-[#6c3fc5]/12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-400">
          <p>© {new Date().getFullYear()} TextCraft. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <Shield size={13} className="text-[#9333ea]" />
            <span className="text-[#6c3fc5] font-medium">100% client-side</span> — your text never leaves your device
          </p>
        </div>
      </div>
    </footer>
  );
}
