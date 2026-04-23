import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const repo = process.env.GH_PAGES_REPO || 'milton-engagement'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? `/${repo}/` : '/',
}))
