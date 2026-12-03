// Après `react-router build` : la page SPA de secours sert de 404 (Vercel sert 404.html avec le statut 404).
import { copyFileSync, existsSync } from 'node:fs';

const fallback = 'build/client/__spa-fallback.html';
if (!existsSync(fallback)) {
  console.error(`postbuild: ${fallback} introuvable`);
  process.exit(1);
}
copyFileSync(fallback, 'build/client/404.html');
console.log('postbuild: build/client/404.html créé');
