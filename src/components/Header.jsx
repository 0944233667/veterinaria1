import React from 'react';
import './Header.css';

function Header() {
  return (
    <header>
      <section>
        <img src="logo.jpg" alt="Logo" />
        <hgroup>
          <h1>Veterinaria Cisco</h1>
          <p>Tu Mejor Amigo en las Mejores Manos</p>
        </hgroup>
      </section>
      <nav>
        <a href="tel:+593985911564">098 591 1564</a>
        <a href="https://wa.me/593985911564" target="_blank">WhatsApp</a>
      </nav>
    </header>
  );
}

export default Header;