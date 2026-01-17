import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <main className="Home">
      <header className="Home-hero">
        <figure className="Home-heroFigure">
          <img src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1200&auto=format&fit=crop" alt="Mascota feliz y saludable" />
        </figure>
        <section className="Home-heroText">
          <h2 className="Home-title">Comprometidos con su bienestar</h2>
          <p className="Home-lead">Atención integral para tus compañeros más fieles en el corazón de Guayaquil. Calidad, amor y profesionalismo en cada consulta.</p>
          <nav className="Home-actions">
            <Link to="/contacto" className="Home-btnPrimary">Agendar Cita</Link>
            <Link to="/servicios" className="Home-btnSecondary">Nuestros Servicios</Link>
          </nav>
        </section>
      </header>

      <section className="Home-highlights">
        <article className="Home-highlightCard">
          <figure className="Home-cardImage">
            <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=600&auto=format&fit=crop" alt="Vacunación" />
          </figure>
          <h3>Salud Preventiva</h3>
          <p>Planes de vacunación y desparasitación adaptados a cada etapa de vida.</p>
          <Link to="/servicios" className="Home-link">Saber más</Link>
        </article>
        <article className="Home-highlightCard">
          <figure className="Home-cardImage">
            <img src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=600&auto=format&fit=crop" alt="Baño y peluquería" />
          </figure>
          <h3>Grooming & Spa</h3>
          <p>Peluquería especializada con productos de alta calidad para el cuidado dermatológico.</p>
          <Link to="/servicios" className="Home-link">Saber más</Link>
        </article>
        <article className="Home-highlightCard">
          <figure className="Home-cardImage">
            <img src="https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=600&auto=format&fit=crop" alt="Especialidades médicas" />
          </figure>
          <h3>Especialidades</h3>
          <p>Contamos con especialistas en cirugía, cardiología y diagnóstico por imagen.</p>
          <Link to="/servicios" className="Home-link">Saber más</Link>
        </article>
      </section>

      <footer className="Home-footerInfo">
        <address className="Home-address">
          <h4>Nuestra Ubicación</h4>
          <p>Pedro Pablo Gómez y Los Ríos</p>
          <p>Guayaquil - Ecuador</p>
        </address>
        <aside className="Home-schedule">
          <h4>Horarios de Atención</h4>
          <p>Lunes a Viernes: 08:30 - 18:30</p>
          <p>Sábados: 09:00 - 16:00</p>
        </aside>
      </footer>
    </main>
  );
}

export default Home;