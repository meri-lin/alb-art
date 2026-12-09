// scripts/convert-images.mjs
// Konverton PNG/JPG nga public/images/prodGenImg në WebP (max 1600px gjerësi),
// dhe i zhvendos origjinalet jashtë public (te images-originals) që të mos deploy-ohen.
//
// Si ekzekutohet (nga rrënja e projektit):
//   npm i -D sharp
//   node scripts/convert-images.mjs

import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const DIR = 'public/images/prodGenImg';
const BACKUP = 'images-originals/prodGenImg';

fs.mkdirSync(BACKUP, { recursive: true });

let done = 0;
for (const file of fs.readdirSync(DIR)) {
  const ext = path.extname(file).toLowerCase();
  if (!['.png', '.jpg', '.jpeg'].includes(ext)) continue;

  const name = path.basename(file, path.extname(file));
  const input = path.join(DIR, file);
  const output = path.join(DIR, `${name}.webp`);

  await sharp(input)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(output);

  fs.renameSync(input, path.join(BACKUP, file));
  done++;
  console.log(`✓ ${file} → ${name}.webp`);
}

console.log(`\nU konvertuan ${done} foto. Origjinalet janë te ${BACKUP}`);
