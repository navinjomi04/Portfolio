import React from 'react';

export default function Projects() {
  const myProjects = [
    {
      id: "01",
      title: "SMART ELECTION SYSTEM",
      description: "A secure and efficient smart election system to streamline the voting process.",
      technologies: "NEXT.JS / NODE.JS / MONGODB",
      github: "https://github.com/navinjomi04/Smart-election-system"
    },
    {
      id: "02",
      title: "CLINIC APPOINTMENT WEB",
      description: "A web application designed to seamlessly manage clinic appointments and patient scheduling.",
      technologies: "REACT / EXPRESS / MYSQL",
      github: "https://github.com/navinjomi04/ClinicAppointmentWeb"
    }
  ];

  return (
    <main className="min-h-screen bg-[#0a0a0f] p-6 font-mono text-gray-300">
      <div className="max-w-6xl mx-auto">
        {/* Terminal Style Heading */}
        <h1 className="text-3xl font-bold mb-10 tracking-widest flex items-center gap-3">
          <span className="w-2 h-8 bg-cyan-400 inline-block animate-pulse"></span>
          <span className="text-cyan-400">SYSTEM</span> // <span className="text-fuchsia-500">PROJECTS</span>
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {myProjects.map((project) => (
            <div 
              key={project.id} 
              className="relative bg-slate-900 border border-cyan-500/30 p-6 flex flex-col h-full group hover:border-cyan-400 transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.1)] hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]"
            >
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan-400"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-fuchsia-500"></div>

              <h2 className="text-xl font-bold text-cyan-300 mb-3 tracking-wider flex gap-2">
                <span className="text-fuchsia-500">// {project.id}</span> {project.title}
              </h2>
              
              <p className="mt-2 text-gray-400 flex-grow text-sm leading-relaxed">
                {project.description}
              </p>
              
              <div className="mt-6 pt-4 border-t border-slate-700">
                <p className="text-xs text-cyan-500 font-semibold tracking-widest mb-4">
                  TECH_STACK: <span className="text-fuchsia-400">{project.technologies}</span>
                </p>
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-block px-4 py-2 bg-cyan-950/50 border border-cyan-500/50 text-cyan-300 text-xs hover:bg-cyan-500 hover:text-black transition-colors font-bold tracking-widest"
                >
                  INITIALIZE_REPO() ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}