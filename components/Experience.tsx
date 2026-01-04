
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { EXPERIENCES } from '../constants';

const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const cards = gsap.utils.toArray('.exp-card');
    
    cards.forEach((card: any, i) => {
      gsap.fromTo(card,
        { x: i % 2 === 0 ? -50 : 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });
  }, []);

  return (
    <section id="experience" className="py-20 px-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-16">
        <div className="h-[1px] w-20 bg-[#00ff41]"></div>
        <h2 className="wide text-2xl font-bold neon-text-green">Experience</h2>
      </div>

      <div ref={containerRef} className="space-y-12">
        {EXPERIENCES.map((exp, idx) => (
          <div 
            key={idx} 
            className="exp-card relative grid md:grid-cols-12 gap-8 p-8 border border-white/5 hover:border-[#00ff41]/30 bg-[#0a0a0a]/50 backdrop-blur-md rounded-2xl group transition-all duration-500"
          >
            {/* Timeline element */}
            <div className="hidden md:block absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-[#00ff41] bg-[#050505] z-20 group-hover:scale-125 group-hover:bg-[#00ff41] transition-all"></div>
            
            <div className="md:col-span-4">
              <div className="mono text-sm neon-text-cyan mb-2">{exp.period}</div>
              <h3 className="text-2xl font-bold text-white mb-1 tech uppercase">{exp.role}</h3>
              <div className="text-[#00ff41] font-medium text-lg wide">{exp.company}</div>
              <div className="text-gray-500 text-sm mt-4 flex items-center gap-1 mono">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                {exp.location}
              </div>
            </div>

            <div className="md:col-span-8 flex flex-col justify-center dynamic-typo">
              <div className="space-y-4">
                {exp.tasks.map((task, tidx) => (
                  <p key={tidx} className="flex gap-3 text-gray-400 leading-relaxed text-sm md:text-base">
                    <span className="text-[#00ff41] font-bold">▹</span>
                    {task}
                  </p>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
