// src/Componentes/PanelAdmin.jsx
import React, { useEffect, useState } from 'react';
import {
  collection, query, where, getDocs,
  addDoc, serverTimestamp, doc, updateDoc, orderBy,
} from 'firebase/firestore';
import { db } from '../firebase';
import { subirImagen } from '../utils/cloudinary';
import '../Estilos/PanelAdmin.css';

function PanelAdmin() {
  const [clientes, setClientes] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [clienteSeleccionado, setClienteSeleccionado] = useState(null);
  const [historial, setHistorial] = useState([]);
  const [cargandoClientes, setCargandoClientes] = useState(true);

  const [form, setForm] = useState({
    peso: '', altura: '', grasaCorporal: '', rutinaAlimenticia: '',
  });
  const [pesoMeta, setPesoMeta] = useState('');
  const [objetivo, setObjetivo] = useState('bajar');
  const [fotos, setFotos] = useState({ frente: null, espalda: null, lado: null });
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState('');

  // Cargar todos los clientes (rol: 'cliente') al entrar al panel
  useEffect(() => {
    async function cargarClientes() {
      const q = query(collection(db, 'usuarios'), where('rol', '==', 'cliente'));
      const snap = await getDocs(q);
      const lista = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setClientes(lista);
      setCargandoClientes(false);
    }
    cargarClientes();
  }, []);

  // Cargar el historial de fichas del cliente seleccionado
  useEffect(() => {
    if (!clienteSeleccionado) return;
    async function cargarHistorial() {
      const q = query(
        collection(db, 'usuarios', clienteSeleccionado.id, 'fichas'),
        orderBy('fecha', 'desc')
      );
      const snap = await getDocs(q);
      setHistorial(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    }
    cargarHistorial();
    setPesoMeta(clienteSeleccionado.pesoMeta || '');
    setObjetivo(clienteSeleccionado.objetivo || 'bajar');
  }, [clienteSeleccionado]);

  const clientesFiltrados = clientes.filter((c) =>
    c.nombre?.toLowerCase().includes(busqueda.toLowerCase())
  );

  const handleFotoChange = (campo, file) => {
    setFotos({ ...fotos, [campo]: file });
  };

  const handleGuardarFicha = async (e) => {
    e.preventDefault();
    if (!clienteSeleccionado) return;
    setMensaje('');

    if (!form.peso || !form.altura) {
      setMensaje('Completá al menos el peso y la altura.');
      return;
    }

    try {
      setGuardando(true);

      // 1. Subir las fotos que se hayan seleccionado (en paralelo)
      const [urlFrente, urlEspalda, urlLado] = await Promise.all([
        subirImagen(fotos.frente),
        subirImagen(fotos.espalda),
        subirImagen(fotos.lado),
      ]);

      // 2. Guardar la ficha en Firestore
      await addDoc(collection(db, 'usuarios', clienteSeleccionado.id, 'fichas'), {
        peso: Number(form.peso),
        altura: Number(form.altura),
        grasaCorporal: form.grasaCorporal ? Number(form.grasaCorporal) : null,
        rutinaAlimenticia: form.rutinaAlimenticia,
        fotos: { frente: urlFrente, espalda: urlEspalda, lado: urlLado },
        fecha: serverTimestamp(),
      });

      // 3. Actualizar la meta y el objetivo en el perfil del cliente (si cambiaron)
      await updateDoc(doc(db, 'usuarios', clienteSeleccionado.id), {
        pesoMeta: pesoMeta ? Number(pesoMeta) : null,
        objetivo,
      });

      setMensaje('¡Ficha guardada! El cliente ya la puede ver.');
      setForm({ peso: '', altura: '', grasaCorporal: '', rutinaAlimenticia: '' });
      setFotos({ frente: null, espalda: null, lado: null });

      // Recargar historial
      const q = query(
        collection(db, 'usuarios', clienteSeleccionado.id, 'fichas'),
        orderBy('fecha', 'desc')
      );
      const snap = await getDocs(q);
      setHistorial(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch (err) {
      console.error(err);
      setMensaje('Ocurrió un error al guardar. Revisá la consola.');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <section className="admin-section">
      <h2 className="admin-title">PANEL DE <span>CONTROL</span></h2>
      <p className="admin-subtitle">Cargá el progreso de cada cliente</p>

      <div className="admin-grid">

        {/* Buscador de clientes */}
        <div className="admin-search">
          <input
            type="text"
            placeholder="Buscar cliente..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          {cargandoClientes && <p className="admin-loading">Cargando clientes...</p>}

          {!cargandoClientes && clientesFiltrados.length === 0 && (
            <p className="admin-loading">No hay clientes todavía.</p>
          )}

          {clientesFiltrados.map((c) => (
            <div
              key={c.id}
              className={`client-list-item ${clienteSeleccionado?.id === c.id ? 'active' : ''}`}
              onClick={() => setClienteSeleccionado(c)}
            >
              <span className="dot" />
              {c.nombre}
            </div>
          ))}
        </div>

        {/* Formulario de carga */}
        <div className="admin-form-card">
          {!clienteSeleccionado ? (
            <p className="admin-empty">Elegí un cliente de la lista para cargarle una ficha.</p>
          ) : (
            <>
              <h4>Nueva ficha — {clienteSeleccionado.nombre}</h4>
              <p className="sub">
                Se guarda con la fecha de hoy y queda visible al instante para el cliente.
              </p>

              {mensaje && <p className="admin-mensaje">{mensaje}</p>}

              <form onSubmit={handleGuardarFicha}>
                <div className="admin-form-grid">
                  <input
                    type="number" placeholder="Peso (kg)"
                    value={form.peso}
                    onChange={(e) => setForm({ ...form, peso: e.target.value })}
                  />
                  <input
                    type="number" placeholder="Altura (m)" step="0.01"
                    value={form.altura}
                    onChange={(e) => setForm({ ...form, altura: e.target.value })}
                  />
                  <input
                    type="number" placeholder="% Grasa corporal"
                    value={form.grasaCorporal}
                    onChange={(e) => setForm({ ...form, grasaCorporal: e.target.value })}
                  />
                  <input
                    type="number" placeholder="Peso meta (kg)"
                    value={pesoMeta}
                    onChange={(e) => setPesoMeta(e.target.value)}
                  />
                  <select value={objetivo} onChange={(e) => setObjetivo(e.target.value)}>
                    <option value="bajar">Bajar de peso</option>
                    <option value="subir">Ganar masa muscular</option>
                    <option value="mantener">Mantenimiento</option>
                  </select>
                  <textarea
                    placeholder="Rutina alimenticia..."
                    rows="3"
                    value={form.rutinaAlimenticia}
                    onChange={(e) => setForm({ ...form, rutinaAlimenticia: e.target.value })}
                  />
                </div>

                <div className="upload-row">
                  <label className="upload-box">
                    📷 Foto de frente
                    <input
                      type="file" accept="image/*" hidden
                      onChange={(e) => handleFotoChange('frente', e.target.files[0])}
                    />
                    {fotos.frente && <span className="file-name">{fotos.frente.name}</span>}
                  </label>
                  <label className="upload-box">
                    📷 Foto de espalda
                    <input
                      type="file" accept="image/*" hidden
                      onChange={(e) => handleFotoChange('espalda', e.target.files[0])}
                    />
                    {fotos.espalda && <span className="file-name">{fotos.espalda.name}</span>}
                  </label>
                  <label className="upload-box">
                    📷 Foto de lado
                    <input
                      type="file" accept="image/*" hidden
                      onChange={(e) => handleFotoChange('lado', e.target.files[0])}
                    />
                    {fotos.lado && <span className="file-name">{fotos.lado.name}</span>}
                  </label>
                </div>

                <button type="submit" className="admin-submit" disabled={guardando}>
                  {guardando ? 'GUARDANDO...' : 'GUARDAR FICHA'}
                </button>
              </form>

              <div className="history-note">
                Historial: {historial.length} ficha{historial.length !== 1 ? 's' : ''} cargada
                {historial.length !== 1 ? 's' : ''}.
                {historial.length > 0 && (
                  <> Última: {historial[0].fecha?.toDate().toLocaleDateString('es-AR')}.</>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default PanelAdmin;