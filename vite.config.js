import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the built site works at any GitHub Pages path
// (e.g. https://<user>.github.io/<repo>/) as well as local preview.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
