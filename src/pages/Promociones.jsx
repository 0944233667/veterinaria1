import React from 'react';
import './Promociones.css';

function Promociones() {
  return (
    <main className="Promociones">
      <h1>Ofertas Exclusivas</h1>
      
      <section>
        <article>
          <small>Temporal</small>
          <h2>50% Descuento</h2>
          <p>En la primera consulta para cachorros menores a 6 meses.</p>
        </article>

        <article>
          <small>Plan Anual</small>
          <h2>Vacunación Completa</h2>
          <p>Paga 3 vacunas y la cuarta es totalmente gratuita.</p>
        </article>

        <article>
          <small>Higiene</small>
          <h2>Martes de Spa</h2>
          <p>20% de descuento en peluquería canina todos los martes.</p>
        </article>
      </section>

      <footer>
        <p>* Todas las promociones están sujetas a disponibilidad y previa cita.</p>
      </footer>
    </main>
  );
}

export default Promociones;