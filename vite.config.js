import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Relative paths, so the build works on a root domain, a subfolder or GitHub Pages.
  base: './',
  build: { chunkSizeWarningLimit: 700 },
})
