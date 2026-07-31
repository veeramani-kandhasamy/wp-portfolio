import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base must match the GitHub Pages repo name so asset paths resolve correctly.
export default defineConfig({
  plugins: [react()],
  base: '/wp-portfolio',
})
