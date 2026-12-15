const rad = (d) => d * Math.PI / 180;
const deg = (r) => r * 180 / Math.PI;
const norm = (x) => (x % 360 + 360) % 360;
function julianDay(y, m, d, hour, minute, utcOffset) {
  const ms = Date.UTC(y, m - 1, d, hour, minute) - utcOffset * 36e5;
  return ms / 864e5 + 24405875e-1;
}
function deltaT(jd) {
  const y = 2e3 + (jd - 2451545) / 365.25;
  if (y < 1900) return 0;
  if (y < 1920) {
    const t = y - 1900;
    return -2.79 + 1.494119 * t - 0.0598939 * t * t + 61966e-7 * t ** 3 - 197e-6 * t ** 4;
  }
  if (y < 1941) {
    const t = y - 1920;
    return 21.2 + 0.84493 * t - 0.0761 * t * t + 20936e-7 * t ** 3;
  }
  if (y < 1961) {
    const t = y - 1950;
    return 29.07 + 0.407 * t - t * t / 233 + t ** 3 / 2547;
  }
  if (y < 1986) {
    const t = y - 1975;
    return 45.45 + 1.067 * t - t * t / 260 - t ** 3 / 718;
  }
  if (y < 2005) {
    const t = y - 2e3;
    return 63.86 + 0.3345 * t - 0.060374 * t * t + 17275e-7 * t ** 3 + 651814e-9 * t ** 4;
  }
  if (y < 2050) {
    const t = y - 2e3;
    return 62.92 + 0.32217 * t + 5589e-6 * t * t;
  }
  return 93;
}
const MOON_TERMS = [
  [0, 0, 1, 0, 6288774],
  [2, 0, -1, 0, 1274027],
  [2, 0, 0, 0, 658314],
  [0, 0, 2, 0, 213618],
  [0, 1, 0, 0, -185116],
  [0, 0, 0, 2, -114332],
  [2, 0, -2, 0, 58793],
  [2, -1, -1, 0, 57066],
  [2, 0, 1, 0, 53322],
  [2, -1, 0, 0, 45758],
  [0, 1, -1, 0, -40923],
  [1, 0, 0, 0, -34720],
  [0, 1, 1, 0, -30383],
  [2, 0, 0, -2, 15327],
  [0, 0, 1, 2, -12528],
  [0, 0, 1, -2, 10980],
  [4, 0, -1, 0, 10675],
  [0, 0, 3, 0, 10034],
  [4, 0, -2, 0, 8548],
  [2, 1, -1, 0, -7888],
  [2, 1, 0, 0, -6766],
  [1, 0, -1, 0, -5163],
  [1, 1, 0, 0, 4987],
  [2, -1, 1, 0, 4036],
  [2, 0, 2, 0, 3994],
  [4, 0, 0, 0, 3861],
  [2, 0, -3, 0, 3665],
  [0, 1, -2, 0, -2689],
  [2, 0, -1, 2, -2602],
  [2, -1, -2, 0, 2390],
  [1, 0, 1, 0, -2348],
  [2, -2, 0, 0, 2236],
  [0, 1, 2, 0, -2120],
  [0, 2, 0, 0, -2069],
  [2, -2, -1, 0, 2048],
  [2, 0, 1, -2, -1773],
  [2, 0, 0, 2, -1595],
  [4, -1, -1, 0, 1215],
  [0, 0, 2, 2, -1110],
  [3, 0, -1, 0, -892],
  [2, 1, 1, 0, -810],
  [4, -1, -2, 0, 759],
  [0, 2, -1, 0, -713],
  [2, 2, -1, 0, -700],
  [2, 1, -2, 0, 691],
  [2, -1, 0, -2, 596],
  [4, 0, 1, 0, 549],
  [0, 0, 4, 0, 537],
  [4, -1, 0, 0, 520],
  [1, 0, -2, 0, -487],
  [2, 1, 0, -2, -399],
  [0, 0, 2, -2, -381],
  [1, 1, 1, 0, 351],
  [3, 0, -2, 0, -340],
  [4, 0, -3, 0, 330],
  [2, -1, 2, 0, 327],
  [0, 2, 1, 0, -323],
  [1, 1, -1, 0, 299],
  [2, 0, 3, 0, 294]
];
function moonLongitude(jde) {
  const T = (jde - 2451545) / 36525;
  const Lp = 218.3164477 + 481267.88123421 * T - 15786e-7 * T * T + T ** 3 / 538841 - T ** 4 / 65194e3;
  const D = 297.8501921 + 445267.1114034 * T - 18819e-7 * T * T + T ** 3 / 545868 - T ** 4 / 113065e3;
  const M = 357.5291092 + 35999.0502909 * T - 1536e-7 * T * T + T ** 3 / 2449e4;
  const Mp = 134.9633964 + 477198.8675055 * T + 87414e-7 * T * T + T ** 3 / 69699 - T ** 4 / 14712e3;
  const F = 93.272095 + 483202.0175233 * T - 36539e-7 * T * T - T ** 3 / 3526e3 + T ** 4 / 86331e4;
  const E = 1 - 2516e-6 * T - 74e-7 * T * T;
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
function sunLongitude(jde) {
  const T = (jde - 2451545) / 36525;
  const L0 = 280.46646 + 36000.76983 * T + 3032e-7 * T * T;
  const M = 357.52911 + 35999.05029 * T - 1537e-7 * T * T;
  const C = (1.914602 - 4817e-6 * T - 14e-6 * T * T) * Math.sin(rad(M)) + (0.019993 - 101e-6 * T) * Math.sin(rad(2 * M)) + 289e-6 * Math.sin(rad(3 * M));
  const omega = 125.04 - 1934.136 * T;
  return norm(L0 + C - 569e-5 - 478e-5 * Math.sin(rad(omega)));
}
function nutation(T) {
  const omega = 125.04452 - 1934.136261 * T;
  const L2 = 280.4665 + 36000.7698 * T;
  const Lp = 218.3165 + 481267.8813 * T;
  return (-17.2 * Math.sin(rad(omega)) - 1.32 * Math.sin(rad(2 * L2)) - 0.23 * Math.sin(rad(2 * Lp)) + 0.21 * Math.sin(rad(2 * omega))) / 3600;
}
const precession = (T) => (5029.0966 * T + 1.11113 * T * T) / 3600;
const T1956 = (24355535e-1 - 2451545) / 36525;
function ayanamsa(jde) {
  const T = (jde - 2451545) / 36525;
  return 23.250183 + precession(T) - precession(T1956);
}
function ascendant(jd, lat, lon) {
  const T = (jd - 2451545) / 36525;
  const gmst = norm(280.46061837 + 360.98564736629 * (jd - 2451545) + 387933e-9 * T * T - T ** 3 / 3871e4);
  const ramc = rad(norm(gmst + lon));
  const eps = rad(23.4392911 - 0.0130042 * T);
  const asc = deg(Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(rad(lat)) * Math.sin(eps))));
  return norm(asc);
}
const L = (en, hi) => ({ en, hi });
const RASHIS = [
  { name: L("Aries (Mesha)", "मेष"), lord: L("Mars", "मंगल") },
  { name: L("Taurus (Vrishabha)", "वृषभ"), lord: L("Venus", "शुक्र") },
  { name: L("Gemini (Mithuna)", "मिथुन"), lord: L("Mercury", "बुध") },
  { name: L("Cancer (Karka)", "कर्क"), lord: L("Moon", "चंद्र") },
  { name: L("Leo (Simha)", "सिंह"), lord: L("Sun", "सूर्य") },
  { name: L("Virgo (Kanya)", "कन्या"), lord: L("Mercury", "बुध") },
  { name: L("Libra (Tula)", "तुला"), lord: L("Venus", "शुक्र") },
  { name: L("Scorpio (Vrishchika)", "वृश्चिक"), lord: L("Mars", "मंगल") },
  { name: L("Sagittarius (Dhanu)", "धनु"), lord: L("Jupiter", "गुरु") },
  { name: L("Capricorn (Makara)", "मकर"), lord: L("Saturn", "शनि") },
  { name: L("Aquarius (Kumbha)", "कुंभ"), lord: L("Saturn", "शनि") },
  { name: L("Pisces (Meena)", "मीन"), lord: L("Jupiter", "गुरु") }
];
const DASHA = [
  [L("Ketu", "केतु"), 7],
  [L("Venus", "शुक्र"), 20],
  [L("Sun", "सूर्य"), 6],
  [L("Moon", "चंद्र"), 10],
  [L("Mars", "मंगल"), 7],
  [L("Rahu", "राहु"), 18],
  [L("Jupiter", "गुरु"), 16],
  [L("Saturn", "शनि"), 19],
  [L("Mercury", "बुध"), 17]
];
const NAKSHATRAS = [
  ["Ashwini", "अश्विनी", "Chu, Che, Cho, La", "चु, चे, चो, ला"],
  ["Bharani", "भरणी", "Li, Lu, Le, Lo", "ली, लू, ले, लो"],
  ["Krittika", "कृत्तिका", "A, I, U, E", "अ, ई, उ, ए"],
  ["Rohini", "रोहिणी", "O, Va, Vi, Vu", "ओ, वा, वी, वू"],
  ["Mrigashira", "मृगशिरा", "Ve, Vo, Ka, Ki", "वे, वो, का, की"],
  ["Ardra", "आर्द्रा", "Ku, Gha, Na, Chha", "कु, घ, ङ, छ"],
  ["Punarvasu", "पुनर्वसु", "Ke, Ko, Ha, Hi", "के, को, हा, ही"],
  ["Pushya", "पुष्य", "Hu, He, Ho, Da", "हु, हे, हो, डा"],
  ["Ashlesha", "आश्लेषा", "Di, Du, De, Do", "डी, डू, डे, डो"],
  ["Magha", "मघा", "Ma, Mi, Mu, Me", "मा, मी, मू, मे"],
  ["Purva Phalguni", "पूर्वा फाल्गुनी", "Mo, Ta, Ti, Tu", "मो, टा, टी, टू"],
  ["Uttara Phalguni", "उत्तरा फाल्गुनी", "Te, To, Pa, Pi", "टे, टो, पा, पी"],
  ["Hasta", "हस्त", "Pu, Sha, Na, Tha", "पू, ष, ण, ठ"],
  ["Chitra", "चित्रा", "Pe, Po, Ra, Ri", "पे, पो, रा, री"],
  ["Swati", "स्वाति", "Ru, Re, Ro, Ta", "रू, रे, रो, ता"],
  ["Vishakha", "विशाखा", "Ti, Tu, Te, To", "ती, तू, ते, तो"],
  ["Anuradha", "अनुराधा", "Na, Ni, Nu, Ne", "ना, नी, नू, ने"],
  ["Jyeshtha", "ज्येष्ठा", "No, Ya, Yi, Yu", "नो, या, यी, यू"],
  ["Mula", "मूल", "Ye, Yo, Bha, Bhi", "ये, यो, भा, भी"],
  ["Purva Ashadha", "पूर्वाषाढ़ा", "Bhu, Dha, Pha, Dha", "भू, धा, फा, ढा"],
  ["Uttara Ashadha", "उत्तराषाढ़ा", "Bhe, Bho, Ja, Ji", "भे, भो, जा, जी"],
  ["Shravana", "श्रवण", "Khi, Khu, Khe, Kho", "खी, खू, खे, खो"],
  ["Dhanishta", "धनिष्ठा", "Ga, Gi, Gu, Ge", "गा, गी, गु, गे"],
  ["Shatabhisha", "शतभिषा", "Go, Sa, Si, Su", "गो, सा, सी, सू"],
  ["Purva Bhadrapada", "पूर्वा भाद्रपद", "Se, So, Da, Di", "से, सो, दा, दी"],
  ["Uttara Bhadrapada", "उत्तरा भाद्रपद", "Du, Tha, Jha, Na", "दू, थ, झ, ञ"],
  ["Revati", "रेवती", "De, Do, Cha, Chi", "दे, दो, चा, ची"]
].map(([en, hi, sylEn, sylHi], i) => ({ name: L(en, hi), syllables: L(sylEn, sylHi), lord: DASHA[i % 9][0] }));
const NAK = 360 / 27;
function birthChart(date, time, place) {
  const jd = julianDay(date.y, date.m, date.d, time.h, time.min, place.utcOffset);
  const jde = jd + deltaT(jd) / 86400;
  const ay = ayanamsa(jde);
  const moon = norm(moonLongitude(jde) - ay);
  const sun = norm(sunLongitude(jde) - ay);
  const lagna = norm(ascendant(jd, place.lat, place.lon) - ay);
  const nak = Math.floor(moon / NAK);
  const into = (moon - nak * NAK) / NAK;
  const pada = Math.floor(into * 4) + 1;
  const [lord, years] = DASHA[nak % 9];
  const balanceYears = (1 - into) * years;
  const birthMs = (jd - 24405875e-1) * 864e5;
  const yearMs = 365.25 * 864e5;
  const seq = [];
  let end = birthMs + balanceYears * yearMs;
  seq.push({ lord, start: birthMs, end });
  for (let i = 1; i < 9; i++) {
    const [l, yrs] = DASHA[(nak + i) % 9];
    seq.push({ lord: l, start: end, end: end + yrs * yearMs });
    end += yrs * yearMs;
  }
  return {
    moon,
    sun,
    lagna,
    ayanamsa: ay,
    rashi: Math.floor(moon / 30),
    sunRashi: Math.floor(sun / 30),
    lagnaRashi: Math.floor(lagna / 30),
    nakshatra: nak,
    pada,
    syllable: NAKSHATRAS[nak].syllables,
    // full list; the pada picks one
    dashaLord: lord,
    balanceYears,
    dashas: seq,
    nearBoundary: Math.min(moon % NAK, NAK - moon % NAK) < 0.25 || Math.min(moon % 30, 30 - moon % 30) < 0.25
  };
}
const dms = (x) => {
  const within = x % 30;
  const d = Math.floor(within);
  const m = Math.floor((within - d) * 60);
  return `${d}°${String(m).padStart(2, "0")}′`;
};
export {
  DASHA as D,
  NAKSHATRAS as N,
  RASHIS as R,
  deltaT as a,
  birthChart as b,
  ayanamsa as c,
  dms as d,
  ascendant as e,
  julianDay as j,
  moonLongitude as m,
  sunLongitude as s
};
