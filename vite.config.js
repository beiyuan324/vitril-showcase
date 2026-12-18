import { fileURLToPath } from 'node:url'
import { defineConfig, normalizePath } from 'vite'
import vue from '@vitejs/plugin-vue'

const library = normalizePath(fileURLToPath(new URL('../Vitril/packages/vue/dist/', import.meta.url)))

export default defineConfig({
  base: '/vitril-showcase/',
  plugins: [vue()],
  resolve: {
    alias: [
      { find: /^vitril$/, replacement: library + 'index.js' },
      { find: 'vitril/style.css', replacement: library + 'style.css' },
    ],
    dedupe: ['vue', 'reka-ui'],
  },
  server: { fs: { allow: ['.', library] } },
})
