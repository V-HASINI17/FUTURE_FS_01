import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Wrench, Shield, Terminal, Settings } from 'lucide-react';

const Skills = () => {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const skillCategories = [
    {
      icon: Code,
      title: 'Frontend Development',
      color: 'from-[#7c3aed] to-[#9333ea]',
      skills: ['React.js', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS3', 'Framer Motion'],
    },
    {
      icon: Terminal,
      title: 'Backend Engineering',
      color: 'from-[#9333ea] to-[#d946ef]',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'Authentication'],
    },
    {
      icon: Database,
      title: 'Databases',
      color: 'from-[#7c3aed] to-[#a855f7]',
      skills: ['MongoDB', 'Firebase', 'JDBC'],
    },
    {
      icon: Wrench,
      title: 'Developer Tools',
      color: 'from-[#9333ea] to-[#7c3aed]',
      skills: ['Git', 'GitHub', 'VS Code', 'Vite', 'Postman'],
    },
    {
      icon: Settings,
      title: 'Languages',
      color: 'from-[#7c3aed] to-[#d946ef]',
      skills: ['JavaScript', 'Java', 'Python', 'C'],
    },
    {
      icon: Shield,
      title: 'Core Concepts',
      color: 'from-[#d946ef] to-[#9333ea]',
      skills: ['Data Structures', 'Algorithms', 'OOP', 'System Design'],
    },
  ];

  return (
    <section id="skills" className="section min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Section Typo */}
      <div className="absolute top-12 left-6 text-faded-bg text-[10vw] font-black opacity-[0.02] pointer-events-none select-none z-0">
        EXPERTISE
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="max-w-6xl w-full relative z-10"
      >
        {/* Section Heading */}
        <div className="mb-16 text-center md:text-left">
          <motion.p variants={itemVariants} className="badge mb-4">Capabilities</motion.p>
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-black font-heading text-white"
          >
            My <span className="text-gradient">Skills</span>
          </motion.h2>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.01 }}
              className="glass-card p-8 rounded-2xl border border-white/[0.05] hover:border-[#7c3aed]/40 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Corner soft glow for card hover */}
              <div className="absolute -right-10 -top-10 w-24 h-24 bg-[#7c3aed]/5 rounded-full blur-2xl group-hover:bg-[#7c3aed]/15 transition-all duration-500" />
              
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${category.color} bg-opacity-10 flex items-center justify-center`}>
                  <category.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-[#c084fc] transition-colors duration-300">
                  {category.title}
                </h3>
              </div>

              {/* Skills Badges */}
              <div className="flex flex-wrap gap-2 relative z-10">
                {category.skills.map((skill, skillIdx) => (
                  <motion.span
                    key={skillIdx}
                    whileHover={{ scale: 1.05 }}
                    className="px-3.5 py-1.5 bg-white/[0.02] text-gray-300 hover:text-white hover:bg-[#7c3aed]/10 border border-white/[0.05] hover:border-[#7c3aed]/30 text-xs font-semibold rounded-xl transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Block */}
        <motion.div
          variants={itemVariants}
          className="mt-16 text-center p-8 md:p-12 glass rounded-3xl border border-[#7c3aed]/20 bg-gradient-to-r from-[#7c3aed]/5 to-transparent relative overflow-hidden group"
        >
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#7c3aed]/5 rounded-full blur-3xl pointer-events-none" />
          
          <p className="text-gray-300 mb-6 text-base md:text-lg max-w-2xl mx-auto relative z-10">
            Continuously researching, coding, and expanding my technology stack. Visit my GitHub repository to see how these tools are utilized in live builds.
          </p>
          <div className="relative z-10">
            <a
              href="https://github.com/V-HASINI17"
              target="_blank"
              rel="noreferrer"
              className="inline-block btn-secondary cursor-pointer"
            >
              Explore My GitHub
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;
