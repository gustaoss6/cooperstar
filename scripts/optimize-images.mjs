import { readdir, mkdir, stat, readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(process.cwd());
const OUT_DIR = path.join(ROOT, 'public', 'images');

const SOURCES = [
  { dir: path.join(ROOT, '..', 'old', 'imagens'), out: 'site' },
  { dir: path.join(ROOT, '..', 'old', 'banner'), out: 'banner' },
];

const EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) files.push(...(await walk(p)));
    else if (EXT.has(path.extname(e.name).toLowerCase())) files.push(p);
  }
  return files;
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  for (const { dir, out } of SOURCES) {
    if (!dir) continue;
    const files = await walk(dir);
    for (const file of files) {
      const rel = path.relative(dir, file);
      const base = rel.replace(/\.[^.]+$/, '') + '.webp';
      const destDir = path.join(OUT_DIR, out);
      await mkdir(destDir, { recursive: true });
      const dest = path.join(destDir, base);

      const info = await sharp(file, { failOn: 'none' }).metadata();
      const maxDim = 1400;
      const pipeline = sharp(file, { failOn: 'none' });
      if (info.width && info.width > maxDim) pipeline.resize({ width: maxDim });

      await pipeline
        .rotate()
        .webp({ quality: 82, effort: 4 })
        .toFile(dest);

      const before = (await stat(file)).size;
      const after = (await stat(dest)).size;
      console.log(
        `${out}/${base}  ${(before / 1024).toFixed(1)}KB -> ${(after / 1024).toFixed(1)}KB`
      );
    }
  }
  console.log('Concluído.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
