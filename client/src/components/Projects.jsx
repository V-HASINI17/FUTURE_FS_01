import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Hyperlocal Student Gig Marketplace',
      description: 'A platform connecting students with nearby short-term gig opportunities. Features job posting, application management, and location-based gig discovery.',
      techStack: ['React', 'Node.js', 'Firebase/MongoDB', 'JavaScript'],
      github: 'https://github.com/V-HASINI17',
      live: '#'
    },
    {
      title: 'EcoCycleHub',
      description: 'A digital platform to connect users with waste collectors for efficient plastic waste pickup and management, promoting circular economy practices.',
      techStack: ['React.js', 'Express.js', 'Node.js', 'MongoDB'],
      github: 'https://github.com/V-HASINI17',
      live: '#'
    },
    {
      title: 'Online Quiz System',
      description: 'A web-based quiz application with dynamic question rendering and automated score calculation, strengthening client-side application logic.',
      techStack: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/V-HASINI17',
      live: '#'
    },
    {
      title: 'Responsive Calculator',
      description: 'A user-friendly, responsive calculator utilizing DOM manipulation and event handling for real-time arithmetic calculations.',
      techStack: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/V-HASINI17',
      live: '#'
    }
  ];

  return (
    <section id="projects" className="section">
      <h2 className="section-title">Some Things I've Built</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="project-tech-list">
                {project.techStack.map((tech, idx) => (
                  <li key={idx}>{tech}</li>
                ))}
              </ul>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub Link"><Github size={20} /></a>
                <a href={project.live} target="_blank" rel="noreferrer" aria-label="External Link"><ExternalLink size={20} /></a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
