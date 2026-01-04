
import React, { useEffect, useState, useRef } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Preloader from './components/Preloader';
import CyberScene from './components/CyberScene';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Navigation from './components/Navigation';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!isLoading) {
      // 1. Initialize Lenis Smooth Scroll
      const lenis = new Lenis({
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
      });

      lenisRef.current = lenis;

      const raf = (time: number) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);

      lenis.on('scroll', ScrollTrigger.update);

      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });

      gsap.ticker.lagSmoothing(0);

      // 2. Global Section Transition & Reveal Engine
      const sections = gsap.utils.toArray('section');
      sections.forEach((section: any) => {
        gsap.fromTo(section, 
          { 
            filter: 'blur(10px)',
            scale: 0.95,
            opacity: 0,
            y: 30
          },
          { 
            filter: 'blur(0px)',
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 1.5,
            ease: "expo.out",
            scrollTrigger: {
              trigger: section,
              start: "top 90%",
              end: "top 50%",
              scrub: 1.5,
              toggleActions: "play none none reverse"
            }
          }
        );
      });

      // 3. Typography Stagger Engine
      const typoParagraphs = gsap.utils.toArray('.dynamic-typo p');
      typoParagraphs.forEach((p: any) => {
        gsap.fromTo(p, 
          { opacity: 0, y: 20, filter: 'blur(4px)' },
          { 
            opacity: 1, y: 0, filter: 'blur(0px)',
            duration: 1.2, 
            ease: "power3.out",
            scrollTrigger: {
              trigger: p,
              start: "top 92%",
              toggleActions: "play none none none"
            }
          }
        );
      });

      ScrollTrigger.refresh();

      return () => {
        lenis.destroy();
        ScrollTrigger.getAll().forEach(t => t.kill());
      };
    }
  }, [isLoading]);

  const handleLoaded = () => {
    setIsLoading(false);
  };

  return (
    <div className="relative min-h-screen selection:bg-[#00ff41] selection:text-black">
      {isLoading ? (
        <Preloader onComplete={handleLoaded} />
      ) : (
        <>
          <Navigation />
          <CyberScene />
          <main className="relative z-10 w-full overflow-hidden">
            <Hero />
            <About />
            <Experience />
            <Skills />
            <Education />
            <Contact />
            
            {/* Ambient HUD Components */}
            <div className="fixed inset-0 pointer-events-none z-0 border-[30px] border-white/[0.01] opacity-30 hidden lg:block"></div>
            
            <div className="fixed top-1/2 left-8 -translate-y-1/2 flex flex-col gap-16 z-50 pointer-events-none opacity-10 hidden lg:flex">
              <div className="mono text-[8px] rotate-90 origin-left tracking-[0.5em] neon-text-green uppercase whitespace-nowrap">Node_Status :: Stable</div>
              <div className="mono text-[8px] rotate-90 origin-left tracking-[0.5em] neon-text-cyan uppercase whitespace-nowrap mt-40">Encryption :: Active</div>
            </div>
            
            <div className="fixed bottom-8 left-8 z-50 pointer-events-none mono text-[8px] text-gray-800 hidden lg:block">
              // SECURE_CONNECTION_ESTABLISHED<br/>
              // TARGET: AMIT_K_GUPTA_DATA_CORE
            </div>
          </main>
        </>
      )}
    </div>
  );
};

export default App;
