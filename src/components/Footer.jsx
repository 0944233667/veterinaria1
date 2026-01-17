import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="SiteFooter">
      <section className="SiteFooter-copy">
        <p>© {new Date().getFullYear()} Veterinaria Cisco - Guayaquil, Ecuador</p>
      </section>
      <nav className="SiteFooter-social">
        <a href="#" className="SiteFooter-socialLink">Instagram</a>
        <a href="#" className="SiteFooter-socialLink">Facebook</a>
      </nav>
    </footer>
  );
}

export default Footer;