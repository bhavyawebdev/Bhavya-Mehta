import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { Code2, Cpu, Globe, Layers, Layout, Terminal } from 'lucide-react';

const skills = [
  { name: 'React', icon: Layout, color: '#61DAFB' },
  { name: 'TypeScript', icon: Code2, color: '#3178C6' },
  { name: 'Next.js', icon: Globe, color: '#ffffff' },
  { name: 'Node.js', icon: Terminal, color: '#339933' },
  { name: 'PostgreSQL', icon: Layers, color: '#4169E1' },
  { name: 'AWS', icon: Cpu, color: '#FF9900' },
];

export default function Stack() {
  return (
    <section id="stack" className="py-40 px-6 md:px-12 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-brand-cyan/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between mb-32 gap-12 text-center md:text-left">
          <div>
            <h2 className="text-6xl md:text-8xl font-display font-medium tracking-tighter mb-6 leading-none">Core <br /> <span className="italic font-light opacity-50">Architecture</span></h2>
            <p className="max-w-sm text-lg text-white/40 font-body">Engineered for absolute performance and seamless user flow.</p>
          </div>
          <div className="flex items-center gap-4 py-4 px-8 glass rounded-full border-white/10 group cursor-default">
            <div className="flex -space-x-3">
               {[1,2,3].map(i => <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-bg bg-brand-midnight flex items-center justify-center text-[10px] text-brand-cyan font-bold transition-transform group-hover:translate-x-1 group-hover:-rotate-12">UI</div>)}
            </div>
            <span className="text-[10px] font-body uppercase tracking-[0.3em] text-white/50 italic group-hover:text-brand-cyan transition-colors">Verified Production Ready</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ 
                y: -10,
                rotateX: 10,
                rotateY: -10,
                transition: { duration: 0.3 }
              }}
              className="group perspective-1000"
            >
              <div className="glass h-40 rounded-3xl flex flex-col items-center justify-center gap-4 transition-all duration-300 group-hover:bg-white/10 group-hover:border-brand-cyan/30">
                <div className="p-3 rounded-2xl bg-white/5 transition-transform group-hover:scale-110">
                  <skill.icon size={32} className="text-white/60 group-hover:text-brand-cyan transition-colors" />
                </div>
                <span className="text-xs font-body font-bold uppercase tracking-widest text-white/40 group-hover:text-white">{skill.name}</span>
                
                {/* Magnetic dynamic gradient light */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none overflow-hidden rounded-3xl">
                  <div className="absolute top-0 left-0 w-full h-full bg-radial-[circle_at_var(--x,50%)_var(--y,50%),rgba(103,232,249,0.1),transparent_70%]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
