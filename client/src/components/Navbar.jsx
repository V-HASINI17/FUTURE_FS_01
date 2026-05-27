import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      // Simple active section highlights
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

  const scrollToSection = (sectionId) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(sectionId.toLowerCase());
    if (element) {
      const offset = 90; // offset for floating navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full z-50 flex justify-center px-4 pt-4 pointer-events-none">
      <nav 
        className={`w-full max-w-5xl pointer-events-auto rounded-2xl transition-all duration-500 flex justify-between items-center ${
          isScrolled 
            ? 'bg-[#07070a]/75 backdrop-blur-xl border border-white/[0.08] shadow-[0_12px_40px_rgba(0,0,0,0.8)] py-3.5 px-8' 
            : 'bg-transparent border border-transparent py-5 px-6'
        }`}
      >
        {/* Logo */}
        <motion.button 
          onClick={() => scrollToSection('Home')}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-black font-heading tracking-tight bg-gradient-to-r from-white via-white to-[#c084fc] bg-clip-text text-transparent flex items-center gap-1 cursor-pointer"
        >
          <span>Hasini</span>
          <span className="text-[#7c3aed] text-3xl font-black">.</span>
        </motion.button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, idx) => {
            const isCurrent = activeSection === link.toLowerCase();
            return (
              <motion.button
                key={link}
                onClick={() => scrollToSection(link)}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`text-sm font-medium tracking-wide transition-colors duration-300 relative py-1.5 cursor-pointer ${
                  isCurrent ? 'text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                <span>{link}</span>
                {/* Hover Underline */}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#7c3aed] to-[#9333ea] group-hover:w-full transition-all duration-300"></span>
                
                {/* Active Indicator Dot */}
                {isCurrent && (
                  <motion.span 
                    layoutId="activeDot"
                    className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#7c3aed] shadow-[0_0_10px_#7c3aed]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-gray-400 hover:text-white transition-colors cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>
      </nav>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-4 right-4 mt-2 bg-[#09090d]/90 backdrop-blur-xl border border-white/[0.08] rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.8)] py-5 px-6 flex flex-col gap-3 pointer-events-auto"
          >
            {navLinks.map((link, idx) => {
              const isCurrent = activeSection === link.toLowerCase();
              return (
                <motion.button
                  key={link}
                  onClick={() => scrollToSection(link)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.05 }}
                  className={`text-base font-semibold text-left py-2.5 px-4 rounded-xl transition-all duration-300 ${
                    isCurrent 
                      ? 'bg-[#7c3aed]/10 text-white border-l-4 border-[#7c3aed]' 
                      : 'text-gray-400 hover:text-white hover:bg-white/[0.02]'
                  }`}
                >
                  {link}
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
