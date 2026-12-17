// Verifies that every /images/... path referenced in src/ exists in public/ and is a valid JPEG/PNG/SVG
// with non-zero dimensions. Exit code 1 on any failure.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, extname } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]))

const refs = new Set()
for (const f of walk(join(root, 'src'))) {
  const src = readFileSync(f, 'utf8')
  for (const m of src.matchAll(/\/images\/[\w\-/.]+\.(?:jpg|png|svg|webp)/g)) refs.add(m[0])
  // helper-based references in products.ts
  for (const m of src.matchAll(/img\('([\w-]+)'\)/g)) refs.add(`/images/products/${m[1]}.jpg`)
  for (const m of src.matchAll(/ed\('(\d+)'\)/g)) refs.add(`/images/editorial/ed-${m[1]}.jpg`)
}

function dims(buf, ext) {
  if (ext === '.png') return buf.readUInt32BE(16) > 0 && buf.readUInt32BE(20) > 0 ? [buf.readUInt32BE(16), buf.readUInt32BE(20)] : null
  if (ext === '.jpg' || ext === '.jpeg') {
    if (buf[0] !== 0xff || buf[1] !== 0xd8) return null
    let i = 2
    while (i < buf.length) {
      if (buf[i] !== 0xff) return null
      const marker = buf[i + 1]
      const len = buf.readUInt16BE(i + 2)
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)]
      i += 2 + len
    }
    return null
  }
  return buf.toString('utf8', 0, 200).includes('<svg') ? [1, 1] : null
}

let bad = 0
const files = walk(join(root, 'public/images')).filter((f) => /\.(jpe?g|png|svg|webp)$/i.test(f)) // skip manifests etc.
for (const r of [...refs].sort()) {
  const p = join(root, 'public', r)
  if (!existsSync(p)) { console.error('MISSING  ', r); bad++; continue }
  const d = dims(readFileSync(p), extname(p))
  if (!d) { console.error('INVALID  ', r); bad++ }
}
for (const f of files) {
  const d = dims(readFileSync(f), extname(f))
  if (!d) { console.error('INVALID  ', f); bad++ }
}
console.log(`${refs.size} referenced images, ${files.length} files in public/images, ${bad} problems`)
process.exit(bad ? 1 : 0)
