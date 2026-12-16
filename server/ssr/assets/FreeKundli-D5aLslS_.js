import { j as jsxRuntimeExports, b as useT, r as reactExports } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, D as DISCLAIMER } from "./Layout-D0AJ_jQV.js";
import { B as Breadcrumb, F as Faq } from "./ui-CRQ2bBGu.js";
import { C as CITIES } from "./panchang-BfKxhOL3.js";
import { b as birthChart, j as julianDay, D as DASHA, N as NAKSHATRAS, R as RASHIS } from "./jyotish-CNDIK36J.js";
import { r as rahuLongitude, p as planetLongitude } from "./planets-dVcXTTmh.js";
import { N as NAK_SLUGS } from "./nakshatraInfo-DPi0ox9F.js";
import "stream";
import "util";
const S = 400;
const C = [200, 200];
const P1 = [100, 100];
const P2 = [300, 100];
const P3 = [300, 300];
const P4 = [100, 300];
const HOUSES$1 = [
  [[200, 100], C],
  [[100, 36], P1],
  [[36, 100], P1],
  [[100, 200], C],
  [[36, 300], P4],
  [[100, 364], P4],
  [[200, 300], C],
  [[300, 364], P3],
  [[364, 300], P3],
  [[300, 200], C],
  [[364, 100], P2],
  [[300, 36], P2]
];
const DIAMOND = /* @__PURE__ */ new Set([0, 3, 6, 9]);
function KundliChart({ signs, items, title }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("figure", { style: { margin: 0 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: `-2 -2 ${S + 4} ${S + 4}`, role: "img", "aria-label": title, style: { width: "100%", maxWidth: 400, display: "block" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { fill: "none", stroke: "var(--gold-2)", strokeWidth: "1.5", opacity: ".75", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "0", y: "0", width: S, height: S }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "0", y1: "0", x2: S, y2: S }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: S, y1: "0", x2: "0", y2: S }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: `200,0 ${S},200 200,${S} 0,200` })
      ] }),
      HOUSES$1.map(([[cx, cy], [vx, vy]], h) => {
        const lx = cx + 0.62 * (vx - cx);
        const ly = cy + 0.62 * (vy - cy);
        const list = items[h] || [];
        const perRow = DIAMOND.has(h) ? 3 : 2;
        const rows = [];
        for (let i = 0; i < list.length; i += perRow) rows.push(list.slice(i, i + perRow));
        const fs = DIAMOND.has(h) ? 15 : 13;
        const lh = fs + 3;
        const ox = cx - 0.12 * (vx - cx);
        const oy = cy - 0.12 * (vy - cy) - (rows.length - 1) * lh / 2;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: lx, y: ly, textAnchor: "middle", dominantBaseline: "middle", fontSize: "12", fill: "var(--muted)", children: signs[h] + 1 }),
          rows.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: ox, y: oy + i * lh, textAnchor: "middle", dominantBaseline: "middle", fontSize: fs, fill: "var(--text)", children: r.map((x, j) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tspan", { fill: x.hl ? "var(--gold-2)" : void 0, fontWeight: x.hl ? 600 : void 0, children: [
            j ? " " : "",
            x.label
          ] }, j)) }, i))
        ] }, h);
      })
    ] }),
    title && /* @__PURE__ */ jsxRuntimeExports.jsx("figcaption", { className: "muted", style: { textAlign: "center", fontSize: 14, marginTop: 6 }, children: title })
  ] });
}
const L$1 = (en, hi) => ({ en, hi });
const norm = (x) => (x % 360 + 360) % 360;
const NAK = 360 / 27;
const GRAHAS = [
  { id: "sun", name: L$1("Sun", "सूर्य"), short: L$1("Su", "सू") },
  { id: "moon", name: L$1("Moon", "चंद्र"), short: L$1("Mo", "चं") },
  { id: "mars", name: L$1("Mars", "मंगल"), short: L$1("Ma", "मं") },
  { id: "mercury", name: L$1("Mercury", "बुध"), short: L$1("Me", "बु") },
  { id: "jupiter", name: L$1("Jupiter", "गुरु"), short: L$1("Ju", "गु") },
  { id: "venus", name: L$1("Venus", "शुक्र"), short: L$1("Ve", "शु") },
  { id: "saturn", name: L$1("Saturn", "शनि"), short: L$1("Sa", "श") },
  { id: "rahu", name: L$1("Rahu", "राहु"), short: L$1("Ra", "रा") },
  { id: "ketu", name: L$1("Ketu", "केतु"), short: L$1("Ke", "के") }
];
const EXALT = { sun: 0, moon: 1, mars: 9, mercury: 5, jupiter: 3, venus: 11, saturn: 6 };
const OWN = { sun: [4], moon: [3], mars: [0, 7], mercury: [2, 5], jupiter: [8, 11], venus: [1, 6], saturn: [9, 10] };
const DIGNITY = {
  exalted: L$1("Exalted", "उच्च"),
  debilitated: L$1("Debilitated", "नीच"),
  own: L$1("Own sign", "स्वराशि")
};
const dignity = (id, sign) => {
  if (!(id in EXALT)) return null;
  if (EXALT[id] === sign) return "exalted";
  if ((EXALT[id] + 6) % 12 === sign) return "debilitated";
  if (OWN[id].includes(sign)) return "own";
  return null;
};
const navamsaSign = (lon) => Math.floor(norm(lon) * 9 / 30) % 12;
const houseOf = (sign, lagnaSign) => (sign - lagnaSign + 12) % 12 + 1;
const YEAR_MS = 365.25 * 864e5;
function antardashas(mdIndex, fullStart) {
  const mdYears = DASHA[mdIndex][1];
  const out = [];
  let t = fullStart;
  for (let k = 0; k < 9; k += 1) {
    const [lord, yrs] = DASHA[(mdIndex + k) % 9];
    const len = mdYears * yrs / 120 * YEAR_MS;
    out.push({ lord, start: t, end: t + len });
    t += len;
  }
  return out;
}
function kundli(date, time, place) {
  const base = birthChart(date, time, place);
  const jd = julianDay(date.y, date.m, date.d, time.h, time.min, place.utcOffset);
  const lonOf = (id, j) => {
    if (id === "rahu") return rahuLongitude(j);
    if (id === "ketu") return norm(rahuLongitude(j) + 180);
    return planetLongitude(id, j);
  };
  const lagnaSign = base.lagnaRashi;
  const planets = GRAHAS.map((g) => {
    const lon = g.id === "sun" ? base.sun : g.id === "moon" ? base.moon : lonOf(g.id, jd);
    let retro = g.id === "rahu" || g.id === "ketu";
    if (["mars", "mercury", "jupiter", "venus", "saturn"].includes(g.id)) {
      const d = norm(lonOf(g.id, jd + 0.5) - lonOf(g.id, jd - 0.5) + 180) - 180;
      retro = d < 0;
    }
    const sign = Math.floor(lon / 30);
    const nak = Math.floor(lon / NAK);
    return {
      ...g,
      lon,
      sign,
      retro,
      deg: lon - sign * 30,
      nak,
      pada: Math.floor((lon - nak * NAK) / NAK * 4) + 1,
      house: houseOf(sign, lagnaSign),
      nav: navamsaSign(lon),
      dignity: dignity(g.id, sign)
    };
  });
  const sun = base.sun;
  const ORB = { moon: 12, mars: 17, mercury: 14, jupiter: 11, venus: 10, saturn: 15 };
  planets.forEach((p) => {
    if (ORB[p.id]) {
      const sep = Math.abs(norm(p.lon - sun + 180) - 180);
      const orb = p.retro && (p.id === "mercury" || p.id === "venus") ? ORB[p.id] - 2 : ORB[p.id];
      p.combust = sep < orb;
    }
  });
  const mdStartIdx = base.nakshatra % 9;
  const mahadashas = base.dashas.map((d, k) => {
    const idx = (mdStartIdx + k) % 9;
    const fullStart = k === 0 ? d.end - DASHA[idx][1] * YEAR_MS : d.start;
    return { ...d, idx, fullStart, antar: antardashas(idx, fullStart).filter((a) => a.end > d.start).map((a) => ({ ...a, start: Math.max(a.start, d.start) })) };
  });
  return {
    ...base,
    jd,
    planets,
    lagnaSign,
    lagnaDeg: base.lagna - lagnaSign * 30,
    lagnaNav: navamsaSign(base.lagna),
    mahadashas,
    nakshatraName: NAKSHATRAS[base.nakshatra].name
  };
}
const L = (en, hi) => ({ en, hi });
const cell = { padding: "9px 10px" };
const short = (r) => L(RASHIS[r].name.en.split(" ")[0], RASHIS[r].name.hi);
const degMin = (x) => {
  const d = Math.floor(x);
  const m = Math.floor((x - d) * 60);
  return `${d}°${String(m).padStart(2, "0")}′`;
};
const fmtDate = (ms) => {
  const d = new Date(ms + 5.5 * 36e5);
  return `${String(d.getUTCDate()).padStart(2, "0")}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${d.getUTCFullYear()}`;
};
const ord = (n) => `${n}${["th", "st", "nd", "rd"][n % 10 > 3 || [11, 12, 13].includes(n) ? 0 : n % 10]}`;
const HOUSES = [
  L("Self, body, health, personality", "स्वयं, शरीर, स्वास्थ्य, व्यक्तित्व"),
  L("Wealth, family, speech, food", "धन, कुटुंब, वाणी, भोजन"),
  L("Courage, siblings, short travel, effort", "पराक्रम, भाई-बहन, छोटी यात्रा, प्रयास"),
  L("Mother, home, vehicles, inner peace", "माता, घर, वाहन, मानसिक सुख"),
  L("Children, education, intelligence, past merit", "संतान, शिक्षा, बुद्धि, पूर्व पुण्य"),
  L("Enemies, disease, debt, service", "शत्रु, रोग, ऋण, सेवा"),
  L("Marriage, spouse, partnerships, business", "विवाह, जीवनसाथी, साझेदारी, व्यापार"),
  L("Longevity, sudden events, hidden matters, in-laws", "आयु, अचानक घटनाएँ, गुप्त बातें, ससुराल"),
  L("Luck, father, guru, dharma, long journeys", "भाग्य, पिता, गुरु, धर्म, लंबी यात्रा"),
  L("Career, status, karma, authority", "करियर, प्रतिष्ठा, कर्म, अधिकार"),
  L("Gains, income, elder siblings, wishes", "लाभ, आय, बड़े भाई-बहन, इच्छापूर्ति"),
  L("Expenses, foreign lands, sleep, moksha", "व्यय, विदेश, नींद, मोक्ष")
];
function FreeKundli() {
  const t = useT();
  const [name, setName] = reactExports.useState("");
  const [date, setDate] = reactExports.useState("");
  const [time, setTime] = reactExports.useState("");
  const [city, setCity] = reactExports.useState("jaipur");
  const [custom, setCustom] = reactExports.useState({ lat: "", lon: "", off: "5.5" });
  const [input, setInput] = reactExports.useState(null);
  const [err, setErr] = reactExports.useState(false);
  const [open, setOpen] = reactExports.useState(null);
  const onSubmit = (e) => {
    e.preventDefault();
    const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
    const tm = /^(\d{1,2}):(\d{2})/.exec(time);
    let place;
    let placeName;
    if (city === "other") {
      const lat = parseFloat(custom.lat);
      const lon = parseFloat(custom.lon);
      const off = parseFloat(custom.off);
      if ([lat, lon, off].every(Number.isFinite) && Math.abs(lat) < 67 && Math.abs(lon) <= 180) place = { lat, lon, utcOffset: off };
      placeName = L(`${lat}°, ${lon}°`, `${lat}°, ${lon}°`);
    } else {
      const c = CITIES.find((x) => x.id === city) || CITIES[0];
      place = { lat: c.lat, lon: c.lon, utcOffset: 5.5 };
      placeName = L(c.name, c.nameHi);
    }
    if (!d || +d[1] < 1900 || +d[1] > 2100 || !tm || !place) {
      setErr(true);
      return;
    }
    setErr(false);
    setOpen(null);
    setInput({ name: name.trim(), date: { y: +d[1], m: +d[2], d: +d[3] }, time: { h: +tm[1], min: +tm[2] }, place, placeName, dateText: `${d[3]}-${d[2]}-${d[1]}`, timeText: `${tm[1].padStart(2, "0")}:${tm[2]}` });
    setTimeout(() => {
      var _a;
      return (_a = document.getElementById("result")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };
  const k = reactExports.useMemo(() => input ? kundli(input.date, input.time, input.place) : null, [input]);
  const now = Date.now();
  const md = k ? k.mahadashas.find((m) => m.start <= now && now < m.end) : null;
  const ad = md ? md.antar.find((a) => a.start <= now && now < a.end) : null;
  const chartItems = (from, signOf) => {
    const items = Array.from({ length: 12 }, () => []);
    items[(from.asc - from.sign + 12) % 12].push({ label: t("Asc", "लग्न"), hl: true });
    k.planets.forEach((p) => {
      const h = (signOf(p) - from.sign + 12) % 12;
      items[h].push({ label: `${t(p.short)}${p.retro && p.id !== "rahu" && p.id !== "ketu" ? "*" : ""}`, hl: p.id === "moon" && from.moon });
    });
    return items;
  };
  const signsFrom = (s) => Array.from({ length: 12 }, (_, h) => (s + h) % 12);
  const notes = [];
  if (k) {
    k.planets.forEach((p) => {
      if (p.dignity === "exalted") notes.push(L(`${p.name.en} is exalted in ${short(p.sign).en} (${ord(p.house)} house) — a strong planet that gives good results for that house.`, `${p.name.hi} ${short(p.sign).hi} में उच्च का है (${p.house}वाँ भाव) — यह बलवान ग्रह उस भाव के शुभ फल देता है।`));
      if (p.dignity === "debilitated") notes.push(L(`${p.name.en} is debilitated in ${short(p.sign).en} (${ord(p.house)} house). Check for neecha-bhanga (cancellation) before judging it weak.`, `${p.name.hi} ${short(p.sign).hi} में नीच का है (${p.house}वाँ भाव)। कमज़ोर मानने से पहले नीचभंग योग देखें।`));
      if (p.combust) notes.push(L(`${p.name.en} is combust (too close to the Sun), which weakens its independent results.`, `${p.name.hi} अस्त है (सूर्य के बहुत पास), जिससे इसके स्वतंत्र फल कमज़ोर होते हैं।`));
    });
    const mars = k.planets.find((p) => p.id === "mars");
    if ([1, 4, 7, 8, 12].includes(mars.house)) notes.push(L(`Mars is in the ${ord(mars.house)} house from the Lagna — Manglik by the usual rule. See the Manglik calculator for softening factors.`, `मंगल लग्न से ${mars.house}वें भाव में है — सामान्य नियम से मांगलिक। परिहार के लिए मांगलिक कैलकुलेटर देखें।`));
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageShell,
    {
      title: L("Free Kundli Online — Janam Kundli with Lagna Chart, Navamsa & Dasha", "फ्री कुंडली ऑनलाइन — लग्न चार्ट, नवांश और दशा सहित जन्म कुंडली"),
      description: L("Free janam kundli by date, time and place of birth: North Indian Lagna, Moon and Navamsa charts, all nine planets with sign, degree, nakshatra and house, and the Vimshottari dasha with antardashas.", "जन्म तिथि, समय और स्थान से मुफ़्त जन्म कुंडली: उत्तर भारतीय लग्न, चंद्र और नवांश चार्ट, नौ ग्रहों की राशि, अंश, नक्षत्र और भाव, और अंतर्दशा सहित विंशोत्तरी दशा।"),
      disclaimer: DISCLAIMER.jyotish,
      seed: 262,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "24px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L("Vedic", "वैदिक"), to: "/vedic-astrology" }, { label: L("Free Kundli", "फ्री कुंडली") }] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
            t("Free", "फ्री"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("Janam Kundli", "जन्म कुंडली") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 760 }, children: t("Enter the date, exact time and place of birth to make your Vedic birth chart: Lagna chart, Moon chart and Navamsa in the North Indian style, the position of all nine planets, and your Vimshottari mahadasha and antardasha dates. Calculated in your browser with the Lahiri ayanamsa — nothing is stored.", "जन्म तिथि, सही समय और स्थान डालकर अपनी वैदिक जन्म कुंडली बनाएँ: उत्तर भारतीय शैली में लग्न चार्ट, चंद्र चार्ट और नवांश, नौ ग्रहों की स्थिति, और विंशोत्तरी महादशा व अंतर्दशा की तारीखें। गणना लाहिड़ी अयनांश से आपके ब्राउज़र में होती है — कुछ भी सेव नहीं होता।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit, className: "card", style: { padding: "clamp(18px,3vw,26px)", gap: 14 }, noValidate: true, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "190px", "--gap": "12px" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
                t("Name (optional)", "नाम (वैकल्पिक)"),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input", maxLength: 60, value: name, onChange: (e) => setName(e.target.value) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
                t("Date of birth", "जन्म तिथि"),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", className: "input", min: "1900-01-01", max: "2100-12-31", value: date, onChange: (e) => setDate(e.target.value) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
                t("Time of birth", "जन्म समय"),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "time", className: "input", value: time, onChange: (e) => setTime(e.target.value) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
                t("Place of birth", "जन्म स्थान"),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: "input", value: city, onChange: (e) => setCity(e.target.value), children: [
                  CITIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id, children: t(c.name, c.nameHi) }, c.id)),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "other", children: t("Other place (enter coordinates)", "दूसरी जगह (निर्देशांक डालें)") })
                ] })
              ] })
            ] }),
            city === "other" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "140px", "--gap": "12px" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
                t("Latitude (north +)", "अक्षांश (उत्तर +)"),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input", inputMode: "decimal", placeholder: "26.91", value: custom.lat, onChange: (e) => setCustom({ ...custom, lat: e.target.value }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
                t("Longitude (east +)", "देशांतर (पूर्व +)"),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input", inputMode: "decimal", placeholder: "75.79", value: custom.lon, onChange: (e) => setCustom({ ...custom, lon: e.target.value }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
                t("UTC offset (hours)", "UTC अंतर (घंटे)"),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input", inputMode: "decimal", placeholder: "5.5", value: custom.off, onChange: (e) => setCustom({ ...custom, off: e.target.value }) })
              ] })
            ] }),
            err && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { role: "alert", style: { color: "var(--gold-2)", margin: 0 }, children: t("Please enter the date, time and a valid place of birth.", "कृपया जन्म तिथि, समय और सही स्थान डालें।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn", children: t("Make my kundli", "कुंडली बनाएँ") }) })
          ] })
        ] }) }),
        k && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "result", className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "24px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row between", style: { "--gap": "12px", alignItems: "baseline" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", style: { margin: 0 }, children: input.name ? t(`Kundli of ${input.name}`, `${input.name} की कुंडली`) : t("Your kundli", "आपकी कुंडली") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "muted", style: { fontSize: 14 }, children: [
              input.dateText,
              " · ",
              input.timeText,
              " · ",
              t(input.placeName)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid", style: { "--min": "180px", "--gap": "10px" }, children: [
            [t("Lagna (Ascendant)", "लग्न"), `${t(short(k.lagnaSign))} ${degMin(k.lagnaDeg)}`],
            [t("Rashi (Moon sign)", "राशि (चंद्र राशि)"), t(RASHIS[k.rashi].name)],
            [t("Nakshatra", "नक्षत्र"), /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/nakshatra/${NAK_SLUGS[k.nakshatra]}`, children: t(NAKSHATRAS[k.nakshatra].name) }, "n"),
              " · ",
              t(`pada ${k.pada}`, `चरण ${k.pada}`)
            ] })],
            [t("Sun sign (sidereal)", "सूर्य राशि (निरयन)"), t(RASHIS[k.sunRashi].name)],
            [t("Name letter", "नाम अक्षर"), t(k.syllable).split(", ")[k.pada - 1]],
            [t("Running dasha", "चल रही दशा"), md ? `${t(md.lord)}${ad ? ` / ${t(ad.lord)}` : ""}` : "—"]
          ].map(([a, b]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: "14px 18px", gap: 4 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", style: { letterSpacing: ".18em", fontSize: 11 }, children: a }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 17 }, children: b })
          ] }, a)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "260px", "--gap": "24px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(KundliChart, { title: t("Lagna chart (D-1)", "लग्न कुंडली (D-1)"), signs: signsFrom(k.lagnaSign), items: chartItems({ sign: k.lagnaSign, asc: k.lagnaSign }, (p) => p.sign) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(KundliChart, { title: t("Moon chart (Chandra kundli)", "चंद्र कुंडली"), signs: signsFrom(k.rashi), items: chartItems({ sign: k.rashi, asc: k.lagnaSign, moon: true }, (p) => p.sign) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(KundliChart, { title: t("Navamsa (D-9)", "नवांश कुंडली (D-9)"), signs: signsFrom(k.lagnaNav), items: chartItems({ sign: k.lagnaNav, asc: k.lagnaNav }, (p) => p.nav) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", style: { fontSize: 13, margin: 0 }, children: t("Numbers are signs (1 = Aries … 12 = Pisces); the top diamond is the 1st house and houses run anticlockwise. * = retrograde.", "अंक राशियाँ हैं (1 = मेष … 12 = मीन); ऊपर का बीच वाला खाना पहला भाव है और भाव उलटी दिशा (वामावर्त) में चलते हैं। * = वक्री।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: "clamp(13px,3.6vw,15px)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Planet", "ग्रह") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Sign", "राशि") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Degree", "अंश") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Nakshatra", "नक्षत्र") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("House", "भाव") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Status", "स्थिति") })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...cell, color: "var(--gold-2)" }, children: t("Lagna", "लग्न") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: t(short(k.lagnaSign)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: degMin(k.lagnaDeg) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", style: cell, children: t(NAKSHATRAS[Math.floor(k.lagna / (40 / 3))].name) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: "1" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell })
              ] }),
              k.planets.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: t(p.name) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: t(short(p.sign)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: degMin(p.deg) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "muted", style: cell, children: [
                  t(NAKSHATRAS[p.nak].name),
                  " ",
                  p.pada
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: p.house }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", style: { ...cell, fontSize: 13 }, children: [p.dignity && t(DIGNITY[p.dignity]), p.retro && p.id !== "rahu" && p.id !== "ketu" && t("Retrograde", "वक्री"), p.combust && t("Combust", "अस्त")].filter(Boolean).join(", ") })
              ] }, p.id))
            ] })
          ] }) }),
          notes.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "8px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "serif", style: { fontSize: 22, margin: 0, fontWeight: 500 }, children: t("Points to note in this chart", "इस कुंडली की ध्यान देने योग्य बातें") }),
            notes.map((x) => /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "body", style: { margin: 0 }, children: [
              "• ",
              t(x)
            ] }, x.en))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "10px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "serif", style: { fontSize: 22, margin: 0, fontWeight: 500 }, children: t("Vimshottari dasha", "विंशोत्तरी दशा") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", style: { fontSize: 14, margin: 0 }, children: t(`Birth in ${NAKSHATRAS[k.nakshatra].name.en} starts life in the ${k.dashaLord.en} mahadasha, with ${k.balanceYears.toFixed(1)} years left at birth. Tap a mahadasha for its antardashas.`, `${NAKSHATRAS[k.nakshatra].name.hi} में जन्म से जीवन ${k.dashaLord.hi} महादशा से शुरू होता है, जिसके जन्म के समय ${k.balanceYears.toFixed(1)} वर्ष बचे थे। अंतर्दशा देखने के लिए किसी महादशा पर टैप करें।`) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: "clamp(13px,3.6vw,15px)" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Mahadasha", "महादशा") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("From", "से") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("To", "तक") })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: k.mahadashas.map((m, i) => [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)", background: m === md ? "var(--bg-hover)" : void 0 }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setOpen(open === i ? null : i), "aria-expanded": open === i, style: { background: "none", border: 0, padding: 0, color: m === md ? "var(--gold-2)" : "inherit", font: "inherit", cursor: "pointer", textAlign: "left" }, children: [
                    open === i ? "▾" : "▸",
                    " ",
                    t(m.lord),
                    m === md ? t(" (now)", " (अभी)") : ""
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", style: cell, children: fmtDate(m.start) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", style: cell, children: fmtDate(m.end) })
                ] }, `m${i}`),
                open === i && m.antar.map((a, j) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { fontSize: 13, color: a === ad ? "var(--gold-2)" : void 0 }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { style: { ...cell, paddingLeft: 30 }, children: [
                    t(m.lord),
                    " / ",
                    t(a.lord)
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", style: cell, children: fmtDate(a.start) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", style: cell, children: fmtDate(a.end) })
                ] }, `a${i}-${j}`))
              ]) })
            ] }) })
          ] }),
          k.nearBoundary && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", style: { fontSize: 14, margin: 0 }, children: t("The Moon is close to the edge of a sign or nakshatra, so a few minutes’ difference in birth time can change the rashi, nakshatra or dasha. Double-check the time.", "चंद्रमा राशि या नक्षत्र की सीमा के पास है, इसलिए जन्म समय में कुछ मिनट का अंतर राशि, नक्षत्र या दशा बदल सकता है। समय दोबारा जाँच लें।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "12px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn-ghost btn-sm", onClick: () => window.print(), children: t("Print / save as PDF", "प्रिंट / PDF सेव करें") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/manglik-dosha-calculator", className: "btn-ghost btn-sm", children: t("Manglik check", "मांगलिक जाँच") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/sade-sati-calculator", className: "btn-ghost btn-sm", children: t("Sade Sati check", "साढ़ेसाती जाँच") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book", className: "btn btn-sm", children: t("Get this kundli read by Pt. Rajneesh Sharma", "पं. रजनीश शर्मा से कुंडली पढ़वाएँ") })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack prose", style: { "--gap": "14px", maxWidth: 900 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("What a janam kundli", "जन्म कुंडली"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("shows", "क्या दिखाती है") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("A janam kundli is a map of the sky at the moment and place of birth. The Lagna — the sign rising on the eastern horizon — becomes the 1st house, and the other eleven signs follow as the remaining houses. Each of the nine grahas sits in one of these houses, and the house, the sign and the planets it meets decide which area of life that planet works through.", "जन्म कुंडली जन्म के समय और स्थान पर आकाश का नक्शा है। लग्न — पूर्वी क्षितिज पर उदित राशि — पहला भाव बनता है, और बाकी ग्यारह राशियाँ क्रम से बाकी भाव बनती हैं। नौ ग्रहों में से हर एक किसी भाव में बैठता है, और वह भाव, राशि और साथ के ग्रह तय करते हैं कि वह ग्रह जीवन के किस क्षेत्र में फल देगा।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("The Lagna changes roughly every two hours, which is why the exact birth time matters so much: a difference of a few minutes near a sign boundary gives a different Lagna and a different set of houses. The Moon chart (Chandra kundli) uses the Moon’s sign as the 1st house and is read alongside the Lagna chart, especially for transits like Sade Sati. The Navamsa (D-9) divides each sign into nine parts; it is the main chart for marriage and shows the real strength of each planet.", "लग्न लगभग हर दो घंटे में बदलता है, इसीलिए सही जन्म समय इतना ज़रूरी है: राशि की सीमा के पास कुछ मिनट का अंतर अलग लग्न और अलग भाव देता है। चंद्र कुंडली में चंद्र राशि को पहला भाव माना जाता है और इसे लग्न कुंडली के साथ पढ़ा जाता है, खासकर साढ़ेसाती जैसे गोचर के लिए। नवांश (D-9) हर राशि को नौ भागों में बाँटता है; यह विवाह की मुख्य कुंडली है और हर ग्रह का असली बल दिखाती है।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("The Vimshottari dasha is the timeline of the chart. It starts from the lord of the birth nakshatra and runs through all nine planets over 120 years. The running mahadasha and antardasha show which planets are “switched on” now, so a reading always combines the chart with the dasha and the current transits.", "विंशोत्तरी दशा कुंडली की समय-रेखा है। यह जन्म नक्षत्र के स्वामी से शुरू होकर 120 वर्षों में नौ ग्रहों से गुज़रती है। चल रही महादशा और अंतर्दशा बताती हैं कि अभी कौन-से ग्रह सक्रिय हैं, इसलिए फलादेश हमेशा कुंडली, दशा और वर्तमान गोचर को मिलाकर होता है।") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "18px", maxWidth: 900 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("The 12 houses", "12 भाव"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("of the kundli", "कुंडली के") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: "clamp(13px,3.6vw,15px)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: HOUSES.map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...cell, whiteSpace: "nowrap", color: "var(--gold-2)" }, children: t(`${ord(i + 1)} house`, `${i + 1}वाँ भाव`) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: t(h) })
          ] }, h.en)) }) }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L("Free kundli — questions", "फ्री कुंडली — प्रश्न-उत्तर"), items: [
          [L("How accurate is this free kundli?", "यह फ्री कुंडली कितनी सटीक है?"), L("The Moon and Lagna are calculated to within a few arc-minutes and the other planets to a fraction of a degree, using the Lahiri (Chitrapaksha) ayanamsa adopted by the Government of India. That is enough for signs, houses, nakshatras and dashas; for the exact degree of a planet very close to a sign boundary, confirm with a professional ephemeris.", "चंद्रमा और लग्न की गणना कुछ कला तक और बाकी ग्रहों की एक अंश के छोटे हिस्से तक सटीक है, भारत सरकार द्वारा अपनाए लाहिड़ी (चित्रपक्ष) अयनांश से। राशि, भाव, नक्षत्र और दशा के लिए यह पर्याप्त है; राशि की सीमा के बहुत पास किसी ग्रह के सटीक अंश के लिए व्यावसायिक पंचांग से पुष्टि करें।")],
          [L("What if I do not know my exact birth time?", "अगर सही जन्म समय पता न हो तो?"), L("The planets’ signs and the Moon sign usually stay the same through the day, but the Lagna and houses change every two hours or so. Use the closest time you know and read the Moon chart; an astrologer can also rectify the birth time from life events.", "ग्रहों की राशि और चंद्र राशि आमतौर पर पूरे दिन वही रहती है, पर लग्न और भाव लगभग हर दो घंटे में बदलते हैं। जो सबसे नज़दीकी समय पता हो वह डालें और चंद्र कुंडली पढ़ें; ज्योतिषी जीवन की घटनाओं से जन्म समय का शोधन भी कर सकते हैं।")],
          [L("Is my birth data saved?", "क्या मेरा जन्म विवरण सेव होता है?"), L("No. The kundli is calculated entirely in your browser; the date, time and place are not sent to our server.", "नहीं। कुंडली पूरी तरह आपके ब्राउज़र में बनती है; तिथि, समय और स्थान हमारे सर्वर पर नहीं भेजे जाते।")],
          [L("What is the difference between Lagna and Rashi?", "लग्न और राशि में क्या अंतर है?"), L("Lagna is the sign rising in the east at birth and sets up the houses. Rashi is the sign the Moon was in — the sign used for daily horoscopes, Sade Sati and name letters.", "लग्न जन्म के समय पूर्व में उदित राशि है और भाव तय करता है। राशि वह है जिसमें चंद्रमा था — इसी से दैनिक राशिफल, साढ़ेसाती और नाम अक्षर देखे जाते हैं।")]
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-tight", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap row", style: { "--gap": "12px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/guna-milan-calculator", className: "btn-ghost btn-sm", children: t("Guna Milan Calculator", "गुण मिलान कैलकुलेटर") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rashi-nakshatra-calculator", className: "btn-ghost btn-sm", children: t("Rashi & Nakshatra Calculator", "राशि और नक्षत्र कैलकुलेटर") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/numerology-calculator", className: "btn-ghost btn-sm", children: t("Numerology Calculator", "अंक ज्योतिष कैलकुलेटर") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rashifal-2027", className: "btn-ghost btn-sm", children: t("Rashifal 2027", "राशिफल 2027") })
        ] }) })
      ]
    }
  );
}
export {
  FreeKundli as default
};
