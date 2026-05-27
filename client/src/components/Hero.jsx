import React from 'react';
import { ArrowRight, Github, Linkedin, Mail, Download } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Vegesna_Hasini_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-28 pb-16 px-4 md:px-8 relative z-10 overflow-hidden">
      {/* Background Section Typo */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-faded-bg text-[10vw] font-black opacity-[0.02] pointer-events-none select-none z-0">
        DESIGNER & BUILDER
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl w-full grid lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10"
      >
        {/* Left Content - Translucent Glass Card */}
        <motion.div 
          variants={itemVariants} 
          className="lg:col-span-7"
        >
          <div className="glass p-8 md:p-12 border border-white/[0.08] backdrop-blur-xl rounded-3xl relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)] group">
            {/* Corner purple glow flare */}
            <div className="absolute -top-12 -left-12 w-40 h-40 bg-[#7c3aed]/20 rounded-full blur-3xl group-hover:bg-[#7c3aed]/30 transition-all duration-700" />
            
            {/* Badge */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 mb-6 relative z-10"
            >
              <div className="w-8 h-8 rounded-full bg-[#7c3aed]/10 flex items-center justify-center border border-[#7c3aed]/30">
                <span className="text-[#c084fc] text-xs font-bold">✦</span>
              </div>
              <span className="badge">Welcome to my universe</span>
            </motion.div>

            {/* Title */}
            <motion.div variants={itemVariants} className="mb-6 relative z-10">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-heading tracking-tight mb-3 text-white leading-tight">
                Hi, I'm <br />
                <span className="text-gradient drop-shadow-[0_0_20px_rgba(124,58,237,0.3)]">
                  Hasini Vegesna.
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300 font-medium tracking-wide">
                Full Stack Developer & Problem Solver
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-gray-400 text-base md:text-lg mb-10 leading-relaxed max-w-xl relative z-10"
            >
              I build scalable, modern web applications that combine clean code with stunning user interfaces. Currently pursuing Computer Science, and specializing in MERN stack development.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 mb-10 relative z-10"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  const el = document.getElementById('projects');
                  if (el) {
                    window.scrollTo({
                      top: el.offsetTop - 90,
                      behavior: 'smooth'
                    });
                  }
                }}
                className="btn-primary cursor-pointer w-full sm:w-auto"
              >
                <span>View My Work</span>
                <ArrowRight size={18} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleDownloadResume}
                className="btn-secondary cursor-pointer w-full sm:w-auto"
              >
                <Download size={18} />
                <span>Download Resume</span>
              </motion.button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex gap-6 text-gray-400 border-t border-white/[0.06] pt-8 relative z-10"
            >
              <motion.a
                whileHover={{ scale: 1.15, color: '#c084fc' }}
                href="https://github.com/V-HASINI17"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors cursor-pointer"
              >
                <Github size={24} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.15, color: '#c084fc' }}
                href="https://www.linkedin.com/in/hasini-vegesna"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors cursor-pointer"
              >
                <Linkedin size={24} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.15, color: '#c084fc' }}
                href="mailto:vegesnahasini@gmail.com"
                className="hover:text-white transition-colors cursor-pointer"
              >
                <Mail size={24} />
              </motion.a>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Content - Overlapping Profile Image */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-5 flex justify-center items-center py-6"
        >
          <div className="relative max-w-sm w-full px-6 overflow-visible">
            {/* Background overlapping purple block */}
            <div className="absolute top-2 left-10 w-full h-[400px] bg-gradient-to-br from-[#7c3aed]/20 to-[#9333ea]/5 border border-[#7c3aed]/30 rounded-3xl z-0 transform rotate-6 scale-95 shadow-[0_15px_45px_rgba(0,0,0,0.5)]" />
            
            {/* Main picture card */}
            <motion.div
              animate={{ y: [0, 8, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 transform -rotate-3 overflow-visible"
            >
              {/* Soft purple glow around image */}
              <div className="absolute inset-0 bg-[#7c3aed]/20 rounded-3xl blur-2xl -z-10" />
              
              <img
                src="/profile.jpg"
                alt="Vegesna Hasini"
                className="w-full h-[400px] object-cover rounded-3xl shadow-[0_25px_65px_rgba(0,0,0,0.85)] border border-white/20 transition-all duration-500 hover:border-[#7c3aed]/70"
              />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 hidden md:flex justify-center cursor-pointer z-20"
        onClick={() => {
          const el = document.getElementById('about');
          if (el) {
            window.scrollTo({
              top: el.offsetTop - 90,
              behavior: 'smooth'
            });
          }
        }}
      >
        <div className="text-gray-400 hover:text-white transition-colors duration-300">
          <svg className="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
