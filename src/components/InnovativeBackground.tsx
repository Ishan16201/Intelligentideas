"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function InnovativeBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1, // -1 to 1
        y: (e.clientY / window.innerHeight) * 2 - 1, // -1 to 1
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Dynamic Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #334155 1px, transparent 1px),
            linear-gradient(to bottom, #334155 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Mouse-reactive Ambient Gradient Meshes */}
      <motion.div
        animate={{
          x: mousePosition.x * -30,
          y: mousePosition.y * -30,
        }}
        transition={{ type: "spring", damping: 50, stiffness: 200 }}
        className="absolute inset-0"
      >
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-gradient-to-tr from-blue-200/30 to-teal-100/30 rounded-[40%_60%_70%_30%] blur-[120px]"
        />
        <motion.div 
          animate={{ scale: [1, 1.1, 1], rotate: [0, -90, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-10%] w-[900px] h-[900px] bg-gradient-to-bl from-indigo-200/30 to-purple-100/20 rounded-[60%_40%_30%_70%] blur-[130px]"
        />
        <motion.div 
          animate={{ scale: [1, 1.15, 1], rotate: [0, 180, 0] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] left-[40%] w-[600px] h-[600px] bg-gradient-to-r from-emerald-100/20 to-cyan-100/20 rounded-[50%] blur-[100px]"
        />
      </motion.div>

      {/* Floating 3D Geometric Glass Elements */}
      {/* Hexagon */}
      <motion.div
        animate={{
          y: [0, -40, 0],
          rotate: [0, 360],
          x: mousePosition.x * -40,
        }}
        transition={{ 
          y: { duration: 15, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 40, repeat: Infinity, ease: "linear" },
          x: { type: "spring", damping: 40, stiffness: 100 }
        }}
        className="absolute top-[15%] left-[8%] w-48 h-48 bg-white/10 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_rgba(31,38,135,0.07)]"
        style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent" />
      </motion.div>

      {/* Pill/Capsule */}
      <motion.div
        animate={{
          y: [0, 60, 0],
          rotate: [15, -15, 15],
          x: mousePosition.x * 30,
        }}
        transition={{ 
          y: { duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 },
          rotate: { duration: 18, repeat: Infinity, ease: "easeInOut" },
          x: { type: "spring", damping: 40, stiffness: 100 }
        }}
        className="absolute bottom-[20%] right-[12%] w-32 h-64 rounded-full bg-white/20 backdrop-blur-lg border border-white/50 shadow-[0_8px_32px_rgba(31,38,135,0.05)] overflow-hidden"
      >
        <div className="absolute top-0 left-[-50%] w-[200%] h-1/3 bg-gradient-to-b from-white/60 to-transparent rotate-[-45deg]" />
      </motion.div>

      {/* Nested Rings */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          scale: [1, 1.05, 1],
          x: mousePosition.x * 50,
          y2: mousePosition.y * 50
        }}
        transition={{ 
          y: { duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 },
          scale: { duration: 10, repeat: Infinity, ease: "easeInOut" },
          default: { type: "spring", damping: 30, stiffness: 100 }
        }}
        className="absolute top-[60%] left-[25%] flex items-center justify-center w-56 h-56 rounded-full border-2 border-slate-300/30"
      >
        <motion.div 
          animate={{ rotate: [0, -360] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="w-40 h-40 rounded-full border border-dashed border-slate-400/40"
        />
        <div className="absolute w-24 h-24 rounded-full bg-white/30 backdrop-blur-md shadow-[inset_0_4px_16px_rgba(255,255,255,0.5)] border border-white/50" />
      </motion.div>

      {/* Abstract Animated Path (Connecting Intelligence) */}
      <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <motion.path
          d="M 0 500 Q 250 200 500 500 T 1000 500"
          stroke="url(#gradient)"
          strokeWidth="2"
          fill="transparent"
          strokeDasharray="20, 20"
          animate={{
            strokeDashoffset: [0, 1000],
          }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="50%" stopColor="#475569" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
