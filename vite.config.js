import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Absolute asset paths — required for BrowserRouter routes (e.g. /about) to
  // resolve JS/CSS correctly when loaded directly at the deployed domain root.
  base: '/',
  plugins: [react()],
  server: {
    port: Number(process.env.PORT) || 5173,
  },
})
