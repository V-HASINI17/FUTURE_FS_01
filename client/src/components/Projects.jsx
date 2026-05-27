import React from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Projects = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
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

  const projects = [
    {
      id: 1,
      title: 'Mini CRM Lead Management',
      description: 'A full-stack CRM dashboard for tracking customer leads, pipeline velocity, and team logs. Features real-time charts, secure auth, and data export.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
      techStack: ['React', 'Node.js', 'Express', 'MongoDB'],
      github: 'https://github.com/V-HASINI17',
      live: '#',
    },
    {
      id: 2,
      title: 'Aura Cafe Restaurant Website',
      description: 'A premium, responsive restaurant landing page with elegant typography, a visual menu drawer, custom reservation forms, and interactive layout.',
      image: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=600&q=80',
      techStack: ['React', 'Tailwind CSS', 'JavaScript'],
      github: 'https://github.com/V-HASINI17',
      live: '#',
    },
    {
      id: 3,
      title: 'GigSphere Marketplace',
      description: 'A MERN-stack hyperlocal marketplace matching local service professionals with user gigs. Features integrated chat, ratings, and checkout.',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
      techStack: ['MERN Stack', 'Socket.io', 'Stripe'],
      github: 'https://github.com/V-HASINI17',
      live: '#',
    },
    {
      id: 4,
      title: 'EcoCycleHub Platform',
      description: 'Connecting households with eco-collectors for sorted waste pickup. Promotes a circular economy with local plastic rewards and trade marketplace.',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80',
      techStack: ['React.js', 'Express', 'MongoDB', 'Node.js'],
      github: 'https://github.com/V-HASINI17',
      live: '#',
    },
    {
      id: 5,
      title: 'Online Quiz Engine',
      description: 'An interactive test portal featuring dynamic timers, score charts, category filtering, and mobile-first responsive screens.',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
      techStack: ['HTML5', 'CSS3', 'JavaScript'],
      github: 'https://github.com/V-HASINI17',
      live: '#',
    },
    {
      id: 6,
      title: 'Responsive Dark Calculator',
      description: 'A fully accessible, interactive scientific calculator featuring a modern dark metallic UI, history stack, and keyboard inputs.',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
      techStack: ['HTML5', 'CSS3', 'JavaScript'],
      github: 'https://github.com/V-HASINI17',
      live: '#',
    },
  ];

  return (
    <section id="projects" className="section min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Section Typo */}
      <div className="absolute top-12 left-6 text-faded-bg text-[10vw] font-black opacity-[0.02] pointer-events-none select-none z-0">
        PORTFOLIO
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
          <motion.p variants={itemVariants} className="badge mb-4">My Works</motion.p>
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-black font-heading text-white"
          >
            Featured <span className="text-gradient">Projects</span>
          </motion.h2>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className="glass-card group flex flex-col h-full rounded-2xl border border-white/[0.05] hover:border-[#7c3aed]/40 hover:shadow-[0_12px_36px_rgba(124,58,237,0.15)] transition-all duration-300 overflow-hidden"
            >
              {/* Project Preview Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.05]">
                {/* Visual Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent opacity-80 z-10 transition-opacity duration-300 group-hover:opacity-60" />
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Project Body */}
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  {/* Title */}
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-[#c084fc] transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 bg-white/[0.02] text-gray-300 border border-white/[0.05] text-[10px] font-semibold rounded-md uppercase tracking-wider"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 bg-white/[0.02] hover:bg-white/[0.05] text-gray-300 hover:text-white border border-white/[0.06] hover:border-[#7c3aed]/30 rounded-xl transition-all duration-300 text-xs font-semibold cursor-pointer"
                    >
                      <Github size={14} />
                      Code
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 bg-gradient-to-r from-[#7c3aed]/10 to-[#9333ea]/10 hover:from-[#7c3aed]/20 hover:to-[#9333ea]/20 text-[#c084fc] hover:text-white border border-[#7c3aed]/30 hover:border-[#7c3aed]/60 rounded-xl transition-all duration-300 text-xs font-semibold cursor-pointer"
                    >
                      <ExternalLink size={14} />
                      Live
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Projects CTA */}
        <motion.div
          variants={itemVariants}
          className="mt-16 text-center"
        >
          <a
            href="https://github.com/V-HASINI17"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 btn-primary cursor-pointer"
          >
            <span>View All Projects on GitHub</span>
            <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Projects;
