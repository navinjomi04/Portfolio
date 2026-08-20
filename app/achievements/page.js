import Link from "next/link";

export default function Achievements() {
  const achievementList = [
    {
      id: "01",
      title: "Master of Computer Applications (MCA)",
      category: "ACADEMIC MILESTONE",
      date: "IN PROGRESS",
      description: "Pursuing advanced studies in computer science, software engineering, systems design, and modern web application development.",
      badge: "ACADEMIC // MCA"
    },
    {
      id: "02",
      title: "Full-Stack Web Development Certification",
      category: "TECHNICAL CERTIFICATION",
      date: "COMPLETED",
      description: "Demonstrated proficiency in modern front-end frameworks (React, Next.js), Tailwind CSS, and back-end integration technologies.",
      badge: "CERTIFIED // DEV"
    },
    {
      id: "03",
      title: "Hackathon & Technical Competition Participant",
      category: "COMPETITION",
      date: "ACHIEVED",
      description: "Engaged in competitive coding challenges and hackathons, building prototype solutions under tight time constraints.",
      badge: "RANKED // COMPETITOR"
    }
  ];

  return (
    <main className="min-h-screen w-full relative overflow-hidden bg-[#050509] text-white flex flex-col justify-between p-8 md:p-12 font-mono">
      {/* Background Radial Glow */}
      <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: `
            radial-gradient(circle at 80% 20%, rgba(0, 255, 255, 0.15), transparent 50%),
            radial-gradient(circle at 20% 80%, rgba(255, 0, 255, 0.12), transparent 45%),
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
          <Link href="/about" className="hover:text-cyan-300 transition-colors">ABOUT</Link>
          <Link href="/skills" className="hover:text-cyan-300 transition-colors">SKILLS</Link>
          <Link href="/projects" className="hover:text-cyan-300 transition-colors">PROJECTS</Link>
          <Link href="/achievements" className="text-cyan-300 border-b-2 border-cyan-400 pb-1 drop-shadow-[0_0_8px_rgba(0,255,255,0.6)]">ACHIEVEMENTS</Link>
          <Link href="/contact" className="hover:text-cyan-300 transition-colors">CONTACT</Link>
        </nav>
      </header>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-5xl mx-auto w-full my-auto py-10">
        {/* Section Title Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-3 h-8 bg-gradient-to-b from-cyan-400 to-fuchsia-500 rounded-sm shadow-[0_0_10px_rgba(0,255,255,0.8)]" />
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-fuchsia-500">
            SYSTEM // ACHIEVEMENTS
          </h2>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievementList.map((item) => (
            <div 
              key={item.id}
              className="relative border border-cyan-500/30 bg-[#090d16]/80 backdrop-blur-md p-6 rounded-lg shadow-[0_0_20px_rgba(0,255,255,0.1)] flex flex-col justify-between group hover:border-fuchsia-400 transition-all duration-300"
            >
              {/* Tech HUD Corner Accents */}
              <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-cyan-400" />
              <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-cyan-400" />
              <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-fuchsia-500" />
              <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-fuchsia-500" />

              <div>
                {/* Header info */}
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] text-fuchsia-400 font-bold">{item.category}</span>
                  <span className="text-xs text-cyan-400 font-bold">// {item.id}</span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-fuchsia-300 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-gray-400 leading-relaxed font-sans mb-6">
                  {item.description}
                </p>
              </div>

              {/* Status Badge Footer */}
              <div className="pt-3 border-t border-gray-800 flex justify-between items-center text-xs">
                <span className="text-[10px] text-cyan-300 bg-cyan-950/40 border border-cyan-500/30 px-2 py-0.5 rounded">
                  {item.badge}
                </span>
                <span className="text-fuchsia-400 font-bold text-[10px] tracking-widest">{item.date}</span>
              </div>
            </div>
          ))}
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