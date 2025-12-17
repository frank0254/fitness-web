// src/App.jsx (VERSIÓN FINAL CON RUTAS SEPARADAS)
import React, { useState, useEffect } from 'react';
import Header from './Componentes/Header';
import HeroSection from './Componentes/HeroSection';
import FeaturesSection from './Componentes/FeaturesSection';
import TestimonialsSection from './Componentes/TestimonialsSection';
import Footer from './Componentes/Footer';
import AboutSection from './Componentes/AboutSection'; // MANTENEMOS la importación si la quieres usar en Home

// Importamos las páginas separadas
import Contacto from './Paginas/Contacto'; 
import AcercaDe from './Paginas/AcercaDe'; // ⬅️ ¡IMPORTAMOS LA NUEVA PÁGINA!
import Planes from './Paginas/Planes'; // ⬅️ NUEVA IMPORTACIÓN

function App() {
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

  // Función para renderizar la página
  const renderPage = () => {
    // RENDERIZAR PÁGINAS SEPARADAS
    if (currentPage.startsWith('#/contacto')) {
      return <Contacto />;
    }
    if (currentPage.startsWith('#/acerca-de')) { // ⬅️ NUEVA RUTA
      return <AcercaDe />;
    }

    if (currentPage.startsWith('#/planes')) { // ⬅️ NUEVA CONDICIÓN
      return <Planes />;
    }
    
    // RENDERIZAR PÁGINA DE INICIO (HOME) por defecto o con #/inicio
    return (
      <>
        <HeroSection />
        <FeaturesSection /> 
        <TestimonialsSection /> 
        {/* Eliminamos AboutSection de aquí, ahora es una página separada */}
      </>
    );
  };

  // ... (el resto del App.jsx sigue igual)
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

export default App;