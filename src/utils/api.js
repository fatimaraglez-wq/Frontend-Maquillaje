// URL base de la API (puerto 3000 por defecto)
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Función general para hacer peticiones a la API enviando el token si existe
export const peticionApi = async (ruta, opciones = {}) => {
  const sesion = JSON.parse(localStorage.getItem('sesion_maquillaje') || 'null');
  const headers = {
    'Content-Type': 'application/json',
    ...(opciones.headers || {}),
  };

  if (sesion?.token) {
    headers.Authorization = `Bearer ${sesion.token}`;
  }

  const respuesta = await fetch(`${API_URL}${ruta}`, {
    ...opciones,
    headers,
  });

  const datos = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) {
    throw new Error(datos.mensaje || 'Ocurrió un error al conectar con la API');
  }
  return datos;
};

// Convierte un archivo de imagen seleccionado en base64 para guardarlo en la API
export const leerImagenComoBase64 = (archivo) =>
  new Promise((resolve, reject) => {
    const lector = new FileReader();
    lector.onload = () => resolve(lector.result);
    lector.onerror = () => reject(new Error('No se pudo leer la imagen'));
    lector.readAsDataURL(archivo);
  });
