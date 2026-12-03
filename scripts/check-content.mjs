// Checklist de mise en ligne (CLAUDE.md §13) — à lancer après `npm run build`.
// Échoue s'il reste un placeholder, une URL de site provisoire ou un CV manquant.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = 'build/client';
const problems = [];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

if (!existsSync(root)) {
  console.error('Lancer `npm run build` avant `npm run check:content`.');
  process.exit(1);
}

for (const file of walk(root).filter((f) => /\.(html|js|xml|txt)$/.test(f))) {
  const text = readFileSync(file, 'utf8');
  if (text.includes('[À COMPLÉTER]')) problems.push(`[À COMPLÉTER] présent dans ${file}`);
  if (text.includes('https://example.com'))
    problems.push(`URL provisoire example.com dans ${file}`);
  if (/re_[A-Za-z0-9]{10,}|TURNSTILE_SECRET_KEY|RESEND_API_KEY/.test(text))
    problems.push(`Secret possible dans ${file}`);
}

for (const cv of [
  'CV_Serge_Duval_Sop_Nghontamia_Stage.pdf',
  'CV_Serge_Duval_Sop_Nghontamia_Alternance.pdf',
]) {
  if (!existsSync(join('public/documents', cv)))
    problems.push(`CV manquant : public/documents/${cv}`);
}
if (!existsSync('public/images/og/home.png'))
  problems.push('Image Open Graph manquante : public/images/og/home.png');
if (!existsSync('public/apple-touch-icon.png'))
  problems.push('Icône manquante : public/apple-touch-icon.png');

const unique = [...new Set(problems)];
if (unique.length) {
  console.error(
    `✗ ${unique.length} point(s) bloquant(s) avant la mise en ligne :\n- ${unique.join('\n- ')}`,
  );
  process.exit(1);
}
console.log('✓ Contenu prêt pour la mise en ligne.');
