// src/Componentes/Login.jsx
import React, { useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import '../Estilos/Auth.css';
import makinaLogo from '../Assets/images/logo.jpeg';

function Login() {
  const { login, recuperarPassword } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const [modoRecuperar, setModoRecuperar] = useState(false);
  const [emailRecuperar, setEmailRecuperar] = useState('');
  const [mensajeRecuperar, setMensajeRecuperar] = useState('');
  const [enviandoRecuperar, setEnviandoRecuperar] = useState(false);

  const irA = (hash) => {
    window.location.hash = hash;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      setCargando(true);
      const credenciales = await login(email, password);
      const snap = await getDoc(doc(db, 'usuarios', credenciales.user.uid));
      const rol = snap.exists() ? snap.data().rol : 'cliente';
      irA(rol === 'admin' ? '#/admin' : '#/dashboard');
    } catch (err) {
      setError('Correo o contraseña incorrectos.');
    } finally {
      setCargando(false);
    }
  };

  const handleRecuperar = async (e) => {
    e.preventDefault();
    setMensajeRecuperar('');

    if (!emailRecuperar) {
      setMensajeRecuperar('Ingresá tu correo electrónico.');
      return;
    }

    try {
      setEnviandoRecuperar(true);
      await recuperarPassword(emailRecuperar);
      setMensajeRecuperar('¡Listo! Revisá tu correo (y la carpeta de spam) para restablecer tu contraseña.');
    } catch (err) {
      setMensajeRecuperar('No pudimos enviar el correo. Verificá que la dirección sea correcta.');
    } finally {
      setEnviandoRecuperar(false);
    }
  };

  if (modoRecuperar) {
    return (
      <section className="auth-section">
        <div className="auth-card">
          <img src={makinaLogo} alt="Makina Fitness" className="auth-logo" />
          <h3 style={{ textAlign: 'center', marginBottom: '8px' }}>Recuperar contraseña</h3>
          <p style={{ textAlign: 'center', color: 'var(--color-text-gray)', fontSize: '0.85rem', marginBottom: '20px' }}>
            Te mandamos un link para crear una nueva contraseña.
          </p>

          {mensajeRecuperar && <p className="auth-error">{mensajeRecuperar}</p>}

          <form className="auth-form" onSubmit={handleRecuperar}>
            <input
              type="email" placeholder="Tu correo electrónico"
              value={emailRecuperar} onChange={(e) => setEmailRecuperar(e.target.value)}
            />
            <button type="submit" className="auth-submit" disabled={enviandoRecuperar}>
              {enviandoRecuperar ? 'ENVIANDO...' : 'ENVIAR LINK'}
            </button>
          </form>

          <button
            type="button"
            className="auth-tab"
            style={{ width: '100%', marginTop: '14px' }}
            onClick={() => { setModoRecuperar(false); setMensajeRecuperar(''); }}
          >
            Volver a iniciar sesión
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="auth-section">
      <div className="auth-card">
        <img src={makinaLogo} alt="Makina Fitness" className="auth-logo" />

        <div className="auth-tabs">
          <span className="auth-tab active">Iniciar sesión</span>
          <button type="button" className="auth-tab" onClick={() => irA('#/registro')}>
            Crear cuenta
          </button>
        </div>

        {error && <p className="auth-error">{error}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            type="email" placeholder="Correo electrónico"
            value={email} onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password" placeholder="Contraseña"
            value={password} onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="auth-submit" disabled={cargando}>
            {cargando ? 'INGRESANDO...' : 'INGRESAR'}
          </button>
        </form>

        <button
          type="button"
          className="auth-forgot-link"
          onClick={() => setModoRecuperar(true)}
        >
          ¿Olvidaste tu contraseña?
        </button>
      </div>
    </section>
  );
}

export default Login;