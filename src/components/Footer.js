// src/components/Footer.js
import React from 'react';

function Footer() {
  return (
    <footer style={styles.footer}>
      <p>&copy; {new Date().getFullYear()} Aswin. All rights reserved.</p>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: '#1e1e1e',
    color: '#fff',
    textAlign: 'center',
    padding: '15px 0',
    marginTop: '40px',
  },
};

export default Footer;
