// Generates pixel-art CRT "404" favicons into the given public/ directory.
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { deflateSync } from 'node:zlib'

const out = process.argv[2]
if (!out) throw new Error('usage: node make-icons.mjs <publicDir>')

// 16x16 grid. Legend:
// . transparent  W highlight  G bezel gray  D bezel shade  K outline
// S screen  P phosphor  p dim phosphor  L power LED
const GRID = [
  'KKKKKKKKKKKKKKKK',
  'KWGGGGGGGGGGGGDK',
  'KSSSSSSSSSSSSSDK',
  'KSPSPSPPPSPSPSDK',
  'KSPSPSPSPSPSPSDK',
  'KSPPPSPSPSPPPSDK',
  'KSSSPSPSPSSSPSDK',
  'KSSSPSPPPSSSPSDK',
  'KSSSSSSSSSSSSSDK',
  'KSppSSSSSSSSSSDK',
  'KGGGGGGGGGGGGGDK',
  'KGGGGGGGGGGLGGDK',
  'KDDDDDDDDDDDDDDK',
  'KKKKKKKKKKKKKKKK',
  '.....KDDDDK.....',
  '...KKKKKKKKKK...',
]

const COLORS = {
  W: [0xff, 0xff, 0xff, 255],
  G: [0xc0, 0xc0, 0xc0, 255],
  D: [0x80, 0x80, 0x80, 255],
  K: [0x1a, 0x1d, 0x1b, 255],
  S: [0x06, 0x07, 0x06, 255],
  P: [0x3d, 0xff, 0x7f, 255],
  p: [0x1d, 0x7a, 0x40, 255],
  L: [0x3d, 0xff, 0x7f, 255],
}
const BG = [0x06, 0x07, 0x06, 255]

for (const row of GRID) if (row.length !== 16) throw new Error(`bad row: ${row}`)

// pad: grid cells of background around the art; bg: fill transparent cells.
function raster(size, { pad = 0, bg = null } = {}) {
  const cells = 16 + pad * 2
  const scale = size / cells
  const px = Buffer.alloc(size * size * 4)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const gx = Math.floor(x / scale) - pad
      const gy = Math.floor(y / scale) - pad
      const ch = gx >= 0 && gx < 16 && gy >= 0 && gy < 16 ? GRID[gy][gx] : '.'
      const c = COLORS[ch] ?? bg ?? [0, 0, 0, 0]
      px.set(c, (y * size + x) * 4)
    }
  }
  return px
}

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})
const crc32 = (buf) => {
  let c = 0xffffffff
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}
const chunk = (type, data) => {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(td))
  return Buffer.concat([len, td, crc])
}
function png(size, px) {
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8
  ihdr[9] = 6
  const raw = Buffer.alloc((size * 4 + 1) * size)
  for (let y = 0; y < size; y++) px.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4)
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

function ico(sizes) {
  const pngs = sizes.map((s) => png(s, raster(s)))
  const header = Buffer.alloc(6)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(pngs.length, 4)
  const dir = Buffer.alloc(16 * pngs.length)
  let offset = 6 + dir.length
  pngs.forEach((data, i) => {
    const s = sizes[i]
    const e = i * 16
    dir[e] = s >= 256 ? 0 : s
    dir[e + 1] = s >= 256 ? 0 : s
    dir.writeUInt16LE(1, e + 4)
    dir.writeUInt16LE(32, e + 6)
    dir.writeUInt32LE(data.length, e + 8)
    dir.writeUInt32LE(offset, e + 12)
    offset += data.length
  })
  return Buffer.concat([header, dir, ...pngs])
}

function svg() {
  const rects = []
  GRID.forEach((row, y) => {
    let x = 0
    while (x < 16) {
      const ch = row[x]
      let w = 1
      while (x + w < 16 && row[x + w] === ch) w++
      if (COLORS[ch]) {
        const [r, g, b] = COLORS[ch]
        const hex = `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`
        rects.push(`  <rect x="${x}" y="${y}" width="${w}" height="1" fill="${hex}"/>`)
      }
      x += w
    }
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="256" height="256" shape-rendering="crispEdges">\n<title>404: INTERNET NOT FOUND</title>\n${rects.join('\n')}\n</svg>\n`
}

writeFileSync(join(out, 'favicon.ico'), ico([16, 32, 48, 64]))
writeFileSync(join(out, 'favicon.png'), png(64, raster(64)))
writeFileSync(join(out, 'icon.svg'), svg())
// Apple touch icons can't be transparent, so fill with the site background and pad.
writeFileSync(join(out, 'apple-icon.png'), png(180, raster(180, { pad: 2, bg: BG })))
writeFileSync(join(out, 'icon-192.png'), png(192, raster(192, { pad: 2, bg: BG })))
writeFileSync(join(out, 'icon-512.png'), png(512, raster(512, { pad: 2, bg: BG })))
console.log('done')
