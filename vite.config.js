import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { pagesBase } from './src/lib/site.js'

// Served from https://menempiq77.github.io/Rabi-Allah/ on GitHub Pages.
export default defineConfig(({ command }) => ({
  base: process.env.VITE_BASE_PATH || (command === 'build' ? pagesBase : '/'),
  plugins: [react()],
}))
