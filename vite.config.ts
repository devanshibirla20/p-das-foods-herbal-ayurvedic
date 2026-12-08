import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const { GITHUB_ACTIONS } = loadEnv(mode, '.', '')

  return {
    base: GITHUB_ACTIONS === 'true' ? '/P.-Das-Foods-Herbal-Ayurvedic/' : '/',
    plugins: [react()],
  }
})
