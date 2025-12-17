// src/Componentes/PricingSection.jsx
import React from 'react';
import '../Estilos/PricingSection.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faDumbbell, faUtensils, faBolt, faStar } from '@fortawesome/free-solid-svg-icons';

// Componente para una característica de la lista
const FeatureItem = ({ text }) => (
  <li className="feature-item">
    <FontAwesomeIcon icon={faCheck} className="check-icon" />
    <span>{text}</span>
  </li>
);

// Componente para la Tarjeta de Precios
const PriceCard = ({ plan, price, features, isPremium = false }) => {
  return (
    <div className={`price-card ${isPremium ? 'premium-card' : ''}`}>
      <h3 className="plan-title">{plan}</h3>
      
      {/* Icono temático del plan */}
      <div className="plan-icon">
        <FontAwesomeIcon icon={isPremium ? faStar : faDumbbell} />
      </div>

      <div className="price-box">
        <span className="currency">USD</span>
        <span className="price-amount">{price}</span>
        <span className="period"></span>
      </div>

      <p className="subscription-info">
        Suscripción mensual, cancela cuando quieras.
      </p>

      <ul className="features-list">
        {features.map((feature, index) => (
          <FeatureItem key={index} text={feature} />
        ))}
      </ul>
      
      <button className={`cta-button ${isPremium ? 'premium-button' : ''}`}>
        SUSCRIPCION
      </button>
    </div>
  );
};

function PricingSection() {
  const basicFeatures = [
    'Acceso a biblioteca de rutinas',
    'Plan de nutrición estático',
    'Soporte vía email (24-48h)',
    '1 ajuste mensual de rutina',
  ];

  const standardFeatures = [
    'Rutina 100% personalizada',
    'Plan de nutrición flexible y semanal',
    'Soporte vía WhatsApp (12h)',
    'Ajustes y revisión semanal',
    'Acceso a grupo exclusivo',
  ];

  const premiumFeatures = [
    'Rutina y Nutrición Premium diaria',
    'Comentarios y check-ins diarios',
    'Soporte directo (respuesta inmediata)',
    'Videollamada mensual de revisión',
    'Seguimiento avanzado de composición corporal',
    'Acceso a material exclusivo de coach',
  ];

  return (
    <section className="section-container pricing-section-container">
      <h2 className="section-title">ELIGE TU PLAN DE ÉXITO</h2>
      <p className="section-subtitle">
        Diseñamos el plan de coaching perfecto para llevarte al siguiente nivel.
      </p>

      <div className="pricing-grid">
        <PriceCard 
          plan="Básico"
          price="29"
          features={basicFeatures}
        />
        <PriceCard 
          plan="Estándar"
          price="59"
          features={standardFeatures}
          isPremium={true} // Destacamos este como el más vendido
        />
        <PriceCard 
          plan="Premium"
          price="99"
          features={premiumFeatures}
        />
      </div>
    </section>
  );
}

export default PricingSection;