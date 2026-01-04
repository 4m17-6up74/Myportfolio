
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SOCIAL_LINKS } from '../constants';

// Register ScrollTrigger if not already registered globally
gsap.registerPlugin(ScrollTrigger);

interface SocialIconsProps {
  className?: string;
  staggerClass?: string;
}

const SocialIcons: React.FC<SocialIconsProps> = ({ className = "", staggerClass = "" }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Entrance Animation: Staggered Fade-in + Slide-up
    gsap.fromTo(`.${staggerClass}`, 
      { 
        y: 30, 
        opacity: 0,
        scale: 0.9
      },
      { 
        y: 0,
        opacity: 1, 
        scale: 1,
        stagger: 0.12, 
        duration: 1.4, 
        ease: "expo.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 92%", 
          toggleActions: "play none none none"
        }
      }
    );

    // Subtle Idle Floating (Individualized)
    const iconWrappers = containerRef.current.querySelectorAll('.social-icon-wrapper');
    iconWrappers.forEach((icon, i) => {
      gsap.to(icon, {
        y: -4,
        duration: 2 + i * 0.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });

    // Continuous Instagram Gradient Animation (Idle)
    const instaGlow = containerRef.current.querySelector('[data-id="instagram"] .glow-bg');
    if (instaGlow) {
      gsap.to(instaGlow, {
        backgroundPosition: '100% 50%',
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: "none"
      });
    }

    // Cleanup ScrollTriggers on unmount
    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === containerRef.current) st.kill();
      });
    };
  }, [staggerClass]);

  const onMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = e.currentTarget;
    const ripple = el.querySelector('.ripple-element');
    const glowBg = el.querySelector('.glow-bg');
    const tooltip = el.querySelector('.cyber-tooltip');
    
    // Ripple effect
    gsap.fromTo(ripple, 
      { scale: 0.5, opacity: 1 },
      { scale: 2, opacity: 0, duration: 0.6, ease: "power2.out" }
    );

    // Tooltip Entrance
    gsap.fromTo(tooltip,
      { y: 10, opacity: 0, scale: 0.8 },
      { y: 0, opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }
    );

    // Specific Hover Gradients for GitHub and LinkedIn
    if (id === 'github') {
      gsap.to(glowBg, {
        background: 'linear-gradient(45deg, #00ff41, #008f25, #00ff41)',
        backgroundSize: '200% 200%',
        duration: 0.4
      });
      gsap.to(glowBg, {
        backgroundPosition: '100% 100%',
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    } else if (id === 'linkedin') {
      gsap.to(glowBg, {
        background: 'linear-gradient(45deg, #00f3ff, #0077b5, #00f3ff)',
        backgroundSize: '200% 200%',
        duration: 0.4
      });
      gsap.to(glowBg, {
        backgroundPosition: '100% 100%',
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }

    // Increase glow intensity
    gsap.to(glowBg, {
      opacity: 1,
      duration: 0.4,
      ease: "power2.out"
    });

    // Pulse scale & rotation for tactile feel
    gsap.to(el, {
      scale: 1.15,
      rotate: 4,
      duration: 0.3,
      ease: "power2.out"
    });
  };

  const onMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(el.querySelector('.magnetic-target'), {
      x: x * 0.4,
      y: y * 0.4,
      duration: 0.3,
      ease: "power2.out"
    });
  };

  const onMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = e.currentTarget;
    const glowBg = el.querySelector('.glow-bg');
    const tooltip = el.querySelector('.cyber-tooltip');

    gsap.killTweensOf(glowBg); // Stop hover gradient shifts

    // Tooltip Exit
    gsap.to(tooltip, {
      y: 5,
      opacity: 0,
      scale: 0.9,
      duration: 0.2,
      ease: "power2.in"
    });

    gsap.to(el.querySelector('.magnetic-target'), {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.3)"
    });

    // Reset backgrounds to base states
    if (id === 'github' || id === 'linkedin') {
      gsap.to(glowBg, {
        background: 'rgba(255, 255, 255, 0.05)',
        backgroundSize: '100% 100%',
        duration: 0.5
      });
    } else if (id === 'instagram') {
      // Return to idle insta animation
      gsap.to(glowBg, {
        backgroundPosition: '0% 50%',
        duration: 0.5,
        onComplete: () => {
          gsap.to(glowBg, {
            backgroundPosition: '100% 50%',
            duration: 10,
            repeat: -1,
            yoyo: true,
            ease: "none"
          });
        }
      });
    }

    // Reset glow intensity
    gsap.to(glowBg, {
      opacity: id === 'instagram' ? 0.3 : 0.05,
      duration: 0.5
    });

    // Reset scale and rotation
    gsap.to(el, {
      scale: 1,
      rotate: 0,
      duration: 0.5,
      ease: "power2.out"
    });
  };

  const socialData = [
    { 
      id: 'github', 
      link: SOCIAL_LINKS.github, 
      label: 'GitHub Profile', 
      color: '#00ff41',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.416-4.041-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      )
    },
    { 
      id: 'linkedin', 
      link: SOCIAL_LINKS.linkedin, 
      label: 'LinkedIn Profile', 
      color: '#00f3ff',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      )
    },
    { 
      id: 'instagram', 
      link: SOCIAL_LINKS.instagram, 
      label: 'Instagram Profile', 
      color: '#ff003c',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.063 1.366-.333 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.063-2.633-.333-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.073 4.948.073s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.058-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.058-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.209-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      )
    }
  ];

  return (
    <div ref={containerRef} className={`flex gap-6 ${className}`}>
      {socialData.map((social) => (
        <div key={social.id} className="social-icon-wrapper" data-id={social.id}>
          <a 
            href={social.link}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={(e) => onMouseEnter(e, social.id)}
            onMouseMove={onMouseMove}
            onMouseLeave={(e) => onMouseLeave(e, social.id)}
            className={`group relative flex items-center justify-center w-12 h-12 ${staggerClass}`}
            aria-label={social.label}
          >
            {/* Cyber Tooltip */}
            <span 
              className="cyber-tooltip absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-black border border-white/10 text-[9px] mono uppercase tracking-[0.2em] text-white opacity-0 whitespace-nowrap z-50 pointer-events-none origin-bottom"
              style={{ 
                boxShadow: `0 0 15px ${social.color}20`,
                borderColor: `${social.color}40`
              }}
            >
              <span className="relative z-10">{social.label}</span>
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-1 h-1 border-t border-l" style={{ borderColor: social.color }}></div>
              <div className="absolute bottom-0 right-0 w-1 h-1 border-b border-r" style={{ borderColor: social.color }}></div>
            </span>

            {/* Ripple Element */}
            <div className="ripple-element absolute inset-0 border-2 border-[var(--glow-color)] rounded-lg opacity-0 pointer-events-none z-0" style={{ '--glow-color': social.color } as React.CSSProperties}></div>

            {/* Icon Content */}
            <div className="magnetic-target relative z-10 text-gray-400 group-hover:text-white transition-colors duration-300">
              {social.icon}
            </div>

            {/* Glowing Border Background */}
            <div 
              className="glow-bg absolute inset-0 border border-white/5 bg-white/5 rounded-lg group-hover:border-[var(--glow-color)] transition-all duration-300" 
              style={{ 
                '--glow-color': social.color,
                background: social.id === 'instagram' ? 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' : '',
                backgroundSize: social.id === 'instagram' ? '400% 400%' : '',
                opacity: social.id === 'instagram' ? 0.3 : 0.05
              } as React.CSSProperties}
            ></div>
            
            {/* Neon Glow Pulse */}
            <div className="absolute inset-0 bg-[var(--glow-color)] opacity-0 blur-xl group-hover:opacity-20 transition-opacity duration-300" style={{ '--glow-color': social.color } as React.CSSProperties}></div>
          </a>
        </div>
      ))}
    </div>
  );
};

export default SocialIcons;
