import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Carga las variables de entorno basadas en el modo (development/production)
  // Busca variables que empiecen por VITE_ o claves especificas como API_KEY
  const env = loadEnv(mode, (process as any).cwd(), '');

  return {
    base: './', // CRITICAL: This ensures the app works when loaded from file:// in an APK
    plugins: [react()],
    define: {
      // Esto permite usar process.env.API_KEY en el código frontend
      // de forma segura, leyéndolo de tus variables de entorno (.env o Vercel)
      'process.env.API_KEY': JSON.stringify(env.API_KEY || env.VITE_API_KEY),
    },
  };
});