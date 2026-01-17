import React from 'react';
import './Contacto.css';

function Contacto() {
  return (
    <main className="Contacto">
      <header>
        <h1>Contacto</h1>
        <p>Estamos aquí para ayudarte. Escríbenos o visítanos.</p>
      </header>

      <section>
        <article>
          <h3>Ubicación</h3>
          <p>Pedro Pablo Gómez y Los Ríos</p>
          <p>Guayaquil, Ecuador</p>
          <br />
          <h3>Teléfonos</h3>
          <p>Consultas: 098 591 1564</p>
          <p>Emergencias: 04 212 3456</p>
        </article>

        <form onSubmit={e => e.preventDefault()}>
          <label>Nombre</label>
          <input type="text" placeholder="Tu nombre" />
          
          <label>Mascota</label>
          <input type="text" placeholder="Nombre de tu mascota" />
          
          <label>Mensaje</label>
          <textarea placeholder="¿En qué podemos ayudarte?"></textarea>
          
          <button type="button">Enviar Mensaje</button>
        </form>
      </section>
    </main>
  );
}

export default Contacto;