import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  // Generate random stats for background floating stars/particles
  const particles = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    size: Math.random() * 3 + 1,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 20 + 15,
    delay: Math.random() * -10,
  }));

  return (
    <div className="bg-[#030303] text-[#f8fafc] min-h-screen relative overflow-hidden selection:bg-[#7c3aed]/30 selection:text-white">
      {/* Dynamic Animated Ambient Blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Blob 1 */}
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -50, 30, 0],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#7c3aed]/15 to-[#9333ea]/5 blur-[150px]"
        />
        {/* Blob 2 */}
        <motion.div
          animate={{
            x: [0, -30, 50, 0],
            y: [0, 40, -40, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute top-[40%] right-[-15%] w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-[#9333ea]/12 to-[#d946ef]/5 blur-[130px]"
        />
        {/* Blob 3 */}
        <motion.div
          animate={{
            x: [0, 30, -30, 0],
            y: [0, -30, 50, 0],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
          className="absolute bottom-[20%] left-[-12%] w-[650px] h-[650px] rounded-full bg-gradient-to-bl from-[#7c3aed]/10 to-transparent blur-[160px]"
        />
        {/* Blob 4 */}
        <motion.div
          animate={{
            x: [0, -40, 20, 0],
            y: [0, 50, -30, 0],
            scale: [1, 1.2, 0.85, 1],
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 6
          }}
          className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-tl from-[#9333ea]/15 to-[#7c3aed]/10 blur-[140px]"
        />

        {/* Small floating stars/particles */}
        {particles.map((p) => (
          <motion.div
            key={p.id}
            animate={{
              y: ['0vh', '-100vh'],
              opacity: [0, 0.7, 0.7, 0]
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: "linear",
              delay: p.delay,
            }}
            style={{
              position: 'absolute',
              left: `${p.x}%`,
              top: '100%',
              width: `${p.size}px`,
              height: `${p.size}px`,
              borderRadius: '50%',
              backgroundColor: '#c084fc',
              boxShadow: '0 0 10px #c084fc',
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <ContactForm />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
