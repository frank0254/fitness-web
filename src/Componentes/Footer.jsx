// src/Componentes/Footer.jsx
import React from 'react';
import '../Estilos/Footer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp, faInstagram, faFacebook } from '@fortawesome/free-brands-svg-icons';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';

function Footer() {
  return (
    <footer className="main-footer">
      <div className="section-container footer-content">

        <div className="footer-column brand-info">
          <h3 className="footer-logo">MAKINA <span>FITNESS</span></h3>
          <p className="footer-text">
            Más que un gimnasio, es un estilo de vida. Disciplina, fuerza y resultados en el corazón del Microcentro.
          </p>
          <div className="social-links">
            <a href="https://instagram.com/ivanalexanderfitnes" target="_blank" rel="noreferrer" className="social-icon">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
            <a href="https://wa.me/5491125725804" target="_blank" rel="noreferrer" className="social-icon">
              <FontAwesomeIcon icon={faWhatsapp} />
            </a>
          </div>
        </div>

        <div className="footer-column links-column">
          <h4>Enlaces Rápidos</h4>
          <ul>
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#planes">Planes</a></li>
            <li><a href="#acerca-de">Acerca de</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
        </div>

        <div className="footer-column contact-column">
          <h4>Contacto</h4>
          <div className="contact-item">
            <FontAwesomeIcon icon={faWhatsapp} className="contact-icon" />
            <div><strong>WhatsApp</strong>+54 9 11 2572-5804</div>
          </div>
          <div className="contact-item">
            <FontAwesomeIcon icon={faInstagram} className="contact-icon" />
            <div><strong>Instagram</strong>@ivanalexanderfitnes</div>
          </div>
          <div className="contact-item">
            <FontAwesomeIcon icon={faLocationDot} className="contact-icon" />
            <div><strong>Ubicación</strong>Reconquista 533 & Lavalle, Microcentro, CABA</div>
          </div>
        </div>

      </div>

      <div className="footer-divider" />

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Makina Fitness. Todos los derechos reservados.</p>
        <span className="footer-tagline">DISCIPLINA &middot; FUERZA &middot; RESULTADOS</span>
      </div>
    </footer>
  );
}

export default Footer;