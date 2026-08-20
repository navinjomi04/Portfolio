import Link from "next/link";

export default function Skills() {
  const technicalSkills = [
    { name: "JavaScript / React / Next.js", level: "90%", color: "from-cyan-400 to-blue-500" },
    { name: "HTML5 / CSS3 / Tailwind CSS", level: "95%", color: "from-cyan-300 to-teal-400" },
    { name: "Python / C++ / Java", level: "80%", color: "from-fuchsia-500 to-purple-600" },
    { name: "UI/UX Design & Prototyping", level: "85%", color: "from-pink-500 to-rose-500" },
    { name: "Database Management (SQL/MongoDB)", level: "75%", color: "from-indigo-400 to-cyan-400" },
    { name: "Git / GitHub / Version Control", level: "85%", color: "from-fuchsia-400 to-cyan-400" },
  ];

  return (
    <main className="min-h-screen w-full relative overflow-hidden bg-[#050509] text-white flex flex-col justify-between p-8 md:p-12 font-mono">
      {/* Background Radial Glow */}
      <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: `
            radial-gradient(circle at 70% 30%, rgba(0, 255, 255, 0.15), transparent 50%),
            radial-gradient(circle at 20% 70%, rgba(255, 0, 255, 0.12), transparent 45%),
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
          <Link href="/skills" className="text-cyan-300 border-b-2 border-cyan-400 pb-1 drop-shadow-[0_0_8px_rgba(0,255,255,0.6)]">SKILLS</Link>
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
            SYSTEM // TECHNICAL_SKILLS
          </h2>
        </div>

        {/* Skills Container HUD Card */}
        <div className="relative border border-cyan-500/30 bg-[#090d16]/80 backdrop-blur-md p-8 rounded-lg shadow-[0_0_30px_rgba(0,255,255,0.15)]">
          {/* Tech HUD Corner Accents */}
          <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-cyan-400" />
          <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-cyan-400" />
          <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-fuchsia-500" />
          <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-fuchsia-500" />

          {/* Skill Bars List */}
          <div className="space-y-6">
            {technicalSkills.map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center text-xs md:text-sm tracking-wider">
                  <span className="text-gray-200 font-semibold flex items-center gap-2">
                    <span className="text-cyan-400">// 0{index + 1}</span>
                    {skill.name}
                  </span>
                  <span className="text-fuchsia-400 font-bold">{skill.level}</span>
                </div>
                
                {/* Progress Bar Track */}
                <div className="w-full h-3 bg-slate-900 border border-cyan-500/30 rounded-full overflow-hidden p-0.5 shadow-inner">
                  <div 
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full shadow-[0_0_10px_rgba(0,255,255,0.5)] transition-all duration-1000`}
                    style={{ width: skill.level }}
                  />
                </div>
              </div>
            ))}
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