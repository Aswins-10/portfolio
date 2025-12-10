// src/components/Sidebar.js
import React from 'react';
import { FaHome, FaUser, FaCode, FaFolderOpen, FaEnvelope } from 'react-icons/fa';

function Sidebar() {
  return (
    <div style={styles.sidebar}>
      <a href="#home" title="Home" style={styles.icon}><FaHome /></a>
      <a href="#about" title="About" style={styles.icon}><FaUser /></a>
      <a href="#skills" title="Skills" style={styles.icon}><FaCode /></a>
      <a href="#projects" title="Projects" style={styles.icon}><FaFolderOpen /></a>
      <a href="#contact" title="Contact" style={styles.icon}><FaEnvelope /></a>
      
      <div style={styles.footer}>
        <span>&copy; 2022 - 2025.</span>
      </div>
    </div>
  );
}

const styles = {
  sidebar: {
    position: 'fixed',
    top: 0,
    left: 0,
    height: '100vh',
    width: '60px',
    backgroundColor: '#1e1e1e',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    paddingTop: '20px',
    zIndex: 1000,
    justifyContent: 'space-between',
  },
  icon: {
    color: '#ffaa00',
    fontSize: '22px',
    margin: '20px 0',
    transition: 'color 0.3s ease',
  },
  footer: {
    writingMode: 'vertical-rl',
    transform: 'rotate(180deg)',
    fontSize: '12px',
    color: '#ffaa00',
    marginBottom: '20px',
  },
};

export default Sidebar;

