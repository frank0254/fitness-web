// src/Componentes/ServicesSection.jsx (CON IMÁGENES Y NUEVOS ICONOS)
import React from 'react';
import '../Estilos/ServicesSection.css'; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// Importamos solo los iconos temáticos que usaremos como acento o sustituto
import { faBolt, faCapsules, faBlender, faFistRaised } from '@fortawesome/free-solid-svg-icons'; 

// Importación de Imágenes (¡Asegúrate que estas rutas y nombres sean correctos!)
import creatinaImage from '../Assets/images/creatina.png'; 
import preentrenoImage from '../Assets/images/preentreno.png'; 
import proteinaImage from '../Assets/images/proteina.png'; 

// Componente para la Tarjeta de Producto
// Se pasa la ruta de la imagen y el icono para el acento
const ProductCard = ({ imageSrc, icon, title, description, price }) => (
  <div className="product-card">
    {/* Contenedor de la Imagen del producto */}
    <div className="product-image-container">
        <img src={imageSrc} alt={title} className="product-image" />
    </div>

    {/* Ícono temático como acento visual (pequeño y en color bordó) */}
    <FontAwesomeIcon icon={icon} className="product-accent-icon" />
    
    <h4 className="product-title">{title}</h4>
    <p className="product-description">{description}</p>
    <span className="product-price">${price}</span>
    <button className="cta-button product-cta-button">COMPRAR AHORA</button>
  </div>
);

function ServicesSection() {
  return (
    <section className="section-container services-section-container">
      <h2 className="section-title">SUPLANTAMOS TUS METAS</h2>
      <p className="section-subtitle">
        Selección premium de suplementos probados para potenciar tus resultados.
      </p>

      <div className="products-grid">
        <ProductCard 
          imageSrc={proteinaImage}
          icon={faBlender} // Ícono de Batido para Proteína
          title="Proteína Isolate PRO"
          description="Máxima pureza para la recuperación muscular rápida. 25g de proteína por scoop."
          price="49.99"
        />
        <ProductCard 
          imageSrc={creatinaImage}
          icon={faFistRaised} // Ícono de Brazo/Fuerza para Creatina
          title="Creatina Monohidrato"
          description="Aumenta la fuerza, potencia y rendimiento en tus entrenamientos de alta intensidad."
          price="34.50"
        />
        <ProductCard 
          imageSrc={preentrenoImage}
          icon={faBolt} // Ícono de Rayo para Pre-Entreno
          title="Pre-Entreno FORCE"
          description="Fórmula explosiva para energía y enfoque inigualables. Sin bajones."
          price="39.00"
        />
      </div>
    </section>
  );
}

export default ServicesSection;