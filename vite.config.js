import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' pra funcionar no GitHub Pages e depois no subdomínio. O build sai em docs/.
export default defineConfig({
  base: './',
  build: { outDir: 'docs', chunkSizeWarningLimit: 1500 },
  plugins: [react()],
})
