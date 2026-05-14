import React from 'react';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <h2 className="hero-subtitle">Hi, my name is</h2>
        <h1 className="hero-title">Vegesna Hasini.</h1>
        <h1 className="hero-title-secondary">I build things for the web.</h1>
        <p className="hero-description">
          I'm a Computer Science undergraduate with a strong foundation in Java, Python, C, and Data Structures & Algorithms. I enjoy developing robust web applications and actively participate in competitive programming.
        </p>
        
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">
            Check out my work <ArrowRight size={20} />
          </a>
          <div className="social-links">
            <a href="https://github.com/V-HASINI17" target="_blank" rel="noreferrer"><Github size={24} /></a>
            <a href="https://www.linkedin.com/in/hasini-vegesna" target="_blank" rel="noreferrer"><Linkedin size={24} /></a>
            <a href="mailto:vegesnahasini@gmail.com"><Mail size={24} /></a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
