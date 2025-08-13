import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vitejs.dev/config/
// 👇 将 defineConfig 的参数改为一个函数
export default defineConfig(({ mode }) => {
  return {
    // 👇 使用 mode 变量来判断环境
    base: mode === 'production' 
      ? '/FIT-lab12/' 
      : '/',
    plugins: [
      vue(),
      vueDevTools(),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    }
  }
})