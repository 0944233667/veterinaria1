import React from 'react';
import './Servicios.css';

function Servicios() {
  const lista = [
    { 
      titulo: "Consulta Médica", 
      desc: "Evaluación integral de salud para perros, gatos y especies menores.",
      img: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=400&auto=format&fit=crop"
    },
    { 
      titulo: "Cirugía General", 
      desc: "Procedimientos quirúrgicos con anestesia inhalatoria y monitoreo.",
      img: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?q=80&w=400&auto=format&fit=crop"
    },
    { 
      titulo: "Laboratorio Clínico", 
      desc: "Exámenes de sangre, coprológicos y biopsias con resultados rápidos.",
      img: "https://images.unsplash.com/photo-1579154341098-e4e158cc7f55?q=80&w=400&auto=format&fit=crop"
    },
    { 
      titulo: "Imagenología", 
      desc: "Rayos X digitales y ecografías de alta resolución.",
      img: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=400&auto=format&fit=crop"
    },
    { 
      titulo: "Peluquería Canina", 
      desc: "Baños medicados, cortes de raza y limpieza profunda.",
      img: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=400&auto=format&fit=crop"
    },
    { 
      titulo: "Farmacia", 
      desc: "Venta de medicamentos especializados y suplementos vitamínicos.",
      img: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?q=80&w=400&auto=format&fit=crop"
    }
  ];

  return (
    <main className="Servicios">
      <header className="Servicios-header">
        <h1>Nuestros Servicios</h1>
        <p>Soluciones integrales para el bienestar de tu mascota.</p>
      </header>

      <section className="Servicios-grid">
        {lista.map((item, idx) => (
          <article className="Servicios-card" key={idx}>
            <figure className="Servicios-cardImg">
              <img src={item.img} alt={item.titulo} />
            </figure>
            <div className="Servicios-cardBody">
              <h3>{item.titulo}</h3>
              <p>{item.desc}</p>
            </div>
          </article>
        ))}
      </section>

      <aside className="Servicios-footer">
        <p>¿Necesitas un servicio a domicilio? Contáctanos para coordinar una visita.</p>
      </aside>
    </main>
  );
}

export default Servicios;