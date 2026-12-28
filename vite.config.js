/* eslint-disable import-x/no-extraneous-dependencies */
import { fileURLToPath, URL } from 'node:url';

/* eslint-disable-next-line import-x/no-unresolved */
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import vueDevTools from 'vite-plugin-vue-devtools';
import vueDevToolsAccessibility from 'vue-dev-tools-accessibility';

const config = defineConfig({
  base: '/vue-snapshot-serializer',
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              test: /node_modules\/cheerio/,
              name: 'cheerio'
            },
            {
              test: /node_modules\/htmlparser2/,
              name: 'htmlparser2'
            },
            {
              test: /node_modules\/parse5/,
              name: 'parse5'
            },
            {
              test: /node_modules\/lodash.xor/,
              name: 'lodash'
            },
            {
              test: /node_modules\/zenscroll/,
              name: 'zenscroll'
            },
            {
              test: /node_modules\/vue-options-api-constants-plugin/,
              name: 'vue-options-api-constants-plugin'
            },
            {
              test: /node_modules\/vue-doxen/,
              name: 'vue-doxen'
            },
            {
              test: /node_modules\/vue3-snapshot-serializer/,
              name: 'vue3-snapshot-serializer'
            },
            {
              test: /node_modules\/vue/,
              name: 'vue'
            },
            {
              test: /node_modules/,
              name: 'vendors'
            },
            {
              test: /index\.js/,
              name: 'index'
            }
          ]
        }
      }
    },
    sourcemap: true
  },
  plugins: [
    vue(),
    vueDevTools(),
    vueDevToolsAccessibility()
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
});

export default config;
