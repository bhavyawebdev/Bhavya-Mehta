import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { User, Cpu, Shield, Zap } from 'lucide-react';

const stats = [
  { label: 'Systems Engineered', value: '40+', icon: Cpu },
  { label: 'Code Efficiency', value: '99.9%', icon: Zap },
  { label: 'Security Protocols', value: 'Lvl 4', icon: Shield },
];

export default function About() {
  return (
    <section id="about" className="py-40 px-6 md:px-12 relative overflow-hidden bg-brand-bg">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Header Area */}
          <div className="lg:col-span-12 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-4"
            >
              <div className="w-12 h-[1px] bg-brand-cyan" />
              <span className="text-xs font-body tracking-[0.5em] uppercase text-brand-cyan">Identity System</span>
            </motion.div>
            <h2 className="text-6xl md:text-9xl font-display font-medium tracking-tighter leading-none mb-4">
              Architecting <br /> <span className="opacity-40 italic font-light">Human-Centric</span> Systems.
            </h2>
          </div>

          {/* Identity Card (Responsive) */}
          <div className="lg:col-span-5 relative group">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass rounded-[48px] p-8 md:p-12 relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-indigo/10 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2" />
              
              <div className="relative z-10">
                <div className="w-20 h-20 rounded-3xl glass border-white/20 mb-8 flex items-center justify-center text-white/40 group-hover:text-brand-cyan transition-colors">
                  <User size={32} />
                </div>
                <h3 className="text-3xl font-display font-medium mb-6">Bhavya Mehta</h3>
                <p className="text-lg text-white/50 leading-relaxed font-body mb-10">
                  I specialize in building redundant, high-uptime digital identities. My work lies at the intersection of structural engineering and creative motion. I don't just build websites; I design digital nervous systems for modern startups.
                </p>
                
                <div className="space-y-6">
                  {stats.map((stat, i) => (
                    <div key={stat.label} className="flex items-center justify-between pb-6 border-b border-white/5">
                      <div className="flex items-center gap-4">
                        <stat.icon size={16} className="text-brand-cyan" />
                        <span className="text-[10px] uppercase tracking-widest text-white/30 font-body">{stat.label}</span>
                      </div>
                      <span className="text-lg font-display font-medium">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Narrative Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div className="space-y-6">
                <h4 className="text-sm font-body font-bold uppercase tracking-[0.4em] text-white/20">Our Philosophy</h4>
                <p className="text-2xl md:text-4xl font-display leading-tight tracking-tight">
                  "Perfect code is invisible. <br /> 
                  <span className="text-white/40 italic">Elite UI is felt, not seen.</span>"
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <h5 className="text-[10px] font-body font-bold uppercase tracking-widest text-brand-cyan">Modern Stack</h5>
                  <p className="text-sm text-white/40 leading-relaxed font-body">
                    Leveraging the latest in distributed computing and reactive UI frameworks to deliver sub-second response times and cinematic experiences.
                  </p>
                </div>
                <div className="space-y-4">
                  <h5 className="text-[10px] font-body font-bold uppercase tracking-widest text-brand-lavender">Performance Logic</h5>
                  <p className="text-sm text-white/40 leading-relaxed font-body">
                    Every animation is data-driven. Every motion serves a purpose. We optimize for the human eye, ensuring fluidity that feels native to the user.
                  </p>
                </div>
              </div>

              <motion.div 
                whileHover={{ x: 10 }}
                className="inline-flex items-center gap-4 py-4 px-8 glass rounded-full border-white/10 cursor-pointer group"
              >
                <span className="text-xs font-body font-bold uppercase tracking-[0.2em]">Read Deployment Log</span>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-brand-cyan group-hover:text-black transition-all">
                  <Zap size={14} />
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
