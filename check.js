// Pure detectie-, parser- en verzachtingslogica (browser + Node).
if (typeof I18N === 'undefined' && typeof require === 'function') {
  Object.assign(globalThis, require('./i18n.js'));
}

const SUGGESTIES = {
  // Nederlands (v2.4)
  kut: ['vervelend', 'balen', 'waardeloos'],
  klote: ['vervelend', 'balen', 'lastig'],
  kanker: ['erg vervelend', 'ontzettend lastig', 'waardeloos'],
  kankerlijer: ['vervelend persoon', 'onredelijk iemand'],
  tering: ['erg vervelend', 'fiks', 'behoorlijk'],
  tyfus: ['erg vervelend', 'behoorlijk', 'lastig'],
  pleuris: ['gedoe', 'ellende', 'lastig'],
  godverdomme: ['verdorie', 'balen', 'helaas'],
  godver: ['verdorie', 'balen', 'jammer'],
  verdomme: ['verdorie', 'balen', 'jammer'],
  klootzak: ['onredelijk persoon', 'bot iemand', 'niet netjes'],
  lul: ['onhandig persoon', 'bot iemand'],
  eikel: ['onredelijk persoon', 'niet aardig'],
  hoer: ['iemand', 'persoon'],
  sukkel: ['onhandig', 'slordig', 'niet handig'],
  idioot: ['kortzichtig', 'onhandig', 'niet doordacht'],
  debiel: ['onhandig', 'niet doordacht', 'vreemd'],
  mongool: ['onhandig', 'niet doordacht'],
  kutwijf: ['vervelend persoon', 'onredelijk iemand'],
  teringlijer: ['vervelend persoon', 'onredelijk iemand'],
  tyfuslijer: ['vervelend persoon', 'onredelijk iemand'],
  zak: ['onredelijk persoon', 'niet netjes'],
  trut: ['vervelend persoon', 'onvriendelijk iemand'],
  mafkees: ['vreemd persoon', 'onhandig iemand'],
  oetlul: ['onhandig persoon', 'slordig iemand'],
  onzin: ['onjuist', 'twijfelachtig', 'niet overtuigend'],
  // v3.4: ontbrekende woorden (verbuigingen zoals domme, idiote, smerige worden automatisch herkend)
  dom: ['onhandig', 'niet doordacht'],
  stom: ['onhandig', 'jammer', 'niet handig'],
  achterlijk: ['kortzichtig', 'niet doordacht'],
  belachelijk: ['overdreven', 'niet redelijk', 'vreemd'],
  smerig: ['onaangenaam', 'niet netjes', 'oneerlijk'],
  teef: [],
  hoerenjong: [],

  // English (v2.4)
  fuck: ['balen', 'jammer', 'vervelend'],
  fucking: ['erg', 'behoorlijk', 'ontzettend'],
  fucker: ['vervelend persoon', 'onredelijk iemand'],
  shit: ['balen', 'vervelend', 'jammer'],
  bitch: ['onvriendelijk persoon', 'lastig iemand'],
  bastard: ['onredelijk persoon', 'niet netjes'],
  asshole: ['onredelijk persoon', 'bot iemand'],
  dick: ['bot iemand', 'onredelijk persoon'],
  cunt: ['vervelend persoon', 'onredelijk iemand'],
  idiot: ['kortzichtig', 'onhandig', 'niet doordacht'],
  moron: ['onhandig', 'niet doordacht'],
  retard: ['onhandig', 'niet doordacht'],
  motherfucker: ['vervelend persoon', 'onredelijk iemand'],
  wanker: ['onredelijk persoon', 'vervelend iemand'],
  dumbass: ['onhandig', 'niet doordacht', 'slordig'],
  bullshit: ['onjuist', 'twijfelachtig', 'niet overtuigend'],
  crap: ['zwak', 'niet sterk', 'matig'],

  // Deutsch (de)
  'scheiße': ['ärgerlich', 'unangenehm', 'schade'],
  scheisse: ['ärgerlich', 'unangenehm', 'schade'],
  arschloch: ['unfairer Mensch', 'unfreundliche Person'],
  wichser: ['unfreundliche Person', 'unfairer Mensch'],
  fotze: ['unangenehme Person', 'unfairer Mensch'],
  hurensohn: ['unfairer Mensch', 'unfreundliche Person'],
  verdammt: ['ärgerlich', 'leider', 'sehr'],
  'blödsinn': ['unzutreffend', 'fragwürdig', 'nicht überzeugend'],
  schwachsinn: ['unzutreffend', 'nicht überzeugend', 'fragwürdig'],
  vollidiot: ['kurzsichtig', 'unüberlegt'],
  dummkopf: ['unüberlegt', 'ungeschickt'],
  mistkerl: ['unfairer Mensch', 'unfreundliche Person'],

  // Français (fr)
  merde: ['dommage', 'ennuyeux', 'regrettable'],
  putain: ['vraiment', 'dommage', 'ennuyeux'],
  connard: ['personne peu aimable', 'individu injuste'],
  connasse: ['personne peu aimable', 'individu injuste'],
  salope: ['personne désagréable', 'individu injuste'],
  'enculé': ['personne injuste', 'individu peu aimable'],
  encule: ['personne injuste', 'individu peu aimable'],
  bordel: ['désordre', 'confusion', 'pagaille'],
  abruti: ['peu réfléchi', 'maladroit'],
  'crétin': ['peu réfléchi', 'maladroit'],
  cretin: ['peu réfléchi', 'maladroit'],
  connerie: ['inexactitude', 'erreur', 'propos discutable'],

  // Español (es)
  mierda: ['lástima', 'molesto', 'desafortunado'],
  gilipollas: ['persona poco razonable', 'alguien imprudente'],
  'cabrón': ['persona injusta', 'alguien poco amable'],
  cabron: ['persona injusta', 'alguien poco amable'],
  'imbécil': ['poco reflexivo', 'imprudente'],
  imbecil: ['poco reflexivo', 'imprudente'],
  pendejo: ['poco reflexivo', 'imprudente'],
  'estúpido': ['poco razonable', 'poco pensado', 'desacertado'],
  estupido: ['poco razonable', 'poco pensado', 'desacertado'],
  joder: ['vaya', 'qué pena', 'molesto'],
  'coño': ['vaya', 'qué lástima'],
  boludo: ['poco atento', 'imprudente'],

  // Português (pt)
  porra: ['que pena', 'chato', 'complicado'],
  caralho: ['nossa', 'que situação', 'muito'],
  idiota: ['pouco refletido', 'precipitado', 'equivocado'],
  babaca: ['pessoa pouco razoável', 'alguém indelicado'],
  'otário': ['ingênuo', 'pouco atento'],
  otario: ['ingênuo', 'pouco atento'],
  'desgraçado': ['pessoa injusta', 'alguém difícil'],
  desgracado: ['pessoa injusta', 'alguém difícil'],
  trouxa: ['ingênuo', 'desatento'],
  besteira: ['equívoco', 'algo discutível', 'imprecisão'],
  cretino: ['pessoa injusta', 'pouco razoável'],
  vagabundo: ['desinteressado', 'pouco comprometido'],
  escroto: ['indelicado', 'pouco razoável'],
  bosta: ['fraco', 'insatisfatório', 'ruim'],

  // Русский (ru)
  'блять': ['досадно', 'неприятно', 'жаль'],
  'блядь': ['досадно', 'неприятно', 'жаль'],
  'сука': ['неприятный человек', 'невежливо'],
  'пиздец': ['очень сложно', 'серьёзная проблема', 'неприятно'],
  'хуйня': ['ерунда', 'сомнительно', 'неубедительно'],
  'ебать': ['удивительно', 'сильно', 'очень'],
  'мудак': ['неразумный человек', 'грубый человек'],
  'дебил': ['непродуманно', 'неудачно'],
  'идиот': ['недальновидно', 'непродуманно'],
  'придурок': ['неосмотрительный человек', 'неудачно'],
  'долбоеб': ['непродуманный поступок', 'неразумный человек'],
  'долбоёб': ['непродуманный поступок', 'неразумный человек'],
  'херня': ['сомнительно', 'слабый аргумент', 'неубедительно'],

  // 中文 (zh)
  '傻逼': ['不够理智', '考虑不周', '不太妥当'],
  '妈的': ['真遗憾', '真令人无奈', '太糟糕了'],
  '他妈的': ['实在', '非常', '真令人无奈'],
  '操你妈': ['非常不满', '难以接受'],
  '草泥马': ['真令人无奈', '太糟糕了'],
  '滚蛋': ['请离开', '到此为止'],
  '混蛋': ['不讲理的人', '不够厚道的人'],
  '王八蛋': ['不讲理的人', '不负责任的人'],
  '白痴': ['考虑不周', '欠缺思考'],
  '蠢货': ['欠缺考虑', '不够明智'],
  '脑残': ['缺乏思考', '不合逻辑'],
  '废物': ['帮不上忙', '作用有限'],
  '去死': ['别这样', '无法认同'],

  // हिन्दी (hi)
  'बकवास': ['अतार्किक', 'असंबद्ध', 'संदिग्ध'],
  'मूर्ख': ['अविवेकी', 'बिना सोचे-समझे'],
  'बेवकूफ': ['नासमझ', 'बिना सोचे-समझे'],
  'बेवक़ूफ़': ['नासमझ', 'बिना सोचे-समझे'],
  'कमीना': ['अनुचित व्यक्ति', 'अशिष्ट व्यक्ति'],
  'हरामी': ['अनुचित व्यक्ति', 'असभ्य व्यक्ति'],
  'साला': ['अजीब', 'परेशान करने वाला'],
  'चूतिया': ['अविवेकी व्यक्ति', 'गलत सोच'],
  'भोसड़ीके': ['अशिष्ट व्यक्ति', 'अनुचित व्यवहार'],
  'मादरचोद': ['अत्यंत अनुचित', 'अस्वीकार्य व्यवहार'],
  'बहनचोद': ['अत्यंत अनुचित', 'अस्वीकार्य व्यवहार'],
  'गधा': ['लापरवाह', 'बिना सोचे-समझे'],
  'नालायक': ['अयोग्य', 'गैर-जिम्मेदार'],

  // العربية (ar)
  'غبي': ['غير مدروس', 'متسرع', 'غير موفق'],
  'أحمق': ['غير حكيم', 'متسرع'],
  'احمق': ['غير حكيم', 'متسرع'],
  'تافه': ['غير مهم', 'سطحي', 'بسيط'],
  'حمار': ['غير منتبه', 'متسرع'],
  'كلب': ['شخص غير منصف', 'شخص فظ'],
  'وقح': ['غير لائق', 'حاد الأسلوب'],
  'سخيف': ['غير مقنع', 'غير منطقي'],
  'هراء': ['كلام غير دقيق', 'غير مقنع', 'موضع شك'],
  'اللعنة': ['للأسف', 'أمر مؤسف'],
  'لعنة': ['أمر مؤسف', 'للأسف'],
  'حثالة': ['أشخاص غير منصفين', 'سلوك سيئ'],
  'منحط': ['غير لائق', 'متدني المستوى'],

  // Bahasa Indonesia (id)
  anjing: ['sangat kesal', 'mengecewakan', 'menyebalkan'],
  bangsat: ['orang tidak adil', 'kurang sopan'],
  bajingan: ['orang tidak jujur', 'kurang pantas'],
  brengsek: ['mengecewakan', 'tidak bertanggung jawab'],
  goblok: ['kurang dipikirkan', 'keliru', 'kurang tepat'],
  tolol: ['kurang bijak', 'kurang dipikirkan'],
  bodoh: ['kurang tepat', 'kurang cermat'],
  kampret: ['menyebalkan', 'merepotkan'],
  kontol: ['tidak pantas', 'sangat mengganggu'],
  memek: ['tidak pantas', 'kurang sopan'],
  jancok: ['sungguh menyebalkan', 'mengecewakan'],
  keparat: ['tidak adil', 'keterlaluan']
};

// v3.4: grof schelden zonder goed 1-woord-alternatief: geen chips, maar een rustige reflectiezin in het kaartje.
const GROF = new Set(['hoer', 'hoerenjong', 'kutwijf', 'teef', 'kankerlijer', 'tyfuslijer', 'teringlijer', 'hurensohn', 'fotze', 'cunt', 'motherfucker', 'salope']);

// v3.4: Nederlandse verbuigingen (-e, -en, -s) van ingebouwde woorden lokaal herkennen; vorm -> basiswoord.
const GEEN_VERBUIGING = new Set(['zak', 'lul', 'kut']); // zaken, lullen, ... zijn gewone woorden
function verbuigingen(w) {
  if (!/^[a-z]{3,}$/.test(w) || GEEN_VERBUIGING.has(w)) return [];
  const uit = [w + 's'];
  const eenLettergreep = (w.match(/[aeiouy]+/g) || []).length === 1;
  const kort = /[^aeiou][aeiou][bdfgklmnprt]$/.test(w);
  if (kort) uit.push(w + w.slice(-1) + 'e', w + w.slice(-1) + 'en');
  if (!(kort && eenLettergreep)) uit.push(w + 'e', w + 'en');
  const lang = w.match(/^(.*)([aeou])\2([^aeiou])$/);
  if (lang) uit.push(lang[1] + lang[2] + lang[3] + 'e', lang[1] + lang[2] + lang[3] + 'en');
  return uit;
}
const VORMEN = {};
for (const w of Object.keys(SUGGESTIES)) for (const v of verbuigingen(w)) if (!(v in SUGGESTIES) && !(v in VORMEN)) VORMEN[v] = w;
const SCHELD = [...Object.keys(SUGGESTIES), ...Object.keys(VORMEN)];
const FALLBACK_SUGGESTIES = typeof I18N !== 'undefined'
  ? Object.fromEntries(Object.entries(I18N).map(([k, v]) => [k, v.fallback]))
  : { nl: ['iets anders', 'dit punt', 'anders'], en: ['something else', 'this point', 'differently'] };

const esc = w => w.replace(/[.*+?^$()|[\]\\{}]/g, '\\$&');
const WORD_CHAR = '[\\p{L}\\p{N}\\p{M}]';
const WORD_START = /^[\p{L}\p{N}\p{M}]/u;
const WORD_END = /[\p{L}\p{N}\p{M}]$/u;
const HAN_START = /^\p{Script=Han}/u;
const HAN_END = /\p{Script=Han}$/u;

function maakPatroon(w) {
  const links = WORD_START.test(w) && !HAN_START.test(w) ? '(?<!' + WORD_CHAR + ')' : '';
  const rechts = WORD_END.test(w) && !HAN_END.test(w) ? '(?!' + WORD_CHAR + ')' : '';
  return links + esc(w) + rechts;
}

function voegUniekSamen(...lijsten) {
  const gezien = new Set();
  const uit = [];
  for (const lijst of lijsten) {
    if (!Array.isArray(lijst)) continue;
    for (const item of lijst) {
      const schoon = String(item || '').trim();
      if (!schoon) continue;
      const k = schoon.toLowerCase();
      if (gezien.has(k)) continue;
      gezien.add(k);
      uit.push(schoon);
    }
  }
  return uit;
}

function voegEigenAlternatiefToe(huidigeMap, woord, alternatief) {
  const key = String(woord || '').trim().toLowerCase();
  const alt = String(alternatief || '').trim();
  const kopie = (huidigeMap && typeof huidigeMap === 'object') ? { ...huidigeMap } : {};
  if (!key || !alt) return kopie;
  const bestaand = Array.isArray(kopie[key]) ? kopie[key] : [];
  kopie[key] = voegUniekSamen([alt], bestaand);
  return kopie;
}

function parseWoordenLijst(tekst) {
  const map = {};
  if (!tekst) return map;
  for (const raw of String(tekst).split(/\r?\n/)) {
    const regel = raw.trim();
    if (!regel || regel.startsWith('#')) continue;
    const sepMatch = regel.match(/[:;]/);
    if (sepMatch && sepMatch.index > 0) {
      const idx = sepMatch.index;
      const woord = regel.slice(0, idx).trim().toLowerCase();
      if (!woord) continue;
      const sugs = regel.slice(idx + 1).split(',').map(s => s.trim()).filter(Boolean);
      map[woord] = voegUniekSamen(map[woord], sugs);
    } else {
      const key = regel.toLowerCase();
      if (!(key in map)) map[key] = [];
    }
  }
  return map;
}

function parseEigenWoorden(tekst) {
  const map = {};
  if (!tekst) return map;
  for (const raw of String(tekst).split(/\r?\n/)) {
    const regel = raw.trim();
    if (!regel || regel.startsWith('#')) continue;
    const sepMatch = regel.match(/[:;]/);
    if (sepMatch && sepMatch.index > 0) {
      const idx = sepMatch.index;
      const woord = regel.slice(0, idx).trim().toLowerCase();
      if (!woord) continue;
      const sugs = regel.slice(idx + 1).split(',').map(s => s.trim()).filter(Boolean);
      map[woord] = voegUniekSamen(map[woord], sugs);
    } else {
      for (const deel of regel.split(',')) {
        const woord = deel.trim().toLowerCase();
        if (woord && !(woord in map)) map[woord] = [];
      }
    }
  }
  return map;
}

function pasHoofdletterAan(origineel, vervanging) {
  if (!origineel || !vervanging) return vervanging;
  if (origineel.length > 1 && origineel === origineel.toUpperCase() && origineel !== origineel.toLowerCase()) {
    return vervanging.toUpperCase();
  }
  if (origineel[0] === origineel[0].toUpperCase() && origineel[0] !== origineel[0].toLowerCase()) {
    return vervanging[0].toUpperCase() + vervanging.slice(1);
  }
  return vervanging;
}

function suggestiesVoor(woord, extraLijst = null, eigenMap = null, eigenAlternatieven = null, taal = 'nl') {
  const key = String(woord).toLowerCase();
  const opgeslagen = eigenAlternatieven && Array.isArray(eigenAlternatieven[key]) ? eigenAlternatieven[key] : null;
  const uitEigen = eigenMap && Array.isArray(eigenMap[key]) && eigenMap[key].length ? eigenMap[key] : null;
  const uitBestand = extraLijst && Array.isArray(extraLijst[key]) && extraLijst[key].length ? extraLijst[key] : null;

  const bron = voegUniekSamen(opgeslagen, uitEigen, uitBestand);
  let basis;
  if (bron.length) {
    basis = (uitEigen || uitBestand) ? bron : voegUniekSamen(bron, SUGGESTIES[key]);
  } else {
    const code = typeof normTaal === 'function' ? normTaal(taal) : (taal === 'en' ? 'en' : 'nl');
    basis = SUGGESTIES[key] || FALLBACK_SUGGESTIES[code] || FALLBACK_SUGGESTIES.nl;
  }
  return basis.map(s => pasHoofdletterAan(woord, s));
}

function vindMatches(tekst, eigenWoorden = '', genegeerd = [], extraLijst = null, eigenAlternatieven = null, taal = 'nl') {
  if (!tekst) return [];
  const negeer = new Set(Array.from(genegeerd || []).map(w => String(w).toLowerCase()));
  const eigenMap = parseEigenWoorden(eigenWoorden);
  const uitBestand = extraLijst && typeof extraLijst === 'object'
    ? Object.keys(extraLijst).map(w => w.trim().toLowerCase()).filter(Boolean)
    : [];
  const lijst = [...new Set([...SCHELD, ...Object.keys(eigenMap), ...uitBestand])]
    .filter(w => !negeer.has(w))
    .sort((a, b) => b.length - a.length);
  if (!lijst.length) return [];

  // Woordgrenzen voor letters/cijfers/combinatietekens (\p{M}), geen grenzen bij Han-tekens of leestekens.
  const re = new RegExp(lijst.map(maakPatroon).join('|'), 'giu');
  const matches = [];
  let m;
  while ((m = re.exec(tekst)) !== null) {
    const lower = m[0].toLowerCase();
    const eigen = lower in eigenMap || (extraLijst && lower in extraLijst);
    const basis = !eigen && VORMEN[lower] ? VORMEN[lower] : lower;
    const eigenAlt = (eigenAlternatieven && eigenAlternatieven[lower] || []).length || (eigenMap[lower] || []).length || (extraLijst && extraLijst[lower] || []).length;
    const code = typeof normTaal === 'function' ? normTaal(taal) : 'nl';
    const fb = FALLBACK_SUGGESTIES[code] || FALLBACK_SUGGESTIES.nl;
    let sug = suggestiesVoor(basis === lower ? m[0] : basis, extraLijst, eigenMap, eigenAlternatieven, taal);
    if (basis !== lower) sug = sug.map(s => pasHoofdletterAan(m[0], s));
    const isFallback = !eigenAlt && !(SUGGESTIES[basis] || []).length;
    const reflectie = !eigenAlt && (GROF.has(basis) || isFallback);
    if (isFallback && !reflectie) sug = fb;
    matches.push({ woord: m[0], lower, basis, start: m.index, eind: m.index + m[0].length, reflectie, suggesties: reflectie ? [] : sug });
  }
  return matches;
}

function checkTekst(tekst, eigenWoorden = '', genegeerd = [], extraLijst = null, eigenAlternatieven = null, taal = 'nl') {
  const matches = vindMatches(tekst, eigenWoorden, genegeerd, extraLijst, eigenAlternatieven, taal);
  const gevonden = [...new Set(matches.map(m => m.lower))];
  return { geraakt: matches.length > 0, matches, gevonden };
}

if (typeof module !== 'undefined') {
  module.exports = {
    checkTekst,
    vindMatches,
    suggestiesVoor,
    pasHoofdletterAan,
    parseWoordenLijst,
    parseEigenWoorden,
    voegEigenAlternatiefToe,
    voegUniekSamen,
    maakPatroon,
    SCHELD,
    VORMEN,
    GROF,
    SUGGESTIES,
    FALLBACK_SUGGESTIES
  };
}
