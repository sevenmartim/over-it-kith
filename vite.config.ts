import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Session 19 perf recommendations (src/features/perf/VITE_CONFIG.md), applied in Session 20.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    modulePreload: { polyfill: false },
    reportCompressedSize: false,
    chunkSizeWarningLimit: 400,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            // React + router change rarely → long-lived cache entry.
            { name: 'react-vendor', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/, priority: 20 },
            // Product/catalog data is shared by every page → one shared chunk.
            { name: 'catalog', test: /src[\\/](data|config|features[\\/]catalog[\\/]catalog\.ts)/, priority: 10 },
          ],
        },
      },
    },
  },
})
