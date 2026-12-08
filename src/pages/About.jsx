import React from 'react';

const skills = ['C++', 'JavaScript', 'React', 'Node.js', 'SQL'];

export default function About() {
  return (
    <section className="about-card">
      <div className="profile-heading">
        <div className="profile-avatar" aria-label="Neemasree profile">NS</div>
        <div>
          <p className="profile-eyebrow">Hello, I’m</p>
          <h1>Neemasree</h1>
          <p className="profile-role">Computer Science &amp; Engineering Student</p>
        </div>
      </div>

      <div className="about-content">
        <p>
          I am an aspiring software developer who enjoys turning ideas into clean,
          practical applications.
        </p>
        <p>
          My interests include <strong>full-stack development</strong>, data structures
          and algorithms, and building useful projects that solve real problems.
        </p>
      </div>

      <div className="skills-section">
        <h2>Skills</h2>
        <div className="skill-list">
          {skills.map((skill) => (
            <span className="skill-chip" key={skill}>{skill}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
