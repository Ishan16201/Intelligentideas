"use client";

import { Lightbulb } from "lucide-react";
import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="relative py-20 px-6 border-t border-slate-200/50 bg-[#f0f4f8]/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
        {/* Brand Column */}
        <div className="flex flex-col items-center md:items-start gap-4">
          <Logo className="scale-90 origin-left" />
          <p className="text-slate-500 text-sm max-w-xs text-center md:text-left">
            Empowering businesses to evolve, expand, and excel through intelligent strategy and execution.
          </p>
        </div>

        {/* Green Bulb Column - Innovative Element */}
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="relative group">
            <div className="absolute inset-0 bg-emerald-400/20 blur-2xl rounded-full scale-150 group-hover:scale-[2] transition-transform duration-700" />
            <div className="relative p-6 rounded-full bg-[#f0f4f8] shadow-neumorphic border border-emerald-100/50">
              <Lightbulb className="w-12 h-12 text-emerald-500 fill-emerald-500/20 drop-shadow-[0_0_15px_rgba(16,185,129,0.6)] animate-pulse" />
            </div>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-600/60">Sustainability & Continuity</span>
        </div>

        {/* Info Column */}
        <div className="flex flex-col items-center md:items-end gap-6">
          <div className="flex gap-8 text-sm font-semibold text-slate-600">
            <Link href="/" className="hover:text-slate-900 transition-colors">Home</Link>
            <Link href="mailto:pranav@intelligentideas.biz" className="hover:text-slate-900 transition-colors">Contact</Link>
          </div>
          <div className="text-center md:text-right">
            <p className="text-slate-400 text-xs mb-2 italic">INDIA • USA • UAE • NETHERLANDS</p>
            <p className="text-slate-500 text-xs">
              &copy; {new Date().getFullYear()} Intelligent Ideas. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
