// src/pages/Projects.js
import React from 'react';
import projects from '../data/projects';

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div style={{ maxWidth: 1100, margin: '0 auto' }} data-aos="fade-up">
        <h2 style={{ fontSize: '2.4rem', marginBottom: 8 }}>Projects</h2>
        <p style={{ color: '#9ca3af', marginBottom: 18 }}>A few selected projects (focus: backend & full-stack)</p>

        <div className="projects-grid">
          {projects.map((p) => (
            <div className="project-card" key={p.id} data-aos="zoom-in">
              {p.image && <img src={p.image.default || p.image} alt={p.title} />}
              <div className="project-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontWeight: 700 }}>{p.title}</div>
                  <div style={{ fontSize: 12, color: '#9ca3af' }}>{p.category}</div>
                </div>

                <div style={{ color: '#cbd5e1', marginTop: 8 }}>{p.description}</div>

                {p.tech && (
                  <div className="chips">
                    {p.tech.map((t,i) => <div className="chip" key={i}>{t}</div>)}
                  </div>
                )}

                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                  {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="btn-ghost" style={{ padding: '8px 12px', fontSize: 14 }}>GitHub</a>}
                  {p.demo && p.demo !== '#' && <a href={p.demo} target="_blank" rel="noreferrer" className="btn-primary" style={{ padding: '8px 12px', fontSize: 14 }}>Live Demo</a>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

