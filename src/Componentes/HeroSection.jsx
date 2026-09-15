// src/Componentes/HeroSection.jsx
import React from 'react';
import '../Estilos/HeroSection.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBolt, faHandFist, faDumbbell, faUserCheck,
  faAppleWhole, faUtensils, faClipboardList, faChartLine
} from '@fortawesome/free-solid-svg-icons';

import makinaLogo from '../Assets/images/logo.jpeg';
import fotoHiit from '../Assets/images/iniciohiit.jfif';
import fotoBox from '../Assets/images/iniciobox.jfif';
import fotoCore from '../Assets/images/iniciocore.jfif';
import fotoPersonalizado from '../Assets/images/iniciopersonalizado.jfif';
import fotoNutricion from '../Assets/images/iniciocomida.jfif';

const disciplinas = [
  {
    icon: faBolt,
    title: 'HIIT',
    text: 'Quemá calorías, ganá resistencia, superá tus límites.',
    photo: fotoHiit,
  },
  {
    icon: faHandFist,
    title: 'BOX + KICK BOXING',
    text: 'Técnica, fuerza, disciplina y liberación.',
    photo: fotoBox,
  },
  {
    icon: faDumbbell,
    title: 'CORE / GAP',
    text: 'Fortalecé tu centro, mejorá tu postura, ganá estabilidad.',
    photo: fotoCore,
  },
  {
    icon: faUserCheck,
    title: 'PERSONALIZADOS',
    text: 'Tu objetivo, tu plan, tu entrenamiento.',
    photo: fotoPersonalizado,
  },
];

function HeroSection() {
  return (
    <section className="hero-section">

      {/* ===== Banner superior ===== */}
      <div className="hero-topbar">
        <img src={makinaLogo} alt="Makina Fitness" className="hero-logo" />
        <p className="hero-slogan">DISCIPLINA &nbsp;·&nbsp; FUERZA &nbsp;·&nbsp; RESULTADOS</p>

        <div className="hero-tagline-badge">
          ENTRENÁ<br />TU MEJOR<br />VERSIÓN
        </div>
      </div>

      <div className="hero-statement">
        <h2>EN MAKINA FITNESS ENTRENÁS</h2>
        <p>DIFERENTES DISCIPLINAS</p>
      </div>

      {/* ===== Franja de disciplinas ===== */}
      <div className="disciplines-showcase">
        {disciplinas.map((d, i) => (
          <div className="discipline-card" key={i}>
            <div
              className="discipline-photo"
              style={d.photo ? { backgroundImage: `url(${d.photo})` } : undefined}
            />
            <div className="discipline-icon"><FontAwesomeIcon icon={d.icon} /></div>
            <h3>{d.title}</h3>
            <p>{d.text}</p>
          </div>
        ))}
      </div>

      {/* ===== Nutrición ===== */}
      <div className="nutrition-section">
        <div
          className="nutrition-photo"
          style={{ backgroundImage: `url(${fotoNutricion})` }}
        />

        <div className="nutrition-content">
          <div className="nutrition-heading">
            <FontAwesomeIcon icon={faAppleWhole} className="nutrition-icon" />
            <div>
              <span className="nutrition-eyebrow">EL PLAN INCLUYE</span>
              <h2>NUTRICIÓN</h2>
            </div>
          </div>

          <p className="nutrition-subtitle">COMÉ BIEN &nbsp;·&nbsp; ENTRENÁ MEJOR &nbsp;·&nbsp; LOGRÁ MÁS</p>

          <div className="nutrition-items">
            <div className="nutrition-item">
              <FontAwesomeIcon icon={faUtensils} />
              <span>Planes personalizados</span>
            </div>
            <div className="nutrition-item">
              <FontAwesomeIcon icon={faClipboardList} />
              <span>Guía alimentaria</span>
            </div>
            <div className="nutrition-item">
              <FontAwesomeIcon icon={faChartLine} />
              <span>Seguimiento y acompañamiento</span>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Cierre / lema ===== */}
      <div className="lifestyle-tagline">
        <span className="line" />
        <p>MÁS QUE UN GIMNASIO,<br /><strong>ES UN ESTILO DE VIDA</strong></p>
        <span className="line" />
      </div>

    </section>
  );
}

export default HeroSection;