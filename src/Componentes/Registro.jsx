// src/Componentes/Registro.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import '../Estilos/Auth.css';
import makinaLogo from '../Assets/images/logo.jpeg';

function Registro() {
  const { register } = useAuth();

  const [form, setForm] = useState({
    nombre: '',
    edad: '',
    sexo: '',
    telefono: '',
    redSocial: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const irA = (hash) => {
    window.location.hash = hash;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.nombre || !form.edad || !form.sexo || !form.telefono || !form.email || !form.password) {
      setError('Completá todos los campos obligatorios.');
      return;
    }
    if (form.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    try {
      setCargando(true);
      await register(form);
      irA('#/dashboard');
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        setError('Ese correo ya está registrado. Probá iniciar sesión.');
      } else if (err.code === 'auth/invalid-email') {
        setError('El correo electrónico no es válido.');
      } else {
        setError('Ocurrió un error al crear tu cuenta. Intentá de nuevo.');
      }
    } finally {
      setCargando(false);
    }
  };

  return (
    <section className="auth-section">
      <div className="auth-card">
        <img src={makinaLogo} alt="Makina Fitness" className="auth-logo" />

        <div className="auth-tabs">
          <button type="button" className="auth-tab" onClick={() => irA('#/login')}>
            Iniciar sesión
          </button>
          <span className="auth-tab active">Crear cuenta</span>
        </div>

        {error && <p className="auth-error">{error}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            type="text" name="nombre" placeholder="Nombre completo"
            value={form.nombre} onChange={handleChange}
          />
          <div className="auth-row2">
            <input
              type="number" name="edad" placeholder="Edad"
              value={form.edad} onChange={handleChange}
            />
            <select name="sexo" value={form.sexo} onChange={handleChange}>
              <option value="">Sexo</option>
              <option value="femenino">Femenino</option>
              <option value="masculino">Masculino</option>
              <option value="otro">Otro</option>
            </select>
          </div>
          <input
            type="tel" name="telefono" placeholder="Teléfono"
            value={form.telefono} onChange={handleChange}
          />
          <input
            type="text" name="redSocial" placeholder="Instagram (opcional)"
            value={form.redSocial} onChange={handleChange}
          />
          <input
            type="email" name="email" placeholder="Correo electrónico"
            value={form.email} onChange={handleChange}
          />
          <input
            type="password" name="password" placeholder="Contraseña (mín. 6 caracteres)"
            value={form.password} onChange={handleChange}
          />
          <button type="submit" className="auth-submit" disabled={cargando}>
            {cargando ? 'CREANDO CUENTA...' : 'CREAR CUENTA'}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Registro;