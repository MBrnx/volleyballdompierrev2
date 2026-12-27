// Génère des versions allégées (800 px de large) des grandes photos, avant chaque build
import sharp from "sharp";
import { mkdirSync, readdirSync, statSync } from "node:fs";

const SRC = "public/images", OUT = "public/images/mobile";
mkdirSync(OUT, { recursive: true });
for (const f of readdirSync(SRC)) {
  if (!f.endsWith(".webp") || !statSync(`${SRC}/${f}`).isFile()) continue;
  const { width } = await sharp(`${SRC}/${f}`).metadata();
  if (width > 800) await sharp(`${SRC}/${f}`).resize(800).webp({ quality: 72 }).toFile(`${OUT}/${f}`);
}
