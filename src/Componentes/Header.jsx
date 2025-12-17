// src/Componentes/Header.jsx
import React from 'react';
import '../Estilos/Header.css'; // Importa el CSS específico del Header

function Header() {
  return (
    <header className="header-container">
      <div className="logo">
        FRANKLIN FITNESS
      </div>
      <nav className="nav-menu">
        <ul>
          {/* CAMBIO: Usamos #/inicio para que App.jsx renderice la página de Home */}
          <li><a href="#/inicio">Inicio</a></li> 

          {/* ESTÁ BIEN: #planes para el smooth scrolling a la FeaturesSection */}
          <li><a href="#/planes">Planes</a></li> 

          {/* ESTÁ BIEN: #acerca-de para el smooth scrolling (una vez que crees esa sección) */}
          <li><a href="#/acerca-de">Acerca de</a></li>

          {/* CAMBIO: Usamos #/contacto para que App.jsx renderice la página de Contacto */}
          <li><a href="#/contacto">Contacto</a></li> 
        </ul>
      </nav>
      <button className="login-button">Login</button>
    </header>
  );
}

export default Header;