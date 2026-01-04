
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RESUME_LINK } from '../constants';
import SocialIcons from './SocialIcons';

const Hero: React.FC = () => {
  const nameRef = useRef<HTMLHeadingElement>(null);
  const avatarWrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    
    // 1. Cinematic Entry Timeline
    tl.fromTo(".hero-hud", { opacity: 0, y: -20 }, { opacity: 0.3, y: 0, duration: 1 })
      .fromTo(avatarWrapperRef.current, 
        { scale: 0.8, opacity: 0, y: 60, filter: 'blur(20px)' }, 
        { scale: 1, opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.8, ease: "expo.out" }, 
        "-=0.6"
      )
      .fromTo(nameRef.current, { y: 60, opacity: 0, skewY: 5 }, { y: 0, opacity: 1, skewY: 0, duration: 1.5, ease: "expo.out" }, "-=1.2")
      .fromTo(".hero-desc", { opacity: 0, scale: 0.95 }, { opacity: 0.7, scale: 1, duration: 1.2, ease: "power4.out" }, "-=1")
      .fromTo(".hero-btn", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power4.out" }, "-=0.8")
      .fromTo(".hero-socials", { opacity: 0 }, { opacity: 1, duration: 1 }, "-=0.5");

    // 2. Continuous Ambient "Life" Animations
    gsap.to(avatarWrapperRef.current, {
      y: "-=14",
      duration: 3.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".avatar-glow", {
      opacity: 0.8,
      scale: 1.15,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".avatar-ring-rotate", {
      rotate: 360,
      duration: 45,
      repeat: -1,
      ease: "none"
    });

    // 3. Parallax Depth Logic
    gsap.to(avatarWrapperRef.current, {
      y: 160, 
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    // 4. Scanline Sweep Interaction Logic
    const scanlineSweep = gsap.to(".scan-sweep", {
      top: "120%",
      duration: 1.5,
      repeat: -1,
      ease: "power2.inOut",
      paused: true
    });
    
    avatarWrapperRef.current?.addEventListener('mouseenter', () => scanlineSweep.play());
    avatarWrapperRef.current?.addEventListener('mouseleave', () => scanlineSweep.pause().progress(0));

  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!avatarWrapperRef.current) return;
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    
    // Magnetic / Tilt Calc
    const x = (clientX - left - width / 2) / 12;
    const y = (clientY - top - height / 2) / 12;

    gsap.to(avatarWrapperRef.current, {
      rotateX: -y,
      rotateY: x,
      x: x * 0.5,
      y: y * 0.5,
      duration: 0.4,
      ease: "power2.out"
    });
    
    // Micro Glitch Trigger
    if (Math.random() > 0.95) {
      gsap.fromTo(".avatar-glitch-overlay", 
        { opacity: 0.4, x: -5 }, 
        { opacity: 0, x: 5, duration: 0.05, repeat: 1, yoyo: true }
      );
    }
  };

  const handleMouseLeave = () => {
    gsap.to(avatarWrapperRef.current, {
      rotateX: 0,
      rotateY: 0,
      x: 0,
      y: 0,
      duration: 1,
      ease: "elastic.out(1, 0.4)"
    });
  };

  return (
    <section id="hero" ref={containerRef} className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-32 pb-20 overflow-hidden">
      {/* Dynamic HUD Grid Backdrop */}
      <div className="hero-hud absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-5xl pointer-events-none flex justify-between mono text-[8px] text-gray-800 px-10">
        <div>[ NODE_ALPHA_IDENTIFIED ]</div>
        <div>[ PROTOCOL_V7.2_STABLE ]</div>
      </div>

      <div className="z-10 text-center flex flex-col items-center w-full">
        {/* Cinematic Advanced Avatar */}
        <div 
          ref={avatarWrapperRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative mb-16 w-56 h-56 md:w-80 md:h-80 group cursor-pointer"
          style={{ perspective: '1200px' }}
        >
          {/* Animated Halo Rings */}
          <div className="avatar-ring-rotate absolute -inset-10 border border-dashed border-[#00ff41]/10 rounded-full pointer-events-none"></div>
          <div className="avatar-ring-rotate absolute -inset-14 border border-[#00f3ff]/5 rounded-full pointer-events-none" style={{ animationDirection: 'reverse', animationDuration: '60s' }}></div>
          
          <div className="avatar-glow absolute inset-0 bg-[#00ff41]/15 rounded-full blur-[80px] opacity-40 -z-10"></div>
          
          {/* Profile Frame */}
          <div className="relative w-full h-full rounded-full p-1.5 bg-black border border-white/5 shadow-[0_0_60px_rgba(0,0,0,0.8)] overflow-hidden">
            <div className="absolute inset-0 border-2 border-[#00ff41] rounded-full z-20 pointer-events-none opacity-30 group-hover:opacity-100 group-hover:shadow-[0_0_30px_rgba(0,255,65,0.4)] transition-all duration-500"></div>
            
            {/* The Image */}
            <img 
              ref={imageRef}
              src="https://i.ibb.co/5xjByzwc/1755163674934.jpg" 
              alt="Amit Kumar Gupta" 
              className="w-full h-full object-cover rounded-full grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
              style={{ 
                objectPosition: '50% var(--avatar-focus-y, 12%)',
                transform: 'scale(var(--avatar-scale, 1.05))'
              }}
              loading="lazy"
            />
            
            {/* HUD Scan-Sweep Effect */}
            <div className="scan-sweep absolute -top-[10%] left-0 w-full h-8 bg-gradient-to-b from-transparent via-[#00ff41]/40 to-transparent pointer-events-none z-30 opacity-0 group-hover:opacity-100"></div>
            
            {/* Glitch Overlay */}
            <div className="avatar-glitch-overlay absolute inset-0 bg-[#00ff41]/15 opacity-0 pointer-events-none z-25"></div>
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,transparent_50%,rgba(0,0,0,0.7)_100%)] z-20"></div>
          </div>

          {/* Identity Tag */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#00ff41] text-black mono text-[9px] font-black px-6 py-2.5 rounded-sm z-40 shadow-[0_0_30px_#00ff41] tracking-[0.3em] whitespace-nowrap uppercase scale-90 group-hover:scale-100 transition-transform">
            AMIT_K_GUPTA // SEC_LEVEL_4
          </div>
        </div>

        <div className="mono text-[9px] uppercase tracking-[0.6em] mb-8 neon-text-green opacity-50">
          Sync_Handshake :: Established // Access_Authorized
        </div>
        
        <h1 ref={nameRef} className="wide text-5xl md:text-9xl font-black tracking-tighter mb-6 glitch-text cursor-default">
          AMIT <span className="text-transparent" style={{ WebkitTextStroke: '1px #00ff41' }}>GUPTA</span>
        </h1>
        
        <div className="hero-desc tech text-[10px] md:text-xs text-gray-500 mb-14 flex flex-col md:flex-row items-center gap-6 justify-center tracking-[0.2em] uppercase">
          <span className="px-5 py-2.5 border border-white/5 bg-white/5 rounded-sm backdrop-blur-md">Process Consultant</span>
          <span className="text-[#00f3ff] opacity-80">[ Fintech_Architecture ]</span>
          <span className="text-[#ff003c] font-black underline decoration-[#ff003c]/30 underline-offset-8">Cybersecurity_Practitioner</span>
        </div>

        <div className="hero-btn mb-16">
          <a 
            href={RESUME_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-6 px-16 py-6 bg-transparent overflow-hidden clip-path-cyber transition-all duration-500 hover:scale-105"
          >
            {/* Magnetic Hover Background */}
            <div className="absolute inset-0 bg-[#00ff41]/5 group-hover:bg-[#00ff41]/15 border border-[#00ff41]/20 transition-all"></div>
            
            {/* Glow Sweep Line */}
            <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-[#00ff41]/20 to-transparent group-hover:left-[100%] transition-all duration-1000 ease-in-out"></div>
            
            <div className="absolute top-0 left-0 w-full h-[1px] bg-[#00ff41] animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[#00ff41] opacity-20"></div>
            
            <span className="relative wide font-black text-[#00ff41] text-xl tracking-widest">GET_RESUME.CORE</span>
            <svg className="w-6 h-6 text-[#00ff41] group-hover:translate-x-2 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        <div className="hero-socials">
          <SocialIcons staggerClass="hero-social-stagger" />
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6 opacity-20 group hover:opacity-50 transition-opacity">
        <div className="mono text-[8px] uppercase tracking-[0.4em] animate-pulse">Initialize Deep_Scroll</div>
        <div className="w-[1px] h-16 bg-gradient-to-b from-[#00ff41] via-[#00ff41]/50 to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
