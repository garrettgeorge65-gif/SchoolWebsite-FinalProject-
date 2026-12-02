import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

const pages = ['index', 'about', 'academics', 'admissions', 'news', 'contact']

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: '',
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, resolve(import.meta.dirname, `${p}.html`)])),
      output: {
        // Hashed filenames = asset versioning for long CDN caching
        entryFileNames: 'js/[name]-[hash].js',
        chunkFileNames: 'js/[name]-[hash].js',
        assetFileNames: (info) => {
          const n = info.names?.[0] || info.name || ''
          if (n.endsWith('.css')) return 'css/[name]-[hash][extname]'
          if (/\.(png|jpe?g|webp|svg|gif|avif)$/.test(n)) return 'img/[name]-[hash][extname]'
          return 'media/[name]-[hash][extname]'
        },
      },
    },
  },
})
