// src/pages/Home.js
import React from 'react';
import { FaGithub, FaWhatsapp, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { PiTelegramLogoBold } from 'react-icons/pi';
import profileImg from '../assets/profile.jpg'; // use your actual image path

export default function Home() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-centered" id="home">
      <div className="hero-main" data-aos="fade-up">
        {/* small centered avatar */}
        <div className="hero-avatar-small">
          <img src={profileImg} alt="Aswin Sajeesh" />
        </div>

        {/* name */}
        <h1 className="hero-name">Aswin Sajeesh</h1>

        {/* subtitle */}
        <p className="hero-subtitle">
          I&apos;m an MCA student &amp; backend-focused full-stack developer.
        </p>

        {/* social icons row */}
        <div className="hero-social-row">
          <a href="https://github.com/your-github" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>
          <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer">
            <FaWhatsapp />
          </a>
          <a href="https://t.me/your-telegram" target="_blank" rel="noreferrer">
            <PiTelegramLogoBold />
          </a>
          <a href="https://instagram.com/your-instagram" target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>
          <a href="https://linkedin.com/in/your-linkedin" target="_blank" rel="noreferrer">
            <FaLinkedinIn />
          </a>
        </div>

        {/* CTA button */}
        <button type="button" className="hero-cta" onClick={scrollToContact}>
          Need to Talk ?
        </button>
<a
  href="/resume.pdf"
  download
  className="hero-resume-btn"
>
  Download Resume
</a>

        {/* scroll indicator (you already have CSS for these classes) */}
        <div className="scroll-indicator">
          Scroll Down
          <span className="scroll-icon">
            <span className="scroll-dot" />
          </span>
        </div>
      </div>
    </section>
  );
}


