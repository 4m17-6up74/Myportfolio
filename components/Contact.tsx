
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { CONTACT_INFO, RESUME_LINK } from '../constants';
import SocialIcons from './SocialIcons';

const Contact: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    gsap.fromTo(".contact-stagger", 
      { y: 40, opacity: 0, filter: 'blur(10px)' },
      { 
        y: 0, 
        opacity: 1, 
        filter: 'blur(0px)',
        stagger: 0.15,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%"
        }
      }
    );

    // Continuous rotation for decorative footer elements
    gsap.to(".footer-ring-1", { rotate: 360, duration: 25, repeat: -1, ease: "none" });
    gsap.to(".footer-ring-2", { rotate: -360, duration: 40, repeat: -1, ease: "none" });
  }, []);

  const handleMagneticMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(el, {
      x: x * 0.2,
      y: y * 0.2,
      scale: 1.02,
      duration: 0.4,
      ease: "power2.out"
    });
  };

  const handleMagneticLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.6,
      ease: "elastic.out(1, 0.3)"
    });
  };

  return (
    <footer 
      ref={containerRef}
      id="contact" 
      className="relative pt-40 pb-20 px-8 overflow-hidden bg-gradient-to-b from-transparent via-[#020202] to-[#000]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <div className="contact-stagger flex items-center gap-6 mb-10">
              <div className="h-[1px] w-16 bg-[#ff003c]"></div>
              <h2 className="mono text-2xl font-black neon-text-red uppercase tracking-[0.4em]">Initialize_Connect</h2>
            </div>
            
            <h3 className="contact-stagger text-5xl md:text-7xl font-black mb-14 leading-[1.1] tracking-tighter">
              Ready to <span className="text-transparent" style={{ WebkitTextStroke: '1px var(--neon-cyan)' }}>Secure</span> Your Future Growth?
            </h3>
            
            <div className="space-y-8 mb-16">
              {[
                { icon: "mail", label: "Transmission Channel", value: CONTACT_INFO.email, link: `mailto:${CONTACT_INFO.email}`, color: "#00ff41" },
                { icon: "phone", label: "Secure Line", value: CONTACT_INFO.phone, link: `tel:${CONTACT_INFO.phone}`, color: "#00f3ff" },
                { icon: "map", label: "Deployment Base", value: CONTACT_INFO.location, link: null, color: "#ff003c" }
              ].map((item, idx) => (
                <div key={idx} className="contact-stagger flex items-center gap-8 group">
                  <div 
                    className="w-16 h-16 rounded-full border border-white/5 flex items-center justify-center transition-all duration-500 group-hover:scale-110"
                    style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.05)' }}
                  >
                    <div className="opacity-60 group-hover:opacity-100 transition-opacity" style={{ color: item.color }}>
                      {item.icon === 'mail' && <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
                      {item.icon === 'phone' && <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>}
                      {item.icon === 'map' && <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>}
                    </div>
                  </div>
                  <div>
                    <div className="mono text-[8px] uppercase tracking-[0.4em] text-gray-600 mb-1 group-hover:text-gray-400 transition-colors">{item.label}</div>
                    {item.link ? (
                      <a href={item.link} className="text-2xl font-bold hover:text-white transition-colors tracking-tight">{item.value}</a>
                    ) : (
                      <div className="text-2xl font-bold tracking-tight text-gray-300">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}

              <div className="contact-stagger pt-8">
                 <div className="mono text-[9px] uppercase tracking-[0.4em] text-gray-600 mb-6">Global_Social_Array</div>
                 <SocialIcons staggerClass="footer-social-stagger" />
              </div>
            </div>
          </div>

          <div className="contact-stagger flex flex-col items-center">
            <div 
              className="relative w-full aspect-square max-w-[450px] flex items-center justify-center"
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
            >
              {/* Complex Spinning HUD Decor */}
              <div className="footer-ring-1 absolute inset-0 border border-dashed border-[#00ff41]/10 rounded-full"></div>
              <div className="footer-ring-2 absolute inset-12 border border-[#00f3ff]/5 rounded-full"></div>
              <div className="absolute inset-24 border border-white/[0.02] rounded-full"></div>
              
              <div className="relative text-center p-16 bg-black border border-white/5 rounded-full z-10 shadow-[0_0_100px_rgba(0,0,0,1)] group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#00ff41]/5 to-[#00f3ff]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                
                <div className="mono text-[8px] mb-6 text-[#00ff41] animate-pulse tracking-[0.5em]">INIT_CORE_DUMP_</div>
                <h4 className="text-3xl font-black mb-10 tracking-tighter leading-none">Access My<br/>Full Profile</h4>
                
                <a 
                  href={RESUME_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-block px-10 py-5 bg-[#00ff41] text-black font-black mono text-xs rounded-sm hover:bg-white transition-all duration-500 shadow-[0_0_40px_rgba(0,255,65,0.3)] hover:shadow-[0_0_60px_rgba(0,255,65,0.6)] hover:scale-105 active:scale-95"
                >
                  DOWNLOAD_CV.PDF
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-40 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-700 mono text-[9px] uppercase tracking-[0.5em]">
          <div>&copy; 2025 Amit Kumar Gupta // Node_Index: 0x992</div>
          <div className="flex gap-10 opacity-40">
            <span className="hover:text-white transition-colors cursor-crosshair">Protocol_V.Alpha</span>
            <span className="hover:text-white transition-colors cursor-crosshair">Latency: 2ms</span>
            <span className="hover:text-white transition-colors cursor-crosshair">Shield: Active</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
