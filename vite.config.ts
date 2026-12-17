import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * GitHub Pages SPA fallback: Pages serves 404.html for unknown paths (e.g. a deep link to
 * /films/watch/…) with the original URL intact, so a copy of index.html boots the router there.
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

/**
 * Bake the deploy base into static asset literals at build time: `assetUrl('/images/…')` becomes
 * `assetUrl('/over-it-kith/images/…')`, so no root-relative /images/ or /videos/ path ships in the
 * bundle. `assetUrl` is idempotent, so the runtime call then returns the literal unchanged.
 */
function prefixAssetLiterals(): Plugin {
  let base = '/'
  return {
    name: 'prefix-asset-literals',
    enforce: 'pre',
    configResolved(c) {
      base = c.base
    },
    transform(code, id) {
      if (base === '/' || !/[\\/]src[\\/].*\.tsx?$/.test(id) || !code.includes('assetUrl(')) return null
      const out = code.replace(/assetUrl\((['"`])\/(images|videos)\//g, (_m, q: string, dir: string) => `assetUrl(${q}${base}${dir}/`)
      return out === code ? null : { code: out, map: null }
    },
  }
}

// Session 19 perf recommendations (src/features/perf/VITE_CONFIG.md), applied in Session 20.
export default defineConfig({
  plugins: [prefixAssetLiterals(), react(), tailwindcss(), spaFallback()],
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
