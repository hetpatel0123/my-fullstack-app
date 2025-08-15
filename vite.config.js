// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,        // same as "0.0.0.0"
    port: 3000,
    strictPort: true,
    hmr: { clientPort: 3000 } // helps HMR in Docker on Windows
  }
})
