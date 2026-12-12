import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      // @authaction/web-sdk's Vue entry is CommonJS and require()s 'vue',
      // which resolves to Vue's CommonJS build: a second copy of Vue, with
      // the template compiler, alongside the app's. One Vue for both.
      vue: 'vue/dist/vue.runtime.esm-bundler.js'
    }
  }
})
