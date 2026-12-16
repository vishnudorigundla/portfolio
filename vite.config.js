import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' makes the built site work on any GitHub Pages path
// (https://USERNAME.github.io/REPO/) without extra configuration.
export default defineConfig({
  plugins: [react()],
  base: './',
})
