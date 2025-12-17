// src/Componentes/FeaturesSection.jsx
import React from 'react';
import '../Estilos/FeaturesSection.css'; 

// 1. Importaciones de Font Awesome
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'; 
// 2. Importamos los iconos específicos que necesitamos
import { faDumbbell, faUtensils, faBolt } from '@fortawesome/free-solid-svg-icons'; 

// Componente individual para cada tarjeta de característica
// (Ahora recibe el objeto 'icon' en lugar de 'iconClass')
const FeatureCard = ({ title, description, icon }) => {
  return (
    <div className="feature-card">
      {/* Usamos el div envolvente para mantener el estilo de fondo circular */}
      <div className="feature-icon"> 
        <FontAwesomeIcon icon={icon} /> {/* ICONO PROFESIONAL */}
      </div>
      <h3 className="card-title">{title}</h3>
      <p className="card-description">{description}</p>
    </div>
  );
};

function FeaturesSection() {
  return (
    // Asignamos el ID "planes" aquí
    <section id="planes" className="section-container feature-container">
      {/* Título corregido para las características */}
      <h2 className="section-title">LOS PILARES DE TU TRANSFORMACIÓN</h2>
      <p className="section-subtitle">
        Diseñamos tu éxito físico con estos pilares:
      </p>

      {/* Contenedor de las 3 tarjetas */}
      <div className="card-grid">
        <FeatureCard 
          title="Rutinas 100% Personalizadas"
          description="Diseñadas a tu medida, considerando tu nivel, objetivos, y el equipo disponible."
          icon={faDumbbell} // Icono de mancuerna
        />
        <FeatureCard 
          title="Dietas Basadas en tus Gustos"
          description="Planes de alimentación flexibles y sostenibles, sin pasar hambre y basados en tus comidas favoritas."
          icon={faUtensils} // Icono de cubiertos/comida
        />
        <FeatureCard 
          title="Seguimiento y Ajustes Semanales"
          description="Revisión constante de progreso y ajustes en el plan para garantizar resultados continuos."
          icon={faBolt} // Icono de rayo/poder
        />
      </div>

      {/* Botón de llamada a la acción */}
      <button className="cta-button">VER PLANES DE COACHING</button>
    </section>
  );
}

export default FeaturesSection;