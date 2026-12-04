import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // GitHub Pages serves the site from /personal-portfolio/
  base: '/personal-portfolio/',
  plugins: [react(), tailwindcss()],
})
