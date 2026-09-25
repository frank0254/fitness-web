// src/Componentes/Header.jsx
import React from 'react';
import '../Estilos/Header.css';
import { useAuth } from '../context/AuthContext';

function Header() {
  const { currentUser, userData, logout } = useAuth();

  const irA = (hash) => {
    window.location.hash = hash;
  };

  const handleAccountClick = () => {
    if (userData?.rol === 'admin') {
      irA('#/admin');
    } else {
      irA('#/dashboard');
    }
  };

  const handleLogout = async (e) => {
    e.preventDefault();
    await logout();
    irA('#/inicio');
  };

  return (
    <header className="header-container">
      <div className="logo">
        MAKINA FITNES
      </div>
      <nav className="nav-menu">
        <ul>
          <li><a href="#/inicio">Inicio</a></li>
          <li><a href="#/planes">Planes</a></li>
          <li><a href="#/acerca-de">Acerca de</a></li>
          <li><a href="#/contacto">Contacto</a></li>
        </ul>
      </nav>

      {currentUser ? (
        <div className="header-account">
          <button className="login-button" onClick={handleAccountClick}>
            {userData?.nombre ? `Hola, ${userData.nombre.split(' ')[0]}` : 'Mi Cuenta'}
          </button>
          <a href="#" className="logout-link" onClick={handleLogout}>Salir</a>
        </div>
      ) : (
        <button className="login-button" onClick={() => irA('#/login')}>
          Login
        </button>
      )}
    </header>
  );
}

export default Header;