import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,        // listen on all interfaces
    allowedHosts: 'all', // allow mobile to connect
    port: 5173
  }
})
