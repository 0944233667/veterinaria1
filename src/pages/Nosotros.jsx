import React from 'react';
import './Nosotros.css';

function Nosotros() {
  return (
    <main className="Nosotros">
      <section className="Nosotros-intro">
        <figure className="Nosotros-mainFigure">
          <img src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?q=80&w=800&auto=format&fit=crop" alt="Equipo veterinario trabajando" />
        </figure>
        <article className="Nosotros-text">
          <h1>Quiénes Somos</h1>
          <p>Veterinaria Cisco nació con el sueño de brindar un espacio seguro y profesional para el cuidado animal en Guayaquil. Contamos con un equipo de especialistas apasionados por la salud de las mascotas.</p>
          
          <div className="Nosotros-mission">
            <h3>Misión</h3>
            <p>Proveer servicios médicos veterinarios de excelencia, integrando tecnología y amor para mejorar la calidad de vida de nuestros pacientes.</p>
          </div>

          <div className="Nosotros-values">
            <h3>Nuestros Valores</h3>
            <ul>
              <li>Compromiso inquebrantable con la vida animal.</li>
              <li>Honestidad y transparencia en cada diagnóstico.</li>
              <li>Empatía profunda con las familias y sus mascotas.</li>
            </ul>
          </div>
        </article>
      </section>

      <section className="Nosotros-gallery">
        <figure className="Nosotros-galleryItem">
          <img src="https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?q=80&w=400&auto=format&fit=crop" alt="Perro feliz en consulta" />
        </figure>
        <figure className="Nosotros-galleryItem">
          <img src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=400&auto=format&fit=crop" alt="Gato saludable" />
        </figure>
        <figure className="Nosotros-galleryItem">
          <img src="https://images.unsplash.com/photo-1551730459-92db2a308d6a?q=80&w=400&auto=format&fit=crop" alt="Cuidado veterinario" />
        </figure>
      </section>
    </main>
  );
}

export default Nosotros;