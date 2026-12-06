import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Requests an /api werden im Dev-Modus an das Spring-Backend weitergeleitet,
// dadurch ist im Backend keine CORS-Konfiguration nötig.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:8080',
    },
  },
})
