import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { ExternalLink, ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "Lumina HRM",
    category: "SaaS INFRASTRUCTURE",
    description: "Enterprise-grade human resource management system focused on scalability and real-time data visualiztion.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
    tags: ["Next.js", "PostgreSQL", "TurboRepo"],
  },
  {
    id: 2,
    title: "Yogami",
    category: "MODERN WELLNESS",
    description: "A meditative yoga experience platform with AI-powered posture correction and immersive soundscapes.",
    image: "https://images.unsplash.com/photo-1545208393-21c8ad08a10f?auto=format&fit=crop&q=80&w=1200",
    tags: ["React Media", "TensorFlow.js", "WebAudio"],
  },
  {
    id: 3,
    title: "Bella Vista",
    category: "LUXURY REAL ESTATE",
    description: "High-end property showcase using cinematic transitions and interactive 3D floor plans.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
    tags: ["Three.js", "Framer Motion", "GSAP"],
  }
];

function Card({ project, className }: { project: typeof projects[0], className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={cn(
        "group relative glass rounded-[48px] overflow-hidden cursor-pointer perspective-1000",
        className
      )}
    >
      <div style={{ transform: "translateZ(50px)" }} className="absolute inset-0 z-0">
        <img 
          src={project.image} 
          alt={`${project.title} - ${project.category}`} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-30 grayscale group-hover:grayscale-0 group-hover:opacity-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-t from-brand-bg via-brand-bg/60 to-transparent" />
      </div>

      <div style={{ transform: "translateZ(75px)" }} className="relative z-10 h-full p-6 md:p-12 flex flex-col justify-end">
        <div className="mb-6 flex flex-wrap gap-2">
           {project.tags.map(tag => (
             <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-body uppercase tracking-[0.2em] text-white/40 group-hover:text-white group-hover:bg-white/10 transition-all">
               {tag}
             </span>
           ))}
        </div>

        <h3 className="text-xs font-body font-bold uppercase tracking-[0.5em] text-brand-cyan/50 mb-3">{project.category}</h3>
        <h2 className="text-3xl md:text-6xl font-display font-medium tracking-tighter mb-4 group-hover:text-white transition-colors">{project.title}</h2>
        <p className="max-w-md text-sm text-white/40 font-body leading-relaxed mb-8 group-hover:text-white/70 transition-colors">
          {project.description}
        </p>

        <div className="flex items-center gap-6">
          <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white group/btn">
            View Project <ExternalLink size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          </button>
          <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/30 group/btn hover:text-white transition-colors">
            Process Log <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity bg-radial-[circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),white,transparent_70%]" />
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-40 px-6 md:px-12 bg-brand-bg">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="w-12 h-[1px] bg-brand-cyan mb-6"
            />
            <h2 className="text-6xl md:text-9xl font-display font-medium tracking-tighter mb-8 leading-none">Selected <br /> <span className="text-gradient">Artifacts</span></h2>
            <p className="max-w-md text-lg text-white/40 leading-relaxed font-body">
              A gallery of high-performance digital systems engineered with cinematic intent and structural integrity.
            </p>
          </div>
          <div className="hidden xl:block">
            <div className="text-[140px] font-display font-bold leading-none text-white/[0.02] select-none translate-y-10">
              ELITE<span className="text-brand-cyan/[0.05]">OPS</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-12">
          <Card project={projects[0]} className="min-h-[700px] w-full" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
             <Card project={projects[1]} className="min-h-[550px]" />
             <Card project={projects[2]} className="min-h-[550px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
