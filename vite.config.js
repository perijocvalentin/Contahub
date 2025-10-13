import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, // poți schimba portul dacă vrei
    open: true  // deschide automat browserul la pornire
  },
  resolve: {
    alias: {
      '@': '/src', // scurtătură pentru importuri (ex: import Button from '@/components/Button')
    },
  },
})
