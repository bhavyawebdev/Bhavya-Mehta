import React, { useRef, useState, useEffect } from 'react';
import { motion, useTransform, useScroll, useSpring } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { ArrowRight, Github, Linkedin, ExternalLink } from 'lucide-react';

const titles = [
  "Full Stack Developer",
  "Creative Engineer",
  "Motion-focused Builder",
  "Startup-minded Creator"
];

function TitleRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-20 overflow-hidden inline-flex flex-col items-center md:items-start text-brand-cyan">
      <motion.div
        key={index}
        initial={{ y: 50, filter: 'blur(10px)', opacity: 0 }}
        animate={{ y: 0, filter: 'blur(0px)', opacity: 1 }}
        exit={{ y: -50, filter: 'blur(10px)', opacity: 0 }}
        transition={{ duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] }}
      >
        {titles[index]}
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -450]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  
  return (
    <section id="hero" ref={containerRef} className="relative min-h-[110vh] flex flex-col items-center justify-center pt-24 px-6 md:px-12 overflow-hidden">
      {/* Background Mesh Gradients */}
      <motion.div style={{ opacity }} className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-cyan/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-indigo/10 blur-[120px] animate-pulse delay-700" />
        <div className="absolute top-[40%] left-[30%] w-[20%] h-[20%] rounded-full bg-brand-lavender/5 blur-[100px]" />
      </motion.div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative z-10 w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-6"
          >
            <div className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
            <span className="text-[10px] uppercase tracking-[0.3em] font-body text-white/50">BHAVYA MEHTA / VER. 3.0</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-5xl md:text-7xl xl:text-8xl font-display font-medium leading-[0.95] tracking-tighter mb-8"
          >
            Designing <span className="italic font-light text-gradient animate-gradient-shift">immersive</span> <br />
            web experiences and <br />
            <TitleRotator />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="max-w-xl mx-auto lg:mx-0 text-lg md:text-xl text-white/60 mb-10 leading-relaxed"
          >
            Building high-performance digital identities with modern engineering, cinematic motion, and elite product thinking.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
          >
            <button className="group relative px-8 py-4 rounded-full bg-white text-black font-body font-bold overflow-hidden transition-all active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              <span className="relative z-10 flex items-center gap-2">
                Explore Projects <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-brand-cyan opacity-0 group-hover:opacity-100 transition-opacity translate-y-full group-hover:translate-y-0 duration-300" />
            </button>

            <button className="group relative px-6 py-4 rounded-full glass border-white/10 font-body font-bold text-xs uppercase tracking-widest overflow-hidden transition-all active:scale-95">
              <span className="relative z-10">Access Repository</span>
              <div className="absolute inset-0 translate-y-full group-hover:translate-y-0 bg-white/10 transition-transform duration-300" />
            </button>
            
            <div className="flex items-center gap-2 ml-2">
              <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Ecosystem (Floating Cards) */}
        <div className="relative hidden lg:flex items-center justify-center h-[600px] perspective-1000">
          {/* Main Card (Project Preview) */}
          <motion.div
            style={{ y: y1 }}
            animate={{ 
              rotateX: [2, 8, 2],
              rotateY: [-2, -8, -2]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-[450px] aspect-[4/3] glass rounded-[40px] p-4 relative overflow-hidden shadow-2xl"
          >
            <div className="w-full h-full bg-brand-midnight rounded-2xl overflow-hidden relative">
               <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000" alt="Project" className="w-full h-full object-cover opacity-50" referrerPolicy="no-referrer" />
               <div className="absolute inset-0 bg-linear-to-t from-brand-bg to-transparent" />
               <div className="absolute bottom-6 left-6">
                 <h3 className="text-xl font-display font-medium text-white">Lumina HRM</h3>
                 <p className="text-[10px] text-white/40 uppercase tracking-widest font-body mt-1">Enterprise Intra</p>
               </div>
            </div>
          </motion.div>

          {/* Floating Code Snippet */}
          <motion.div
            style={{ y: y2 }}
            animate={{ 
              x: [0, 10, 0]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-10 right-0 w-[240px] glass p-4 rounded-2xl shadow-2xl border-white/20"
          >
            <div className="flex gap-1.5 mb-3">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500/50" />
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/50" />
              <div className="w-1.5 h-1.5 rounded-full bg-green-500/50" />
            </div>
            <pre className="text-[10px] font-mono text-brand-cyan/80 leading-relaxed">
              <code>{`const identity = {
  name: "Bhavya Mehta",
  role: "Creative Engineer",
  vision: "Elite UI"
};`}</code>
            </pre>
          </motion.div>

          {/* Tech Bubbles */}
          <motion.div
            style={{ y: y3 }}
            animate={{ 
              x: [0, -20, 0]
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-10 left-0 glass p-3 rounded-2xl flex items-center gap-3 backdrop-blur-3xl border-white/20"
          >
             <div className="w-10 h-10 rounded-full bg-brand-indigo/20 flex items-center justify-center font-bold text-xs text-brand-indigo">TS</div>
             <div>
               <p className="text-[10px] font-bold uppercase tracking-tighter text-white">TypeScript</p>
               <p className="text-[8px] text-white/40 italic">Type-Safe Production</p>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
