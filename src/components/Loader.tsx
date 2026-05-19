import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { cn } from '@/src/lib/utils';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [phase, setPhase] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeline = gsap.timeline();

    // Phase 1: Void (handled by initial state)
    
    // Phase 2: System Activation (Scan line)
    timeline.to({}, { duration: 1.5 }); // Static pause
    timeline.call(() => setPhase(2));
    
    // Phase 3: Name Construction
    timeline.to({}, { duration: 2 });
    timeline.call(() => setPhase(3));
    
    // Phase 4: Digital Ignition
    timeline.to({}, { duration: 2 });
    timeline.call(() => setPhase(4));

    // Finish
    timeline.to({}, { duration: 1.5 });
    timeline.call(onComplete);

    return () => {
      timeline.kill();
    };
  }, [onComplete]);

  return (
    <div ref={containerRef} className="fixed inset-0 z-50 bg-[#070B14] flex flex-col items-center justify-center overflow-hidden">
      {/* Cinematic Grain Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      <AnimatePresence mode="wait">
        {phase === 2 && (
          <motion.div
            key="scan"
            initial={{ top: '0%' }}
            animate={{ top: '100%' }}
            transition={{ duration: 2, ease: "linear" }}
            className="absolute left-0 w-full h-[1px] bg-brand-cyan/50 shadow-[0_0_20px_rgba(103,232,249,0.5)] z-10"
          />
        )}
      </AnimatePresence>

      <div className="relative z-20">
        <AnimatePresence>
          {phase >= 3 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center"
            >
              <h1 className="text-6xl md:text-8xl font-display font-medium tracking-tighter text-white overflow-hidden flex">
                {"BHAVYA MEHTA".split("").map((char, index) => (
                  <motion.span
                    key={index}
                    initial={{ y: 100, opacity: 0, filter: 'blur(20px)' }}
                    animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                    transition={{
                      duration: 0.8,
                      delay: index * 0.05,
                      ease: [0.2, 0.65, 0.3, 0.9]
                    }}
                    className={cn(char === " " ? "w-8" : "")}
                  >
                    {char}
                  </motion.span>
                ))}
              </h1>
              
              {phase >= 4 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1 }}
                  className="mt-6 flex flex-col items-center gap-4"
                >
                  <motion.span 
                    initial={{ opacity: 0, tracking: "0.1em" }}
                    animate={{ opacity: 1, tracking: "0.5em" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="text-sm font-display font-medium text-brand-cyan uppercase"
                  >
                    Full Stack Developer
                  </motion.span>
                  <div className="flex items-center gap-4">
                    <div className="h-[1px] w-12 bg-white/20" />
                    <span className="text-[10px] font-body tracking-[0.4em] text-white/40 uppercase">System Initializing</span>
                    <div className="h-[1px] w-12 bg-white/20" />
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              opacity: 0 
            }}
            animate={{ 
              y: [null, "-20%"],
              opacity: [0, 0.5, 0]
            }}
            transition={{ 
              duration: Math.random() * 5 + 5, 
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute w-1 h-1 bg-brand-cyan/20 rounded-full blur-[1px]"
          />
        ))}
      </div>
    </div>
  );
}
