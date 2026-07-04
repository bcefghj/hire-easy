import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 静态部署到根路径，使用相对资源便于任意目录托管
export default defineConfig({
  base: './',
  plugins: [react()]
})
