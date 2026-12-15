import { b as useT, j as jsxRuntimeExports, u as useApp } from "../entry-server.js";
import { C as CITIES, M as MONTH_NAMES, W as WEEKDAYS, w as weekday, f as fmt, a as addDays, h as sunTimes } from "./panchang-BfKxhOL3.js";
import { i as istParts, n as nakshatraAt, s as sankrantis, M as MONTHS, t as tithiName } from "./dailyPanchang-ByHaxELo.js";
import { t as tithisBetween, o as observe } from "./festivals-g1cPxWGT.js";
import { N as NAKSHATRAS, s as sunLongitude, c as ayanamsa, a as deltaT } from "./jyotish-CNDIK36J.js";
import { a as planetLongitude } from "./planets-C2NIJiXD.js";
const cell = { padding: "9px 10px", verticalAlign: "top" };
const sameDay = (a, b) => a.y === b.y && a.m === b.m && a.d === b.d;
const uniq = (xs) => [...new Map(xs.map((x) => [x.en, x])).values()];
function spans(windows) {
  const out = [];
  for (const w of windows) {
    const last = out[out.length - 1];
    if (last && w.start - last.end < 1 / 1440) {
      last.end = w.end;
      last.nak.push(w.nakshatra);
      last.tithi.push(w.tithi);
    } else out.push({ start: w.start, end: w.end, nak: [w.nakshatra], tithi: [w.tithi] });
  }
  return out;
}
const byMonth = (days) => {
  const out = Array.from({ length: 12 }, () => []);
  for (const d of days) out[d.date.m - 1].push(d);
  return out;
};
function CitySelect({ city, setCity }) {
  const t = useT();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", style: { maxWidth: 280 }, children: [
    t("Timings for", "समय — शहर"),
    /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: "input", value: city.id, onChange: (e) => setCity(e.target.value), children: CITIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id, children: t(c.name, c.nameHi) }, c.id)) })
  ] });
}
function MuhuratList({ days, heading }) {
  const t = useT();
  const { lang } = useApp();
  const months = byMonth(days);
  const time = (jd, day) => {
    const p = istParts(jd);
    return `${fmt(p.minutes, lang)}${sameDay(p.date, day) ? "" : t(" (next day)", " (अगले दिन)")}`;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "18px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
        t("Muhurat days", "मुहूर्त के दिन"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("at a glance", "एक नज़र में") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 10 }, children: months.map((xs, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: xs.length ? `#m${i + 1}` : void 0, className: "card", style: { padding: "12px 14px", gap: 2, textDecoration: "none", opacity: xs.length ? 1 : 0.6 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", style: { letterSpacing: ".14em", fontSize: 11 }, children: MONTH_NAMES[lang][i] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 15 }, children: xs.length ? xs.map((d) => d.date.d).join(", ") : t("No muhurat", "कोई मुहूर्त नहीं") })
      ] }, i)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "wrap stack", style: { "--gap": "28px" }, children: months.map((xs, i) => xs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: `m${i + 1}`, className: "stack", style: { "--gap": "10px", scrollMarginTop: 90 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h3", children: [
        t(heading(i)),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "muted", style: { fontSize: 15 }, children: [
          "(",
          xs.length,
          ")"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: "clamp(13px,3.6vw,15px)" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Date", "तारीख") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Muhurat time", "मुहूर्त का समय") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Nakshatra · Tithi", "नक्षत्र · तिथि") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: xs.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { style: { ...cell, whiteSpace: "nowrap" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
              d.date.d,
              " ",
              MONTH_NAMES[lang][i]
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", style: { fontSize: 13 }, children: WEEKDAYS[weekday(d.date)][lang] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: spans(d.windows).map((s, k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            time(s.start, d.date),
            " – ",
            time(s.end, d.date)
          ] }, k)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", style: { ...cell, fontSize: 13 }, children: spans(d.windows).map((s, k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            uniq(s.nak).map((x) => t(x)).join(", "),
            " · ",
            uniq(s.tithi).map((x) => t(x)).join(", ")
          ] }, k)) })
        ] }, d.date.d)) })
      ] }) })
    ] }, i)) }) })
  ] });
}
const IST = 5.5;
const norm = (x) => (x % 360 + 360) % 360;
const VIVAH_NAKSHATRAS = [3, 4, 9, 11, 12, 14, 16, 18, 20, 25, 26];
const VIVAH_TITHIS = Array.from({ length: 28 }, (_, i) => i).filter((i) => i !== 0);
const COMBUST = { venus: 7, jupiter: 11 };
const MIN_WINDOW = 45 / 1440;
const jdOfDate = ({ y, m, d }) => Date.UTC(y, m - 1, d) / 864e5 + 24405875e-1 - IST / 24;
const istDate = (jd) => {
  const t = new Date((jd - 24405875e-1) * 864e5 + IST * 36e5);
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
};
const intervals = (items) => items.filter((x) => x.ok).map((x) => [x.start, x.end, x]);
function intersect(A, B) {
  const out = [];
  let i = 0;
  let j = 0;
  while (i < A.length && j < B.length) {
    const a = Math.max(A[i][0], B[j][0]);
    const b = Math.min(A[i][1], B[j][1]);
    if (b > a) out.push([a, b, A[i][2], B[j][2]]);
    if (A[i][1] < B[j][1]) i++;
    else j++;
  }
  return out;
}
function subtract(A, B) {
  const out = [];
  for (const [a0, b0, ...rest] of A) {
    let pieces = [[a0, b0]];
    for (const [c, d] of B) {
      pieces = pieces.flatMap(([a, b]) => d <= a || c >= b ? [[a, b]] : [[a, c], [d, b]].filter(([x, y]) => y - x > 1e-9));
    }
    for (const [a, b] of pieces) out.push([a, b, ...rest]);
  }
  return out;
}
const BHADRA_SECOND = [3, 10, 17, 24];
const BHADRA_FIRST = [7, 14, 21, 28];
function elongation(body, jd) {
  const jde = jd + deltaT(jd) / 86400;
  const sun = norm(sunLongitude(jde) - ayanamsa(jde));
  return Math.abs((planetLongitude(body, jd) - sun + 540) % 360 - 180);
}
function combustSpans(body, jd0, jd1) {
  const lim = COMBUST[body];
  const out = [];
  let start = null;
  for (let jd = jd0; jd <= jd1; jd += 0.5) {
    const c = elongation(body, jd) < lim;
    if (c && start === null) start = jd;
    if (!c && start !== null) {
      out.push([start, jd]);
      start = null;
    }
  }
  if (start !== null) out.push([start, jd1]);
  return out;
}
const L = (en, hi) => ({ en, hi });
const ABUJH = [
  { id: "basant-panchami", name: L("Basant Panchami", "बसंत पंचमी"), m: 10, i: 4 },
  { id: "phulera-dooj", name: L("Phulera Dooj", "फुलेरा दूज"), m: 11, i: 1 },
  { id: "akshaya-tritiya", name: L("Akshaya Tritiya (Akha Teej)", "अक्षय तृतीया (आखा तीज)"), m: 1, i: 2 },
  { id: "devuthani-ekadashi", name: L("Devuthani Ekadashi", "देवउठनी एकादशी"), m: 7, i: 10 }
];
const cache = /* @__PURE__ */ new Map();
const GRIHA_NAKSHATRAS = [3, 4, 11, 13, 16, 20, 25, 26];
const GRIHA_TITHIS = [1, 2, 4, 6, 9, 10, 11, 12, 16, 17, 19, 21, 24, 25, 26];
const GRIHA_WEEKDAYS = [1, 3, 4, 5, 6];
const VAHAN_NAKSHATRAS = [0, 3, 4, 6, 7, 11, 12, 13, 14, 16, 20, 21, 22, 23, 25, 26];
const VAHAN_TITHIS = [0, 1, 2, 4, 5, 6, 9, 10, 11, 12, 14, 15, 16, 17, 19, 20, 21, 24, 25, 26];
const VAHAN_WEEKDAYS = [0, 1, 3, 4, 5];
const MUNDAN_NAKSHATRAS = [0, 4, 6, 7, 12, 13, 14, 17, 21, 22, 23, 26];
const MUNDAN_TITHIS = [1, 2, 4, 6, 9, 10, 12, 16, 17, 19, 21, 24, 26];
const MUNDAN_WEEKDAYS = [1, 3, 4, 5];
const ANNAPRASHAN_NAKSHATRAS = [0, 3, 4, 6, 7, 11, 12, 13, 14, 16, 20, 21, 22, 23, 25, 26];
const ANNAPRASHAN_TITHIS = [1, 2, 4, 6, 9, 12, 14, 16, 17, 19, 21, 24, 27];
const ANNAPRASHAN_WEEKDAYS = [1, 3, 4, 5];
const ALL_BLOCKS = ["chaturmas", "adhik", "kharmas", "asta"];
const RULES = {
  vivah: { nakshatras: VIVAH_NAKSHATRAS, tithis: VIVAH_TITHIS, weekdays: null, blocks: ALL_BLOCKS },
  griha: { nakshatras: GRIHA_NAKSHATRAS, tithis: GRIHA_TITHIS, weekdays: GRIHA_WEEKDAYS, blocks: ALL_BLOCKS },
  // A vehicle can be bought in any month; only Adhik maas and Pitru Paksha are avoided.
  vahan: { nakshatras: VAHAN_NAKSHATRAS, tithis: VAHAN_TITHIS, weekdays: VAHAN_WEEKDAYS, blocks: ["adhik", "pitru"] },
  // As in the published lists, mundan is avoided in Chaturmas and Adhik maas but not in Kharmas.
  // Annaprashan follows the child's age (6th or 8th month for a boy, 5th or 7th for a girl), so only Adhik maas is avoided.
  annaprashan: { nakshatras: ANNAPRASHAN_NAKSHATRAS, tithis: ANNAPRASHAN_TITHIS, weekdays: ANNAPRASHAN_WEEKDAYS, blocks: ["adhik"] },
  mundan: { nakshatras: MUNDAN_NAKSHATRAS, tithis: MUNDAN_TITHIS, weekdays: MUNDAN_WEEKDAYS, blocks: ["chaturmas", "adhik"] }
};
const vivahMuhurats = (year, city) => muhurats("vivah", year, city);
const grihaPraveshMuhurats = (year, city) => muhurats("griha", year, city);
const vahanMuhurats = (year, city) => muhurats("vahan", year, city);
const mundanMuhurats = (year, city) => muhurats("mundan", year, city);
const annaprashanMuhurats = (year, city) => muhurats("annaprashan", year, city);
function muhurats(kind, year, city) {
  const rules = RULES[kind];
  const key = `${kind}|${year}|${city.id}`;
  if (cache.has(key)) return cache.get(key);
  const jd0 = jdOfDate({ y: year, m: 1, d: 1 }) - 2;
  const jd1 = jdOfDate({ y: year + 1, m: 1, d: 1 }) + 2;
  const tithis = [...tithisBetween(year - 1), ...tithisBetween(year)].filter((t) => t.end > jd0 && t.start < jd1);
  const naks = [];
  for (let jd = jd0; jd < jd1; ) {
    const { idx, end } = nakshatraAt(jd);
    naks.push({ idx, start: jd, end, ok: rules.nakshatras.includes(idx) });
    jd = end + 1e-6;
  }
  let good = intersect(
    intervals(naks),
    intervals(tithis.map((t) => ({ ...t, ok: rules.tithis.includes(t.idx) })))
  );
  const blocked = [];
  for (const t of tithis) {
    const mid = (t.start + t.end) / 2;
    if (BHADRA_SECOND.includes(t.idx)) blocked.push([mid, t.end]);
    if (BHADRA_FIRST.includes(t.idx)) blocked.push([t.start, mid]);
  }
  let chaturmas = null;
  for (const y of [year - 1, year]) {
    const ts2 = tithisBetween(y);
    const a = ts2.find((t) => t.idx === 10 && t.amanta === 3 && !t.adhik);
    const b = ts2.find((t) => t.idx === 10 && t.amanta === 7 && !t.adhik);
    if (a && b) {
      if (rules.blocks.includes("chaturmas")) blocked.push([a.start, b.end]);
      if (y === year) chaturmas = { from: observe(a, "sunrise", city).date, to: observe(b, "sunrise", city).date };
    }
  }
  if (rules.blocks.includes("adhik")) {
    for (const t of tithis) if (t.adhik) blocked.push([t.start, t.end]);
  }
  let pitru = null;
  if (rules.blocks.includes("pitru")) {
    const ps = tithis.filter((t) => t.amanta === 5 && !t.adhik && t.idx >= 14);
    if (ps.length) {
      blocked.push([ps[0].start, ps[ps.length - 1].end]);
      pitru = { from: observe(ps[0], "sunrise", city).date, to: observe(ps[ps.length - 1], "sunrise", city).date };
    }
  }
  const sk = [...sankrantis(year - 1), ...sankrantis(year)];
  const kharmas = [];
  for (let i = 0; i < sk.length; i++) {
    if (sk[i].sign === 8 || sk[i].sign === 11) {
      const span = [sk[i].jd, sk[i + 1] ? sk[i + 1].jd : jd1 + 40];
      if (rules.blocks.includes("kharmas")) blocked.push(span);
      if (span[1] > jd0 + 2 && span[0] < jd1 - 2) kharmas.push({ sign: sk[i].sign, from: span[0], to: sk[i + 1] ? span[1] : null });
    }
  }
  const asta = { venus: combustSpans("venus", jd0 - 1, jd1 + 1), jupiter: combustSpans("jupiter", jd0 - 1, jd1 + 1) };
  if (rules.blocks.includes("asta")) blocked.push(...asta.venus, ...asta.jupiter);
  good = subtract(good, blocked);
  const rise = (dt) => jdOfDate(dt) + sunTimes(dt, city.lat, city.lon).sunrise / 1440;
  const days = /* @__PURE__ */ new Map();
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
  const ts = tithisBetween(year);
  const abujh = ABUJH.map((x) => {
    const t = ts.find((q) => q.idx === x.i && q.amanta === x.m && !q.adhik);
    return t ? { ...x, date: observe(t, "sunrise", city).date } : null;
  }).filter((x) => x && x.date.y === year);
  const out = {
    chaturmas,
    kharmas,
    abujh,
    pitru,
    days: [...days.values()].sort((x, y) => x.date.m - y.date.m || x.date.d - y.date.d),
    asta: {
      venus: asta.venus.filter(([a, b]) => b > jd0 + 2 && a < jd1 - 2),
      jupiter: asta.jupiter.filter(([a, b]) => b > jd0 + 2 && a < jd1 - 2)
    }
  };
  cache.set(key, out);
  return out;
}
export {
  ANNAPRASHAN_NAKSHATRAS as A,
  CitySelect as C,
  GRIHA_NAKSHATRAS as G,
  MuhuratList as M,
  VIVAH_NAKSHATRAS as V,
  vahanMuhurats as a,
  byMonth as b,
  VAHAN_NAKSHATRAS as c,
  annaprashanMuhurats as d,
  MUNDAN_NAKSHATRAS as e,
  grihaPraveshMuhurats as g,
  mundanMuhurats as m,
  vivahMuhurats as v
};
