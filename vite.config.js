import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// For GitHub Pages user site (https://shahidul-tashin.github.io/), keep base: '/'
// If deploying to a project repo (https://username.github.io/repo-name/), set base: '/repo-name/'
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
