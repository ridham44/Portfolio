import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import localAsk from './netlify/local.js'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    localAsk(),
  ],
  assetsInclude: ['**/*.HEIC', '**/*.heic'],
})
