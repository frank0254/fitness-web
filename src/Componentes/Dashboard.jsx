// src/Componentes/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import { collection, query, orderBy, getDocs, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { subirImagen } from '../utils/cloudinary';
import '../Estilos/Dashboard.css';

const ETIQUETAS_OBJETIVO = {
  bajar: 'Bajar de peso',
  subir: 'Ganar masa muscular',
  mantener: 'Mantenimiento',
};

function Dashboard() {
  const { currentUser, userData } = useAuth();
  const [fichas, setFichas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [idxAntes, setIdxAntes] = useState(0);
  const [idxDespues, setIdxDespues] = useState(0);

  const [fotoPerfil, setFotoPerfil] = useState(userData?.fotoPerfil || null);
  const [subiendoFoto, setSubiendoFoto] = useState(false);

  useEffect(() => {
    async function cargarFichas() {
      const q = query(
        collection(db, 'usuarios', currentUser.uid, 'fichas'),
        orderBy('fecha', 'asc')
      );
      const snap = await getDocs(q);
      const lista = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setFichas(lista);
      if (lista.length > 0) {
        setIdxAntes(0);
        setIdxDespues(lista.length - 1);
      }
      setCargando(false);
    }
    if (currentUser) cargarFichas();
  }, [currentUser]);

  const handleFotoPerfilChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setSubiendoFoto(true);
      const url = await subirImagen(file);
      await updateDoc(doc(db, 'usuarios', currentUser.uid), { fotoPerfil: url });
      setFotoPerfil(url);
    } catch (err) {
      console.error(err);
      alert('No se pudo subir la foto. Intentá de nuevo.');
    } finally {
      setSubiendoFoto(false);
    }
  };

  if (cargando) {
    return <div className="dashboard-loading">Cargando tu progreso...</div>;
  }

  if (fichas.length === 0) {
    return (
      <section className="dashboard-section">
        <div className="dashboard-empty">
          <h2>¡Hola, {userData?.nombre}!</h2>
          <p>Todavía no tenés ninguna ficha cargada. Hablá con tu entrenador para que registre tu primera evaluación.</p>
        </div>
      </section>
    );
  }

  const primera = fichas[0];
  const ultima = fichas[fichas.length - 1];
  const pesoMeta = userData?.pesoMeta;
  const objetivo = userData?.objetivo || 'bajar';

  let progreso = null;
  let faltante = null;
  if (pesoMeta) {
    if (objetivo === 'bajar') {
      const total = primera.peso - pesoMeta;
      const avanzado = primera.peso - ultima.peso;
      progreso = total > 0 ? Math.min(100, Math.max(0, (avanzado / total) * 100)) : 100;
      faltante = Math.max(0, ultima.peso - pesoMeta);
    } else if (objetivo === 'subir') {
      const total = pesoMeta - primera.peso;
      const avanzado = ultima.peso - primera.peso;
      progreso = total > 0 ? Math.min(100, Math.max(0, (avanzado / total) * 100)) : 100;
      faltante = Math.max(0, pesoMeta - ultima.peso);
    }
  }

  const pesos = fichas.map((f) => f.peso);
  const valores = pesoMeta ? [...pesos, pesoMeta] : pesos;
  const min = Math.min(...valores);
  const max = Math.max(...valores);
  const rango = max - min || 1;

  const puntos = fichas.map((f, i) => {
    const x = fichas.length > 1 ? (i / (fichas.length - 1)) * 360 : 180;
    const y = 110 - ((f.peso - min) / rango) * 90;
    return `${x},${y}`;
  }).join(' ');

  const yMeta = pesoMeta ? 110 - ((pesoMeta - min) / rango) * 90 : null;
  const diferenciaTotal = ultima.peso - primera.peso;

  return (
    <section className="dashboard-section">
      <h2 className="dashboard-title">HOLA, <span>{userData?.nombre?.split(' ')[0]}</span></h2>
      <p className="dashboard-sub">Este es tu progreso actualizado por tu entrenador</p>

      <div className="dashboard-grid">

        <div className="dashboard-profile-card">
          <label className="dashboard-avatar-wrapper">
            <div
              className="dashboard-avatar"
              style={fotoPerfil ? { backgroundImage: `url(${fotoPerfil})` } : undefined}
            >
              {!fotoPerfil && !subiendoFoto && <span className="avatar-icon">📷</span>}
              {subiendoFoto && <span className="avatar-loading">...</span>}
            </div>
            <span className="avatar-edit-badge">✎</span>
            <input
              type="file" accept="image/*" hidden
              onChange={handleFotoPerfilChange}
              disabled={subiendoFoto}
            />
          </label>

          <h3>{userData?.nombre}</h3>
          <span className="obj-tag">OBJETIVO: {ETIQUETAS_OBJETIVO[objetivo]?.toUpperCase()}</span>

          <div className="dashboard-stats">
            <div className="dashboard-stat">
              <div className="label">Peso inicial</div>
              <div className="value">{primera.peso} kg</div>
            </div>
            <div className="dashboard-stat">
              <div className="label">Peso actual</div>
              <div className="value">{ultima.peso} kg</div>
            </div>
            <div className="dashboard-stat">
              <div className="label">Meta</div>
              <div className="value">{pesoMeta ? `${pesoMeta} kg` : '—'}</div>
            </div>
            <div className="dashboard-stat">
              <div className="label">Altura</div>
              <div className="value">{ultima.altura} m</div>
            </div>
          </div>

          {progreso !== null && (
            <div className="progress-banner">
              <span className="progress-label">PROGRESO HACIA TU META</span>
              <div className="progress-bar-track">
                <div className="progress-bar-fill" style={{ width: `${progreso}%` }} />
              </div>
              <span className="progress-delta">
                {Math.abs(diferenciaTotal).toFixed(1)} kg de camino · Te faltan {faltante.toFixed(1)} kg
              </span>
            </div>
          )}

          {ultima.grasaCorporal != null && (
            <div className="dashboard-stats dashboard-stats-secondary">
              <div className="dashboard-stat">
                <div className="label">% Grasa</div>
                <div className="value">{ultima.grasaCorporal}%</div>
              </div>
              <div className="dashboard-stat">
                <div className="label">Edad</div>
                <div className="value">{userData?.edad}</div>
              </div>
            </div>
          )}

          <p className="dashboard-update-note">
            Última actualización: {ultima.fecha?.toDate().toLocaleDateString('es-AR')}
          </p>
        </div>

        <div className="dashboard-right">
          <div className="dashboard-card">
            <h4>Evolución de peso {pesoMeta ? 'hacia tu meta' : ''}</h4>
            <svg className="chart-svg" viewBox="0 0 400 140">
              {yMeta !== null && (
                <>
                  <line x1="0" y1={yMeta} x2="360" y2={yMeta} stroke="#d4af37" strokeWidth="1.5" strokeDasharray="5,5" />
                  <text x="0" y={yMeta - 6} fill="#d4af37" fontSize="9" letterSpacing="1">META: {pesoMeta} KG</text>
                </>
              )}
              <polyline points={puntos} fill="none" stroke="#e5391a" strokeWidth="3" />
              {fichas.map((f, i) => {
                const x = fichas.length > 1 ? (i / (fichas.length - 1)) * 360 : 180;
                const y = 110 - ((f.peso - min) / rango) * 90;
                return <circle key={f.id} cx={x} cy={y} r="4" fill="#e5391a" />;
              })}
              <text x="0" y="132" fill="#9a9a9a" fontSize="10">
                Inicio: {primera.peso} kg
              </text>
              <text x="290" y="132" fill="#9a9a9a" fontSize="10">
                Hoy: {ultima.peso} kg
              </text>
            </svg>
            {fichas.length > 1 && (
              <p className="chart-caption">
                {diferenciaTotal < 0 ? '📉' : diferenciaTotal > 0 ? '📈' : '➖'}{' '}
                {diferenciaTotal < 0 ? 'Bajaste' : diferenciaTotal > 0 ? 'Subiste' : 'Te mantuviste en'}{' '}
                {Math.abs(diferenciaTotal).toFixed(1)} kg desde que empezaste.
              </p>
            )}
          </div>

          <div className="dashboard-card">
            <h4>Rutina alimenticia actual</h4>
            <p className="diet-text">{ultima.rutinaAlimenticia || 'Sin datos cargados todavía.'}</p>
          </div>

          {fichas.length > 0 && (
            <div className="dashboard-card">
              <div className="compare-header">
                <h4 style={{ marginBottom: 0 }}>Comparar fotos de progreso</h4>
                {fichas.length > 1 && (
                  <div className="compare-selectors">
                    <select value={idxAntes} onChange={(e) => setIdxAntes(Number(e.target.value))}>
                      {fichas.map((f, i) => (
                        <option key={f.id} value={i}>
                          {f.fecha?.toDate().toLocaleDateString('es-AR')}
                        </option>
                      ))}
                    </select>
                    <span className="vs-label">VS</span>
                    <select value={idxDespues} onChange={(e) => setIdxDespues(Number(e.target.value))}>
                      {fichas.map((f, i) => (
                        <option key={f.id} value={i}>
                          {f.fecha?.toDate().toLocaleDateString('es-AR')}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="compare-columns">
                <div className="compare-col">
                  <span className="compare-col-label">
                    {fichas[idxAntes]?.fecha?.toDate().toLocaleDateString('es-AR')}
                  </span>
                  <div className="photos-row">
                    {['frente', 'espalda', 'lado'].map((tipo) => (
                      <div key={tipo} className="photo-box">
                        {fichas[idxAntes]?.fotos?.[tipo] ? (
                          <img src={fichas[idxAntes].fotos[tipo]} alt={tipo} />
                        ) : (
                          <span>SIN FOTO</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="compare-col">
                  <span className="compare-col-label highlight">
                    {fichas[idxDespues]?.fecha?.toDate().toLocaleDateString('es-AR')}
                  </span>
                  <div className="photos-row">
                    {['frente', 'espalda', 'lado'].map((tipo) => (
                      <div key={tipo} className="photo-box">
                        {fichas[idxDespues]?.fotos?.[tipo] ? (
                          <img src={fichas[idxDespues].fotos[tipo]} alt={tipo} />
                        ) : (
                          <span>SIN FOTO</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Dashboard;