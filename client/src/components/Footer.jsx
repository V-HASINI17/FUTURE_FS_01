import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: 'https://github.com/V-HASINI17', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/hasini-vegesna', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:vegesnahasini@gmail.com', label: 'Email' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 90,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-[#030303]/60 backdrop-blur-xl border-t border-white/[0.05] relative z-10">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Main Footer Grid */}
          <div className="grid md:grid-cols-12 gap-10 md:gap-8 items-start mb-12">
            {/* Column 1 - Brand Info */}
            <div className="md:col-span-5 space-y-4">
              <h3 className="text-2xl font-black font-heading tracking-tight text-white cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                Hasini<span className="text-[#7c3aed]">.</span>
              </h3>
              <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
                A Computer Science student designing and developing scalable full-stack applications with modular structures.
              </p>
            </div>

            {/* Column 2 - Navigation Links */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="font-bold text-white text-sm tracking-wider uppercase">Menu</h4>
              <ul className="grid grid-cols-2 gap-3 text-sm">
                {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => scrollToSection(link)}
                      className="text-gray-400 hover:text-white transition-colors cursor-pointer text-left py-0.5"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 - Social Handles */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="font-bold text-white text-sm tracking-wider uppercase">Follow Me</h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.15, y: -2 }}
                    className="p-2.5 bg-white/[0.02] border border-white/[0.05] hover:border-[#7c3aed]/40 text-gray-400 hover:text-white rounded-xl transition-all duration-300"
                    title={social.label}
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent mb-10"></div>

          {/* Bottom Banner */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <p className="flex items-center gap-1.5 order-2 md:order-1">
              <span>Made with</span>
              <Heart size={12} className="text-[#c084fc] fill-[#c084fc]/20" />
              <span>by Vegesna Hasini</span>
            </p>
            <p className="order-1 md:order-2">&copy; {currentYear} All rights reserved.</p>
            <p className="text-[10px] order-3 uppercase tracking-wider text-gray-600">
              React &bull; Tailwind CSS &bull; Framer Motion
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
