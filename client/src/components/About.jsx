import React from 'react';

const About = () => {
  return (
    <section id="about" className="section">
      <h2 className="section-title">About Me</h2>
      <div className="about-content">
        <div className="about-text">
          <p>
            Hello! I'm Vegesna Hasini, a passionate Computer Science student at Sagi Rama Krishna Raju Engineering College (CGPA: 9.27/10). I have a deep interest in software development, problem solving, and emerging technologies like Quantum Computing.
          </p>
          <p>
            I actively hone my logical skills on platforms like HackerRank, CodeChef, and LeetCode, and recently maintained a 60-day streak on GeeksforGeeks POTD. Beyond standard coursework, I've participated in hackathons including the Smart India Hackathon 2025 and Prajwalan 2K26.
          </p>
          <div style={{ marginTop: '20px' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '10px' }}>Education</h3>
            <ul style={{ listStyleType: 'disc', paddingLeft: '20px', color: 'var(--text-secondary)' }}>
              <li><strong>B.Tech in Computer Science</strong> - Sagi Rama Krishna Raju Engineering College (2024–2028)</li>
              <li><strong>Intermediate Education</strong> - Narayana Junior College (97.1%)</li>
            </ul>
          </div>
          <br/>
          <a href="#" className="btn btn-outline" target="_blank" rel="noreferrer">
            Download Resume
          </a>
        </div>
        <div className="about-image-container">
          <div className="about-image">
             <div className="placeholder-avatar">VH</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
