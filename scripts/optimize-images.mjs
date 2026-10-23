// One-off: resize original site assets from raw/ into public/images/ as WebP.
// raw/ stays local (ignored by git and Vercel); only the small WebP files ship.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const SRC = "raw";
const OUT = "public/images";

// [source, output name, max width, optional crop as fractions of the source]
const jobs = [
  // Desktop: trimmed on the left so the pose sits clear of the right-hand copy column
  ["hero.jpg", "hero", 2000, { left: 0.16, top: 0, width: 0.84, height: 1 }],
  // Portrait crop around the pose for phones, so the figure isn't zoomed to a torso
  ["hero.jpg", "hero-mobile", 1400, { left: 0.17, top: 0, width: 0.44, height: 1 }],
  ["portrait.jpg", "portrait", 1400],
  ["gallery-1.jpg", "gallery-1", 1400],
  // Only 500px: used at small sizes (Philosophy circle), never full-screen
  ["gallery-2.jpg", "gallery-2", 500],
  ["waterfall.png", "waterfall", 1200],
  ["offer-three.jpg", "offer-three", 1600],
  ["offer-ten.jpg", "offer-ten", 1400],
];

await mkdir(OUT, { recursive: true });
for (const [file, name, max, crop] of jobs) {
  let img = sharp(path.join(SRC, file)).rotate();
  if (crop) {
    const { width, height } = await img.metadata();
    img = img.extract({
      left: Math.round(width * crop.left),
      top: Math.round(height * crop.top),
      width: Math.round(width * crop.width),
      height: Math.round(height * crop.height),
    });
    img = sharp(await img.toBuffer());
  }
  const out = path.join(OUT, `${name}.webp`);
  const info = await img
    .resize({ width: max, height: max, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 72, effort: 6 })
    .toFile(out);
  console.log(`${out}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)}KB`);
}

// Link-preview card: JPEG at 1200x630, since some chat apps skip WebP previews.
const og = await sharp(path.join(SRC, "hero.jpg"))
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .jpeg({ quality: 78, mozjpeg: true })
  .toFile(path.join(OUT, "og.jpg"));
console.log(`${OUT}/og.jpg  1200x630  ${(og.size / 1024).toFixed(0)}KB`);
