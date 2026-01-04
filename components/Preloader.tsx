
import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  const systemLogs = [
    "> INITIALIZING KERNEL...",
    "> LOADING NEURAL MODULES...",
    "> CONNECTING TO SECURE GATEWAY...",
    "> HANDSHAKING ENCRYPTION KEYS...",
    "> DECRYPTING PROFILE DATA...",
    "> ACCESS GRANTED: AMIT_K_GUPTA",
    "> SYSTEM READY."
  ];

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(".preloader-container", {
          opacity: 0,
          duration: 0.8,
          ease: "power2.inOut",
          onComplete: onComplete
        });
      }
    });

    // Simulated progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 200);

    // Simulated logs
    systemLogs.forEach((log, i) => {
      setTimeout(() => {
        setLogs(prev => [...prev, log]);
      }, i * 350);
    });

    return () => clearInterval(progressInterval);
  }, [onComplete]);

  return (
    <div className="preloader-container fixed inset-0 z-[9999] bg-[#050505] flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-md px-6">
        <div className="mono text-xs mb-8 flex flex-col gap-1">
          {logs.map((log, i) => (
            <div key={i} className={i === logs.length - 1 ? "neon-text-green" : "text-gray-500"}>
              {log}
            </div>
          ))}
        </div>
        
        <div className="relative h-[2px] w-full bg-gray-900 overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-[#00ff41] transition-all duration-300" 
            style={{ width: `${progress}%`, boxShadow: '0 0 10px #00ff41' }}
          />
        </div>
        
        <div className="flex justify-between mt-4">
          <span className="mono text-[10px] uppercase tracking-widest text-gray-500">Booting Protocol</span>
          <span className="mono text-[10px] text-[#00ff41]">{Math.min(100, progress)}%</span>
        </div>
      </div>
      
      {/* Glitch Overlay Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="h-full w-full cyber-grid"></div>
      </div>
    </div>
  );
};

export default Preloader;
