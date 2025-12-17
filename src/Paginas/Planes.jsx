// src/Paginas/Planes.jsx
import React from 'react';
import PricingSection from '../Componentes/PricingSection';
import ServicesSection from '../Componentes/ServicesSection';
// Lo crearemos en el siguiente paso

function Planes() {
  return (
    // Esta será la página principal que alberga las dos secciones
    <div className="planes-page-content">
      <PricingSection />
      <ServicesSection /> {/* ⬅️ RENDERIZAR LA SECCIÓN DE PRODUCTOS */}
    </div>
  );
}

export default Planes;