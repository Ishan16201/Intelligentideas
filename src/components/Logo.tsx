"use client";

import { Lightbulb } from "lucide-react";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Lightbulb Icon with rays style */}
      <div className="relative">
        <Lightbulb className="w-8 h-8 text-yellow-500 fill-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]" />
        {/* Rays can be approximated or just use the icon which already has them in some variations, 
            but standard Lucide Lightbulb is fine. The user specifically liked the yellow bulb. */}
      </div>
      
      <div className="flex items-center font-black tracking-tight text-xl md:text-2xl">
        <span className="text-slate-900 mr-1">INTELLIGENT</span>
        <span className="bg-slate-900 text-white px-2 py-0.5 rounded-sm">IDEAS</span>
      </div>
    </div>
  );
}
