import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'


// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 3000, // 将 3000 替换为你需要的端口号（如 8080）
  },
  plugins: [react()],
  css: {
    postcss: './postcss.config.js' // 指定 postcss 配置文件
  }
})
