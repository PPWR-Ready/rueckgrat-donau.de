// Lädt Inhalte zur Build-Zeit aus Directus. Ist DIRECTUS_URL nicht gesetzt
// (lokale Entwicklung), werden die Platzhalter aus src/data verwendet.
import studioFallback from '../data/studio.json';

const DIRECTUS_URL = process.env.DIRECTUS_URL;
const DIRECTUS_TOKEN = process.env.DIRECTUS_BUILD_TOKEN; // nur Leserechte, kommt aus GitHub-Secrets

async function directus<T>(path: string): Promise<T | null> {
  if (!DIRECTUS_URL) return null;
  const res = await fetch(`${DIRECTUS_URL}${path}`, {
    headers: DIRECTUS_TOKEN ? { Authorization: `Bearer ${DIRECTUS_TOKEN}` } : {},
  });
  if (!res.ok) throw new Error(`Directus ${path}: HTTP ${res.status}`);
  const json = await res.json();
  return json.data as T;
}

export type Studio = typeof studioFallback;

export async function getStudio(): Promise<Studio> {
  return (await directus<Studio>('/items/studio')) ?? studioFallback;
}

export type Bewertung = { sterne: number; anzahl: number; stand: string; quelle: string } | null;

// Bewertungen kommen ausschließlich aus dem Google-Profil (über Directus zwischengespeichert).
// Keine fest eingetragenen Werte: ohne echte Daten wird der Block nicht angezeigt.
export async function getBewertung(): Promise<Bewertung> {
  return await directus<Bewertung>('/items/google_bewertung');
}
