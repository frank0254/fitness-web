// src/Componentes/ContactSection.jsx
import React from 'react';
import '../Estilos/ContactSection.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp, faInstagram, faFacebookF } from '@fortawesome/free-brands-svg-icons';

import makinaLogo from '../Assets/images/logo.jpeg';

function ContactSection() {
  return (
    <section id="contacto" className="section-container contact-section">

      <h2 className="section-title contact-hero-title">
        ¿LISTO PARA TU <span>TRANSFORMACIÓN</span>? HABLEMOS.
      </h2>

      <div className="contact-grid">

        {/* Columna Izquierda: Tarjeta de marca + WhatsApp */}
        <div className="contact-brand-card">
          <div className="contact-hex-frame">
            <img src={makinaLogo} alt="Makina Fitness" className="contact-hex-logo" />
          </div>

          <h3 className="brand-card-title">MAKINA <span>FITNESS</span></h3>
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

        {/* Columna Derecha: Formulario de Contacto */}
        <div className="contact-form-container">
          <h3>Contanos tu objetivo</h3>
          <p>Completá el formulario y nos ponemos en contacto para armar tu plan.</p>

          <form className="contact-form">
            <input type="text" placeholder="Nombre completo" required />
            <input type="email" placeholder="Correo electrónico" required />
            <input type="tel" placeholder="Teléfono (opcional)" />
            <textarea placeholder="Tu objetivo y mensaje..." rows="5" required></textarea>
            <button type="submit" className="form-submit-button">
              ENVIAR MENSAJE
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}

export default ContactSection;