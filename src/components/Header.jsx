import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="SiteHeader">
      <section className="SiteHeader-brand">
        <Link to="/">
          <hgroup>
            <h1 className="SiteHeader-logo">Cisco</h1>
            <p className="SiteHeader-tagline">Veterinaria</p>
          </hgroup>
        </Link>
      </section>
      <nav className="SiteHeader-nav">
        <Link to="/" className="SiteHeader-link">Inicio</Link>
        <Link to="/servicios" className="SiteHeader-link">Servicios</Link>
        <Link to="/promociones" className="SiteHeader-link">Promociones</Link>
        <Link to="/nosotros" className="SiteHeader-link">Nosotros</Link>
        <Link to="/contacto" className="SiteHeader-link">Contacto</Link>
      </nav>
    </header>
  );
}

export default Header;