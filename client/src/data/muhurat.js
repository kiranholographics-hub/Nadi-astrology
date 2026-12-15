// Vivah (marriage) muhurat dates of a year from the classical rules:
// - Moon in one of the eleven marriage nakshatras, on a permitted tithi, outside Bhadra (Vishti karana)
// - Sun not in Dhanu or Meena (Kharmas / Malmas)
// - Not during Chaturmas (Devshayani Ekadashi to Devuthani Ekadashi)
// - Jupiter and Venus not combust (Guru / Shukra asta)
// Windows are in IST and are grouped by the Hindu day (sunrise to next sunrise) at the given city.
import { MONTHS, nakshatraAt, sankrantis, tithiName } from './dailyPanchang.js';
import { observe, tithisBetween } from './festivals.js';
import { NAKSHATRAS, ayanamsa, deltaT, sunLongitude } from './jyotish.js';
import { addDays, sunTimes, weekday } from './panchang.js';
import { planetLongitude } from './planets.js';

const IST = 5.5;
const norm = (x) => ((x % 360) + 360) % 360;

// 0-based nakshatra indices: Rohini, Mrigashira, Magha, Uttara Phalguni, Hasta, Swati, Anuradha, Mula,
// Uttarashadha, Uttara Bhadrapada, Revati
export const VIVAH_NAKSHATRAS = [3, 4, 9, 11, 12, 14, 16, 18, 20, 25, 26];
// 0-based tithi indices (0 = Shukla Pratipada … 14 = Purnima, 15 = Krishna Pratipada … 29 = Amavasya).
// As in the common north-Indian panchang lists, every tithi is used except Amavasya, Krishna
// Chaturdashi and Shukla Pratipada (the Moon is too weak around the new moon).
export const VIVAH_TITHIS = Array.from({ length: 28 }, (_, i) => i).filter((i) => i !== 0);

const COMBUST = { venus: 7, jupiter: 11 };
const MIN_WINDOW = 45 / 1440;

const jdOfDate = ({ y, m, d }) => Date.UTC(y, m - 1, d) / 86400000 + 2440587.5 - IST / 24;
const istDate = (jd) => {
  const t = new Date((jd - 2440587.5) * 86400000 + IST * 3600000);
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
};

// Intervals [a, b) from a sorted list of limbs { start, end, ok }
const intervals = (items) => items.filter((x) => x.ok).map((x) => [x.start, x.end, x]);
function intersect(A, B) {
  const out = [];
  let i = 0;
  let j = 0;
  while (i < A.length && j < B.length) {
    const a = Math.max(A[i][0], B[j][0]);
    const b = Math.min(A[i][1], B[j][1]);
    if (b > a) out.push([a, b, A[i][2], B[j][2]]);
    if (A[i][1] < B[j][1]) i++; else j++;
  }
  return out;
}
function subtract(A, B) {
  const out = [];
  for (const [a0, b0, ...rest] of A) {
    let pieces = [[a0, b0]];
    for (const [c, d] of B) {
      pieces = pieces.flatMap(([a, b]) => (d <= a || c >= b ? [[a, b]] : [[a, c], [d, b]].filter(([x, y]) => y - x > 1e-9)));
    }
    for (const [a, b] of pieces) out.push([a, b, ...rest]);
  }
  return out;
}

// Vishti karana spans: second half of S4, S11, K3 (idx 18), K10 (idx 25); first half of S8, S15, K7 (idx 21), K14 (idx 28)
const BHADRA_SECOND = [3, 10, 17, 24];
const BHADRA_FIRST = [7, 14, 21, 28];

function elongation(body, jd) {
  const jde = jd + deltaT(jd) / 86400;
  const sun = norm(sunLongitude(jde) - ayanamsa(jde));
  return Math.abs(((planetLongitude(body, jd) - sun + 540) % 360) - 180);
}

// Combust spans of a planet within [jd0, jd1): [[start, end]]
function combustSpans(body, jd0, jd1) {
  const lim = COMBUST[body];
  const out = [];
  let start = null;
  for (let jd = jd0; jd <= jd1; jd += 0.5) {
    const c = elongation(body, jd) < lim;
    if (c && start === null) start = jd;
    if (!c && start !== null) { out.push([start, jd]); start = null; }
  }
  if (start !== null) out.push([start, jd1]);
  return out;
}

const L = (en, hi) => ({ en, hi });
const ABUJH = [
  { id: 'basant-panchami', name: L('Basant Panchami', 'बसंत पंचमी'), m: 10, i: 4 },
  { id: 'phulera-dooj', name: L('Phulera Dooj', 'फुलेरा दूज'), m: 11, i: 1 },
  { id: 'akshaya-tritiya', name: L('Akshaya Tritiya (Akha Teej)', 'अक्षय तृतीया (आखा तीज)'), m: 1, i: 2 },
  { id: 'devuthani-ekadashi', name: L('Devuthani Ekadashi', 'देवउठनी एकादशी'), m: 7, i: 10 },
];

const cache = new Map();
// Griha pravesh: the fixed (dhruva) and soft (mridu) nakshatras — Rohini, Mrigashira, Uttara Phalguni,
// Chitra, Anuradha, Uttarashadha, Uttara Bhadrapada, Revati.
export const GRIHA_NAKSHATRAS = [3, 4, 11, 13, 16, 20, 25, 26];
// Dwitiya, Tritiya, Panchami, Saptami, Dashami, Ekadashi, Dwadashi, Trayodashi of the bright half and
// Dwitiya, Tritiya, Panchami, Saptami, Dashami, Ekadashi, Dwadashi of the dark half (this set reproduces
// the published 2026 griha pravesh lists).
export const GRIHA_TITHIS = [1, 2, 4, 6, 9, 10, 11, 12, 16, 17, 19, 21, 24, 25, 26];
// Tuesday and Sunday are avoided for entering a new home.
export const GRIHA_WEEKDAYS = [1, 3, 4, 5, 6];

// Vehicle purchase (vahan kharid): the movable, light and soft nakshatras plus the fixed ones —
// Ashwini, Rohini, Mrigashira, Punarvasu, Pushya, Uttara Phalguni, Hasta, Chitra, Swati, Anuradha,
// Uttarashadha, Shravana, Dhanishtha, Shatabhisha, Uttara Bhadrapada, Revati.
export const VAHAN_NAKSHATRAS = [0, 3, 4, 6, 7, 11, 12, 13, 14, 16, 20, 21, 22, 23, 25, 26];
// Every tithi except the Rikta ones (Chaturthi, Navami, Chaturdashi), Ashtami and Amavasya.
export const VAHAN_TITHIS = [0, 1, 2, 4, 5, 6, 9, 10, 11, 12, 14, 15, 16, 17, 19, 20, 21, 24, 25, 26];
// Tuesday and Saturday are avoided.
export const VAHAN_WEEKDAYS = [0, 1, 3, 4, 5];

// Mundan (chudakarma): Ashwini, Mrigashira, Punarvasu, Pushya, Hasta, Chitra, Swati, Jyeshtha, Shravana,
// Dhanishtha, Shatabhisha, Revati.
export const MUNDAN_NAKSHATRAS = [0, 4, 6, 7, 12, 13, 14, 17, 21, 22, 23, 26];
// Dwitiya, Tritiya, Panchami, Saptami, Dashami, Ekadashi, Trayodashi of the bright half;
// Dwitiya, Tritiya, Panchami, Saptami, Dashami, Dwadashi of the dark half.
export const MUNDAN_TITHIS = [1, 2, 4, 6, 9, 10, 12, 16, 17, 19, 21, 24, 26];
// Monday, Wednesday, Thursday and Friday.
export const MUNDAN_WEEKDAYS = [1, 3, 4, 5];

// Annaprashan (first solid food): the movable, light, soft and fixed nakshatras — Ashwini, Rohini,
// Mrigashira, Punarvasu, Pushya, Uttara Phalguni, Hasta, Chitra, Swati, Anuradha, Uttarashadha, Shravana,
// Dhanishtha, Shatabhisha, Uttara Bhadrapada, Revati.
export const ANNAPRASHAN_NAKSHATRAS = [0, 3, 4, 6, 7, 11, 12, 13, 14, 16, 20, 21, 22, 23, 25, 26];
// Dwitiya, Tritiya, Panchami, Saptami, Dashami and Trayodashi of both halves, and Purnima
// (this set reproduces the published January–March 2026 annaprashan lists).
export const ANNAPRASHAN_TITHIS = [1, 2, 4, 6, 9, 12, 14, 16, 17, 19, 21, 24, 27];
// Monday, Wednesday, Thursday and Friday.
export const ANNAPRASHAN_WEEKDAYS = [1, 3, 4, 5];

const ALL_BLOCKS = ['chaturmas', 'adhik', 'kharmas', 'asta'];
const RULES = {
  vivah: { nakshatras: VIVAH_NAKSHATRAS, tithis: VIVAH_TITHIS, weekdays: null, blocks: ALL_BLOCKS },
  griha: { nakshatras: GRIHA_NAKSHATRAS, tithis: GRIHA_TITHIS, weekdays: GRIHA_WEEKDAYS, blocks: ALL_BLOCKS },
  // A vehicle can be bought in any month; only Adhik maas and Pitru Paksha are avoided.
  vahan: { nakshatras: VAHAN_NAKSHATRAS, tithis: VAHAN_TITHIS, weekdays: VAHAN_WEEKDAYS, blocks: ['adhik', 'pitru'] },
  // As in the published lists, mundan is avoided in Chaturmas and Adhik maas but not in Kharmas.
  // Annaprashan follows the child's age (6th or 8th month for a boy, 5th or 7th for a girl), so only Adhik maas is avoided.
  annaprashan: { nakshatras: ANNAPRASHAN_NAKSHATRAS, tithis: ANNAPRASHAN_TITHIS, weekdays: ANNAPRASHAN_WEEKDAYS, blocks: ['adhik'] },
  mundan: { nakshatras: MUNDAN_NAKSHATRAS, tithis: MUNDAN_TITHIS, weekdays: MUNDAN_WEEKDAYS, blocks: ['chaturmas', 'adhik'] },
};

export const vivahMuhurats = (year, city) => muhurats('vivah', year, city);
export const grihaPraveshMuhurats = (year, city) => muhurats('griha', year, city);

export const vahanMuhurats = (year, city) => muhurats('vahan', year, city);
export const mundanMuhurats = (year, city) => muhurats('mundan', year, city);
export const annaprashanMuhurats = (year, city) => muhurats('annaprashan', year, city);
function muhurats(kind, year, city) {
  const rules = RULES[kind];
  const key = `${kind}|${year}|${city.id}`;
  if (cache.has(key)) return cache.get(key);
  const jd0 = jdOfDate({ y: year, m: 1, d: 1 }) - 2;
  const jd1 = jdOfDate({ y: year + 1, m: 1, d: 1 }) + 2;

  const tithis = [...tithisBetween(year - 1), ...tithisBetween(year)].filter((t) => t.end > jd0 && t.start < jd1);
  const naks = [];
  for (let jd = jd0; jd < jd1;) {
    const { idx, end } = nakshatraAt(jd);
    naks.push({ idx, start: jd, end, ok: rules.nakshatras.includes(idx) });
    jd = end + 1e-6;
  }

  let good = intersect(
    intervals(naks),
    intervals(tithis.map((t) => ({ ...t, ok: rules.tithis.includes(t.idx) }))),
  );

  // Blocked spans
  const blocked = [];
  for (const t of tithis) {
    const mid = (t.start + t.end) / 2;
    if (BHADRA_SECOND.includes(t.idx)) blocked.push([mid, t.end]);
    if (BHADRA_FIRST.includes(t.idx)) blocked.push([t.start, mid]);
  }
  // Chaturmas: Ashadha Shukla Ekadashi to Kartika Shukla Ekadashi (both inclusive)
  let chaturmas = null;
  for (const y of [year - 1, year]) {
    const ts = tithisBetween(y);
    const a = ts.find((t) => t.idx === 10 && t.amanta === 3 && !t.adhik);
    const b = ts.find((t) => t.idx === 10 && t.amanta === 7 && !t.adhik);
    if (a && b) {
      if (rules.blocks.includes('chaturmas')) blocked.push([a.start, b.end]);
      if (y === year) chaturmas = { from: observe(a, 'sunrise', city).date, to: observe(b, 'sunrise', city).date };
    }
  }
  // Adhik (Purushottam / Mal) maas
  if (rules.blocks.includes('adhik')) for (const t of tithis) if (t.adhik) blocked.push([t.start, t.end]);
  // Pitru Paksha: Bhadrapada Purnima to Ashwin Amavasya (the dark half of amanta Bhadrapada)
  let pitru = null;
  if (rules.blocks.includes('pitru')) {
    const ps = tithis.filter((t) => t.amanta === 5 && !t.adhik && t.idx >= 14);
    if (ps.length) {
      blocked.push([ps[0].start, ps[ps.length - 1].end]);
      pitru = { from: observe(ps[0], 'sunrise', city).date, to: observe(ps[ps.length - 1], 'sunrise', city).date };
    }
  }
  // Kharmas: Sun in Dhanu (8) or Meena (11)
  const sk = [...sankrantis(year - 1), ...sankrantis(year)];
  const kharmas = [];
  for (let i = 0; i < sk.length; i++) {
    if (sk[i].sign === 8 || sk[i].sign === 11) {
      const span = [sk[i].jd, sk[i + 1] ? sk[i + 1].jd : jd1 + 40];
      if (rules.blocks.includes('kharmas')) blocked.push(span);
      if (span[1] > jd0 + 2 && span[0] < jd1 - 2) kharmas.push({ sign: sk[i].sign, from: span[0], to: sk[i + 1] ? span[1] : null });
    }
  }
  // Guru and Shukra asta
  const asta = { venus: combustSpans('venus', jd0 - 1, jd1 + 1), jupiter: combustSpans('jupiter', jd0 - 1, jd1 + 1) };
  if (rules.blocks.includes('asta')) blocked.push(...asta.venus, ...asta.jupiter);

  good = subtract(good, blocked);

  // Split at each sunrise and group by Hindu day at the city; drop slivers under 45 minutes.
  const rise = (dt) => jdOfDate(dt) + sunTimes(dt, city.lat, city.lon).sunrise / 1440;
  const days = new Map();
  for (const [a0, b0, nak, tithi] of good) {
    let date = istDate(a0);
    if (a0 < rise(date)) date = addDays(date, -1);
    let a = a0;
    while (a < b0) {
      const next = addDays(date, 1);
      const b = Math.min(b0, rise(next));
      if (b - a >= MIN_WINDOW && date.y === year && (!rules.weekdays || rules.weekdays.includes(weekday(date)))) {
        const k = `${date.m}-${date.d}`;
        if (!days.has(k)) days.set(k, { date, windows: [] });
        days.get(k).windows.push({ start: a, end: b, nakshatra: NAKSHATRAS[nak.idx].name, tithi: tithiName(tithi.idx), month: MONTHS[tithi.amanta] });
      }
      a = b;
      date = next;
    }
  }
  // Abujh (self-auspicious) days on which weddings are held without a separate muhurat
  const ts = tithisBetween(year);
  const abujh = ABUJH.map((x) => {
    const t = ts.find((q) => q.idx === x.i && q.amanta === x.m && !q.adhik);
    return t ? { ...x, date: observe(t, 'sunrise', city).date } : null;
  }).filter((x) => x && x.date.y === year);

  const out = {
    chaturmas, kharmas, abujh, pitru,
    days: [...days.values()].sort((x, y) => (x.date.m - y.date.m) || (x.date.d - y.date.d)),
    asta: {
      venus: asta.venus.filter(([a, b]) => b > jd0 + 2 && a < jd1 - 2),
      jupiter: asta.jupiter.filter(([a, b]) => b > jd0 + 2 && a < jd1 - 2),
    },
  };
  cache.set(key, out);
  return out;
}
