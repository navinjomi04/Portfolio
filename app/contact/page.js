import React from 'react';

export default function Contact() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] p-6 font-mono text-gray-300">
      <div className="max-w-3xl mx-auto">
        {/* Terminal Style Heading */}
        <h1 className="text-3xl font-bold mb-10 tracking-widest flex items-center gap-3">
          <span className="w-2 h-8 bg-cyan-400 inline-block animate-pulse"></span>
          <span className="text-cyan-400">SYSTEM</span> // <span className="text-fuchsia-500">INITIATE_CONTACT</span>
        </h1>
        
        <div className="relative bg-slate-900 border border-fuchsia-500/30 p-8 shadow-[0_0_15px_rgba(217,70,239,0.1)]">
          {/* Corner Accents */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-fuchsia-500"></div>
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyan-400"></div>

          <ul className="space-y-6 text-sm md:text-base">
            
            <li className="flex flex-col sm:flex-row sm:items-center group">
              <span className="text-fuchsia-500 font-bold w-32 tracking-wider">
                // 01 EMAIL
              </span>
              <a 
                href="mailto:jomi4navin@gmail.com" 
                className="text-cyan-400 hover:text-white transition-colors hover:shadow-[0_0_10px_rgba(6,182,212,0.8)]"
              >
                jomi4navin@gmail.com
              </a>
            </li>
            
            <li className="flex flex-col sm:flex-row sm:items-center group">
              <span className="text-fuchsia-500 font-bold w-32 tracking-wider">
                // 02 COMMLINK
              </span>
              <a 
                href="tel:8618404544" 
                className="text-cyan-400 hover:text-white transition-colors"
              >
                +91 8618404544
              </a>
            </li>
            
            <li className="flex flex-col sm:flex-row sm:items-center group">
              <span className="text-fuchsia-500 font-bold w-32 tracking-wider">
                // 03 GITHUB
              </span>
              <a 
                href="https://github.com/navinjomi04" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-cyan-400 hover:text-white transition-colors"
              >
                github.com/navinjomi04
              </a>
            </li>
            
            <li className="flex flex-col sm:flex-row sm:items-center group">
              <span className="text-fuchsia-500 font-bold w-32 tracking-wider">
                // 04 LINKEDIN
              </span>
              <a 
                href="https://www.linkedin.com/in/navin-jomi-k-73aab2239/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-cyan-400 hover:text-white transition-colors break-all"
              >
                linkedin.com/in/navin-jomi-k-73aab2239
              </a>
            </li>
            
          </ul>
        </div>
      </div>
    </main>
  );
}