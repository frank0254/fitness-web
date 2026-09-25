// src/utils/cloudinary.js

// Reemplazá estos dos valores por los tuyos si alguna vez cambian.
const CLOUD_NAME = 'ktvfow5v';
const UPLOAD_PRESET = 'makina_fichas';

/**
 * Sube un archivo de imagen a Cloudinary y devuelve la URL pública.
 * @param {File} file - El archivo de imagen (viene de un <input type="file">)
 * @returns {Promise<string>} URL segura (https) de la imagen subida
 */
export async function subirImagen(file) {
  if (!file) return null;

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);

  const respuesta = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    { method: 'POST', body: formData }
  );

  if (!respuesta.ok) {
    throw new Error('No se pudo subir la imagen a Cloudinary');
  }

  const data = await respuesta.json();
  return data.secure_url;
}