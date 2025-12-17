// src/Componentes/AboutSection.jsx
import React from 'react';
import '../Estilos/AboutSection.css'; // Importa el CSS específico

// Icono para destacar la misión
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBullseye, faClock, faStar } from '@fortawesome/free-solid-svg-icons';

// Importamos tu imagen de perfil (la que acabamos de usar en contacto)
import franklinProfile from '../Assets/images/entrenadorpersonal.png'; 

const PhilosophyCard = ({ icon, title, text }) => (
  <div className="philosophy-card">
    <FontAwesomeIcon icon={icon} className="card-icon" />
    <h4>{title}</h4>
    <p>{text}</p>
  </div>
);

function AboutSection() {
  return (
    // Asignamos el ID "acerca-de" para el smooth scrolling desde el Header
    <section className="section-container about-section-container">

      <div className="about-grid">

        {/* Columna Izquierda: Imagen y CTA */}
        <div className="about-image-column">
          <img 
            src={franklinProfile} 
            alt="Franklin, Coach y Fundador" 
            className="about-coach-photo"
          />
          <div className="coach-cta-box">
              <h3>¿Tienes dudas?</h3>
              <p>Hablemos antes de empezar tu plan.</p>
              {/* El enlace usa la navegación que configuramos: #/contacto */}
              <a href="#/contacto" className="cta-button about-cta-button">CONTACTAR AHORA</a>
          </div>
        </div>

        {/* Columna Derecha: Texto y Filosofía */}
        <div className="about-text-column">
          <h2 className="section-title text-left">NUESTRA HISTORIA Y MISIÓN</h2>

          <p className="about-subtitle">
            Franklin Fitness nació de la necesidad de planes que realmente funcionen y se integren a la vida real.
          </p>

          <p className="about-main-text">
            He dedicado mi carrera a desmitificar el fitness, soy ex luchador de ufc y ex policia, tengo mucha experencia en nutricion y  te guiare a lograr tu cuerpo soñado con mi años de experiencia. No creo en las soluciones rápidas ni en los sacrificios insostenibles. Mi enfoque es 100% científico y personalizado, garantizando que cada rutina y plan de nutrición te acerque a tus metas sin que sientas que la vida es una carga, te ayudo a lograr tus resultados con medicion de grasa corporal, examenes medicos, edad, estaura, nutricion y demas, si tu pondes de tu parte te garantizo que llegaras a tu meta de lograr el cuerpo que deseas ya sea adelgazar o ganar masa muscular, la mente el cuerpo y el espiritu no tiene limites el limite se lo pones tu.
          </p>

          <div className="philosophy-grid">
            <PhilosophyCard 
              icon={faBullseye}
              title="Enfoque en Metas"
              text="Planes diseñados con precisión quirúrgica para alcanzar tus objetivos específicos."
            />
            <PhilosophyCard 
              icon={faClock}
              title="Sostenibilidad"
              text="Resultados duraderos, sin dietas yo-yo. Solo hábitos que se mantienen de por vida."
            />
            <PhilosophyCard 
              icon={faStar}
              title="Calidad Premium"
              text="Acceso directo a mi experiencia y ajustes semanales basados en tu progreso."
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default AboutSection;