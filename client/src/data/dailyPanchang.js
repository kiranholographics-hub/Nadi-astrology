// Daily panchang: tithi, nakshatra, yoga and karana with their end times, paksha, lunar month
// (purnimanta and amanta), Vikram / Shaka samvat. Built on the Moon / Sun positions in jyotish.js.
// Times are minutes after midnight IST of the given civil date (can exceed 1440 for the next day).

import { NAKSHATRAS, ayanamsa, deltaT, moonLongitude, sunLongitude } from './jyotish.js';
import { addDays, sunTimes } from './panchang.js';

const L = (en, hi) => ({ en, hi });
const norm = (x) => ((x % 360) + 360) % 360;
const IST = 5.5;

export const TITHIS = [
  L('Pratipada', 'प्रतिपदा'), L('Dwitiya', 'द्वितीया'), L('Tritiya', 'तृतीया'), L('Chaturthi', 'चतुर्थी'), L('Panchami', 'पंचमी'),
  L('Shashthi', 'षष्ठी'), L('Saptami', 'सप्तमी'), L('Ashtami', 'अष्टमी'), L('Navami', 'नवमी'), L('Dashami', 'दशमी'),
  L('Ekadashi', 'एकादशी'), L('Dwadashi', 'द्वादशी'), L('Trayodashi', 'त्रयोदशी'), L('Chaturdashi', 'चतुर्दशी'),
];
export const tithiName = (i) => (i === 14 ? L('Purnima', 'पूर्णिमा') : i === 29 ? L('Amavasya', 'अमावस्या') : TITHIS[i % 15]);

export const YOGAS = [
  ['Vishkambha', 'विष्कुम्भ'], ['Priti', 'प्रीति'], ['Ayushman', 'आयुष्मान'], ['Saubhagya', 'सौभाग्य'], ['Shobhana', 'शोभन'],
  ['Atiganda', 'अतिगण्ड'], ['Sukarma', 'सुकर्मा'], ['Dhriti', 'धृति'], ['Shula', 'शूल'], ['Ganda', 'गण्ड'], ['Vriddhi', 'वृद्धि'],
  ['Dhruva', 'ध्रुव'], ['Vyaghata', 'व्याघात'], ['Harshana', 'हर्षण'], ['Vajra', 'वज्र'], ['Siddhi', 'सिद्धि'], ['Vyatipata', 'व्यतीपात'],
  ['Variyan', 'वरीयान'], ['Parigha', 'परिघ'], ['Shiva', 'शिव'], ['Siddha', 'सिद्ध'], ['Sadhya', 'साध्य'], ['Shubha', 'शुभ'],
  ['Shukla', 'शुक्ल'], ['Brahma', 'ब्रह्म'], ['Indra', 'इन्द्र'], ['Vaidhriti', 'वैधृति'],
].map(([en, hi]) => L(en, hi));

const MOVABLE = [L('Bava', 'बव'), L('Balava', 'बालव'), L('Kaulava', 'कौलव'), L('Taitila', 'तैतिल'), L('Gara', 'गर'), L('Vanija', 'वणिज'), L('Vishti (Bhadra)', 'विष्टि (भद्रा)')];
export function karanaName(i) {
  if (i === 0) return L('Kimstughna', 'किंस्तुघ्न');
  if (i === 57) return L('Shakuni', 'शकुनि');
  if (i === 58) return L('Chatushpada', 'चतुष्पद');
  if (i === 59) return L('Naga', 'नाग');
  return MOVABLE[(i - 1) % 7];
}

export const MONTHS = [
  L('Chaitra', 'चैत्र'), L('Vaishakha', 'वैशाख'), L('Jyeshtha', 'ज्येष्ठ'), L('Ashadha', 'आषाढ़'), L('Shravana', 'श्रावण'), L('Bhadrapada', 'भाद्रपद'),
  L('Ashwin', 'आश्विन'), L('Kartika', 'कार्तिक'), L('Margashirsha', 'मार्गशीर्ष'), L('Pausha', 'पौष'), L('Magha', 'माघ'), L('Phalguna', 'फाल्गुन'),
];

// Positions at a Julian Day (UT).
function pos(jd) {
  const jde = jd + deltaT(jd) / 86400;
  const ay = ayanamsa(jde);
  const moon = moonLongitude(jde);
  const sun = sunLongitude(jde);
  return { elong: norm(moon - sun), moonSid: norm(moon - ay), sunSid: norm(sun - ay), sumSid: norm(moon + sun - 2 * ay) };
}

const LIMBS = {
  tithi: { key: 'elong', span: 12 },
  karana: { key: 'elong', span: 6 },
  nakshatra: { key: 'moonSid', span: 360 / 27 },
  yoga: { key: 'sumSid', span: 360 / 27 },
};

// Index of the limb at jd and the JD when it ends (bisection; every limb moves forward only).
function limb(name, jd) {
  const { key, span } = LIMBS[name];
  const v0 = pos(jd)[key];
  const idx = Math.floor(v0 / span);
  const need = (idx + 1) * span - v0;
  let lo = jd;
  let hi = jd + 1.6;
  for (let k = 0; k < 40; k++) {
    const mid = (lo + hi) / 2;
    if (norm(pos(mid)[key] - v0) < need) lo = mid;
    else hi = mid;
  }
  return { idx, end: hi };
}

// Time of the new moon (elongation 0) nearest the guess.
function newMoonNear(jd) {
  let t = jd;
  for (let k = 0; k < 6; k++) {
    let e = pos(t).elong;
    if (e > 180) e -= 360;
    t -= e / 12.190749;
  }
  return t;
}

const jdOf = (date, minutes) => Date.UTC(date.y, date.m - 1, date.d) / 86400000 + 2440587.5 + (minutes - IST * 60) / 1440;
const minutesOf = (date, jd) => (jd - jdOf(date, 0)) * 1440;

// Panchang for a civil date at a place: the limbs running at sunrise, each with its end and, when it ends
// before the next sunrise, the one that follows.
export function dailyPanchang(date, city) {
  const { sunrise, sunset } = sunTimes(date, city.lat, city.lon);
  const nextSunrise = sunTimes(addDays(date, 1), city.lat, city.lon).sunrise + 1440;
  const jdRise = jdOf(date, sunrise);
  const jdNext = jdOf(date, nextSunrise);
  const chain = (name, label) => {
    const out = [];
    let jd = jdRise;
    for (let k = 0; k < 4 && jd < jdNext; k++) {
      const { idx, end } = limb(name, jd);
      out.push({ idx, name: label(idx), end: minutesOf(date, end) });
      jd = end + 1e-6;
    }
    return out;
  };
  const tithi = chain('tithi', tithiName);
  const nakshatra = chain('nakshatra', (i) => NAKSHATRAS[i].name);
  const yoga = chain('yoga', (i) => YOGAS[i]);
  const karana = chain('karana', karanaName);

  // Lunar month: named after the sidereal sign the Sun is in at the new moon that begins it (amanta).
  const e = pos(jdRise).elong;
  const prevNM = newMoonNear(jdRise - e / 12.19);
  const nextNM = newMoonNear(jdRise + (360 - e) / 12.19);
  const s1 = Math.floor(pos(prevNM).sunSid / 30);
  const s2 = Math.floor(pos(nextNM).sunSid / 30);
  const amanta = (s1 + 1) % 12;
  const adhik = s1 === s2; // no sankranti in this lunar month
  const shukla = tithi[0].idx < 15;
  const purnimanta = shukla || adhik ? amanta : (amanta + 1) % 12;
  // Vikram Samvat changes at Chaitra Shukla Pratipada (start of amanta Chaitra).
  const vikram = date.y + (date.m <= 4 && amanta >= 9 ? 56 : 57);

  return {
    sunrise, sunset, nextSunrise,
    tithi, nakshatra, yoga, karana,
    paksha: shukla ? L('Shukla Paksha', 'शुक्ल पक्ष') : L('Krishna Paksha', 'कृष्ण पक्ष'),
    amanta: MONTHS[amanta], purnimanta: MONTHS[purnimanta], adhik,
    vikram, shaka: vikram - 135,
    moonRashi: Math.floor(pos(jdRise).moonSid / 30), sunRashi: Math.floor(pos(jdRise).sunSid / 30),
    abhijit: { start: sunrise + ((sunset - sunrise) * 7) / 15, end: sunrise + ((sunset - sunrise) * 8) / 15 },
  };
}

// Upcoming Ekadashi, Purnima and Amavasya from a Julian Day (UT): when each tithi starts and ends.
export function upcomingTithis(startJd, days = 45) {
  const want = new Map([[10, 'ekadashi'], [14, 'purnima'], [25, 'ekadashi'], [29, 'amavasya']]);
  const out = [];
  let jd = startJd;
  let first = true;
  while (jd < startJd + days && out.length < 8) {
    const { idx, end } = limb('tithi', jd);
    if (want.has(idx)) out.push({ idx, kind: want.get(idx), start: first ? null : jd, end });
    first = false;
    jd = end + 1e-6;
  }
  return out.map((x) => ({ ...x, name: tithiName(x.idx), paksha: x.idx < 15 ? L('Shukla', 'शुक्ल') : L('Krishna', 'कृष्ण') }));
}

// JD (UT) → { date: {y,m,d}, minutes } in IST
export function istParts(jd) {
  const ms = (jd - 2440587.5) * 86400000 + IST * 3600000;
  const t = new Date(ms);
  return { date: { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }, minutes: t.getUTCHours() * 60 + t.getUTCMinutes() };
}

// Amanta month (0 = Chaitra) and Adhik flag for the lunar month containing jd.
export function lunarMonthAt(jd) {
  const e = pos(jd).elong;
  const prevNM = newMoonNear(jd - e / 12.19);
  const nextNM = newMoonNear(jd + (360 - e) / 12.19);
  const s1 = Math.floor(pos(prevNM).sunSid / 30);
  const s2 = Math.floor(pos(nextNM).sunSid / 30);
  return { amanta: (s1 + 1) % 12, adhik: s1 === s2 };
}

const EKADASHI_SHUKLA = [['Kamada', 'कामदा'], ['Mohini', 'मोहिनी'], ['Nirjala', 'निर्जला'], ['Devshayani', 'देवशयनी'], ['Shravana Putrada', 'श्रावण पुत्रदा'], ['Parivartini', 'परिवर्तिनी'], ['Papankusha', 'पापांकुशा'], ['Devutthana (Prabodhini)', 'देवउठनी (प्रबोधिनी)'], ['Mokshada', 'मोक्षदा'], ['Pausha Putrada', 'पौष पुत्रदा'], ['Jaya', 'जया'], ['Amalaki', 'आमलकी']];
const EKADASHI_KRISHNA = [['Varuthini', 'वरूथिनी'], ['Apara', 'अपरा'], ['Yogini', 'योगिनी'], ['Kamika', 'कामिका'], ['Aja', 'अजा'], ['Indira', 'इंदिरा'], ['Rama', 'रमा'], ['Utpanna', 'उत्पन्ना'], ['Saphala', 'सफला'], ['Shattila', 'षटतिला'], ['Vijaya', 'विजया'], ['Papmochani', 'पापमोचनी']];
// Only festivals kept on the day the tithi is current at sunrise (evening / night ones such as Holika Dahan
// or Sharad Purnima follow other rules and are left out).
const PURNIMA_FEST = { 0: L('Hanuman Jayanti', 'हनुमान जयंती'), 1: L('Buddha Purnima', 'बुद्ध पूर्णिमा'), 3: L('Guru Purnima', 'गुरु पूर्णिमा'), 4: L('Raksha Bandhan', 'रक्षा बंधन'), 7: L('Kartik Purnima snan', 'कार्तिक पूर्णिमा स्नान'), 10: L('Magh Purnima snan', 'माघ पूर्णिमा स्नान') };
// keyed by the purnimanta month of the Amavasya
const AMAVASYA_FEST = { 2: L('Shani Jayanti', 'शनि जयंती'), 4: L('Hariyali Amavasya', 'हरियाली अमावस्या'), 7: L('Diwali (Lakshmi Puja)', 'दीपावली (लक्ष्मी पूजा)'), 10: L('Mauni Amavasya', 'मौनी अमावस्या') };

// Every Ekadashi, Purnima and Amavasya whose tithi starts in `year`, with start / end (JD UT), the
// civil date whose sunrise (at `city`) falls inside the tithi, its name and the festival linked to it.
export function yearTithis(year, city, kinds = ['ekadashi', 'purnima', 'amavasya']) {
  const start = Date.UTC(year, 0, 1) / 86400000 + 2440587.5 - IST / 24;
  const stop = Date.UTC(year + 1, 0, 1) / 86400000 + 2440587.5 - IST / 24;
  const kindOf = (i) => (i === 10 || i === 25 ? 'ekadashi' : i === 14 ? 'purnima' : i === 29 ? 'amavasya' : null);
  const out = [];
  let jd = start;
  let first = true;
  while (jd < stop) {
    const { idx, end } = limb('tithi', jd);
    const kind = kindOf(idx);
    if (!first && kind && kinds.includes(kind)) {
      const mid = (jd + end) / 2;
      const { amanta, adhik } = lunarMonthAt(mid);
      const shukla = idx < 15;
      const purn = shukla || adhik ? amanta : (amanta + 1) % 12;
      // day of observance: the first civil day whose sunrise is inside the tithi, else the day it starts
      const s = istParts(jd).date;
      let day = null;
      for (let k = 0; k < 3 && !day; k++) {
        const dd = addDays(s, k);
        const rise = jdOf(dd, sunTimes(dd, city.lat, city.lon).sunrise);
        if (rise >= jd && rise < end) day = dd;
      }
      let name;
      let festival = null;
      if (kind === 'ekadashi') {
        const [en, hi] = adhik ? (shukla ? ['Padmini', 'पद्मिनी'] : ['Parama', 'परमा']) : (shukla ? EKADASHI_SHUKLA : EKADASHI_KRISHNA)[amanta];
        name = L(`${en} Ekadashi`, `${hi} एकादशी`);
      } else if (kind === 'purnima') {
        name = L(`${adhik ? 'Adhik ' : ''}${MONTHS[purn].en} Purnima`, `${adhik ? 'अधिक ' : ''}${MONTHS[purn].hi} पूर्णिमा`);
        if (!adhik) festival = PURNIMA_FEST[purn] || null;
      } else {
        name = L(`${adhik ? 'Adhik ' : ''}${MONTHS[purn].en} Amavasya`, `${adhik ? 'अधिक ' : ''}${MONTHS[purn].hi} अमावस्या`);
        if (!adhik) festival = AMAVASYA_FEST[purn] || null;
      }
      out.push({ kind, idx, start: jd, end, day: day || s, shukla, amanta, purnimanta: purn, adhik, name, festival, paksha: shukla ? L('Shukla', 'शुक्ल') : L('Krishna', 'कृष्ण') });
    }
    first = false;
    jd = end + 1e-6;
  }
  return out;
}

const SIGNS = [['Mesha', 'मेष'], ['Vrishabha', 'वृषभ'], ['Mithuna', 'मिथुन'], ['Karka', 'कर्क'], ['Simha', 'सिंह'], ['Kanya', 'कन्या'], ['Tula', 'तुला'], ['Vrishchika', 'वृश्चिक'], ['Dhanu', 'धनु'], ['Makara', 'मकर'], ['Kumbha', 'कुंभ'], ['Meena', 'मीन']];

// The twelve solar ingresses (sidereal) of a year: { sign, jd, name }.
export function sankrantis(year) {
  const start = Date.UTC(year, 0, 1) / 86400000 + 2440587.5 - IST / 24;
  const stop = Date.UTC(year + 1, 0, 1) / 86400000 + 2440587.5 - IST / 24;
  const out = [];
  let prev = Math.floor(pos(start).sunSid / 30);
  for (let jd = start + 1; jd <= stop; jd += 1) {
    const s = Math.floor(pos(jd).sunSid / 30);
    if (s !== prev) {
      let lo = jd - 1;
      let hi = jd;
      for (let k = 0; k < 40; k++) {
        const mid = (lo + hi) / 2;
        if (Math.floor(pos(mid).sunSid / 30) === prev) lo = mid;
        else hi = mid;
      }
      if (hi < stop) out.push({ sign: s, jd: hi, name: L(`${SIGNS[s][0]} Sankranti`, `${SIGNS[s][1]} संक्रांति`) });
      prev = s;
    }
  }
  return out;
}

const monthCache = new Map();
// Every day of a month at a place: the panchang at sunrise plus the named days that fall on it.
export function monthCalendar(year, month, city) {
  const key = `${year}-${month}-${city.id}`;
  if (monthCache.has(key)) return monthCache.get(key);
  const named = yearTithis(year, city).filter((x) => x.day.m === month && x.day.y === year);
  const sank = sankrantis(year).filter((x) => istParts(x.jd).date.m === month);
  const days = [];
  for (let d = 1; d <= new Date(Date.UTC(year, month, 0)).getUTCDate(); d++) {
    const date = { y: year, m: month, d };
    const p = dailyPanchang(date, city);
    days.push({
      date, sunrise: p.sunrise, sunset: p.sunset,
      tithi: p.tithi[0], nakshatra: p.nakshatra[0], yoga: p.yoga[0],
      paksha: p.paksha, purnimanta: p.purnimanta, amanta: p.amanta, adhik: p.adhik,
      events: named.filter((x) => x.day.d === d),
      sankranti: sank.filter((x) => istParts(x.jd).date.d === d),
    });
  }
  const res = { days, named, sankrantis: sank };
  monthCache.set(key, res);
  return res;
}

// Tithi running at jd (UT): { idx 0–29, end } — for festival rules.
export const tithiAt = (jd) => limb('tithi', jd);
export const jdAtIst = jdOf;
export const nakshatraAt = (jd) => limb('nakshatra', jd);
