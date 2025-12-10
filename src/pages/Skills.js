// src/pages/Skills.js
import React from 'react';
import skills from '../data/skills';

function getLevelLabel(level) {
  if (level >= 85) return 'Advanced';
  if (level >= 70) return 'Comfortable';
  return 'Learning';
}

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="skills-shell" data-aos="fade-up">
        <div className="skills-header">
          <h2>Skills</h2>
          <p>Technologies &amp; tools I use regularly.</p>
        </div>

        {/* Top row: tech chips */}
        <div className="skills-chip-row">
          {skills.map((skill) => (
            <span key={skill.name} className="skill-chip">
              {skill.name}
            </span>
          ))}
        </div>

        {/* Stat cards with thin bars */}
        <div className="skills-grid-new">
          {skills.map((skill) => (
            <div className="skills-stat-card" key={skill.name}>
              <div className="skills-stat-top">
                <div>
                  <p className="skills-name">{skill.name}</p>
                  <span className="skills-label">
                    {getLevelLabel(skill.level)}
                  </span>
                </div>
                <span className="skills-percent">{skill.level}%</span>
              </div>

              <div className="skills-bar-wrapper">
                <div className="skills-bar-bg">
                  <div
                    className="skills-bar-fill"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

