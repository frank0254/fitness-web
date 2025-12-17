// src/Componentes/Footer.jsx
import React from 'react';
import '../Estilos/Footer.css'; 

function Footer() {
  return (
    <footer className="main-footer">
      <div className="section-container footer-content">

        <div className="footer-column brand-info">
          <h3 className="footer-logo">FRANKLIN FITNESS</h3>
          <p className="footer-text">Transformación física garantizada con planes 100% personalizados.</p>
          <div className="social-links">
            <a href="#" className="social-icon">📷</a> {/* Instagram */}
            <a href="#" className="social-icon">📘</a> {/* Facebook */}
            <a href="#" className="social-icon">▶️</a> {/* YouTube */}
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

        <div className="footer-column links-column">
          <h4>Soporte Legal</h4>
          <ul>
            <li><a href="#">Términos y Condiciones</a></li>
            <li><a href="#">Política de Privacidad</a></li>
            <li><a href="#">Preguntas Frecuentes</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Franklin Fitness. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;