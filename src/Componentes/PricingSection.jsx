// src/Componentes/PricingSection.jsx
import React from 'react';
import '../Estilos/PricingSection.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCalendarDays, faDumbbell, faHeartPulse, faUtensils,
  faChartLine, faCheckCircle, faCrown, faGem, faFire, faUserCheck,
  faMapMarkerAlt, faPhone, faShieldHalved, faAppleWhole, faBullseye,
  faMountain, faStar
} from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp, faInstagram } from '@fortawesome/free-brands-svg-icons';

import makinaLogo from '../Assets/images/logo.jpeg';

const disciplinas = [
  { icon: faFire, label: 'HIIT', text: 'Entrenamiento por intervalos de alta intensidad. Quemá calorías y mejorá tu resistencia en poco tiempo.' },
  { icon: faHeartPulse, label: 'BOX', text: 'Técnica de boxeo, golpes y desplazamientos. Trabaja fuerza, reflejos y coordinación.' },
  { icon: faHeartPulse, label: 'KICK BOXING', text: 'Combina golpes de boxeo con patadas. Alta exigencia física y gran liberación de estrés.' },
  { icon: faDumbbell, label: 'FUNCIONAL', text: 'Movimientos multiarticulares que mejoran tu fuerza, equilibrio y movilidad para el día a día.' },
  { icon: faDumbbell, label: 'CORE / GAP', text: 'Fortalece el centro del cuerpo (abdomen, glúteos, piernas), mejora postura y estabilidad.' },
  { icon: faDumbbell, label: 'MUSCULACIÓN', text: 'Entrenamiento con pesas orientado a ganar masa muscular, fuerza y definición.' },
];

function PricingSection() {
  return (
    <section className="pricing-section">

      {/* Banner superior tipo flyer */}
      <div className="flyer-header">
        <img src={makinaLogo} alt="Makina Fitness Logo" className="banner-logo" />
        <p className="brand-slogan">DISCIPLINA &nbsp;·&nbsp; FUERZA &nbsp;·&nbsp; RESULTADOS</p>
      </div>

      <h2 className="section-title">ELIGE TU PLAN</h2>
      <p className="section-subtitle">VIVÍ LA EXPERIENCIA MAKINA</p>

      {/* Tarjetas de planes */}
      <div className="pricing-grid">

        {/* PLAN BASE */}
        <div className="price-card card-base">
          <div className="card-badge-icon badge-bronze"><FontAwesomeIcon icon={faGem} /></div>
          <h3 className="plan-name">PLAN <span>BASE</span></h3>
          <p className="plan-goal">PARA EMPEZAR Y ENTRENAR CON CONSTANCIA</p>

          <ul className="plan-features">
            <li><FontAwesomeIcon icon={faCalendarDays} /> 3 clases por semana</li>
            <li><FontAwesomeIcon icon={faFire} /> HIIT</li>
            <li><FontAwesomeIcon icon={faDumbbell} /> Funcional</li>
            <li><FontAwesomeIcon icon={faHeartPulse} /> Box / Kick Boxing</li>
            <li><FontAwesomeIcon icon={faDumbbell} /> Core / GAP</li>
            <li><FontAwesomeIcon icon={faCheckCircle} /> Rutinas programadas</li>
            <li><FontAwesomeIcon icon={faUtensils} /> Orientación nutricional básica</li>
            <li><FontAwesomeIcon icon={faUserCheck} /> Seguimiento general del entrenador</li>
            <li><FontAwesomeIcon icon={faWhatsapp} /> Grupo de WhatsApp</li>
            <li><FontAwesomeIcon icon={faStar} /> Clase de prueba</li>
          </ul>

          <div className="plan-price-tag tag-bronze">
            <span className="price-amount">$60.000</span>
            <span className="price-period">/ MES</span>
          </div>
          <button className="cta-button">SUMARME AL PLAN</button>
        </div>

        {/* PLAN PRO (Destacado) */}
        <div className="price-card featured-card">
          <div className="popular-badge">MÁS ELEGIDO</div>
          <div className="card-badge-icon badge-silver"><FontAwesomeIcon icon={faShieldHalved} /></div>
          <h3 className="plan-name">PLAN <span>PRO</span></h3>
          <p className="plan-goal">MÁS ENTRENAMIENTO + MÁS SEGUIMIENTO</p>

          <ul className="plan-features">
            <li><FontAwesomeIcon icon={faCalendarDays} /> 5 clases por semana</li>
            <li className="li-block">
              <FontAwesomeIcon icon={faDumbbell} />
              <div>
                <strong>Acceso a todas las disciplinas:</strong>
                <ul className="sub-list">
                  <li>HIIT</li>
                  <li>Box / Kick Boxing</li>
                  <li>Funcional</li>
                  <li>Core / GAP</li>
                  <li>Musculación</li>
                </ul>
              </div>
            </li>
            <li><FontAwesomeIcon icon={faUserCheck} /> Plan de entrenamiento personalizado</li>
            <li><FontAwesomeIcon icon={faUtensils} /> Plan nutricional adaptado al objetivo</li>
            <li><FontAwesomeIcon icon={faChartLine} /> Seguimiento semanal</li>
            <li><FontAwesomeIcon icon={faCheckCircle} /> Corrección técnica y de ejecución</li>
            <li><FontAwesomeIcon icon={faCheckCircle} /> Control de evolución</li>
            <li><FontAwesomeIcon icon={faUserCheck} /> Asesoramiento directo</li>
            <li><FontAwesomeIcon icon={faWhatsapp} /> Grupo exclusivo de WhatsApp</li>
          </ul>

          <div className="plan-price-tag tag-silver">
            <span className="price-amount">$90.000</span>
            <span className="price-period">/ MES</span>
          </div>
          <button className="cta-button featured-cta">SUMARME AL PLAN PRO</button>
        </div>

        {/* PLAN ELITE */}
        <div className="price-card card-elite">
          <div className="card-badge-icon badge-gold"><FontAwesomeIcon icon={faCrown} /></div>
          <h3 className="plan-name">PLAN <span>ELITE</span></h3>
          <p className="plan-goal">ATENCIÓN PERSONALIZADA Y TRANSFORMACIÓN COMPLETA</p>

          <ul className="plan-features">
            <li><FontAwesomeIcon icon={faUserCheck} /> Entrenamiento personalizado</li>
            <li><FontAwesomeIcon icon={faCalendarDays} /> Hasta 6 días de entrenamiento por semana</li>
            <li><FontAwesomeIcon icon={faDumbbell} /> Acceso libre a las disciplinas MAKINA</li>
            <li><FontAwesomeIcon icon={faBullseye} /> Rutina diseñada específicamente para cada objetivo</li>
            <li><FontAwesomeIcon icon={faUtensils} /> Plan nutricional personalizado</li>
            <li><FontAwesomeIcon icon={faChartLine} /> Seguimiento individual semanal</li>
            <li><FontAwesomeIcon icon={faCheckCircle} /> Control de peso, medidas y evolución</li>
            <li><FontAwesomeIcon icon={faCheckCircle} /> Corrección técnica permanente</li>
            <li><FontAwesomeIcon icon={faUserCheck} /> Atención directa y prioritaria</li>
          </ul>

          <div className="plan-price-tag tag-gold">
            <span className="price-amount">$120.000</span>
            <span className="price-period">/ MES</span>
          </div>
          <button className="cta-button">SUMARME A ELITE</button>
        </div>

      </div>

      {/* Franja de disciplinas */}
      <div className="disciplines-strip">
        <h3>NUESTRAS DISCIPLINAS</h3>
        <div className="disciplines-icons">
          {disciplinas.map((d, i) => (
            <div className="discipline-box" key={i}>
              <FontAwesomeIcon icon={d.icon} />
              <span>{d.label}</span>
              <div className="discipline-tooltip">
                <span className="tt-title">{d.label}</span>
                <span className="tt-text">{d.text}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Franja de beneficios */}

       {/* Promo + contacto */}
       <div className="flyer-footer-info">
        <div className="promo-banner">
          <p className="promo-title">CLASE DE PRUEBA</p>
          <p className="promo-subtitle">¡VIVÍ LA EXPERIENCIA MAKINA!</p>
        </div>
      <div className="benefits-strip">
        <p className="benefits-formula">TU CUERPO&nbsp;+&nbsp;TU MENTE&nbsp;=&nbsp;TU MEJOR VERSIÓN</p>
        <div className="benefits-icons">
          <div className="benefit-box">
            <FontAwesomeIcon icon={faAppleWhole} />
            <span>NUTRICIÓN</span>
          </div>
          <div className="benefit-box">
            <FontAwesomeIcon icon={faUserCheck} />
            <span>SEGUIMIENTO</span>
          </div>
          <div className="benefit-box">
            <FontAwesomeIcon icon={faBullseye} />
            <span>DISCIPLINA</span>
          </div>
          <div className="benefit-box">
            <FontAwesomeIcon icon={faMountain} />
            <span>RESULTADOS</span>
          </div>
        </div>
      </div>

     
      </div>

    </section>
  );
}

export default PricingSection;