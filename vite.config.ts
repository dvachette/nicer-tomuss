import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/content/index.ts'),
      name: 'NicerTomuss',
      fileName: 'content',
      formats: ['iife'],
    },
    rollupOptions: {
      output: {
        entryFileNames: 'content.js',
      },
    },
  },
  define: {
    'process.env.NODE_ENV': '"production"',
  },
})