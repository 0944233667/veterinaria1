import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer>
      <small>© {new Date().getFullYear()} Veterinaria Cisco</small>
      <nav>
        <a href="#">Facebook</a>
        <a href="#">Instagram</a>
        <a href="#">WhatsApp</a>
      </nav>
    </footer>
  );
}

export default Footer;