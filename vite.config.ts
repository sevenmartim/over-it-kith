import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * GitHub Pages SPA fallback: Pages serves 404.html for unknown paths (e.g. a deep link to
 * /nowness/watch/…) with the original URL intact, so a copy of index.html boots the router there.
 */
function spaFallback(): Plugin {
  let outDir = 'dist'
  return {
    name: 'spa-404-fallback',
    apply: 'build',
    configResolved(c) {
      outDir = resolve(c.root, c.build.outDir)
    },
    closeBundle() {
      const index = resolve(outDir, 'index.html')
      if (existsSync(index)) copyFileSync(index, resolve(outDir, '404.html'))
    },
  }
}

// Session 19 perf recommendations (src/features/perf/VITE_CONFIG.md), applied in Session 20.
export default defineConfig({
  plugins: [react(), tailwindcss(), spaFallback()],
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
