import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // GitHub Pages project-site path. Change if the repository name changes.
  base: '/aishwarya-portfolio/',
  plugins: [react(), tailwindcss()],
})
