import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#stack' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['hero', 'about', 'projects', 'stack', 'contact'];
      let currentSection = 'Home';

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Use a threshold for better precision
          if (rect.top <= 150 && rect.bottom >= 150) {
            const link = navLinks.find(l => l.href === `#${section}`);
            if (link) {
              currentSection = link.name;
              break;
            }
          }
        }
      }
      setActiveSection(currentSection);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.5, ease: [0.2, 0.65, 0.3, 0.9] }}
      className={cn(
        "fixed left-1/2 -translate-x-1/2 top-6 z-40 transition-all duration-500",
        isScrolled ? "w-[90%] md:w-auto" : "w-[95%] md:w-auto"
      )}
    >
      <div className={cn(
        "glass px-6 py-3 rounded-full flex items-center justify-between gap-12",
        isScrolled ? "bg-brand-midnight/80" : "bg-white/5"
      )}>
        <a href="#" className="text-lg font-display font-bold tracking-tighter text-white group">
          BM<span className="text-brand-cyan group-hover:animate-pulse">.</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1 relative">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                "relative z-10 px-4 py-1.5 text-[10px] font-body uppercase tracking-[0.2em] transition-colors duration-300",
                activeSection === link.name ? "text-white" : "text-white/40 hover:text-white/70"
              )}
            >
              {link.name}
              {activeSection === link.name && (
                <motion.div
                  layoutId="nav-active"
                  className="absolute inset-0 bg-white/10 rounded-full -z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </a>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="px-4 py-1.5 rounded-full bg-white text-black text-xs font-body font-bold uppercase tracking-wider hover:bg-brand-cyan transition-colors"
          >
            Connect
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="md:hidden absolute top-full left-0 right-0 mt-4 glass p-6 rounded-3xl flex flex-col gap-4 text-center"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-sm font-body uppercase tracking-widest text-white/70 py-2 hover:text-brand-cyan"
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}
