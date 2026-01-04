
import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const CyberScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollYRef = useRef(0);
  const mousePosRef = useRef({ x: 0, y: 0, nx: 0, ny: 0 });
  const lastMousePosRef = useRef({ x: 0, y: 0 });
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  const [webglError, setWebglError] = useState(false);
  
  const audioEnabledRef = useRef(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const blipTimeoutRef = useRef<number | null>(null);
  const lastScrollTriggerRef = useRef(0);

  // Sync ref with state for use in global listeners to avoid stale closures
  useEffect(() => {
    audioEnabledRef.current = isAudioEnabled;
  }, [isAudioEnabled]);

  const playUISfx = (type: 'click' | 'interaction' | 'copy' | 'scroll') => {
    if (!audioCtxRef.current || !masterGainRef.current || !audioEnabledRef.current) return;
    const ctx = audioCtxRef.current;
    const destination = masterGainRef.current;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    
    g.connect(destination);
    osc.connect(g);
    const now = ctx.currentTime;

    switch (type) {
      case 'click':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1200, now);
        osc.frequency.exponentialRampToValueAtTime(400, now + 0.05);
        g.gain.setValueAtTime(0, now);
        g.gain.linearRampToValueAtTime(0.15, now + 0.002);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.1);
        break;
      case 'interaction':
        osc.type = 'square';
        osc.frequency.setValueAtTime(2400, now);
        g.gain.setValueAtTime(0, now);
        g.gain.linearRampToValueAtTime(0.1, now + 0.005);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.start(now);
        osc.stop(now + 0.1);
        break;
      case 'copy':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.setValueAtTime(1320, now + 0.05);
        g.gain.setValueAtTime(0, now);
        g.gain.linearRampToValueAtTime(0.2, now + 0.01);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.25);
        break;
      case 'scroll':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(150, now);
        g.gain.setValueAtTime(0, now);
        g.gain.linearRampToValueAtTime(0.03, now + 0.001);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
        osc.start(now);
        osc.stop(now + 0.03);
        break;
    }
  };

  const startBlipLoop = (ctx: AudioContext, gain: GainNode) => {
    if (blipTimeoutRef.current) clearTimeout(blipTimeoutRef.current);
    const playBlip = () => {
      if (!audioCtxRef.current || !audioEnabledRef.current) return;
      const bOsc = ctx.createOscillator();
      const bGain = ctx.createGain();
      bOsc.type = 'sine';
      bOsc.frequency.setValueAtTime(800 + Math.random() * 1500, ctx.currentTime);
      bGain.gain.setValueAtTime(0, ctx.currentTime);
      bGain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 0.01);
      bGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);
      bOsc.connect(bGain);
      bGain.connect(gain);
      bOsc.start();
      bOsc.stop(ctx.currentTime + 0.2);
      blipTimeoutRef.current = window.setTimeout(playBlip, 4000 + Math.random() * 6000);
    };
    playBlip();
  };

  const toggleAudio = () => {
    if (!audioCtxRef.current) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;
      const masterGain = ctx.createGain();
      masterGain.gain.value = 0; 
      masterGain.connect(ctx.destination);
      masterGainRef.current = masterGain;

      // --- LAYER 1: Base low hum (Power Grid) ---
      const hum = ctx.createOscillator();
      const humGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      hum.type = 'triangle';
      hum.frequency.setValueAtTime(45, ctx.currentTime);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(120, ctx.currentTime);
      humGain.gain.value = 0.3;
      hum.connect(filter);
      filter.connect(humGain);
      humGain.connect(masterGain);
      hum.start();

      // --- LAYER 2: Server Fan Noise (White Noise) ---
      const bufferSize = 2 * ctx.sampleRate;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;
      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'lowpass';
      noiseFilter.frequency.setValueAtTime(400, ctx.currentTime);
      const noiseGain = ctx.createGain();
      noiseGain.gain.value = 0.03;
      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(masterGain);
      noise.start();

      // --- LAYER 3: Data Processing Pulse (Rhythmic) ---
      const pulseOsc = ctx.createOscillator();
      const pulseGain = ctx.createGain();
      pulseOsc.type = 'sine';
      pulseOsc.frequency.setValueAtTime(60, ctx.currentTime);
      pulseGain.gain.value = 0;
      
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.5; // Every 2 seconds
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.015;
      lfo.connect(lfoGain);
      lfoGain.connect(pulseGain.gain);
      lfo.start();
      
      pulseOsc.connect(pulseGain);
      pulseGain.connect(masterGain);
      pulseOsc.start();
    }

    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }

    const nextState = !isAudioEnabled;
    setIsAudioEnabled(nextState);

    if (masterGainRef.current) {
      const targetGain = nextState ? 0.05 : 0;
      masterGainRef.current.gain.setTargetAtTime(targetGain, audioCtxRef.current.currentTime, 0.1);
      if (nextState) {
        startBlipLoop(audioCtxRef.current, masterGainRef.current);
        playUISfx('interaction');
      } else {
        if (blipTimeoutRef.current) clearTimeout(blipTimeoutRef.current);
      }
    }
  };

  useEffect(() => {
    // SFX Listeners
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('button') || target.closest('a') || target.closest('svg') || target.getAttribute('role') === 'button';
      playUISfx(isInteractive ? 'interaction' : 'click');
    };
    const handleCopy = () => playUISfx('copy');
    const handleScrollSfx = () => {
      scrollYRef.current = window.scrollY;
      const threshold = 100;
      if (Math.abs(scrollYRef.current - lastScrollTriggerRef.current) > threshold) {
        playUISfx('scroll');
        lastScrollTriggerRef.current = scrollYRef.current;
      }
    };

    window.addEventListener('mousedown', handleGlobalClick);
    window.addEventListener('copy', handleCopy);
    window.addEventListener('scroll', handleScrollSfx, { passive: true });

    if (!containerRef.current) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animationFrameId: number;

    try {
      renderer = new THREE.WebGLRenderer({ 
        antialias: false, 
        alpha: true, 
        powerPreference: "high-performance",
        failIfMajorPerformanceCaveat: false 
      });

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x020202);
      scene.fog = new THREE.FogExp2(0x020202, 0.015);

      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.z = 40;

      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      containerRef.current.appendChild(renderer.domElement);

      const sharedIcoGeo = new THREE.IcosahedronGeometry(2, 0);
      const sharedEdgesGeo = new THREE.EdgesGeometry(sharedIcoGeo);
      const greenMat = new THREE.LineBasicMaterial({ color: 0x00ff41, transparent: true, opacity: 0.2 });
      const cyanMat = new THREE.LineBasicMaterial({ color: 0x00f3ff, transparent: true, opacity: 0.2 });

      const gridHelper = new THREE.GridHelper(200, 20, 0x00ff41, 0x111111);
      gridHelper.position.y = -25;
      gridHelper.material.transparent = true;
      gridHelper.material.opacity = 0.1;
      scene.add(gridHelper);

      const pGeometry = new THREE.BufferGeometry();
      const pCount = 1000;
      const posArray = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount * 3; i++) { posArray[i] = (Math.random() - 0.5) * 150; }
      pGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
      const pMaterial = new THREE.PointsMaterial({ size: 0.1, color: 0x00ff41, transparent: true, opacity: 0.3 });
      const particleMesh = new THREE.Points(pGeometry, pMaterial);
      scene.add(particleMesh);

      const trailCount = 500;
      const trailGeometry = new THREE.BufferGeometry();
      const trailPosArray = new Float32Array(trailCount * 3);
      const trailAlphaArray = new Float32Array(trailCount);
      const trailVelArray = new Float32Array(trailCount * 3);
      const trailColorArray = new Float32Array(trailCount * 3);
      for (let i = 0; i < trailCount; i++) { trailAlphaArray[i] = 0; }
      
      trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailPosArray, 3));
      trailGeometry.setAttribute('alpha', new THREE.BufferAttribute(trailAlphaArray, 1));
      trailGeometry.setAttribute('colorAttr', new THREE.BufferAttribute(trailColorArray, 3));
      
      const trailMaterial = new THREE.ShaderMaterial({
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        vertexShader: `
          attribute float alpha;
          attribute vec3 colorAttr;
          varying float vAlpha;
          varying vec3 vColor;
          void main() {
            vAlpha = alpha;
            vColor = colorAttr;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = (2.0 + alpha * 5.0);
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          varying float vAlpha;
          varying vec3 vColor;
          void main() {
            float dist = distance(gl_PointCoord, vec2(0.5));
            if (dist > 0.5) discard;
            gl_FragColor = vec4(vColor, vAlpha * (1.0 - dist * 2.0));
          }
        `
      });
      const trailMesh = new THREE.Points(trailGeometry, trailMaterial);
      scene.add(trailMesh);

      const shapes: THREE.LineSegments[] = [];
      for (let i = 0; i < 12; i++) {
        const line = new THREE.LineSegments(sharedEdgesGeo, (i % 2 === 0 ? cyanMat : greenMat).clone());
        line.position.set((Math.random() - 0.5) * 80, (Math.random() - 0.5) * 60, (Math.random() - 0.5) * 50);
        line.userData = { initialY: line.position.y, parallaxFactor: (Math.random() * 0.1) + 0.05, rotationSpeed: (Math.random() - 0.5) * 0.005, baseOpacity: 0.15 };
        scene.add(line);
        shapes.push(line);
      }

      let trailIndex = 0;
      const raycaster = new THREE.Raycaster();
      const mouseVector = new THREE.Vector2();
      const clock = new THREE.Clock();

      const handleMouseMove = (e: MouseEvent) => {
        const nx = (e.clientX / window.innerWidth - 0.5);
        const ny = (e.clientY / window.innerHeight - 0.5);
        mousePosRef.current = { x: nx * 8, y: ny * 8, nx: nx * 2, ny: -ny * 2 };
      };
      window.addEventListener('mousemove', handleMouseMove, { passive: true });

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const delta = clock.getDelta();
        const time = clock.getElapsedTime();
        const scrollValue = scrollYRef.current;
        const scrollProgress = scrollValue / (document.documentElement.scrollHeight - window.innerHeight || 1);

        camera.position.x += (mousePosRef.current.x - camera.position.x) * 0.05;
        camera.position.y += (-mousePosRef.current.y - camera.position.y) * 0.05;
        camera.lookAt(new THREE.Vector3(0, -scrollProgress * 20, 0));

        const dx = mousePosRef.current.x - lastMousePosRef.current.x;
        const dy = mousePosRef.current.y - lastMousePosRef.current.y;
        const mouseDist = Math.sqrt(dx * dx + dy * dy);
        lastMousePosRef.current = { x: mousePosRef.current.x, y: mousePosRef.current.y };

        if (mouseDist > 0.001) {
          mouseVector.set(mousePosRef.current.nx, mousePosRef.current.ny);
          raycaster.setFromCamera(mouseVector, camera);
          const distToPlane = (10 - camera.position.z) / raycaster.ray.direction.z;
          const spawnPos = raycaster.ray.origin.clone().add(raycaster.ray.direction.multiplyScalar(distToPlane));
          
          for(let i = 0; i < Math.min(Math.ceil(mouseDist * 10), 3); i++) {
            const idx = trailIndex % trailCount;
            trailPosArray[idx * 3] = spawnPos.x + (Math.random() - 0.5);
            trailPosArray[idx * 3 + 1] = spawnPos.y + (Math.random() - 0.5);
            trailPosArray[idx * 3 + 2] = spawnPos.z;
            trailAlphaArray[idx] = 1.0;
            const useCyan = Math.random() > 0.8;
            trailColorArray[idx * 3] = useCyan ? 0.0 : 0.0;
            trailColorArray[idx * 3 + 1] = useCyan ? 0.95 : 1.0;
            trailColorArray[idx * 3 + 2] = useCyan ? 1.0 : 0.25;
            trailVelArray[idx * 3] = (Math.random() - 0.5) * 0.01;
            trailVelArray[idx * 3 + 1] = (Math.random() - 0.5) * 0.01 + 0.005;
            trailVelArray[idx * 3 + 2] = (Math.random() - 0.5) * 0.01;
            trailIndex++;
          }
        }

        particleMesh.rotation.y += delta * 0.03;
        shapes.forEach((s) => {
          s.rotation.y += s.userData.rotationSpeed;
          s.position.y = s.userData.initialY + Math.sin(time + s.userData.initialY) * 0.4 + (scrollValue * s.userData.parallaxFactor);
          (s.material as THREE.LineBasicMaterial).opacity = THREE.MathUtils.clamp(1.0 - (s.position.distanceTo(camera.position) / 100), 0, 1) * s.userData.baseOpacity;
        });

        for (let i = 0; i < trailCount; i++) {
          if (trailAlphaArray[i] > 0) {
            trailAlphaArray[i] -= delta * 1.2;
            trailPosArray[i * 3] += trailVelArray[i * 3];
            trailPosArray[i * 3 + 1] += trailVelArray[i * 3 + 1];
          }
        }
        trailGeometry.attributes.position.needsUpdate = true;
        trailGeometry.attributes.alpha.needsUpdate = true;
        trailGeometry.attributes.colorAttr.needsUpdate = true;
        
        if (renderer) renderer.render(scene, camera);
      };

      animate();

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer?.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener('resize', handleResize);

      return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('mousedown', handleGlobalClick);
        window.removeEventListener('copy', handleCopy);
        window.removeEventListener('scroll', handleScrollSfx);
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
        
        if (renderer) {
          renderer.dispose();
          renderer.forceContextLoss();
          if (containerRef.current && renderer.domElement && containerRef.current.contains(renderer.domElement)) {
            containerRef.current.removeChild(renderer.domElement);
          }
        }
        
        sharedIcoGeo.dispose();
        sharedEdgesGeo.dispose();
        greenMat.dispose();
        cyanMat.dispose();
        pGeometry.dispose();
        pMaterial.dispose();
        trailGeometry.dispose();
        trailMaterial.dispose();

        if (audioCtxRef.current) audioCtxRef.current.close();
        if (blipTimeoutRef.current) clearTimeout(blipTimeoutRef.current);
      };

    } catch (e) {
      console.warn("CyberScene: WebGL context creation blocked or unsupported. Enabling fallback.", e);
      setWebglError(true);
      return () => {
        window.removeEventListener('mousedown', handleGlobalClick);
        window.removeEventListener('copy', handleCopy);
        window.removeEventListener('scroll', handleScrollSfx);
        if (audioCtxRef.current) audioCtxRef.current.close();
      };
    }
  }, []);

  return (
    <>
      {/* Background Container */}
      <div 
        ref={containerRef} 
        className={`fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000 ${webglError ? 'bg-[#050505] cyber-grid opacity-20' : ''}`} 
      />
      
      {/* Failover Static Layer */}
      {webglError && (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(circle_at_50%_50%,_rgba(0,255,65,0.05)_0%,_transparent_50%)]"></div>
          <div className="absolute bottom-10 right-10 mono text-[8px] text-gray-800 opacity-50 uppercase tracking-widest">
            Render_Failover_Active // CPU_Bound_Mode
          </div>
        </div>
      )}

      {/* Neural Audio Interface HUD */}
      <div className="fixed bottom-8 right-8 z-[100] flex items-center gap-4">
        <button 
          onClick={(e) => { e.stopPropagation(); toggleAudio(); }}
          className="group relative flex items-center gap-4 px-6 py-3 bg-black/80 backdrop-blur-xl border border-white/10 rounded-sm hover:border-[#00ff41]/50 hover:shadow-[0_0_20px_rgba(0,255,65,0.25)] transition-all duration-500 overflow-hidden"
        >
          {/* Module Accents */}
          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/20 group-hover:border-[#00ff41]/50 transition-colors"></div>
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/20 group-hover:border-[#00ff41]/50 transition-colors"></div>
          
          <div className="flex flex-col items-start gap-0.5">
            <div className="flex items-center gap-2">
              <div className={`w-1.5 h-1.5 rounded-full ${isAudioEnabled ? 'bg-[#00ff41] shadow-[0_0_8px_#00ff41] animate-pulse' : 'bg-red-500/40'}`}></div>
              <span className="mono text-[7px] uppercase tracking-[0.3em] text-gray-500 group-hover:text-gray-300">
                Neural_Audio_Interface
              </span>
            </div>
            <span className={`mono text-[10px] font-bold tracking-widest transition-all duration-300 ${isAudioEnabled ? 'text-[#00ff41]' : 'text-gray-500'}`}>
              {isAudioEnabled ? 'AUDIO :: ONLINE' : 'AUDIO :: OFFLINE'}
            </span>
          </div>

          <div className="flex gap-[3px] items-end h-6 ml-4 border-l border-white/10 pl-4">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div 
                key={i} 
                className={`w-[2px] rounded-t-sm transition-all duration-500 ${isAudioEnabled ? 'bg-[#00ff41]' : 'bg-white/5 h-1'}`}
                style={{ 
                  height: isAudioEnabled ? `${25 + Math.random() * 75}%` : '4px',
                  animation: isAudioEnabled ? `audio-bar-pulse ${0.3 + i * 0.1}s infinite alternate ease-in-out` : 'none',
                  animationDelay: `${i * 0.05}s`
                }}
              />
            ))}
          </div>
          
          <div className="absolute inset-0 bg-[#00ff41]/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes audio-bar-pulse {
          0% { height: 25%; opacity: 0.5; transform: scaleY(1); }
          100% { height: 100%; opacity: 1; transform: scaleY(1.15); }
        }
      `}} />
    </>
  );
};

export default CyberScene;
