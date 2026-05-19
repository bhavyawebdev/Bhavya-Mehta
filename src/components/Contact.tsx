import { motion } from 'motion/react';
import { Mail, ArrowUpRight, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 bg-[#070B14]">
      <div className="max-w-7xl mx-auto glass rounded-[40px] md:rounded-[60px] p-6 md:p-24 relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-cyan/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20">
          <div>
            <h2 className="text-5xl md:text-8xl font-display font-medium tracking-tighter mb-8 italic">
              Let's <br /> 
              Engineer <br /> 
              the Future.
            </h2>
            <div className="mt-12 space-y-6">
               <a href="mailto:bhavyamehta2819@gmail.com" className="flex items-center gap-4 text-xl md:text-2xl font-display group">
                 <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-brand-cyan group-hover:text-black transition-colors">
                   <Mail size={20} />
                 </div>
                 <span className="border-b border-white/20 group-hover:border-brand-cyan transition-colors">bhavyamehta2819@gmail.com</span>
                 <ArrowUpRight size={24} className="opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
               </a>
            </div>
          </div>

          <div className="flex flex-col justify-center">
             <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
               <div className="space-y-4 group">
                 <label className="text-[10px] font-body uppercase tracking-[0.4em] text-white/40 block group-focus-within:text-brand-cyan transition-colors">Your Name</label>
                 <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-transparent border-b border-white/10 py-6 focus:outline-none focus:border-brand-cyan transition-all font-display text-2xl placeholder:opacity-20 focus:translate-x-2"
                 />
               </div>
               <div className="space-y-4 group">
                 <label className="text-[10px] font-body uppercase tracking-[0.4em] text-white/40 block group-focus-within:text-brand-cyan transition-colors">Email Address</label>
                 <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full bg-transparent border-b border-white/10 py-6 focus:outline-none focus:border-brand-cyan transition-all font-display text-2xl placeholder:opacity-20 focus:translate-x-2"
                 />
               </div>
               <div className="space-y-4 group">
                 <label className="text-[10px] font-body uppercase tracking-[0.4em] text-white/40 block group-focus-within:text-brand-cyan transition-colors">Tell me about your vision</label>
                 <textarea 
                  rows={2}
                  placeholder="I want to build..."
                  className="w-full bg-transparent border-b border-white/10 py-6 focus:outline-none focus:border-brand-cyan transition-all font-display text-2xl placeholder:opacity-20 resize-none focus:translate-x-2"
                 />
               </div>
               
               <button className="group relative w-full py-6 rounded-full glass border-white/10 overflow-hidden flex items-center justify-center gap-2 font-body font-bold uppercase tracking-widest text-sm hover:border-brand-cyan/50 transition-colors">
                 <span className="relative z-10 flex items-center gap-2">Initiate Connection <Send size={16} /></span>
                 <div className="absolute inset-0 bg-brand-cyan opacity-0 group-hover:opacity-10 transition-opacity" />
               </button>
             </form>
          </div>
        </div>

        <footer className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 text-[10px] font-body uppercase tracking-[0.3em] text-white/30">
           <div>© 2026 BHAVYA MEHTA / ALL RIGHTS RESERVED</div>
           <div className="flex items-center gap-10">
             <a href="#" className="hover:text-white transition-colors">Twitter</a>
             <a href="#" className="hover:text-white transition-colors">Instagram</a>
             <a href="#" className="hover:text-white transition-colors">Dribbble</a>
           </div>
           <div>Designed with Cinematic Intent</div>
        </footer>
      </div>
    </section>
  );
}
