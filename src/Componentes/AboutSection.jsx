// src/Componentes/AboutSection.jsx
import React, { useState } from 'react';
import '../Estilos/AboutSection.css';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFire, faDumbbell, faBullseye,
  faChevronLeft, faChevronRight
} from '@fortawesome/free-solid-svg-icons';

import makinaLogo from '../Assets/images/logo.jpeg';

// Fotos de los profesores: reemplazá cada import cuando tengas las tuyas
import fotoIvan from '../Assets/images/entrenador.jpeg';

const PhilosophyCard = ({ icon, title, text }) => (
  <div className="philosophy-card">
    <FontAwesomeIcon icon={icon} className="card-icon" />
    <h4>{title}</h4>
    <p>{text}</p>
  </div>
);

const profesores = [
  {
    role: 'HEAD COACH',
    name: 'Iván Alexander',
    bio: 'Entrenador personal con mas de 10 años de experiencia en preparacion fisica, nutriciondeportiva y optimización del rendimiento en atletas de alto nivel. Especializado en musculacion, acondicionamiento funcional y artes marciales, defensa personal. Me destaco por mi enfoque proactivo, estructurado y orientado a resultados, diseñando programas integrales que combinan técnica, educación nutricional y motivación constante.',
    tags: ['Box', 'Kick Boxing', 'Funcional','Musculación'],
    photo: fotoIvan,
  }
];

function TeachersCarousel() {
  const [current, setCurrent] = useState(0);
  const total = profesores.length;
  const teacher = profesores[current];

  const next = () => setCurrent((c) => (c + 1) % total);
  const prev = () => setCurrent((c) => (c - 1 + total) % total);

  return (
    <div className="teachers-section">
      <span className="teachers-eyebrow">EL EQUIPO MAKINA</span>
      <h2 className="teachers-title">Coach</h2>

      <div className="carousel">
        <button className="carousel-arrow" onClick={prev} aria-label="Anterior">
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>

        <div className="teacher-card">
          <div
            className="teacher-photo"
            style={teacher.photo ? { backgroundImage: `url(${teacher.photo})` } : undefined}
          />
          <div className="teacher-info">
            <span className="role">{teacher.role}</span>
            <h3>{teacher.name}</h3>
            <p>{teacher.bio}</p>
            <div className="teacher-tags">
              {teacher.tags.map((tag, i) => <span key={i}>{tag}</span>)}
            </div>
          </div>
        </div>

        <button className="carousel-arrow" onClick={next} aria-label="Siguiente">
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>

      <div className="carousel-dots">
        {profesores.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === current ? 'active' : ''}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </div>
  );
}

function AboutSection() {
  return (
    <section className="section-container about-section-container">

      {/* ===== Banner superior full-width ===== */}
      <div className="about-banner">
        <img src={makinaLogo} alt="Makina Fitness" className="about-banner-logo" />
        <p className="about-banner-slogan">DISCIPLINA &nbsp;·&nbsp; FUERZA &nbsp;·&nbsp; RESULTADOS</p>
      </div>

      <div className="about-grid">

        {/* Columna Izquierda: insignia + CTA */}
        <div className="about-image-column">
          <div className="about-hex-frame">
            <img src={makinaLogo} alt="Makina Fitness" className="about-hex-logo" />
          </div>
          <div className="coach-cta-box">
            <h3>¿Tienes dudas?</h3>
            <p>Hablemos antes de empezar tu plan.</p>
            <a href="#/contacto" className="cta-button about-cta-button">CONTACTAR AHORA</a>
          </div>
        </div>

        {/* Columna Derecha: Historia del gimnasio */}
        <div className="about-text-column">
          <h2 className="section-title text-left">NUESTRA HISTORIA Y MISIÓN</h2>

          <p className="about-subtitle">
            Makina no es solo un estado fisico, es un estado mental.
          </p>

          <p className="about-main-text">
            Makina nació en el corazón del Microcentro con una idea simple entrenar en serio,
            sin vueltas ni promesas vacías. Un espacio pensado para quienes buscan disciplina real,
            resultados medibles y una comunidad que empuja para adelante. Combinamos HIIT, box, kick
            boxing, funcional y musculación con seguimiento personalizado, porque no creemos en las
            rutinas genéricas creemos en el plan hecho a tu medida.
          </p>

          <div className="philosophy-grid">
            <PhilosophyCard
              icon={faFire}
              title="Disciplina"
              text="Constancia real, sin excusas ni atajos."
            />
            <PhilosophyCard
              icon={faDumbbell}
              title="Fuerza"
              text="Entrenamiento que exige y transforma de verdad."
            />
            <PhilosophyCard
              icon={faBullseye}
              title="Resultados"
              text="Seguimiento cercano y objetivos concretos."
            />
          </div>
        </div>

      </div>

      {/* ===== Carrusel de profesores ===== */}
      <TeachersCarousel />

    </section>
  );
}

export default AboutSection;