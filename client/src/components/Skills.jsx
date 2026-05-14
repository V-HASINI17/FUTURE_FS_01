import React from 'react';

const Skills = () => {
  const skills = [
    { category: 'Programming Languages', items: ['Java', 'Python', 'C', 'JavaScript'] },
    { category: 'Web Technologies', items: ['HTML5', 'CSS3', 'React.js', 'Node.js', 'Express.js'] },
    { category: 'Core Concepts', items: ['Data Structures', 'Algorithms', 'Object Oriented Programming (OOP)'] },
    { category: 'Tools & Technologies', items: ['Git', 'GitHub', 'JDBC', 'VS Code', 'MongoDB', 'Firebase'] }
  ];

  return (
    <section id="skills" className="section">
      <h2 className="section-title">My Skills</h2>
      <div className="skills-grid">
        {skills.map((skillGroup, index) => (
          <div key={index} className="skill-card">
            <h3 className="skill-category">{skillGroup.category}</h3>
            <ul className="skill-list">
              {skillGroup.items.map((item, idx) => (
                <li key={idx} className="skill-item">
                  <span className="skill-bullet">▹</span> {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
