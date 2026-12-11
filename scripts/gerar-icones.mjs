// Gera os ícones provisórios do app (a inicial em branco sobre preto) em public/icons.
// Uso: npm run icones   (rodar de novo quando APP_INITIAL mudar em src/lib/config.ts)

import { readFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const config = await readFile(new URL("../src/lib/config.ts", import.meta.url), "utf8");
const inicial = config.match(/APP_INITIAL\s*=\s*"([^"]+)"/)?.[1] ?? "e";

const destino = new URL("../public/icons/", import.meta.url);
await mkdir(destino, { recursive: true });

// escala: tamanho da letra em relação ao ícone. O maskable usa letra menor,
// porque o Android recorta as bordas.
function svg(tamanho, escala) {
  const fonte = Math.round(tamanho * escala);
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tamanho}" height="${tamanho}">
  <rect width="100%" height="100%" fill="#000000"/>
  <text x="50%" y="50%" dy="0.35em" text-anchor="middle" fill="#ffffff"
    font-family="Inter, Segoe UI, Helvetica, Arial, sans-serif" font-weight="700" font-size="${fonte}">${inicial}</text>
</svg>`);
}

const icones = [
  ["icon-192.png", 192, 0.62],
  ["icon-512.png", 512, 0.62],
  ["icon-maskable-512.png", 512, 0.45],
  ["apple-touch-icon.png", 180, 0.62],
];

for (const [nome, tamanho, escala] of icones) {
  await sharp(svg(tamanho, escala)).png().toFile(fileURLToPath(new URL(nome, destino)));
  console.log("ok", nome);
}
