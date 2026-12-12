// Festival dates by the classical observance rules: the tithi must prevail at a set part of the day
// (sunrise, midday, afternoon, pradosh, moonrise or midnight) at the chosen place.
import { addDays, sunTimes } from './panchang.js';
import { ascendant, ayanamsa, moonLongitude } from './jyotish.js';
import { istParts, jdAtIst, lunarMonthAt, sankrantis, tithiAt } from './dailyPanchang.js';

const L = (en, hi) => ({ en, hi });
const IST = 5.5;

// Every tithi that starts in [jd0, jd1): { idx, start, end, amanta, adhik }
const tithiCache = new Map();
export function tithisBetween(year) {
  if (tithiCache.has(year)) return tithiCache.get(year);
  const jd0 = Date.UTC(year, 0, 1) / 86400000 + 2440587.5 - IST / 24 - 3;
  const jd1 = Date.UTC(year + 1, 0, 1) / 86400000 + 2440587.5 - IST / 24 + 3;
  const out = [];
  let jd = jd0;
  let first = true;
  while (jd < jd1) {
    const { idx, end } = tithiAt(jd);
    if (!first) {
      const { amanta, adhik } = lunarMonthAt((jd + end) / 2);
      out.push({ idx, start: jd, end, amanta, adhik });
    }
    first = false;
    jd = end + 1e-6;
  }
  tithiCache.set(year, out);
  return out;
}

// Moment (minutes after IST midnight of `date`) that a rule looks at.
export function ruleWindow(rule, date, city) {
  const { sunrise, sunset } = sunTimes(date, city.lat, city.lon);
  const next = sunTimes(addDays(date, 1), city.lat, city.lon).sunrise + 1440;
  const day = sunset - sunrise;
  const night = next - sunset;
  switch (rule) {
    case 'sunrise': return { at: sunrise, from: sunrise, to: sunrise + day / 5 };
    case 'madhyahna': return { at: sunrise + day / 2, from: sunrise + (2 * day) / 5, to: sunrise + (3 * day) / 5 };
    case 'aparahna': return { at: sunrise + 0.7 * day, from: sunrise + (3 * day) / 5, to: sunrise + (4 * day) / 5 };
    case 'pradosh': return { at: sunset + 48, from: sunset, to: sunset + 144 };
    case 'moonrise': { const mr = moonrise(date, city, sunset - 120) ?? sunset + 150; return { at: mr, from: mr, to: mr + 1 }; }
    case 'nishita': return { at: sunset + night / 2, from: sunset + night / 2 - 24, to: sunset + night / 2 + 24 };
    default: throw new Error(rule);
  }
}

// The civil day on which a tithi is observed under a rule: for sunrise, the day whose sunrise falls in the
// tithi; otherwise the day whose window overlaps the tithi most (earlier day on a tie).
export function observe(t, rule, city) {
  const s = istParts(t.start).date;
  let best = null;
  for (let k = -1; k <= 2; k += 1) {
    const d = addDays(s, k);
    const w = ruleWindow(rule, d, city);
    if (rule === 'sunrise') {
      const jd = jdAtIst(d, w.at);
      if (jd >= t.start && jd < t.end) return { date: d, window: w };
      continue;
    }
    const a = Math.max(jdAtIst(d, w.from), t.start);
    const b = Math.min(jdAtIst(d, w.to), t.end);
    const overlap = b - a;
    if (overlap > 1e-6 && (!best || overlap > best.overlap + 1e-6)) best = { date: d, window: w, overlap };
  }
  if (best) return best;
  // kshaya tithi (no sunrise inside it): kept on the day it begins
  return { date: s, window: ruleWindow(rule, s, city) };
}


// amanta month (0 = Chaitra), tithi index (0–14 Shukla Pratipada…Purnima, 15–29 Krishna Pratipada…Amavasya)
export const FESTIVALS = [
  { id: 'makar-sankranti', name: L('Makar Sankranti', 'मकर संक्रांति'), solar: 9 },
  { id: 'basant-panchami', name: L('Basant Panchami', 'बसंत पंचमी'), m: 10, i: 4, rule: 'sunrise' },
  { id: 'maha-shivratri', name: L('Maha Shivratri', 'महाशिवरात्रि'), m: 10, i: 28, rule: 'nishita' },
  { id: 'holika-dahan', name: L('Holika Dahan', 'होलिका दहन'), m: 11, i: 14, rule: 'pradosh' },
  { id: 'holi', name: L('Holi (Dhulandi)', 'होली (धुलंडी)'), after: 'holika-dahan' },
  { id: 'chaitra-navratri', name: L('Chaitra Navratri begins', 'चैत्र नवरात्रि आरंभ'), m: 0, i: 0, rule: 'sunrise' },
  { id: 'ram-navami', name: L('Ram Navami', 'राम नवमी'), m: 0, i: 8, rule: 'madhyahna' },
  { id: 'hanuman-jayanti', name: L('Hanuman Jayanti', 'हनुमान जयंती'), m: 0, i: 14, rule: 'sunrise' },
  { id: 'guru-purnima', name: L('Guru Purnima', 'गुरु पूर्णिमा'), m: 3, i: 14, rule: 'sunrise' },
  { id: 'hariyali-teej', name: L('Hariyali Teej', 'हरियाली तीज'), m: 4, i: 2, rule: 'sunrise' },
  { id: 'nag-panchami', name: L('Nag Panchami', 'नाग पंचमी'), m: 4, i: 4, rule: 'sunrise' },
  { id: 'raksha-bandhan', name: L('Raksha Bandhan', 'रक्षा बंधन'), m: 4, i: 14, rule: 'sunrise' },
  { id: 'janmashtami', name: L('Krishna Janmashtami', 'कृष्ण जन्माष्टमी'), m: 4, i: 22, rule: 'nishita' },
  { id: 'ganesh-chaturthi', name: L('Ganesh Chaturthi', 'गणेश चतुर्थी'), m: 5, i: 3, rule: 'madhyahna' },
  { id: 'anant-chaturdashi', name: L('Anant Chaturdashi', 'अनंत चतुर्दशी'), m: 5, i: 13, rule: 'sunrise' },
  { id: 'sharad-navratri', name: L('Sharad Navratri begins', 'शारदीय नवरात्रि आरंभ'), m: 6, i: 0, rule: 'sunrise' },
  { id: 'durga-ashtami', name: L('Durga Ashtami', 'दुर्गा अष्टमी'), m: 6, i: 7, rule: 'sunrise' },
  { id: 'dussehra', name: L('Dussehra (Vijayadashami)', 'दशहरा (विजयादशमी)'), m: 6, i: 9, rule: 'aparahna' },
  { id: 'sharad-purnima', name: L('Sharad Purnima', 'शरद पूर्णिमा'), m: 6, i: 14, rule: 'pradosh' },
  { id: 'karva-chauth', name: L('Karva Chauth', 'करवा चौथ'), m: 6, i: 18, rule: 'moonrise' },
  { id: 'dhanteras', name: L('Dhanteras', 'धनतेरस'), m: 6, i: 27, rule: 'pradosh' },
  { id: 'narak-chaturdashi', name: L('Narak Chaturdashi (abhyang snan)', 'नरक चतुर्दशी (अभ्यंग स्नान)'), m: 6, i: 28, rule: 'sunrise' },
  { id: 'diwali', name: L('Diwali (Lakshmi Puja)', 'दीपावली (लक्ष्मी पूजा)'), m: 6, i: 29, rule: 'pradosh' },
  { id: 'govardhan-puja', name: L('Govardhan Puja', 'गोवर्धन पूजा'), m: 7, i: 0, rule: 'sunrise' },
  { id: 'bhai-dooj', name: L('Bhai Dooj', 'भाई दूज'), m: 7, i: 1, rule: 'aparahna' },
  { id: 'chhath-puja', name: L('Chhath Puja', 'छठ पूजा'), m: 7, i: 5, rule: 'sunrise' },
  { id: 'dev-uthani-ekadashi', name: L('Dev Uthani Ekadashi', 'देवउठनी एकादशी'), m: 7, i: 10, rule: 'sunrise' },
];

export const RULE_LABEL = {
  sunrise: L('tithi at sunrise (udaya tithi)', 'सूर्योदय की तिथि (उदया तिथि)'),
  madhyahna: L('tithi at midday (madhyahna)', 'मध्याह्न की तिथि'),
  aparahna: L('tithi in the afternoon (aparahna)', 'अपराह्न की तिथि'),
  pradosh: L('tithi at dusk (pradosh kaal)', 'प्रदोष काल की तिथि'),
  moonrise: L('tithi at moonrise', 'चंद्रोदय की तिथि'),
  nishita: L('tithi at midnight (nishita kaal)', 'निशीथ काल की तिथि'),
};

// All festival dates of a year at a place.
const yearCache = new Map();
export function festivalDates(year, city) {
  const key = `${year}-${city.id}`;
  if (yearCache.has(key)) return yearCache.get(key);
  const out = {};
  for (const f of FESTIVALS) {
    if (f.solar !== undefined) {
      const s = sankrantis(year).find((x) => x.sign === f.solar);
      const p = istParts(s.jd);
      const { sunset } = sunTimes(p.date, city.lat, city.lon);
      // ingress after sunset → punya kaal and the festival on the next day
      out[f.id] = { ...f, date: p.minutes > sunset ? addDays(p.date, 1) : p.date, ingress: s.jd };
      continue;
    }
    if (f.after) {
      const prev = out[f.after];
      out[f.id] = { ...f, date: addDays(prev.date, 1) };
      continue;
    }
    const cands = tithisBetween(year).filter((t) => t.amanta === f.m && t.idx === f.i && !t.adhik);
    const hit = cands.map((t) => ({ t, o: observe(t, f.rule, city) })).find(({ o }) => o.date.y === year);
    if (!hit) continue;
    out[f.id] = { ...f, date: hit.o.date, window: hit.o.window, tithi: hit.t };
  }
  yearCache.set(key, out);
  return out;
}

// Extra timings some festivals need, as JD (UT) or minutes on the festival day.

// Bhadra (Vishti karana) falls in the first half of Purnima.
export const bhadraEnd = (t) => (t.start + t.end) / 2;

// Fixed (sthir) Vrishabha lagna during the evening — the classic Lakshmi Puja window.
export function vrishabhaWindow(date, city) {
  const { sunset } = sunTimes(date, city.lat, city.lon);
  let from = null;
  let to = null;
  for (let m = sunset - 60; m <= sunset + 360; m += 1) {
    const jd = jdAtIst(date, m);
    const sign = Math.floor((((ascendant(jd, city.lat, city.lon) - ayanamsa(jd)) % 360) + 360) % 360 / 30);
    if (sign === 1 && from === null) from = m;
    if (sign !== 1 && from !== null) { to = m; break; }
  }
  return from === null ? null : { from, to };
}

// Udaya date of each of the nine Navratri tithis (Pratipada…Navami) of an amanta month.
export function navratriDays(year, month, city) {
  return Array.from({ length: 9 }, (_, i) => {
    const t = tithisBetween(year).find((x) => x.amanta === month && x.idx === i && !x.adhik && istParts(x.start).date.y === year);
    return t ? { i, t, date: observe(t, 'sunrise', city).date } : null;
  }).filter(Boolean);
}

// ---- Moonrise (Meeus ch. 47 latitude terms + ch. 15 rising) ----
const rad = (x) => (x * Math.PI) / 180;
const LAT_TERMS = [
  [0, 0, 0, 1, 5128122], [0, 0, 1, 1, 280602], [0, 0, 1, -1, 277693], [2, 0, 0, -1, 173237], [2, 0, -1, 1, 55413],
  [2, 0, -1, -1, 46271], [2, 0, 0, 1, 32573], [0, 0, 2, 1, 17198], [2, 0, 1, -1, 9266], [0, 0, 2, -1, 8822],
  [2, -1, 0, -1, 8216], [2, 0, -2, -1, 4324], [2, 0, 1, 1, 4200], [2, 1, 0, -1, -3359], [2, -1, -1, 1, 2463],
  [2, -1, 0, 1, 2211], [2, -1, -1, -1, 2065], [0, 1, -1, -1, -1870], [4, 0, -1, -1, 1828], [0, 1, 0, 1, -1794],
  [0, 0, 0, 3, -1749], [0, 1, -1, 1, -1565], [1, 0, 0, 1, -1491], [0, 1, 1, 1, -1475], [0, 1, 1, -1, -1410],
  [0, 1, 0, -1, -1344], [1, 0, 0, -1, -1335], [0, 0, 3, 1, 1107], [4, 0, 0, -1, 1021], [4, 0, -1, 1, 833],
];
function moonLatitude(jde) {
  const T = (jde - 2451545) / 36525;
  const Lp = 218.3164477 + 481267.88123421 * T;
  const D = 297.8501921 + 445267.1114034 * T;
  const M = 357.5291092 + 35999.0502909 * T;
  const Mp = 134.9633964 + 477198.8675055 * T;
  const F = 93.272095 + 483202.0175233 * T;
  const E = 1 - 0.002516 * T;
  let b = 0;
  for (const [d, m, mp, f, c] of LAT_TERMS) b += c * (m === 0 ? 1 : Math.abs(m) === 1 ? E : E * E) * Math.sin(rad(d * D + m * M + mp * Mp + f * F));
  const A1 = 119.75 + 131.849 * T;
  const A3 = 313.45 + 481266.484 * T;
  b += -2235 * Math.sin(rad(Lp)) + 382 * Math.sin(rad(A3)) + 175 * Math.sin(rad(A1 - F)) + 175 * Math.sin(rad(A1 + F)) + 127 * Math.sin(rad(Lp - Mp)) - 115 * Math.sin(rad(Lp + Mp));
  return b / 1e6;
}
function moonAltitude(jd, lat, lon) {
  const jde = jd + 69 / 86400;
  const T = (jde - 2451545) / 36525;
  const lam = rad(moonLongitude(jde));
  const bet = rad(moonLatitude(jde));
  const eps = rad(23.4392911 - 0.0130042 * T);
  const ra = Math.atan2(Math.sin(lam) * Math.cos(eps) - Math.tan(bet) * Math.sin(eps), Math.cos(lam));
  const dec = Math.asin(Math.sin(bet) * Math.cos(eps) + Math.cos(bet) * Math.sin(eps) * Math.sin(lam));
  const gmst = 280.46061837 + 360.98564736629 * (jd - 2451545);
  const H = rad(gmst + lon) - ra;
  return (Math.asin(Math.sin(rad(lat)) * Math.sin(dec) + Math.cos(rad(lat)) * Math.cos(dec) * Math.cos(H)) * 180) / Math.PI;
}
// Minutes after IST midnight of `date` when the Moon rises, searching from `fromMin` for 14 hours.
export function moonrise(date, city, fromMin = 0) {
  const h0 = 0.125; // 0.7275 × parallax − refraction, upper limb
  const f = (m) => moonAltitude(jdAtIst(date, m), city.lat, city.lon) - h0;
  let prev = f(fromMin);
  for (let m = fromMin + 5; m <= fromMin + 840; m += 5) {
    const cur = f(m);
    if (prev < 0 && cur >= 0) {
      let lo = m - 5;
      let hi = m;
      for (let k = 0; k < 20; k++) { const mid = (lo + hi) / 2; if (f(mid) < 0) lo = mid; else hi = mid; }
      return hi;
    }
    prev = cur;
  }
  return null;
}
