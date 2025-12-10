// src/App.js
import React from 'react';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import ParticlesBackground from './components/ParticlesBackground'; // ✅ add this
import './styles/clone.css';

function App() {
  return (
    <div className="app-bg">
      {/* Background particles */}
      <ParticlesBackground />   {/* ✅ add this */}

      {/* Left sidebar */}
      <Sidebar />

      {/* Main content on the right */}
      <main className="main-container">
        <section id="home">
          <Home />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="skills">
          <Skills />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>
    </div>
  );
}

export default App;
