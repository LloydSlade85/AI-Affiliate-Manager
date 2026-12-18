import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/AI-Affiliate-Manager/',
  plugins: [react()],
  server: { host: '0.0.0.0', port: 5173 },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('/content/docs/') || id.includes('react-markdown') || id.includes('remark-gfm')) return 'docs'
        },
      },
    },
  },
})
