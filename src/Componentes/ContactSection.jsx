// src/Componentes/ContactSection.jsx
import React from 'react';
import '../Estilos/ContactSection.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp, faInstagram, faFacebookF } from '@fortawesome/free-brands-svg-icons';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';

import makinaLogo from '../Assets/images/logo.jpeg';

function ContactSection() {
  return (
    <section id="contacto" className="section-container contact-section">

      <h2 className="section-title contact-hero-title">
        ¿LISTO PARA TU TRANSFORMACIÓN? HABLEMOS.
      </h2>

      <div className="contact-grid">

        {/* Columna Izquierda: Tarjeta de marca + WhatsApp */}
        <div className="contact-brand-card">
          <div className="contact-hex-frame">
            <img src={makinaLogo} alt="Makina Fitness" className="contact-hex-logo" />
          </div>

          <h3 className="brand-card-title">MAKINA FITNESS</h3>
          <p className="brand-card-desc">
            Disciplina, fuerza y resultados en el corazón del Microcentro.
            Contanos tu objetivo y armamos tu plan.
          </p>

          <a
            href="https://wa.me/5491125725804"
            target="_blank"
            rel="noreferrer"
            className="whatsapp-cta"
          >
            <FontAwesomeIcon icon={faWhatsapp} /> ESCRIBINOS POR WHATSAPP
          </a>
          <p className="response-note">RESPONDEMOS EN MENOS DE 24 HS</p>

          <div className="brand-social">
            <a href="https://instagram.com/ivanalexanderfitnes" target="_blank" rel="noreferrer">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
          </div>
        </div>

        {/* Columna Derecha: Horarios + Ubicación */}
        <div className="contact-info-container">
          <h3>Horarios de atención</h3>
          <p>Te esperamos de lunes a sábado en pleno Microcentro.</p>

          <ul className="schedule-list">
            <li>
              <span className="day">Lunes a Sábado</span>
              <span className="hours">7:00 - 22:00 hs</span>
            </li>
            <li>
              <span className="day">Domingo</span>
              <span className="hours closed">Cerrado</span>
            </li>
          </ul>

          <div className="location-block">
            <FontAwesomeIcon icon={faLocationDot} className="location-icon" />
            <span>Reconquista 533 &amp; Lavalle, Microcentro, CABA</span>
          </div>

          <div className="map-embed">
            <iframe
              title="Ubicación Makina Fitness"
              src="https://maps.google.com/maps?q=Reconquista%20533%20Lavalle%20Microcentro%20CABA&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default ContactSection;