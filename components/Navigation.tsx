
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Navigation: React.FC = () => {
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(navRef.current, 
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 2, ease: "expo.out", delay: 0.8 }
    );
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Use Lenis scroll if possible, otherwise native
      const y = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <nav ref={navRef} className="fixed top-0 left-0 w-full z-[100] px-8 py-10 pointer-events-none">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div 
          className="flex flex-col pointer-events-auto cursor-pointer group" 
          onClick={() => scrollToSection('hero')}
        >
          <div className="mono text-xl font-black tracking-tighter flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-[#00ff41] animate-pulse shadow-[0_0_10px_#00ff41]"></span>
            <span className="group-hover:neon-text-green transition-all duration-500">AKG_LABS</span>
          </div>
          <div className="mono text-[7px] text-gray-600 uppercase tracking-[0.4em] mt-1 group-hover:text-gray-400 transition-colors">
            Process_Engineering // Sec_Consult
          </div>
        </div>

        <div className="hidden md:flex gap-12 pointer-events-auto">
          {['about', 'experience', 'skills', 'contact'].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="mono text-[9px] uppercase tracking-[0.4em] text-gray-500 hover:text-[#00ff41] transition-all duration-500 relative group overflow-visible py-2"
            >
              <span className="relative z-10 group-hover:tracking-[0.6em] transition-all duration-500">{item}</span>
              {/* Underline reveal */}
              <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#00ff41] shadow-[0_0_10px_#00ff41] group-hover:w-full transition-all duration-500"></div>
              {/* Ghost background text */}
              <div className="absolute top-0 left-0 opacity-0 group-hover:opacity-10 group-hover:-top-4 transition-all duration-500 select-none">
                {item}
              </div>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
