
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const About: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(contentRef.current,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "top 40%",
          scrub: 1,
        }
      }
    );
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="about"
      className="relative min-h-screen flex items-center justify-center py-20 px-6 overflow-hidden"
    >
      {/* Background Ghost Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 wide text-[15vw] font-black text-white/[0.01] pointer-events-none select-none uppercase tracking-tighter">
        Overview
      </div>

      <div ref={contentRef} className="relative z-10 max-w-4xl w-full">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-[1px] w-20 bg-[#00ff41]"></div>
          <h2 className="wide text-2xl font-bold neon-text-green">About Me</h2>
        </div>

        <div className="grid md:grid-cols-12 gap-12 dynamic-typo">
          <div className="md:col-span-8 space-y-8">
            <p className="text-xl md:text-3xl font-light leading-relaxed text-gray-300">
              I am a results-driven <span className="text-white font-normal underline decoration-[#00ff41]/50 underline-offset-8">BPO professional</span> with extensive experience in loan processing, credit card sales, and customer lifecycle management.
            </p>
            <p className="text-lg md:text-xl font-light leading-relaxed text-gray-400">
              Expert in handling complex inbound and outbound communications, resolving critical queries, and consistently exceeding aggressive sales targets while maintaining <span className="neon-text-cyan">uncompromising customer satisfaction</span>.
            </p>
            <p className="text-lg md:text-xl font-light leading-relaxed text-gray-400">
              Currently expanding my horizons into the field of cybersecurity to integrate defense strategies into high-level process consulting.
            </p>
            <p className="text-sm font-light leading-relaxed tracking-widest text-gray-500 uppercase">
              System_Identity :: Authorized // Role_Status :: Professional_Consultant
            </p>
          </div>
          
          <div className="md:col-span-4 flex flex-col gap-6">
            <div className="p-6 border border-white/5 bg-white/5 backdrop-blur-sm rounded-lg hover:border-[#00ff41]/50 transition-colors">
              <div className="mono text-[10px] uppercase text-gray-500 mb-2">Primary Domain</div>
              <div className="text-xl font-bold wide">FinTech & BPO</div>
            </div>
            
            <div className="p-6 border border-white/5 bg-white/5 backdrop-blur-sm rounded-lg hover:border-[#00f3ff]/50 transition-colors">
              <div className="mono text-[10px] uppercase text-gray-500 mb-2">Learning Phase</div>
              <div className="text-xl font-bold neon-text-cyan wide">Cybersecurity</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
