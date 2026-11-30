export const API_URL = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? '' : 'http://localhost:3000')
).replace(/\/+$/, '');

export const getAlumnoBaseUrl = () =>
  (import.meta.env.VITE_ALUMNO_APP_URL || window.location.origin).replace(/\/+$/, '');
