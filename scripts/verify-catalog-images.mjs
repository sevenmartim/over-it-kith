#!/usr/bin/env node
// Session 06 — verifies the expanded catalog photography.
//
//  1. Every /images/... path referenced in src/features/catalog/ exists under public/.
//  2. Every referenced file (and every file in public/images/catalog/) is a real image:
//     valid JPEG / PNG / WebP signature, parseable dimensions, >= MIN_EDGE px on the short edge.
//  3. Reports catalog files that are not referenced (warning only).
//  4. With --remote, also re-checks the Unsplash source URL for each catalog file (HTTP 200 + image/*).
//
// Usage: node scripts/verify-catalog-images.mjs [--remote]
// Exit code 1 on any failure.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, extname, basename, relative } from 'node:path'

const MIN_EDGE = 800
const root = new URL('..', import.meta.url).pathname
const srcDir = join(root, 'src/features/catalog')
const imgDir = join(root, 'public/images/catalog')
const remote = process.argv.includes('--remote')

const walk = (d) =>
  existsSync(d) ? readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)])) : []

function dims(buf, ext) {
  ext = ext.toLowerCase()
  if (ext === '.png') {
    if (buf.readUInt32BE(0) !== 0x89504e47) return null
    return [buf.readUInt32BE(16), buf.readUInt32BE(20)]
  }
  if (ext === '.webp') {
    if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null
    const chunk = buf.toString('ascii', 12, 16)
    if (chunk === 'VP8X') return [1 + buf.readUIntLE(24, 3), 1 + buf.readUIntLE(27, 3)]
    if (chunk === 'VP8 ') return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff]
    if (chunk === 'VP8L') {
      const b = buf.readUInt32LE(21)
      return [1 + (b & 0x3fff), 1 + ((b >> 14) & 0x3fff)]
    }
    return null
  }
  if (ext === '.jpg' || ext === '.jpeg') {
    if (buf[0] !== 0xff || buf[1] !== 0xd8) return null
    let i = 2
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) return null
      const marker = buf[i + 1]
      if (marker === 0xff) { i++; continue }
      const len = buf.readUInt16BE(i + 2)
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)]
      }
      i += 2 + len
    }
    return null
  }
  return null
}

// 1. Collect references from the catalog feature source.
const refs = new Set()
for (const f of walk(srcDir).filter((f) => /\.(ts|tsx)$/.test(f))) {
  const src = readFileSync(f, 'utf8')
  for (const m of src.matchAll(/\/images\/[\w\-/.]+\.(?:jpe?g|png|webp)/g)) refs.add(m[0])
}

let bad = 0
const fail = (kind, what) => { console.error(`${kind.padEnd(9)} ${what}`); bad++ }

function check(path, label) {
  const buf = readFileSync(path)
  if (buf.length < 10_000) return fail('TINY', `${label} (${buf.length} bytes)`)
  const d = dims(buf, extname(path))
  if (!d || !d[0] || !d[1]) return fail('INVALID', label)
  if (Math.min(d[0], d[1]) < MIN_EDGE) return fail('LOW-RES', `${label} (${d[0]}×${d[1]})`)
  return d
}

for (const r of [...refs].sort()) {
  const p = join(root, 'public', r)
  if (!existsSync(p)) { fail('MISSING', r); continue }
  check(p, r)
}

// 2. Every file in the catalog image dir must be valid.
const files = walk(imgDir)
for (const f of files) check(f, relative(root, f))

// 3. Unreferenced files (warning only).
const referenced = new Set([...refs].map((r) => join(root, 'public', r)))
const orphans = files.filter((f) => !referenced.has(f))
for (const o of orphans) console.warn(`UNUSED    ${relative(root, o)}`)

// 4. Optional remote re-check of the original Unsplash sources.
if (remote) {
  const ids = files.map((f) => basename(f, extname(f))).filter((id) => /^\d{10,}-[0-9a-f]+$/.test(id))
  const results = await Promise.all(
    ids.map(async (id) => {
      const url = `https://images.unsplash.com/photo-${id}?w=1200&h=1500&fit=crop&crop=entropy&q=80&fm=jpg`
      try {
        const res = await fetch(url, { method: 'HEAD' })
        const type = res.headers.get('content-type') ?? ''
        return res.status === 200 && type.startsWith('image/') ? null : `${res.status} ${type} ${id}`
      } catch (e) {
        return `ERR ${id} ${e.message}`
      }
    }),
  )
  for (const r of results.filter(Boolean)) fail('REMOTE', r)
  console.log(`remote: ${ids.length} source URLs checked`)
}

console.log(`catalog: ${refs.size} referenced images, ${files.length} files in public/images/catalog, ${orphans.length} unused, ${bad} problems`)
process.exit(bad ? 1 : 0)
