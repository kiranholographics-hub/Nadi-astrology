// Full birth chart (janam kundli): nine grahas, houses, navamsa and Vimshottari dasha.
import { DASHA, NAKSHATRAS, birthChart, julianDay } from './jyotish.js';
import { planetLongitude, rahuLongitude } from './planets.js';

const L = (en, hi) => ({ en, hi });
const norm = (x) => ((x % 360) + 360) % 360;
const NAK = 360 / 27;

export const GRAHAS = [
  { id: 'sun', name: L('Sun', 'सूर्य'), short: L('Su', 'सू') },
  { id: 'moon', name: L('Moon', 'चंद्र'), short: L('Mo', 'चं') },
  { id: 'mars', name: L('Mars', 'मंगल'), short: L('Ma', 'मं') },
  { id: 'mercury', name: L('Mercury', 'बुध'), short: L('Me', 'बु') },
  { id: 'jupiter', name: L('Jupiter', 'गुरु'), short: L('Ju', 'गु') },
  { id: 'venus', name: L('Venus', 'शुक्र'), short: L('Ve', 'शु') },
  { id: 'saturn', name: L('Saturn', 'शनि'), short: L('Sa', 'श') },
  { id: 'rahu', name: L('Rahu', 'राहु'), short: L('Ra', 'रा') },
  { id: 'ketu', name: L('Ketu', 'केतु'), short: L('Ke', 'के') },
];

const EXALT = { sun: 0, moon: 1, mars: 9, mercury: 5, jupiter: 3, venus: 11, saturn: 6 };
const OWN = { sun: [4], moon: [3], mars: [0, 7], mercury: [2, 5], jupiter: [8, 11], venus: [1, 6], saturn: [9, 10] };
export const DIGNITY = {
  exalted: L('Exalted', 'उच्च'),
  debilitated: L('Debilitated', 'नीच'),
  own: L('Own sign', 'स्वराशि'),
};
const dignity = (id, sign) => {
  if (!(id in EXALT)) return null;
  if (EXALT[id] === sign) return 'exalted';
  if ((EXALT[id] + 6) % 12 === sign) return 'debilitated';
  if (OWN[id].includes(sign)) return 'own';
  return null;
};

export const navamsaSign = (lon) => Math.floor((norm(lon) * 9) / 30) % 12;
export const houseOf = (sign, lagnaSign) => ((sign - lagnaSign + 12) % 12) + 1;

const YEAR_MS = 365.25 * 86400000;
// Antardashas of one mahadasha (index into DASHA), given its full start time.
export function antardashas(mdIndex, fullStart) {
  const mdYears = DASHA[mdIndex][1];
  const out = [];
  let t = fullStart;
  for (let k = 0; k < 9; k += 1) {
    const [lord, yrs] = DASHA[(mdIndex + k) % 9];
    const len = ((mdYears * yrs) / 120) * YEAR_MS;
    out.push({ lord, start: t, end: t + len });
    t += len;
  }
  return out;
}

export function kundli(date, time, place) {
  const base = birthChart(date, time, place);
  const jd = julianDay(date.y, date.m, date.d, time.h, time.min, place.utcOffset);
  const lonOf = (id, j) => {
    if (id === 'rahu') return rahuLongitude(j);
    if (id === 'ketu') return norm(rahuLongitude(j) + 180);
    return planetLongitude(id, j);
  };
  const lagnaSign = base.lagnaRashi;
  const planets = GRAHAS.map((g) => {
    const lon = g.id === 'sun' ? base.sun : g.id === 'moon' ? base.moon : lonOf(g.id, jd);
    // Retrograde: longitude decreasing over a day (Rahu and Ketu always move backwards).
    let retro = g.id === 'rahu' || g.id === 'ketu';
    if (['mars', 'mercury', 'jupiter', 'venus', 'saturn'].includes(g.id)) {
      const d = norm(lonOf(g.id, jd + 0.5) - lonOf(g.id, jd - 0.5) + 180) - 180;
      retro = d < 0;
    }
    const sign = Math.floor(lon / 30);
    const nak = Math.floor(lon / NAK);
    return {
      ...g, lon, sign, retro,
      deg: lon - sign * 30,
      nak, pada: Math.floor(((lon - nak * NAK) / NAK) * 4) + 1,
      house: houseOf(sign, lagnaSign),
      nav: navamsaSign(lon),
      dignity: dignity(g.id, sign),
    };
  });
  // Combustion (asta): within the classical orbs of the Sun
  const sun = base.sun;
  const ORB = { moon: 12, mars: 17, mercury: 14, jupiter: 11, venus: 10, saturn: 15 };
  planets.forEach((p) => {
    if (ORB[p.id]) {
      const sep = Math.abs(norm(p.lon - sun + 180) - 180);
      const orb = p.retro && (p.id === 'mercury' || p.id === 'venus') ? ORB[p.id] - 2 : ORB[p.id];
      p.combust = sep < orb;
    }
  });

  // Dashas: the first mahadasha's full (theoretical) start lies before birth
  const mdStartIdx = base.nakshatra % 9;
  const mahadashas = base.dashas.map((d, k) => {
    const idx = (mdStartIdx + k) % 9;
    const fullStart = k === 0 ? d.end - DASHA[idx][1] * YEAR_MS : d.start;
    return { ...d, idx, fullStart, antar: antardashas(idx, fullStart).filter((a) => a.end > d.start).map((a) => ({ ...a, start: Math.max(a.start, d.start) })) };
  });

  return {
    ...base, jd, planets, lagnaSign,
    lagnaDeg: base.lagna - lagnaSign * 30,
    lagnaNav: navamsaSign(base.lagna),
    mahadashas,
    nakshatraName: NAKSHATRAS[base.nakshatra].name,
  };
}
