import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import { quasar } from '@quasar/vite-plugin'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue({
      template: {
        transformAssetUrls: {
          img: ['src'],
          source: ['src'],
          source_src: ['src'],
          iframe: ['src'],
          video: ['src'],
          track: ['src'],
          'q-avatar': ['src'],
          'q-img': ['src'],
        },
      },
    }),
    vueJsx(),
    vueDevTools(),
    quasar({
      sassVariables: 'src/css/quasar-variables.scss',
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
