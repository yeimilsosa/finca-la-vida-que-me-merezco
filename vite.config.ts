import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base './': rutas relativas, así el sitio funciona en un dominio propio, en Vercel o en una subcarpeta.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
