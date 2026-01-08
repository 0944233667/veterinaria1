import React from 'react';
import './Home.css';

function Home() {
  return (
    <article>
      <section id="hero">
        <img src="imagen principal.jpg" alt="Cisco Hero" />
        <aside>
          <h2>Tu Mejor Amigo en las Mejores Manos</h2>
          <p>Atención integral: consultas, vacunas, cirugías, peluquería y más.</p>
          <a href="#servicios">Conoce nuestros servicios</a>
        </aside>
      </section>

      <section id="servicios">
        <article>
          <h3>Servicios Veterinarios</h3>
          <ul>
            <li>Consulta General</li>
            <li>Vacunas</li>
            <li>Desparasitación</li>
            <li>Cirugías</li>
            <li>Ecografías</li>
            <li>Rayos X</li>
          </ul>
          <img src="servicios veterinario.jpg" alt="Vet" />
        </article>

        <article>
          <h3>Peluquería Canina</h3>
          <ul>
            <li>Corte de pelo</li>
            <li>Baño antipulgas</li>
            <li>Limpieza de oídos</li>
            <li>Limpieza de uñas</li>
          </ul>
          <img src="peluqueria canina.jpg" alt="Pelu" />
        </article>

        <article>
          <h3>Promociones</h3>
          <p><strong>50% en primera consulta</strong></p>
          <p>Desparasitación gratis</p>
          <h4>A domicilio</h4>
          <ul>
            <li>Atención médica</li>
            <li>Pet shop</li>
            <li>Farmacia</li>
          </ul>
          <img src="carrito de servicios a domicilio.jpg" alt="Moto" />
        </article>
      </section>

      <section id="info">
        <div>
          <h5>Dirección</h5>
          <p>Pedro Pablo Gomez y Los Rios #123</p>
        </div>
        <div>
          <h5>Horario</h5>
          <p>Lunes a Viernes: 08:00 - 18:00</p>
          <p>Sábados: 09:00 - 16:00</p>
        </div>
        <div>
          <h5>Redes</h5>
          <p>@veterinariacisco</p>
        </div>
      </section>
    </article>
  );
}

export default Home;