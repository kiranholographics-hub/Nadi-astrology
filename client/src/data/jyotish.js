// Moon sign (rashi), nakshatra, pada, lagna and the Vimshottari dasha at birth.
// Moon: Meeus, Astronomical Algorithms ch. 47 (main periodic terms, ~0.01°). Sun: Meeus ch. 25 (low precision).
// Sidereal positions use the Lahiri (Chitrapaksha) ayanamsa. Pure functions; run in the browser and on the server.

const rad = (d) => (d * Math.PI) / 180;
const deg = (r) => (r * 180) / Math.PI;
const norm = (x) => ((x % 360) + 360) % 360;

// Julian Day (UT) from a local date/time and the place's UTC offset in hours.
export function julianDay(y, m, d, hour, minute, utcOffset) {
  const ms = Date.UTC(y, m - 1, d, hour, minute) - utcOffset * 3600000;
  return ms / 86400000 + 2440587.5;
}

// ΔT (TT − UT) in seconds, rough polynomial fits (Espenak & Meeus) — a few seconds is plenty here.
export function deltaT(jd) {
  const y = 2000 + (jd - 2451545) / 365.25;
  if (y < 1900) return 0;
  if (y < 1920) { const t = y - 1900; return -2.79 + 1.494119 * t - 0.0598939 * t * t + 0.0061966 * t ** 3 - 0.000197 * t ** 4; }
  if (y < 1941) { const t = y - 1920; return 21.2 + 0.84493 * t - 0.0761 * t * t + 0.0020936 * t ** 3; }
  if (y < 1961) { const t = y - 1950; return 29.07 + 0.407 * t - (t * t) / 233 + (t ** 3) / 2547; }
  if (y < 1986) { const t = y - 1975; return 45.45 + 1.067 * t - (t * t) / 260 - (t ** 3) / 718; }
  if (y < 2005) { const t = y - 2000; return 63.86 + 0.3345 * t - 0.060374 * t * t + 0.0017275 * t ** 3 + 0.000651814 * t ** 4; }
  if (y < 2050) { const t = y - 2000; return 62.92 + 0.32217 * t + 0.005589 * t * t; }
  return 93;
}

// [D, M, M', F, coefficient × 1e-6 degrees] — Meeus table 47.A, longitude terms.
const MOON_TERMS = [
  [0, 0, 1, 0, 6288774], [2, 0, -1, 0, 1274027], [2, 0, 0, 0, 658314], [0, 0, 2, 0, 213618], [0, 1, 0, 0, -185116],
  [0, 0, 0, 2, -114332], [2, 0, -2, 0, 58793], [2, -1, -1, 0, 57066], [2, 0, 1, 0, 53322], [2, -1, 0, 0, 45758],
  [0, 1, -1, 0, -40923], [1, 0, 0, 0, -34720], [0, 1, 1, 0, -30383], [2, 0, 0, -2, 15327], [0, 0, 1, 2, -12528],
  [0, 0, 1, -2, 10980], [4, 0, -1, 0, 10675], [0, 0, 3, 0, 10034], [4, 0, -2, 0, 8548], [2, 1, -1, 0, -7888],
  [2, 1, 0, 0, -6766], [1, 0, -1, 0, -5163], [1, 1, 0, 0, 4987], [2, -1, 1, 0, 4036], [2, 0, 2, 0, 3994],
  [4, 0, 0, 0, 3861], [2, 0, -3, 0, 3665], [0, 1, -2, 0, -2689], [2, 0, -1, 2, -2602], [2, -1, -2, 0, 2390],
  [1, 0, 1, 0, -2348], [2, -2, 0, 0, 2236], [0, 1, 2, 0, -2120], [0, 2, 0, 0, -2069], [2, -2, -1, 0, 2048],
  [2, 0, 1, -2, -1773], [2, 0, 0, 2, -1595], [4, -1, -1, 0, 1215], [0, 0, 2, 2, -1110], [3, 0, -1, 0, -892],
  [2, 1, 1, 0, -810], [4, -1, -2, 0, 759], [0, 2, -1, 0, -713], [2, 2, -1, 0, -700], [2, 1, -2, 0, 691],
  [2, -1, 0, -2, 596], [4, 0, 1, 0, 549], [0, 0, 4, 0, 537], [4, -1, 0, 0, 520], [1, 0, -2, 0, -487],
  [2, 1, 0, -2, -399], [0, 0, 2, -2, -381], [1, 1, 1, 0, 351], [3, 0, -2, 0, -340], [4, 0, -3, 0, 330],
  [2, -1, 2, 0, 327], [0, 2, 1, 0, -323], [1, 1, -1, 0, 299], [2, 0, 3, 0, 294],
];

// Geocentric apparent tropical longitudes (degrees) at a Julian Day in TT.
export function moonLongitude(jde) {
  const T = (jde - 2451545) / 36525;
  const Lp = 218.3164477 + 481267.88123421 * T - 0.0015786 * T * T + T ** 3 / 538841 - T ** 4 / 65194000;
  const D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T * T + T ** 3 / 545868 - T ** 4 / 113065000;
  const M = 357.5291092 + 35999.0502909 * T - 0.0001536 * T * T + T ** 3 / 24490000;
  const Mp = 134.9633964 + 477198.8675055 * T + 0.0087414 * T * T + T ** 3 / 69699 - T ** 4 / 14712000;
  const F = 93.272095 + 483202.0175233 * T - 0.0036539 * T * T - T ** 3 / 3526000 + T ** 4 / 863310000;
  const E = 1 - 0.002516 * T - 0.0000074 * T * T;
  let sum = 0;
  for (const [d, m, mp, f, c] of MOON_TERMS) {
    const e = m === 0 ? 1 : Math.abs(m) === 1 ? E : E * E;
    sum += c * e * Math.sin(rad(d * D + m * M + mp * Mp + f * F));
  }
  const A1 = 119.75 + 131.849 * T;
  const A2 = 53.09 + 479264.29 * T;
  sum += 3958 * Math.sin(rad(A1)) + 1962 * Math.sin(rad(Lp - F)) + 318 * Math.sin(rad(A2));
  return norm(Lp + sum / 1e6 + nutation(T));
}

export function sunLongitude(jde) {
  const T = (jde - 2451545) / 36525;
  const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
  const M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
  const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(rad(M)) + (0.019993 - 0.000101 * T) * Math.sin(rad(2 * M)) + 0.000289 * Math.sin(rad(3 * M));
  const omega = 125.04 - 1934.136 * T;
  return norm(L0 + C - 0.00569 - 0.00478 * Math.sin(rad(omega)));
}

// Nutation in longitude, degrees (Meeus ch. 22, low precision).
function nutation(T) {
  const omega = 125.04452 - 1934.136261 * T;
  const L = 280.4665 + 36000.7698 * T;
  const Lp = 218.3165 + 481267.8813 * T;
  return (-17.2 * Math.sin(rad(omega)) - 1.32 * Math.sin(rad(2 * L)) - 0.23 * Math.sin(rad(2 * Lp)) + 0.21 * Math.sin(rad(2 * omega))) / 3600;
}

// Lahiri ayanamsa, degrees: 23°15′00.658″ on 21 March 1956 (the Indian Calendar Reform Committee's
// definition), carried to other dates with the general precession in longitude.
const precession = (T) => (5029.0966 * T + 1.11113 * T * T) / 3600;
const T1956 = (2435553.5 - 2451545) / 36525;
export function ayanamsa(jde) {
  const T = (jde - 2451545) / 36525;
  return 23.250183 + precession(T) - precession(T1956);
}

// Tropical ascendant (degrees) for a Julian Day (UT), latitude and east longitude.
export function ascendant(jd, lat, lon) {
  const T = (jd - 2451545) / 36525;
  const gmst = norm(280.46061837 + 360.98564736629 * (jd - 2451545) + 0.000387933 * T * T - T ** 3 / 38710000);
  const ramc = rad(norm(gmst + lon));
  const eps = rad(23.4392911 - 0.0130042 * T);
  const asc = deg(Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(rad(lat)) * Math.sin(eps))));
  return norm(asc);
}

const L = (en, hi) => ({ en, hi });
export const RASHIS = [
  { name: L('Aries (Mesha)', 'मेष'), lord: L('Mars', 'मंगल') }, { name: L('Taurus (Vrishabha)', 'वृषभ'), lord: L('Venus', 'शुक्र') },
  { name: L('Gemini (Mithuna)', 'मिथुन'), lord: L('Mercury', 'बुध') }, { name: L('Cancer (Karka)', 'कर्क'), lord: L('Moon', 'चंद्र') },
  { name: L('Leo (Simha)', 'सिंह'), lord: L('Sun', 'सूर्य') }, { name: L('Virgo (Kanya)', 'कन्या'), lord: L('Mercury', 'बुध') },
  { name: L('Libra (Tula)', 'तुला'), lord: L('Venus', 'शुक्र') }, { name: L('Scorpio (Vrishchika)', 'वृश्चिक'), lord: L('Mars', 'मंगल') },
  { name: L('Sagittarius (Dhanu)', 'धनु'), lord: L('Jupiter', 'गुरु') }, { name: L('Capricorn (Makara)', 'मकर'), lord: L('Saturn', 'शनि') },
  { name: L('Aquarius (Kumbha)', 'कुंभ'), lord: L('Saturn', 'शनि') }, { name: L('Pisces (Meena)', 'मीन'), lord: L('Jupiter', 'गुरु') },
];

// Vimshottari lords in order, with their dasha length in years.
export const DASHA = [
  [L('Ketu', 'केतु'), 7], [L('Venus', 'शुक्र'), 20], [L('Sun', 'सूर्य'), 6], [L('Moon', 'चंद्र'), 10], [L('Mars', 'मंगल'), 7],
  [L('Rahu', 'राहु'), 18], [L('Jupiter', 'गुरु'), 16], [L('Saturn', 'शनि'), 19], [L('Mercury', 'बुध'), 17],
];

// 27 nakshatras with the traditional first syllables for a name (one per pada).
export const NAKSHATRAS = [
  ['Ashwini', 'अश्विनी', 'Chu, Che, Cho, La', 'चु, चे, चो, ला'], ['Bharani', 'भरणी', 'Li, Lu, Le, Lo', 'ली, लू, ले, लो'],
  ['Krittika', 'कृत्तिका', 'A, I, U, E', 'अ, ई, उ, ए'], ['Rohini', 'रोहिणी', 'O, Va, Vi, Vu', 'ओ, वा, वी, वू'],
  ['Mrigashira', 'मृगशिरा', 'Ve, Vo, Ka, Ki', 'वे, वो, का, की'], ['Ardra', 'आर्द्रा', 'Ku, Gha, Na, Chha', 'कु, घ, ङ, छ'],
  ['Punarvasu', 'पुनर्वसु', 'Ke, Ko, Ha, Hi', 'के, को, हा, ही'], ['Pushya', 'पुष्य', 'Hu, He, Ho, Da', 'हु, हे, हो, डा'],
  ['Ashlesha', 'आश्लेषा', 'Di, Du, De, Do', 'डी, डू, डे, डो'], ['Magha', 'मघा', 'Ma, Mi, Mu, Me', 'मा, मी, मू, मे'],
  ['Purva Phalguni', 'पूर्वा फाल्गुनी', 'Mo, Ta, Ti, Tu', 'मो, टा, टी, टू'], ['Uttara Phalguni', 'उत्तरा फाल्गुनी', 'Te, To, Pa, Pi', 'टे, टो, पा, पी'],
  ['Hasta', 'हस्त', 'Pu, Sha, Na, Tha', 'पू, ष, ण, ठ'], ['Chitra', 'चित्रा', 'Pe, Po, Ra, Ri', 'पे, पो, रा, री'],
  ['Swati', 'स्वाति', 'Ru, Re, Ro, Ta', 'रू, रे, रो, ता'], ['Vishakha', 'विशाखा', 'Ti, Tu, Te, To', 'ती, तू, ते, तो'],
  ['Anuradha', 'अनुराधा', 'Na, Ni, Nu, Ne', 'ना, नी, नू, ने'], ['Jyeshtha', 'ज्येष्ठा', 'No, Ya, Yi, Yu', 'नो, या, यी, यू'],
  ['Mula', 'मूल', 'Ye, Yo, Bha, Bhi', 'ये, यो, भा, भी'], ['Purva Ashadha', 'पूर्वाषाढ़ा', 'Bhu, Dha, Pha, Dha', 'भू, धा, फा, ढा'],
  ['Uttara Ashadha', 'उत्तराषाढ़ा', 'Bhe, Bho, Ja, Ji', 'भे, भो, जा, जी'], ['Shravana', 'श्रवण', 'Khi, Khu, Khe, Kho', 'खी, खू, खे, खो'],
  ['Dhanishta', 'धनिष्ठा', 'Ga, Gi, Gu, Ge', 'गा, गी, गु, गे'], ['Shatabhisha', 'शतभिषा', 'Go, Sa, Si, Su', 'गो, सा, सी, सू'],
  ['Purva Bhadrapada', 'पूर्वा भाद्रपद', 'Se, So, Da, Di', 'से, सो, दा, दी'], ['Uttara Bhadrapada', 'उत्तरा भाद्रपद', 'Du, Tha, Jha, Na', 'दू, थ, झ, ञ'],
  ['Revati', 'रेवती', 'De, Do, Cha, Chi', 'दे, दो, चा, ची'],
].map(([en, hi, sylEn, sylHi], i) => ({ name: L(en, hi), syllables: L(sylEn, sylHi), lord: DASHA[i % 9][0] }));

const NAK = 360 / 27;

// Everything for one birth. date: {y,m,d}, time: {h,min}, place: {lat, lon, utcOffset}.
export function birthChart(date, time, place) {
  const jd = julianDay(date.y, date.m, date.d, time.h, time.min, place.utcOffset);
  const jde = jd + deltaT(jd) / 86400;
  const ay = ayanamsa(jde);
  const moon = norm(moonLongitude(jde) - ay);
  const sun = norm(sunLongitude(jde) - ay);
  const lagna = norm(ascendant(jd, place.lat, place.lon) - ay);
  const nak = Math.floor(moon / NAK);
  const into = (moon - nak * NAK) / NAK; // 0–1 through the nakshatra
  const pada = Math.floor(into * 4) + 1;
  const [lord, years] = DASHA[nak % 9];
  const balanceYears = (1 - into) * years;
  // Dasha sequence from birth
  const birthMs = (jd - 2440587.5) * 86400000;
  const yearMs = 365.25 * 86400000;
  const seq = [];
  let end = birthMs + balanceYears * yearMs;
  seq.push({ lord, start: birthMs, end });
  for (let i = 1; i < 9; i++) {
    const [l, yrs] = DASHA[(nak + i) % 9];
    seq.push({ lord: l, start: end, end: end + yrs * yearMs });
    end += yrs * yearMs;
  }
  return {
    moon, sun, lagna, ayanamsa: ay,
    rashi: Math.floor(moon / 30), sunRashi: Math.floor(sun / 30), lagnaRashi: Math.floor(lagna / 30),
    nakshatra: nak, pada, syllable: NAKSHATRAS[nak].syllables, // full list; the pada picks one
    dashaLord: lord, balanceYears, dashas: seq,
    nearBoundary: Math.min(moon % NAK, NAK - (moon % NAK)) < 0.25 || Math.min(moon % 30, 30 - (moon % 30)) < 0.25,
  };
}

// 123.45° → "3°27′ in Leo" style pieces
export const dms = (x) => {
  const within = x % 30;
  const d = Math.floor(within);
  const m = Math.floor((within - d) * 60);
  return `${d}°${String(m).padStart(2, '0')}′`;
};
