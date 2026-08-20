import Link from "next/link";

export default function About() {
  return (
    <main className="min-h-screen w-full relative overflow-hidden bg-[#050509] text-white flex flex-col justify-between p-8 md:p-12 font-mono">
      {/* Background Radial Glow */}
      <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: `
            radial-gradient(circle at 20% 30%, rgba(0, 255, 255, 0.15), transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(255, 0, 255, 0.12), transparent 45%),
            radial-gradient(circle at 50% 50%, rgba(15, 23, 42, 0.8), #050509)
          `
        }}
      />

      {/* Cyber Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00ffff0a_1px,transparent_1px),linear-gradient(to_bottom,#00ffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      {/* Top Navigation Bar */}
      <header className="relative z-10 flex items-center justify-between w-full">
        <h1 className="text-xl font-bold tracking-widest text-cyan-400 drop-shadow-[0_0_10px_rgba(0,255,255,0.8)] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          PORTFOLIO
        </h1>
        
        <nav className="flex items-center gap-6 md:gap-8 text-sm font-medium tracking-wide">
          <Link href="/" className="hover:text-cyan-300 transition-colors">HOME</Link>
          <Link href="/about" className="text-cyan-300 border-b-2 border-cyan-400 pb-1 drop-shadow-[0_0_8px_rgba(0,255,255,0.6)]">ABOUT</Link>
          <Link href="/skills" className="hover:text-cyan-300 transition-colors">SKILLS</Link>
          <Link href="/projects" className="hover:text-cyan-300 transition-colors">PROJECTS</Link>
          <Link href="/achievements" className="hover:text-cyan-300 transition-colors">ACHIEVEMENTS</Link>
          <Link href="/contact" className="hover:text-cyan-300 transition-colors">CONTACT</Link>
        </nav>
      </header>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-4xl mx-auto w-full my-auto py-10">
        {/* Section Title Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-3 h-8 bg-gradient-to-b from-cyan-400 to-fuchsia-500 rounded-sm shadow-[0_0_10px_rgba(0,255,255,0.8)]" />
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-fuchsia-500">
            SYSTEM // ABOUT_ME
          </h2>
        </div>

        {/* Content HUD Card */}
        <div className="relative border border-cyan-500/30 bg-[#090d16]/80 backdrop-blur-md p-8 rounded-lg shadow-[0_0_30px_rgba(0,255,255,0.15)]">
          {/* Tech HUD Corner Accents */}
          <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-cyan-400" />
          <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-cyan-400" />
          <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-fuchsia-500" />
          <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-fuchsia-500" />

          {/* Description */}
          <p className="text-gray-300 leading-relaxed text-sm md:text-base mb-6 font-sans">
            Hello! I'm <span className="text-cyan-300 font-semibold font-mono">Navin Jomi K</span>, a passionate <span className="text-fuchsia-400 font-semibold font-mono">MCA (Master of Computer Applications) Student</span> dedicated to software development, web applications, and technology design. I focus on building modern, responsive, and innovative visual web experiences.
          </p>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm font-mono mb-8">
            <div className="p-3 border border-cyan-500/20 rounded bg-cyan-950/20">
              <span className="text-cyan-400 block mb-1">// EDUCATION</span>
              <span className="text-white font-semibold">Master of Computer Applications (MCA)</span>
            </div>
            <div className="p-3 border border-fuchsia-500/20 rounded bg-fuchsia-950/20">
              <span className="text-fuchsia-400 block mb-1">// FOCUS AREAS</span>
              <span className="text-white font-semibold">Web Development, UI/UX Design, Software Engineering</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-800">
            {/* GitHub */}
            <a 
              href="https://github.com/navinjomi04" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs md:text-sm font-mono tracking-widest text-cyan-300 bg-cyan-950/40 border border-cyan-500/50 px-4 py-2 rounded shadow-[0_0_10px_rgba(0,255,255,0.2)] hover:bg-cyan-500/20 transition-all"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              GITHUB // navinjomi04
            </a>

            {/* LinkedIn */}
            <a 
              href="https://www.linkedin.com/in/navin-jomi-k-73aab2239/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs md:text-sm font-mono tracking-widest text-fuchsia-300 bg-fuchsia-950/40 border border-fuchsia-500/50 px-4 py-2 rounded shadow-[0_0_10px_rgba(255,0,255,0.2)] hover:bg-fuchsia-500/20 transition-all"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              LINKEDIN // navin-jomi-k
            </a>
          </div>
        </div>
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