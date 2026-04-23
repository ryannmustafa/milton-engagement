import sharp from 'sharp'
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PUBLIC = resolve(__dirname, '..', 'public')

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0a4f8a"/>
      <stop offset="100%" stop-color="#1a8fcb"/>
    </linearGradient>
    <mask id="rightArcMask">
      <rect width="512" height="512" fill="black"/>
      <path
        d="M 282 80 A 180 180 0 1 1 282 432 L 282 358 A 102 102 0 1 0 282 154 Z"
        fill="white"/>
    </mask>
    <mask id="leftArcMask">
      <rect width="512" height="512" fill="black"/>
      <path
        d="M 230 180 A 140 140 0 1 0 230 460 L 230 388 A 72 72 0 1 1 230 252 Z"
        fill="white"/>
    </mask>
  </defs>

  <rect width="512" height="512" rx="100" ry="100" fill="url(#bg)"/>

  <g mask="url(#rightArcMask)">
    <rect width="512" height="512" fill="#00AEEF"/>
    <path d="M 200 0 L 512 0 L 512 180 L 200 180 Z" fill="#005DA0"/>
  </g>

  <g mask="url(#leftArcMask)">
    <rect width="512" height="512" fill="#A8005C"/>
    <path d="M 150 270 L 512 270 L 512 350 L 150 350 Z" fill="#D4007A"/>
    <path d="M 150 340 L 512 340 L 512 512 L 150 512 Z" fill="#E8512F"/>
  </g>

  <path d="M 282 154 A 102 102 0 0 1 354 192 L 312 234 A 50 50 0 0 0 282 222 Z" fill="#C4C820"/>
  <path d="M 230 252 A 72 72 0 0 1 302 324 L 230 388 Z" fill="#006B54"/>
</svg>
`.trim()

await mkdir(PUBLIC, { recursive: true })
await writeFile(resolve(PUBLIC, 'logo.svg'), svg)

const sizes = [
  { name: 'icon-192.png', size: 192 },
  { name: 'icon-512.png', size: 512 },
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'favicon-32.png', size: 32 },
]

for (const { name, size } of sizes) {
  await sharp(Buffer.from(svg))
    .resize(size, size)
    .png()
    .toFile(resolve(PUBLIC, name))
  console.log('wrote', name)
}
