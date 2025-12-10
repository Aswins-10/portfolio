// src/pages/Contact.js
import React, { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thanks — message received (local demo).');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="section" id="contact">
      <div className="contact-inner" data-aos="fade-up">
        <div className="contact-info">
          <h2 style={{ fontSize: '2.2rem' }}>Get In Touch</h2>
          <p style={{ color: '#cbd5e1', marginTop: 8 }}>
            I&apos;m open for internships and freelance projects. Send a short message and I will reply.
          </p>

          {/* EMAIL CARD (ONLY THIS REMAINS) */}
          <div style={{ marginTop: 18 }} className="highlight">
            <div style={{ fontSize: 13, color: '#9ca3af' }}>Email</div>
            <a
              href="mailto:yourmail@example.com"
              style={{ display: 'block', marginTop: 6, color: '#e6eefb' }}
            >
              aswinsajeesh123@gmail.com
            </a>
          </div>
        </div>

        {/* FORM (UNCHANGED) */}
        <form onSubmit={handleSubmit} className="contact-form">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            required
            style={{
              padding: 10,
              borderRadius: 8,
              border: '1px solid #2b3440',
              background: 'transparent',
              color: '#e6eefb',
              marginBottom: 10,
            }}
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your email"
            required
            style={{
              padding: 10,
              borderRadius: 8,
              border: '1px solid #2b3440',
              background: 'transparent',
              color: '#e6eefb',
              marginBottom: 10,
            }}
          />
          <textarea
            name="message"
            rows="5"
            value={form.message}
            onChange={handleChange}
            placeholder="Your message"
            required
            style={{
              padding: 10,
              borderRadius: 8,
              border: '1px solid #2b3440',
              background: 'transparent',
              color: '#e6eefb',
              marginBottom: 12,
            }}
          />
          <button type="submit" className="btn-primary" style={{ width: 'fit-content' }}>
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}


