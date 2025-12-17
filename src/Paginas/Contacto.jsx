// src/Paginas/Contacto.jsx
import React from 'react';
// Importamos solo la sección de contenido único de esta página
import ContactSection from '../Componentes/ContactSection'; 

function Contacto() {
  return (
    // Devolvemos solo la sección de contenido.
    // El Header y Footer son añadidos por el componente App.jsx.
    <ContactSection /> 
  );
}

export default Contacto;