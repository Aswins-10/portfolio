// src/pages/About.js
import React from "react";

export default function About() {
  return (
    <section className="section" id="about">

      {/* ===== ABOUT EDITOR CARD (unchanged logic) ===== */}
      <div className="about-shell" data-aos="fade-up">
        <div className="about-shell-header">
          <span className="about-dot red" />
          <span className="about-dot yellow" />
          <span className="about-dot green" />
          <span className="about-header-title">about.tsx</span>
        </div>

        <div className="about-shell-body">
          <div className="about-shell-left">
            <p className="about-label">About Me</p>
            <h2 className="about-heading">
              Backend-focused full-stack developer.
            </h2>

            <p className="about-text">
              I&apos;m <strong>Aswin</strong>, an MCA student and backend-focused
              full-stack developer from Kerala. I enjoy turning real-world
              problems into reliable web applications using{" "}
              <strong>Node.js</strong>, <strong>Express</strong>,{" "}
              <strong>MongoDB</strong>, and <strong>React</strong>.
            </p>

            <p className="about-text">
              I enjoy designing clean REST APIs, structuring databases, and
              writing code that is readable, maintainable, and easy to extend.
              I&apos;m actively looking for opportunities where I can grow as a
              backend engineer.
            </p>
          </div>

          <div className="about-shell-right">
            <p className="about-label">Core Focus</p>

            <div className="about-skill-row">
              <span>Backend APIs</span>
              <span>Node.js · Express</span>
            </div>

            <div className="about-skill-row">
              <span>Authentication</span>
              <span>JWT · RBAC</span>
            </div>

            <div className="about-skill-row">
              <span>Databases</span>
              <span>MongoDB · MySQL</span>
            </div>

            <div className="about-skill-row">
              <span>Code Quality</span>
              <span>Clean · Scalable</span>
            </div>
          </div>
        </div>
      </div>

      {/* ===== EDUCATION – TIMELINE STYLE ===== */}
      <div className="about-education" data-aos="fade-up">
        <h2 className="edu-heading">Education</h2>

        <div className="edu-panel">
          <div className="edu-timeline">

            <div className="edu-item">
              <div className="edu-icon">🎓</div>
              <div className="edu-content">
                <p className="edu-year">2023 – 2025</p>
                <h3 className="edu-title">MCA • Master of Computer Applications</h3>
                <p className="edu-text">
                  Focused on advanced software development, backend technologies,
                  databases, and full-stack application engineering.
                </p>
              </div>
            </div>

            <div className="edu-item">
              <div className="edu-icon">🎓</div>
              <div className="edu-content">
                <p className="edu-year">2020 – 2023</p>
                <h3 className="edu-title">BCA • Bachelor of Computer Applications</h3>
                <p className="edu-text">
                  Built a strong foundation in programming, web technologies,
                  computer fundamentals, and database systems.
                </p>
              </div>
            </div>

            <div className="edu-item">
              <div className="edu-icon">🎓</div>
              <div className="edu-content">
                <p className="edu-year">2018 – 2020</p>
                <h3 className="edu-title">Higher Secondary (12th)</h3>
                <p className="edu-text">
                  Completed higher secondary education with Computer Science as
                  the main focus, gaining early exposure to programming concepts.
                </p>
              </div>
            </div>

            <div className="edu-item">
              <div className="edu-icon">🎓</div>
              <div className="edu-content">
                <p className="edu-year">Up to 2018</p>
                <h3 className="edu-title">Secondary School (10th)</h3>
                <p className="edu-text">
                  Completed secondary education with a strong academic foundation
                  in mathematics, science, and analytical thinking.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}









