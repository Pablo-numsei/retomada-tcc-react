import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANTE: O valor de 'base' deve ser EXATAMENTE o nome do seu repositório no GitHub
export default defineConfig({
  plugins: [react()],
  base: '/retomada-tcc-react/',
})