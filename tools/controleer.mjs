// Relativeringslaag: strikte taal- en spelcheck via Google Translate (geen AI).
// Draait in GitHub Actions, omdat Google verzoeken vanaf Cloudflare Workers blokkeert.
// Stuurt alleen de uitslag terug naar de Worker; deze stap schrijft zelf niets in de repo.
import fs from 'node:fs';

const NAAM = { nl: 'Nederlands', en: 'Engels', de: 'Duits', fr: 'Frans', es: 'Spaans', pt: 'Portugees', ru: 'Russisch', zh: 'Chinees', hi: 'Hindi', ar: 'Arabisch', id: 'Indonesisch' };
const ALIAS = { id: ['id', 'ms'], zh: ['zh', 'zh-cn', 'zh-tw'] };
const norm = s => String(s || '').normalize('NFC').replace(/\s+/g, ' ').trim();
const laag = s => norm(s).toLocaleLowerCase();

async function google(q, sl, tl, poging = 0) {
  const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=' + sl + '&tl=' + tl + '&dt=t&dt=qca&dt=ld&q=' + encodeURIComponent(q);
  const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!r.ok) {
    if (poging < 2) { await new Promise(res => setTimeout(res, 400 * (poging + 1))); return google(q, sl, tl, poging + 1); }
    throw new Error('google ' + r.status);
  }
  const d = await r.json();
  const vertaling = (d[0] || []).map(x => x && x[0]).filter(Boolean).join('');
  const correctie = d[7] && d[7][1] ? norm(d[7][1]) : '';
  return { vertaling: norm(vertaling), taal: String(d[2] || '').toLowerCase(), zeker: Number(d[6] || 0), correctie };
}

const klopt = (taal, code) => (ALIAS[taal] || [taal]).includes(code) || code.split('-')[0] === taal;

async function strikteCheck(taal, woord, alternatieven) {
  const tl = taal === 'en' ? 'nl' : 'en';
  const alts = alternatieven.join(', ');
  const [losAuto, losTaal, altAuto, altTaal, samen] = await Promise.all([
    google(woord, 'auto', tl),
    google(woord, taal, tl),
    google(alts, 'auto', tl),
    google(alts, taal, tl),
    google(woord + ', ' + alts, 'auto', tl)
  ]);

  // 1. Spelcheck: Google stelt een andere schrijfwijze voor.
  const anders = (c, bron) => c && laag(c) !== laag(bron) ? c : '';
  const bedoeld = anders(losTaal.correctie, woord) || (klopt(taal, losAuto.taal) ? anders(losAuto.correctie, woord) : '');
  if (bedoeld) return 'Spelling lijkt niet te kloppen. Bedoelde je: ' + bedoeld + '?';
  const altBedoeld = anders(altTaal.correctie, alts) || (klopt(taal, altAuto.taal) ? anders(altAuto.correctie, alts) : '');
  if (altBedoeld) return 'Spelling van de alternatieven lijkt niet te kloppen. Bedoelde je: ' + altBedoeld + '?';

  // 2. Taalcheck: het geheel, de alternatieven en het woord moeten in de gekozen taal staan.
  //    Losse korte woorden worden pas afgewezen als Google ze ook vanuit de gekozen taal niet kan vertalen.
  const onvertaald = (g, bron) => laag(g.vertaling).replace(/[.,!?]/g, '') === laag(bron).replace(/[.,!?]/g, '');
  if (onvertaald(losTaal, woord) && onvertaald(losAuto, woord) && losAuto.taal !== tl && !klopt(taal, losAuto.taal)) return 'Niet te volgen of onbekend woord.';
  // Korte teksten herkent Google soms als een verwante taal; dan telt of Google het vanuit de gekozen taal kan vertalen.
  if (!klopt(taal, samen.taal) && (samen.zeker >= 0.95 || onvertaald(losTaal, woord) || onvertaald(altTaal, alts))) return 'Dit lijkt geen ' + NAAM[taal] + ' te zijn.';
  if (!klopt(taal, altAuto.taal) && (altAuto.zeker >= 0.98 || onvertaald(altTaal, alts))) return 'De alternatieven lijken geen ' + NAAM[taal] + ' te zijn.';
  if (!klopt(taal, losAuto.taal) && (losAuto.zeker >= 0.98 || (losAuto.zeker >= 0.9 && onvertaald(losTaal, woord)))) return 'Dit woord lijkt geen ' + NAAM[taal] + ' te zijn.';

  // 3. Begrijpelijkheid: Google herkent het niet en kan het niet vertalen.
  if (onvertaald(losTaal, woord) && !(klopt(taal, losAuto.taal) && losAuto.zeker >= 0.8)) return 'Niet te volgen of onbekend woord.';
  if (onvertaald(altTaal, alts) && !(klopt(taal, altAuto.taal) && altAuto.zeker >= 0.8)) return 'De alternatieven zijn niet te volgen.';
  return null;
}


async function main() {
  const event = JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
  const p = event.client_payload || {};
  const id = String(p.id || '');
  let uitslag;
  try {
    const reden = await strikteCheck(String(p.taal), norm(p.woord), (p.alternatieven || []).map(norm));
    uitslag = { id, ok: !reden, reden: reden || '' };
  } catch (e) {
    uitslag = { id, ok: false, reden: 'Taalcontrole was niet bereikbaar. Probeer het later opnieuw.', fout: true };
  }
  console.log('Voorstel ' + id + ': ' + (uitslag.ok ? 'goedgekeurd' : 'geweigerd (' + uitslag.reden + ')'));
  const r = await fetch(process.env.WORKER_URL + '/intern/uitslag', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Actie-Sleutel': process.env.ACTIE_SLEUTEL },
    body: JSON.stringify(uitslag)
  });
  console.log('Worker: ' + r.status);
  if (!r.ok) process.exit(1);
}

if (process.env.GITHUB_EVENT_PATH) main();
export { strikteCheck };
