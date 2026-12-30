export const environment = {
  production: true,
  // Relativo a proposito: Vercel proxea /api/* al backend (rewrite en vercel.json de la raiz del repo; reemplazar <BACKEND_URL> por el origen real, sin /api).
  apiUrl: '/api/',
  weatherApiKey:''
};
