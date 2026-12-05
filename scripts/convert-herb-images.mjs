import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'

const root = path.resolve('.')
const rawDir = path.join(root, '.tmp-herb-images')
const outDir = path.join(root, 'public', 'images', 'herbs')
await mkdir(outDir, { recursive: true })

const names = [
  'jatamansi',
  'yarsagumba',
  'panchaule',
  'kutki',
  'tea-assortment',
  'tulsi',
  'kutki-field',
  'yarsagumba-cleaning',
  'panchaule-extract',
  'herb-packaging',
  'herb-collection',
  'himalayan-herb-scape',
]

for (const name of names) {
  const src = path.join(rawDir, `${name}.img`)
  if (!existsSync(src)) {
    console.warn(`MISSING ${name}`)
    continue
  }
  const out = path.join(outDir, `${name}.webp`)
  await sharp(src)
    .resize(1000, 1000, { fit: 'cover', position: 'centre' })
    .webp({ quality: 82 })
    .toFile(out)
  console.log(`wrote ${out}`)
}

const bannerSrc = path.join(rawDir, 'himalayan-herb-scape.img')
if (existsSync(bannerSrc)) {
  await sharp(bannerSrc)
    .resize(1600, 700, { fit: 'cover', position: 'centre' })
    .webp({ quality: 84 })
    .toFile(path.join(outDir, 'banner.webp'))
  console.log('wrote banner.webp')
}
console.log('CONVERT_DONE')
