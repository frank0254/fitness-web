// src/Componentes/RutaProtegida.jsx
import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

// Uso dentro de App.jsx:
// <RutaProtegida><Dashboard /></RutaProtegida>              -> exige estar logueado
// <RutaProtegida soloAdmin><PanelAdmin /></RutaProtegida>   -> exige ser admin
function RutaProtegida({ children, soloAdmin = false }) {
  const { currentUser, userData } = useAuth();

  useEffect(() => {
    if (!currentUser) {
      window.location.hash = '#/login';
    } else if (soloAdmin && userData?.rol !== 'admin') {
      window.location.hash = '#/dashboard';
    }
  }, [currentUser, userData, soloAdmin]);

  if (!currentUser) return null;
  if (soloAdmin && userData?.rol !== 'admin') return null;

  return children;
}

export default RutaProtegida;