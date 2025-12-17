// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './Estilos/index.css'    // Ya existente
import './Estilos/globals.css' // ¡AÑADE ESTA LÍNEA!

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)