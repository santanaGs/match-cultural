// Generates PWA icons from an SVG version of the logo tile. Run: node scripts/gen-icons.mjs
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const tile = (pad) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <rect width="200" height="200" fill="#fdf5dc"/>
  <g transform="translate(${pad} ${pad + 6}) scale(${(200 - pad * 2) / 200})">
    <polygon points="15,70 100,112 100,160 15,118" fill="#05aeef"/>
    <polygon points="185,70 100,112 100,160 185,118" fill="#0390c7"/>
    <polygon points="100,28 185,70 100,112 15,70" fill="#0fa04b"/>
    <polygon points="100,40 165,70 100,100 35,70" fill="#ffc20e"/>
    <path d="M100 58 C 125 58 150 70 140 82 L 100 100 L 72 86 C 70 70 85 58 100 58 Z" fill="#ff6a1a"/>
    <ellipse cx="100" cy="66" rx="10" ry="4" fill="#7a3d12" opacity="0.45"/>
    <path d="M100 66 C 92 54 86 48 86 40 a14 14 0 0 1 28 0 c0 8 -6 14 -14 26 Z" fill="#e30613" stroke="#2b1a0e" stroke-width="1.5"/>
    <circle cx="100" cy="40" r="5" fill="#ffc20e"/>
  </g>
</svg>`;

mkdirSync("public/icons", { recursive: true });
const jobs = [
  ["public/icons/icon-192.png", 192, 4],
  ["public/icons/icon-512.png", 512, 4],
  ["public/icons/maskable-512.png", 512, 36],
  ["public/icons/apple-touch-icon.png", 180, 14],
];
for (const [file, size, pad] of jobs) {
  await sharp(Buffer.from(tile(pad))).resize(size, size).png().toFile(file);
  console.log("wrote", file);
}
