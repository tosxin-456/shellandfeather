import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset paths so the built site works in a subfolder or on any static host.
  base: './',
  plugins: [react()],
  server: {
    port: Number(process.env.PORT) || 5173,
  },
})
