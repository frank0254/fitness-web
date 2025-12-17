// src/Componentes/HeroSection.jsx
import React from 'react';
import '../Estilos/HeroSection.css'; // Importa el CSS específico de la HeroSection
import heroBg from '../Assets/images/persona1.png'; // Importa la imagen de fondo

function HeroSection() {
  return (
    <section className="hero-section" style={{ backgroundImage: `url(${heroBg})` }}>
      <div className="hero-content">
        <h1 className="hero-title">TRANSFORMA TU FÍSICO. PLANIFICACIÓN PERSONALIZADA GARANTIZADA.</h1>
        <p className="hero-subtitle">
          Tu Personal Trainer certificado te guía con rutinas y dietas específicas para alcanzar tu meta real.
        </p>
        <button className="hero-button">¡QUIERO MI PLAN DE TRANSFORMACIÓN!</button>
        <p className="hero-small-text">Sin planes genéricos. Enfocado en resultados reales.</p>
      </div>
    </section>
  );
}

export default HeroSection;