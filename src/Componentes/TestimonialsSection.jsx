// src/Componentes/TestimonialsSection.jsx
import React from 'react';
import '../Estilos/TestimonialsSection.css'; // Importa el CSS específico

// Importar las imágenes de testimonios
import person1 from '../Assets/images/testimonio1.png'; 
import person2 from '../Assets/images/testimonio2.png';
import person3 from '../Assets/images/testimonio3.png';

// Componente individual para cada Testimonio
const TestimonialCard = ({ quote, name, image, location }) => {
  return (
    <div className="testimonial-card">
      <p className="testimonial-quote">"{quote}"</p>
      <div className="client-info">
        <img src={image} alt={`Foto de ${name}`} className="client-photo" />
        <div className="client-details">
          <h4 className="client-name">{name}</h4>
          <p className="client-location">{location}</p>
        </div>
      </div>
    </div>
  );
};

function TestimonialsSection() {
  return (
    <section className="section-container testimonial-container">

      {/* Aquí movemos el título que estaba en la sección de Features */}
      <h2 className="section-title">LO QUE DICEN NUESTROS CLIENTES</h2>
      <p className="section-subtitle">
        Resultados reales de personas reales que confiaron en la planificación.
      </p>

      <div className="testimonial-grid">
        <TestimonialCard
          quote="En menos de 3 meses, no solo perdí peso, sino que gané la confianza y la fuerza que no sabía que tenía. El plan fue brutal y efectivo."
          name="Laura S."
          image={person1}
          location="Buenos Aires, AR"
        />
        <TestimonialCard
          quote="Las rutinas se adaptaron perfectamente a mi horario de trabajo. Es el primer programa que me da resultados sin sentir que tengo que vivir en el gimnasio."
          name="Martín G."
          image={person2}
          location="Santiago, CL"
        />
        <TestimonialCard
          quote="La dieta es sostenible y deliciosa. Gracias al seguimiento semanal y a los ajustes de Franklin, no me estanqué nunca."
          name="Sofía M."
          image={person3}
          location="Madrid, ES"
        />
      </div>
    </section>
  );
}

export default TestimonialsSection;