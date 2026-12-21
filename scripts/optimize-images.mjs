import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const IMAGES_DIR = path.join(ROOT, "public", "images");
const OG_DIR = path.join(ROOT, "public", "og");
const ORIGINALS_DIR = path.join(ROOT, "image-originals");

const SOURCE_EXTS = new Set([".png", ".jpg", ".jpeg"]);

function walkFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath));
    } else if (entry.isFile()) {
      results.push(fullPath);
    }
  }
  return results.sort();
}

async function main() {
  const allFiles = walkFiles(IMAGES_DIR);
  const sourceFiles = allFiles.filter((f) =>
    SOURCE_EXTS.has(path.extname(f).toLowerCase()),
  );

  if (sourceFiles.length === 0) {
    console.log("No PNG/JPG source files found inside public/images/.");
    return;
  }

  const manifest = {};
  const converted = [];
  let totalOriginalBytes = 0;
  let totalWebpBytes = 0;
  let totalOgBytes = 0;

  for (const srcPath of sourceFiles) {
    const relPath = path.relative(IMAGES_DIR, srcPath);
    const parsed = path.parse(relPath);
    const relNoExt = path.join(parsed.dir, parsed.name);

    const webpPath = path.join(IMAGES_DIR, `${relNoExt}.webp`);
    const ogPath = path.join(OG_DIR, `${relNoExt}.jpg`);

    fs.mkdirSync(path.dirname(webpPath), { recursive: true });
    fs.mkdirSync(path.dirname(ogPath), { recursive: true });

    const meta = await sharp(srcPath).metadata();
    if (!meta.width || !meta.height) {
      throw new Error(`Missing natural dimensions for ${relPath}`);
    }

    await sharp(srcPath).webp({ quality: 82, effort: 5 }).toFile(webpPath);

    await sharp(srcPath)
      .resize({ width: 1200, withoutEnlargement: true, fit: "inside" })
      .jpeg({ quality: 80, progressive: true, mozjpeg: true })
      .toFile(ogPath);

    const origStat = fs.statSync(srcPath);
    const webpStat = fs.statSync(webpPath);
    const ogStat = fs.statSync(ogPath);

    if (webpStat.size === 0 || ogStat.size === 0) {
      throw new Error(`Zero-byte output generated for ${relPath}`);
    }

    totalOriginalBytes += origStat.size;
    totalWebpBytes += webpStat.size;
    totalOgBytes += ogStat.size;

    const webKey = `/images/${relNoExt.split(path.sep).join("/")}.webp`;
    const ogKey = `/og/${relNoExt.split(path.sep).join("/")}.jpg`;

    manifest[webKey] = {
      width: meta.width,
      height: meta.height,
      ogImage: ogKey,
    };

    converted.push({ srcPath, relPath });
  }

  // Move original PNG/JPG files out of public/images/ only after all conversions succeed.
  for (const { srcPath, relPath } of converted) {
    const destPath = path.join(ORIGINALS_DIR, relPath);
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.renameSync(srcPath, destPath);
  }

  const mb = (bytes) => `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  console.error(
    `Converted ${converted.length} images -> WebP (${mb(totalOriginalBytes)} -> ${mb(totalWebpBytes)}) + OG JPEGs (${mb(totalOgBytes)}). Originals moved to image-originals/.`,
  );
  console.log(JSON.stringify(manifest, null, 2));
}

main().catch((err) => {
  console.error("Image optimization failed:", err);
  process.exit(1);
});
