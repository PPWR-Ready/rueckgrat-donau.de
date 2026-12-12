// Prüft den Build vor Go-live: keine offenen TODO-Inhalte, keine Fremd-Skripte.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const verboten = [/lovable/i, /supabase/i, /gpteng/i];
const probleme = [];
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
for (const f of walk(dist).filter((f) => /\.(html|js)$/.test(f))) {
  const t = readFileSync(f, 'utf8');
  if (t.includes('data-todo')) probleme.push(`${f}: offener TODO-Inhalt`);
  for (const r of verboten) if (r.test(t)) probleme.push(`${f}: verbotener Verweis ${r}`);
}
if (probleme.length) {
  console.error(probleme.join('\n'));
  if (process.env.GO_LIVE === '1') process.exit(1);
  console.warn(`\n${probleme.length} offene Punkte (blockiert nur mit GO_LIVE=1).`);
} else console.log('Build sauber.');
