// Geocentric sidereal longitudes of Mercury, Venus, Mars, Jupiter and Saturn from the JPL
// "Approximate Positions of the Planets" Keplerian elements (Table 1, valid 1800–2050,
// usable a little beyond). Accuracy is a fraction of a degree — enough for sign
// ingress dates to within a few days, not for exact degrees.
import { ayanamsa, deltaT } from './jyotish.js';

const rad = (x) => (x * Math.PI) / 180;
const norm = (x) => ((x % 360) + 360) % 360;

// a, e, I, L, long.peri, long.node — value and rate per Julian century
const EL = {
  earth: [[1.00000261, 0.00000562], [0.01671123, -0.00004392], [-0.00001531, -0.01294668], [100.46457166, 35999.37244981], [102.93768193, 0.32327364], [0, 0]],
  mercury: [[0.38709927, 0.00000037], [0.20563593, 0.00001906], [7.00497902, -0.00594749], [252.2503235, 149472.67411175], [77.45779628, 0.16047689], [48.33076593, -0.12534081]],
  venus: [[0.72333566, 0.0000039], [0.00677672, -0.00004107], [3.39467605, -0.0007889], [181.9790995, 58517.81538729], [131.60246718, 0.00268329], [76.67984255, -0.27769418]],
  mars: [[1.52371034, 0.00001847], [0.0933941, 0.00007882], [1.84969142, -0.00813131], [-4.55343205, 19140.30268499], [-23.94362959, 0.44441088], [49.55953891, -0.29257343]],
  jupiter: [[5.202887, -0.00011607], [0.04838624, -0.00013253], [1.30439695, -0.00183714], [34.39644051, 3034.74612775], [14.72847983, 0.21252668], [100.47390909, 0.20469106]],
  saturn: [[9.53667594, -0.0012506], [0.05386179, -0.00050991], [2.48599187, 0.00193609], [49.95424423, 1222.49362201], [92.59887831, -0.41897216], [113.66242448, -0.28867794]],
};

function helio(body, T) {
  const [a, e, I, Lm, wbar, node] = EL[body].map(([v, r]) => v + r * T);
  const M = rad(norm(Lm - wbar));
  const w = rad(wbar - node);
  const O = rad(node);
  const i = rad(I);
  let E = M + e * Math.sin(M);
  for (let k = 0; k < 8; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const xp = a * (Math.cos(E) - e);
  const yp = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const cw = Math.cos(w); const sw = Math.sin(w); const cO = Math.cos(O); const sO = Math.sin(O); const ci = Math.cos(i); const si = Math.sin(i);
  return [
    (cw * cO - sw * sO * ci) * xp + (-sw * cO - cw * sO * ci) * yp,
    (cw * sO + sw * cO * ci) * xp + (-sw * sO + cw * cO * ci) * yp,
    sw * si * xp + cw * si * yp,
  ];
}

// Sidereal (Lahiri) geocentric longitude of a planet at Julian Day (UT)
export function planetLongitude(body, jd) {
  const jde = jd + deltaT(jd) / 86400;
  const T = (jde - 2451545) / 36525;
  const p = helio(body, T);
  const g = helio('earth', T);
  const lonJ2000 = (Math.atan2(p[1] - g[1], p[0] - g[0]) * 180) / Math.PI;
  const precession = (5029.0966 * T + 1.11113 * T * T) / 3600;
  return norm(lonJ2000 + precession - ayanamsa(jde));
}

export const planetSign = (body, jd) => Math.floor((body === 'rahu' ? rahuLongitude(jd) : planetLongitude(body, jd)) / 30);

// Sign changes of a planet between two JDs: [{ jd, from, to }]. Retrograde
// back-and-forth entries are included. Steps of `step` days, then bisection.
export function ingresses(body, jd0, jd1, step = 2) {
  const out = [];
  let prev = planetSign(body, jd0);
  for (let jd = jd0 + step; jd <= jd1; jd += step) {
    const s = planetSign(body, jd);
    if (s !== prev) {
      let lo = jd - step;
      let hi = jd;
      for (let k = 0; k < 20; k++) {
        const mid = (lo + hi) / 2;
        if (planetSign(body, mid) === prev) lo = mid; else hi = mid;
      }
      out.push({ jd: hi, from: prev, to: s });
      prev = s;
    }
  }
  return out;
}

// Calendar date in IST from JD
export function jdToIstDate(jd) {
  const ms = (jd - 2440587.5) * 86400000 + 5.5 * 3600000;
  const d = new Date(ms);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() };
}
export const jdFromDate = (y, m, d) => Date.UTC(y, m - 1, d) / 86400000 + 2440587.5;

// Rahu (mean lunar node), sidereal. Ketu is always opposite.
export function rahuLongitude(jd) {
  const jde = jd + deltaT(jd) / 86400;
  const T = (jde - 2451545) / 36525;
  const node = 125.0445479 - 1934.1362891 * T + 0.0020754 * T * T;
  return norm(node - ayanamsa(jde));
}

// Retrograde (vakri) and direct (margi) stations between two JDs: [{ jd, retro }]. The planet
// model is approximate, so a station date can be a few days out; treat it as "about".
export function stations(body, jd0, jd1) {
  const speed = (jd) => {
    let d = planetLongitude(body, jd + 0.5) - planetLongitude(body, jd - 0.5);
    if (d > 180) d -= 360;
    if (d < -180) d += 360;
    return d;
  };
  const out = [];
  let prev = speed(jd0);
  for (let jd = jd0 + 1; jd <= jd1; jd += 1) {
    const s = speed(jd);
    if ((s < 0) !== (prev < 0)) out.push({ jd, retro: s < 0 });
    prev = s;
  }
  return out;
}
