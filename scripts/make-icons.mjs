// Génère les icônes de l'application à partir du logo : npm run icons
// Le logo remplit toute l'icône ; les éventuels coins transparents prennent la couleur du bord du logo.
// Couleur de fond forcée (si besoin) :  ICON_BG="#198754" npm run icons
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const SRC = "public/images/logo/avatar-clair.png";
mkdirSync("public/icons", { recursive: true });

async function edgeColor() {
  if (process.env.ICON_BG) {
    const h = process.env.ICON_BG.replace("#", "");
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), alpha: 1 };
  }
  const { data, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const y = Math.floor(info.height / 2);
  for (let x = 0; x < info.width; x++) { // premier pixel bien visible en partant du bord gauche
    const i = (y * info.width + x) * 4;
    if (data[i + 3] > 200) return { r: data[i], g: data[i + 1], b: data[i + 2], alpha: 1 };
  }
  return { r: 255, g: 255, b: 255, alpha: 1 };
}

const BG = await edgeColor();
console.log("Couleur de fond :", BG);

// [nom, taille, marge] — marge 0 : le logo remplit tout ; « maskable » garde une zone de sécurité pour les masques Android
for (const [name, size, pad] of [["icon-192", 192, 0], ["icon-512", 512, 0], ["maskable-512", 512, 0.1], ["apple-touch-icon", 180, 0]]) {
  const inner = Math.round(size * (1 - 2 * pad));
  const logo = await sharp(SRC).resize(inner, inner, { fit: "cover" }).toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: BG } })
    .composite([{ input: logo, gravity: "centre" }]).flatten({ background: BG }).png().toFile(`public/icons/${name}.png`);
  console.log("✓", name);
}
