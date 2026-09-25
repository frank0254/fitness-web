// src/App.jsx (VERSIÓN FINAL: AUTH + DASHBOARD + PANEL ADMIN)
import React, { useState, useEffect } from 'react';
import Header from './Componentes/Header';
import HeroSection from './Componentes/HeroSection';
import FeaturesSection from './Componentes/FeaturesSection';
import TestimonialsSection from './Componentes/TestimonialsSection';
import Footer from './Componentes/Footer';
import AboutSection from './Componentes/AboutSection';

// Auth
import { AuthProvider } from './context/AuthContext';
import Login from './Componentes/Login';
import Registro from './Componentes/Registro';
import RutaProtegida from './Componentes/RutaProtegida';
import PanelAdmin from './Componentes/PanelAdmin';
import Dashboard from './Componentes/Dashboard';

// Páginas separadas
import Contacto from './Paginas/Contacto';
import AcercaDe from './Paginas/AcercaDe';
import Planes from './Paginas/Planes';

function AppContenido() {
  const [currentPage, setCurrentPage] = useState(window.location.hash || '#/inicio');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(window.location.hash);
    };

    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const renderPage = () => {
    if (currentPage.startsWith('#/contacto')) {
      return <Contacto />;
    }
    if (currentPage.startsWith('#/acerca-de')) {
      return <AcercaDe />;
    }
    if (currentPage.startsWith('#/planes')) {
      return <Planes />;
    }
    if (currentPage.startsWith('#/login')) {
      return <Login />;
    }
    if (currentPage.startsWith('#/registro')) {
      return <Registro />;
    }
    if (currentPage.startsWith('#/dashboard')) {
      return (
        <RutaProtegida>
          <Dashboard />
        </RutaProtegida>
      );
    }
    if (currentPage.startsWith('#/admin')) {
      return (
        <RutaProtegida soloAdmin>
          <PanelAdmin />
        </RutaProtegida>
      );
    }

    // RENDERIZAR PÁGINA DE INICIO (HOME) por defecto o con #/inicio
    return (
      <>
        <HeroSection />
        <FeaturesSection />
      </>
    );
  };

  return (
    <div className="app-main-content">
      <Header />
      <main>
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContenido />
    </AuthProvider>
  );
}

export default App;