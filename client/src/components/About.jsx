import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Award, CheckCircle, Code, Star } from 'lucide-react';

const About = () => {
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

  const stats = [
    { icon: Code, label: 'Projects Built', value: '10+', color: 'from-[#7c3aed] to-[#9333ea]' },
    { icon: Star, label: 'Hackathons', value: '2', color: 'from-[#9333ea] to-[#d946ef]' },
    { icon: Award, label: 'B.Tech CGPA', value: '9.27', color: 'from-[#7c3aed] to-[#a855f7]' },
  ];

  return (
    <section id="about" className="section min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Section Typo */}
      <div className="absolute top-12 left-6 text-faded-bg text-[10vw] font-black opacity-[0.02] pointer-events-none select-none z-0">
        ABOUT
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="max-w-6xl w-full relative z-10"
      >
        {/* Section Heading */}
        <div className="mb-16">
          <motion.p variants={itemVariants} className="badge mb-4">My Story</motion.p>
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-black font-heading text-white"
          >
            About <span className="text-gradient">Me</span>
          </motion.h2>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column - Text Details */}
          <div className="lg:col-span-7 space-y-6">
            <motion.p
              variants={itemVariants}
              className="text-gray-300 text-base md:text-lg leading-relaxed"
            >
              I am a passionate <span className="text-[#c084fc] font-semibold">Computer Science student</span> at Sagi Rama Krishna Raju Engineering College with a strong foundation in full-stack development. I thrive at the intersection of robust backend architectures and highly aesthetic client interfaces.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-gray-400 text-base md:text-lg leading-relaxed"
            >
              With practical experience in the <span className="text-white font-medium">MERN Stack (MongoDB, Express, React, Node.js)</span>, I have successfully built platforms ranging fromWaste Collection systems to Financial CRM dashboards. My focus is on creating scalable, clean codebases.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-gray-400 text-base md:text-lg leading-relaxed"
            >
              Outside of building web products, I enjoy algorithmic challenges on LeetCode, CodeChef, and HackerRank. I actively participate in hackathons (like Smart India Hackathon 2025 and Prajwalan 2K26) to prototype solutions for real-world problems.
            </motion.p>

            {/* Education Timeline */}
            <motion.div variants={itemVariants} className="pt-6">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <BookOpen className="text-[#c084fc]" size={22} />
                <span>Education</span>
              </h3>
              <div className="space-y-4">
                <div className="glass-card p-6 border border-white/[0.05] hover:border-[#7c3aed]/30 rounded-2xl transition-all duration-300">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
                    <h4 className="font-bold text-white text-lg">B.Tech in Computer Science</h4>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#7c3aed]/10 text-[#c084fc] border border-[#7c3aed]/25">
                      2024 – 2028
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm">Sagi Rama Krishna Raju Engineering College</p>
                  <p className="text-[#c084fc] font-bold text-sm mt-3">CGPA: 9.27 / 10</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="pt-4">
              <button
                onClick={handleDownloadResume}
                className="btn-primary cursor-pointer w-full sm:w-auto"
              >
                Download My Resume
              </button>
            </motion.div>
          </div>

          {/* Right Column - Stats & Focus Card */}
          <div className="lg:col-span-5 space-y-6">
            {/* Focus Glass Card (Replaces the VH avatar) */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="glass p-8 border border-white/[0.08] rounded-3xl relative overflow-hidden shadow-[0_15px_35px_rgba(0,0,0,0.5)] group"
            >
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-[#7c3aed]/10 rounded-full blur-2xl group-hover:bg-[#7c3aed]/20 transition-all duration-500" />
              
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#7c3aed] animate-pulse"></span>
                <span>Current Focus & Goals</span>
              </h3>
              
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Deepening knowledge in advanced data structures, microservices architecture, and crafting fluid frontend animations with Framer Motion.
              </p>

              <div className="space-y-3.5">
                {[
                  'Designing interactive full-stack dashboards',
                  'Refining algorithms and complexity analysis',
                  'Exploring cloud functions & serverless stacks',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 text-sm text-gray-300">
                    <CheckCircle className="text-[#c084fc] flex-shrink-0" size={16} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="glass-card p-5 rounded-2xl border border-white/[0.05] text-center flex flex-col justify-center items-center h-32 hover:border-[#7c3aed]/30 transition-all duration-300"
                >
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${stat.color} bg-opacity-10 mb-2`}>
                    <stat.icon className="text-white" size={18} />
                  </div>
                  <p className="text-xl md:text-2xl font-black text-white">{stat.value}</p>
                  <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
