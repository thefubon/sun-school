import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

// Pixel widths cover the card, hero and high-density layouts in which each asset appears.
const assets = {
  'garden/game-dino.png': [144, 288],
  'garden/planet.png': [112, 224],
  'garden/lion.png': [112, 224, 512],
  'garden/reader.png': [112, 224, 512],
  'garden/teacher.png': [112, 224, 512],
  'game-room-reader.png': [256, 512],
  'sun-lilia-girl.png': [320, 640, 960],
  'program.jpg': [320, 576],
  'restored/about.png': [480, 960],
  'restored/program-hero.png': [480, 941],
  'restored/gallery-outdoor.png': [384, 768, 1152],
  'restored/gallery-sport.png': [384, 768],
  'restored/gallery-science.png': [384, 768],
  'restored/gallery-celebration.png': [384, 768],
}
for (const name of ['aliya', 'elena', 'lyubov', 'meri']) {
  assets[`team-portraits/${name}.png`] = [240, 480, 640]
}

const images = {}
for (const [file, widths] of Object.entries(assets)) {
  const name = file.replace(/\.[^.]+$/, '')
  const url = `/assets/images/${name}.webp`
  const input = path.join('design/photography/images', file)
  await mkdir(path.dirname(`public${url}`), { recursive: true })
  for (const width of widths) {
    const variant = width === widths.at(-1) ? url : url.replace('.webp', `-${width}.webp`)
    const info = await sharp(input).resize({ width, withoutEnlargement: true })
      .webp({ quality: 84, alphaQuality: 100, effort: 6 }).toFile(`public${variant}`)
    if (variant === url) images[url] = { width: info.width, height: info.height, widths }
  }
}
await writeFile('src/data/image-sizes.json', JSON.stringify(images, null, 2) + '\n')
