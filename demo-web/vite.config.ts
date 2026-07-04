import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' 保证部署到 /demo/ 子目录时静态资源相对引用正确
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 1200
  }
})
