// src/Componentes/ContactSection.jsx
import React from 'react';
import '../Estilos/ContactSection.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// Importamos los iconos
import { faPhone, faEnvelope, faMapMarkerAlt, faBolt } from '@fortawesome/free-solid-svg-icons';
import { faInstagram, faFacebookF, faYoutube } from '@fortawesome/free-brands-svg-icons';

// Importar tu imagen de perfil (Asegúrate de que la ruta sea correcta)
import franklinProfile from '../Assets/images/entrenadorpersonal.png'; 
// Si la guardaste en otra carpeta o con otro nombre, ajústalo aquí.

function ContactSection() {
  return (
    <section id="contacto" className="section-container contact-section">

      <h2 className="section-title contact-hero-title">
        ¿LISTO PARA TU TRANSFORMACIÓN? Hablemos.
      </h2>

      <div className="contact-grid">

        {/* Columna Izquierda: Perfil del Coach y CTA */}
        <div className="contact-profile-container">
            <div className="profile-card">
                <img 
                    src={franklinProfile} 
                    alt="Franklin, Coach de Fitness" 
                    className="profile-photo"
                />
                <h3 className="profile-name">Franklin, Tu Coach Personal</h3>
                <p className="profile-title">Experto en Transformación Corporal y Nutrición</p>
                <p className="profile-description">
                    Mi misión es diseñar planes sostenibles que se adapten a tu vida. 
                    No se trata de dietas extremas, sino de construir hábitos. ¡Trabajemos 
                    juntos para superar tus límites!
                </p>
                <div className="profile-cta">
                    <FontAwesomeIcon icon={faBolt} className="info-icon" />
                    <p>Planes disponibles para todo el mundo.</p>
                </div>

                <div className="contact-info-details">
                    <h4>Contacto Directo</h4>
                    <div className="info-item">
                        <FontAwesomeIcon icon={faEnvelope} className="info-icon" />
                        <p>info@franklinfitness.com</p>
                    </div>
                    <div className="info-item">
                        <FontAwesomeIcon icon={faPhone} className="info-icon" />
                        <p>+54 9 11 XXXX-XXXX</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Columna Derecha: Formulario de Contacto */}
        <div className="contact-form-container">
            <h3>Comienza tu viaje. Escríbeme.</h3>
            <p>Completa el formulario y te responderé en menos de 24 horas.</p>

            <form className="contact-form">
                <input type="text" placeholder="Nombre Completo" required />
                <input type="email" placeholder="Correo Electrónico" required />
                <input type="tel" placeholder="Teléfono (Opcional)" />
                <textarea placeholder="Tu Objetivo y Mensaje..." rows="6" required></textarea>
                <button type="submit" className="cta-button form-submit-button">
                    ENVIAR MENSAJE
                </button>
            </form>

            <div className="contact-social-links">
                <a href="#" className="social-icon"><FontAwesomeIcon icon={faInstagram} /></a>
                <a href="#" className="social-icon"><FontAwesomeIcon icon={faFacebookF} /></a>
                <a href="#" className="social-icon"><FontAwesomeIcon icon={faYoutube} /></a>
            </div>
        </div>

      </div>
    </section>
  );
}

export default ContactSection;