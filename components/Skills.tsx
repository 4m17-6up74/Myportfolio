
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;

    gsap.fromTo(".skill-item", 
      { scale: 0.8, opacity: 0 },
      { 
        scale: 1, 
        opacity: 1, 
        duration: 0.5, 
        stagger: 0.1,
        ease: "back.out(1.5)",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 80%"
        }
      }
    );
  }, []);

  return (
    <section id="skills" className="py-20 px-6 max-w-6xl mx-auto overflow-hidden">
      <div className="flex items-center gap-4 mb-16">
        <div className="h-[1px] w-20 bg-[#00ff41]"></div>
        <h2 className="mono text-2xl font-bold neon-text-green uppercase tracking-widest">Technical Toolkit</h2>
      </div>

      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILLS.map((skill, idx) => (
          <div 
            key={idx} 
            className="skill-item p-8 border border-white/5 bg-[#0a0a0a]/50 rounded-xl relative group overflow-hidden"
          >
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#00ff41]/5 rounded-full blur-3xl group-hover:bg-[#00ff41]/20 transition-all duration-500"></div>
            
            <div className="flex justify-between items-start mb-6">
              <div className="mono text-[10px] uppercase text-gray-500 bg-white/5 px-2 py-1 rounded">
                {skill.category}
              </div>
              <div className="text-[#00ff41] mono text-lg">{skill.level}%</div>
            </div>
            
            <h3 className="text-xl font-bold text-white mb-6 group-hover:neon-text-green transition-colors">{skill.name}</h3>
            
            <div className="h-[4px] w-full bg-white/5 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#00ff41] to-[#00f3ff] transition-all duration-1000"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
          </div>
        ))}
        
        {/* Placeholder for future growth */}
        <div className="skill-item p-8 border border-dashed border-[#00ff41]/20 bg-transparent rounded-xl flex items-center justify-center opacity-40">
          <div className="text-center">
            <div className="mono text-xs uppercase text-gray-500 mb-2">Expansion Pack</div>
            <div className="text-lg font-bold">New Protocols Pending...</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
