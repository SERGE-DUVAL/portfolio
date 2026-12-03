// Génère les images Open Graph (1200×630) et l'apple-touch-icon à partir du site construit.
// Usage : npm run build && npm run og   (puis rebuild pour les inclure)
// Le texte vient des balises og:title / og:description des pages pré-rendues : aucune donnée en double.
import { chromium } from '@playwright/test';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';

const pages = [
  { html: 'build/client/index.html', out: 'public/images/og/home.png' },
  ...['financial-fraud-detection', 'crous-monitor', 'casascore'].map((slug) => ({
    html: `build/client/projets/${slug}/index.html`,
    out: `public/images/og/${slug}.png`,
  })),
];

const meta = (html, prop) =>
  html
    .match(new RegExp(`<meta property="${prop}" content="([^"]*)"`))?.[1]
    ?.replace(/&#x27;|&#39;/g, '’')
    .replace(/&amp;/g, '&') ?? '';

const photo = `data:image/webp;base64,${readFileSync('public/images/profile.webp').toString('base64')}`;

const template = ({ title, description }) => `<!doctype html><html><head><style>
  body { margin:0; width:1200px; height:630px; background:#0b1120; color:#e5e7eb; font-family: Inter, 'Segoe UI', sans-serif;
    background-image: radial-gradient(circle at 1px 1px, rgb(148 163 184 / .09) 1px, transparent 0); background-size: 28px 28px; }
  .wrap { box-sizing:border-box; height:100%; padding:72px 80px; display:flex; gap:56px; align-items:center; border-left:10px solid #3b82f6; }
  img { width:240px; height:240px; border-radius:28px; border:2px solid #243045; object-fit:cover; flex-shrink:0; }
  .name { font: 600 22px/1 Consolas, monospace; letter-spacing:.08em; text-transform:uppercase; color:#60a5fa; }
  h1 { margin:22px 0 0; font-size:54px; line-height:1.1; font-weight:700; }
  p { margin:22px 0 0; font-size:26px; line-height:1.4; color:#94a3b8; }
</style></head><body><div class="wrap"><img src="${photo}" alt=""><div>
  <div class="name">Serge Duval Sop Nghontamia</div><h1>${title}</h1><p>${description}</p></div></div></body></html>`;

mkdirSync('public/images/og', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

for (const { html, out } of pages) {
  if (!existsSync(html)) {
    console.log(`– ignoré (page non publiée) : ${out}`);
    continue;
  }
  const src = readFileSync(html, 'utf8');
  const [title] = meta(src, 'og:title').split(' — ');
  const isHome = out.endsWith('home.png');
  await page.setContent(
    template({
      title: isHome ? 'Étudiant en IA — Machine Learning & Data Science' : title.split(' · ')[0],
      description: isHome
        ? 'Stage de Bachelor 3 · Alternance 2027–2028 · ECE Paris'
        : meta(src, 'og:description'),
    }),
  );
  await page.screenshot({ path: out });
  console.log(`✓ ${out}`);
}

const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
await icon.setContent(
  `<body style="margin:0">${readFileSync('public/favicon.svg', 'utf8').replace('<svg ', '<svg width="180" height="180" ')}</body>`,
);
await icon.screenshot({ path: 'public/apple-touch-icon.png', omitBackground: true });
console.log('✓ public/apple-touch-icon.png');
await browser.close();
