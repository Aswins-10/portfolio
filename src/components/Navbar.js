import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  const navLinkStyle = (path) => ({
    color: location.pathname === path ? '#0077cc' : '#fff',
    textDecoration: 'none',
    padding: '8px 16px',
    borderRadius: '5px',
    transition: '0.3s',
    backgroundColor: location.pathname === path ? '#fff' : 'transparent',
    fontWeight: location.pathname === path ? '600' : '400',
  });

  return (
    <nav style={styles.navbar}>
      <h2 style={styles.logo}>Aswin</h2>
      <div style={styles.links}>
        <Link to="/" style={navLinkStyle('/')}>Home</Link>
        <Link to="/about" style={navLinkStyle('/about')}>About</Link>
        <Link to="/skills" style={navLinkStyle('/skills')}>Skills</Link>
        <Link to="/projects" style={navLinkStyle('/projects')}>Projects</Link>
        <Link to="/contact" style={navLinkStyle('/contact')}>Contact</Link>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 50px',
    backgroundColor: '#1f1f1f',
    position: 'sticky',
    top: 0,
    zIndex: 999,
  },
  logo: {
    color: '#fff',
    fontSize: '1.5rem',
    fontWeight: 'bold',
  },
  links: {
    display: 'flex',
    gap: '15px',
  },
};

export default Navbar;
