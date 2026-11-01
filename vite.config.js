import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,

    // BACKEND (later): when your Express server runs on port 5000,
    // remove the // below. Then fetch('/api/listings') in React will
    // automatically go to http://localhost:5000/api/listings
    // proxy: {
    //   '/api': 'http://localhost:5000',
    // },
  },
})
