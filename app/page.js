"use client";

import Link from "next/link";
import dynamic from "next/dynamic";

// Dynamically import Three.js background component (disables SSR to prevent window/canvas hydration errors)
const ThreeBackground = dynamic(() => import("./components/ThreeBackground"), {
  ssr: false,
});

export default function Home() {
  return (
    <main className="min-h-screen w-full relative overflow-hidden bg-[#050509] text-white flex flex-col justify-between p-8 md:p-12 font-mono">
      {/* 3D Interactive Particle Background */}
      <ThreeBackground />

      {/* Cyber Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00ffff0a_1px,transparent_1px),linear-gradient(to_bottom,#00ffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      {/* Floating Tech Objects in Background */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-30">
        {/* Floating Binary Data Stream - Left */}
        <div className="absolute top-1/4 left-10 text-cyan-400/40 text-[10px] space-y-1 font-mono tracking-widest animate-pulse">
          <p>01001110 01000001</p>
          <p>01010110 01001001</p>
          <p>01001110 00100000</p>
          <p>// SYS.EXECUTE</p>
        </div>

        {/* Floating Binary Data Stream - Right */}
        <div className="absolute bottom-1/3 right-12 text-fuchsia-400/40 text-[10px] space-y-1 font-mono tracking-widest text-right animate-pulse">
          <p>MCA_STUDENT_v2.0</p>
          <p>STATUS: ACTIVE</p>
          <p>01001010 01001101</p>
          <p>01001101 01001001</p>
        </div>

        {/* Floating Tech Crosshairs */}
        <div className="absolute top-1/3 right-1/4 w-12 h-12 border border-cyan-500/30 rounded-full flex items-center justify-center animate-[spin_20s_linear_infinite]">
          <div className="w-16 h-[1px] bg-cyan-500/20" />
          <div className="h-16 w-[1px] bg-cyan-500/20 absolute" />
        </div>

        <div className="absolute bottom-1/4 left-1/4 w-16 h-16 border border-fuchsia-500/30 rounded-lg flex items-center justify-center animate-[spin_15s_linear_infinite_reverse]">
          <div className="w-20 h-[1px] bg-fuchsia-500/20" />
          <div className="h-20 w-[1px] bg-fuchsia-500/20 absolute" />
        </div>

        {/* Tech Corner Brackets */}
        <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[900px] h-[450px] border border-cyan-500/10 pointer-events-none hidden md:block">
          <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-cyan-400/50" />
          <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-cyan-400/50" />
          <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-fuchsia-500/50" />
          <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-fuchsia-500/50" />
        </div>
      </div>

      {/* Top Navigation Bar */}
      <header className="relative z-10 flex items-center justify-between w-full">
        <h1 className="text-xl font-bold tracking-widest text-cyan-400 drop-shadow-[0_0_10px_rgba(0,255,255,0.8)] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          PORTFOLIO
        </h1>
        
        <nav className="flex items-center gap-6 md:gap-8 text-sm font-medium tracking-wide">
          <Link href="/" className="text-cyan-300 border-b-2 border-cyan-400 pb-1 drop-shadow-[0_0_8px_rgba(0,255,255,0.6)]">HOME</Link>
          <Link href="/about" className="hover:text-cyan-300 transition-colors">ABOUT</Link>
          <Link href="/skills" className="hover:text-cyan-300 transition-colors">SKILLS</Link>
          <Link href="/projects" className="hover:text-cyan-300 transition-colors">PROJECTS</Link>
          <Link href="/achievements" className="hover:text-cyan-300 transition-colors">ACHIEVEMENTS</Link>
          <Link href="/contact" className="hover:text-cyan-300 transition-colors">CONTACT</Link>
        </nav>
      </header>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center my-auto">
        
        {/* Extra Large Futuristic Photo Container */}
        <div className="relative mb-10 group">
          
          {/* Rotating Outer Cyber Rings */}
          <div className="absolute -inset-8 rounded-full border border-dashed border-cyan-400/50 animate-[spin_14s_linear_infinite] pointer-events-none" />
          <div className="absolute -inset-4 rounded-full border border-dotted border-fuchsia-500/50 animate-[spin_9s_linear_infinite_reverse] pointer-events-none" />

          {/* Corner HUD Tech Brackets */}
          <div className="absolute -top-5 -left-5 w-8 h-8 border-t-2 border-l-2 border-cyan-400 z-20" />
          <div className="absolute -top-5 -right-5 w-8 h-8 border-t-2 border-r-2 border-cyan-400 z-20" />
          <div className="absolute -bottom-5 -left-5 w-8 h-8 border-b-2 border-l-2 border-fuchsia-500 z-20" />
          <div className="absolute -bottom-5 -right-5 w-8 h-8 border-b-2 border-r-2 border-fuchsia-500 z-20" />

          {/* Extra Large Photo Frame Wrapper */}
          <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full border-2 border-cyan-400 overflow-hidden shadow-[0_0_50px_rgba(0,255,255,0.6)] bg-slate-900 flex items-center justify-center">
            
            {/* Holographic Scanline Overlay Effect */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] z-10 pointer-events-none opacity-60" />

            {/* Profile Photo */}
            <img 
              src="/navin.jpg" 
              alt="Navin Jomi K" 
              className="w-full h-full object-cover object-top contrast-110 saturate-110 group-hover:scale-105 transition-transform duration-500" 
            />
          </div>

          {/* Floating HUD Target Tag */}
          <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-20 text-xs font-bold tracking-widest text-cyan-300 bg-[#050509]/90 border border-cyan-400/80 px-4 py-1 rounded-sm shadow-[0_0_12px_rgba(0,255,255,0.5)] uppercase">
            TARGET // NAVIN
          </span>
        </div>

        {/* Name with Holographic Neon Gradient */}
        <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-fuchsia-500 drop-shadow-[0_0_25px_rgba(0,255,255,0.4)]">
          Hi, I'm Navin Jomi K
        </h2>

        {/* Subtitle Badge */}
        <p className="text-xs md:text-sm tracking-[0.3em] uppercase text-fuchsia-400 font-semibold px-5 py-2 rounded-full border border-fuchsia-500/40 bg-fuchsia-950/20 shadow-[0_0_15px_rgba(255,0,255,0.25)] flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-400 animate-pulse" />
          I'M MCA Student
        </p>
      </div>

      {/* Bottom Corner Indicator */}
      <footer className="relative z-10 w-full flex justify-between items-center text-xs text-gray-500">
        <div className="w-7 h-7 rounded-full border border-cyan-500/40 text-cyan-400 flex items-center justify-center font-mono text-xs shadow-[0_0_8px_rgba(0,255,255,0.2)]">
          N
        </div>
        <div className="flex items-center gap-4 text-[10px] tracking-widest opacity-70">
          <span className="text-cyan-400">SYS.VER // 2.0.26</span>
          <span>SYSTEM READY</span>
        </div>
      </footer>
    </main>
  );
}