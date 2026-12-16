import { b as useT, u as useApp, r as reactExports, j as jsxRuntimeExports } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, D as DISCLAIMER } from "./Layout-D0AJ_jQV.js";
import { B as Breadcrumb, F as Faq } from "./ui-CRQ2bBGu.js";
import { C as CITIES } from "./panchang-BfKxhOL3.js";
import { R as RASHIS, b as birthChart } from "./jyotish-CNDIK36J.js";
import { j as jdFromDate, i as ingresses } from "./planets-dVcXTTmh.js";
import "stream";
import "util";
const START = jdFromDate(1940, 1, 1);
const END = jdFromDate(2071, 1, 1);
let timeline = null;
function saturnTimeline() {
  if (timeline) return timeline;
  const ing = ingresses("saturn", START, END, 3);
  const segs = [];
  let start = START;
  let sign = ing.length ? ing[0].from : 0;
  for (const x of ing) {
    segs.push({ sign, start, end: x.jd });
    sign = x.to;
    start = x.jd;
  }
  segs.push({ sign, start, end: END });
  timeline = segs;
  return segs;
}
const rel = (sign, moon) => (sign - moon + 12) % 12 + 1;
function runs(moon, test) {
  const out = [];
  let cur = null;
  for (const s of saturnTimeline()) {
    if (test(rel(s.sign, moon))) {
      if (!cur) cur = { start: s.start, end: s.end, segs: [] };
      cur.end = s.end;
      cur.segs.push(s);
    } else if (cur) {
      out.push(cur);
      cur = null;
    }
  }
  if (cur) out.push(cur);
  const merged = [];
  for (const r of out) {
    const last = merged[merged.length - 1];
    if (last && r.start - last.end < 550) {
      last.gaps.push([last.end, r.start]);
      last.end = r.end;
      last.segs.push(...r.segs);
    } else merged.push({ ...r, gaps: [] });
  }
  return merged;
}
function sadeSatiPeriods(moon) {
  return runs(moon, (h) => h === 12 || h === 1 || h === 2).filter((r) => r.start > START && r.end < END).map((r) => {
    const phase = (h) => {
      var _a;
      return ((_a = r.segs.find((s) => rel(s.sign, moon) === h)) == null ? void 0 : _a.start) ?? null;
    };
    return { start: r.start, end: r.end, phases: [phase(12), phase(1), phase(2)], gaps: r.gaps };
  });
}
function dhaiyaPeriods(moon) {
  const k = runs(moon, (h) => h === 4).map((r) => ({ ...r, kind: "kantak" }));
  const a = runs(moon, (h) => h === 8).map((r) => ({ ...r, kind: "ashtama" }));
  return [...k, ...a].filter((r) => r.start > START && r.end < END).sort((x, y) => x.start - y.start);
}
function statusAt(moon, jd) {
  const seg = saturnTimeline().find((s) => jd >= s.start && jd < s.end);
  if (!seg) return null;
  const h = rel(seg.sign, moon);
  const kind = h === 12 ? "ss1" : h === 1 ? "ss2" : h === 2 ? "ss3" : h === 4 ? "kantak" : h === 8 ? "ashtama" : "free";
  return { kind, saturnSign: seg.sign, house: h };
}
const L = (en, hi) => ({ en, hi });
const cell = { padding: "9px 10px" };
const YEAR = 2027;
const STATUS = {
  ss1: L("Sade Sati — first phase (rising)", "साढ़ेसाती — पहला चरण (उदय)"),
  ss2: L("Sade Sati — second phase (peak)", "साढ़ेसाती — दूसरा चरण (शिखर)"),
  ss3: L("Sade Sati — third phase (setting)", "साढ़ेसाती — तीसरा चरण (अस्त)"),
  kantak: L("Shani Dhaiya — Kantak (Saturn 4th from Moon)", "शनि ढैया — कंटक (चंद्र से चौथा शनि)"),
  ashtama: L("Shani Dhaiya — Ashtama (Saturn 8th from Moon)", "शनि ढैया — अष्टम (चंद्र से आठवाँ शनि)"),
  free: L("No Sade Sati or Dhaiya", "न साढ़ेसाती, न ढैया")
};
const nowJd = () => Date.now() / 864e5 + 24405875e-1;
function SadeSati() {
  const t = useT();
  const { lang } = useApp();
  const [mode, setMode] = reactExports.useState("rashi");
  const [rashi, setRashi] = reactExports.useState("");
  const [date, setDate] = reactExports.useState("");
  const [time, setTime] = reactExports.useState("");
  const [city, setCity] = reactExports.useState("jaipur");
  const [moon, setMoon] = reactExports.useState(null);
  const [err, setErr] = reactExports.useState(false);
  const fmt = (jd) => jd ? new Date((jd - 24405875e-1) * 864e5 + 5.5 * 36e5).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : "—";
  const rname = (r) => t(RASHIS[r].name);
  const onSubmit = (e) => {
    e.preventDefault();
    if (mode === "rashi") {
      if (rashi === "") {
        setErr(true);
        return;
      }
      setMoon(+rashi);
    } else {
      const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
      if (!d || +d[1] < 1900 || +d[1] > 2100) {
        setErr(true);
        return;
      }
      const tm = /^(\d{1,2}):(\d{2})/.exec(time);
      const c = CITIES.find((x) => x.id === city) || CITIES[0];
      const chart = birthChart({ y: +d[1], m: +d[2], d: +d[3] }, tm ? { h: +tm[1], min: +tm[2] } : { h: 12, min: 0 }, { lat: c.lat, lon: c.lon, utcOffset: 5.5 });
      setMoon(chart.rashi);
    }
    setErr(false);
    setTimeout(() => {
      var _a;
      return (_a = document.getElementById("result")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };
  const res = reactExports.useMemo(() => {
    if (moon === null) return null;
    const now = nowJd();
    const ss = sadeSatiPeriods(moon).filter((p) => p.end > jdFromDate(1950, 1, 1) && p.start < jdFromDate(2066, 1, 1));
    const dh = dhaiyaPeriods(moon).filter((p) => p.end > jdFromDate(1990, 1, 1) && p.start < jdFromDate(2060, 1, 1));
    const st = statusAt(moon, now);
    const current = ss.find((p) => now >= p.start && now < p.end) || dh.find((p) => now >= p.start && now < p.end);
    const nextSs = ss.find((p) => p.start > now);
    return { ss, dh, st, current, nextSs, now };
  }, [moon]);
  const yearTable = reactExports.useMemo(() => {
    const a = jdFromDate(YEAR, 1, 1);
    const b = jdFromDate(YEAR, 12, 31);
    const m = jdFromDate(YEAR, 7, 1);
    return RASHIS.map((_, r) => ({ r, a: statusAt(r, a), m: statusAt(r, m), b: statusAt(r, b) }));
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageShell,
    {
      title: L("Shani Sade Sati Calculator — Sade Sati & Dhaiya Dates by Rashi", "शनि साढ़ेसाती कैलकुलेटर — राशि अनुसार साढ़ेसाती और ढैया की तारीखें"),
      description: L("Free Sade Sati calculator: choose your Moon sign or enter birth details to see if Shani Sade Sati or Dhaiya is running, its three phases with dates, and all past and future periods.", "मुफ़्त साढ़ेसाती कैलकुलेटर: अपनी चंद्र राशि चुनें या जन्म विवरण डालें और जानें कि शनि की साढ़ेसाती या ढैया चल रही है या नहीं, तीनों चरणों की तारीखें और पिछली व आगे की सभी अवधियाँ।"),
      disclaimer: DISCLAIMER.jyotish,
      seed: 181,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "24px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L("Vedic", "वैदिक"), to: "/vedic-astrology" }, { label: L("Sade Sati Calculator", "साढ़ेसाती कैलकुलेटर") }] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
            t("Shani", "शनि"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("Sade Sati", "साढ़ेसाती") }),
            " ",
            t("calculator", "कैलकुलेटर")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 740 }, children: t("Sade Sati is the roughly seven and a half years when Saturn moves through the sign before your Moon sign, your Moon sign and the sign after it. Choose your rashi — or enter your birth details — to see whether Sade Sati or Shani Dhaiya is running now, the dates of each phase, and every period in your life.", "साढ़ेसाती लगभग साढ़े सात साल का वह समय है जब शनि आपकी चंद्र राशि से पिछली राशि, आपकी राशि और अगली राशि से गुज़रता है। अपनी राशि चुनें — या जन्म विवरण डालें — और देखें कि अभी साढ़ेसाती या शनि ढैया चल रही है या नहीं, हर चरण की तारीखें और जीवन की सभी अवधियाँ।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit, className: "card", style: { padding: "clamp(18px,3vw,26px)", gap: 14 }, noValidate: true, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "8px" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: mode === "rashi" ? "btn btn-sm" : "btn-ghost btn-sm", "aria-pressed": mode === "rashi", onClick: () => setMode("rashi"), children: t("I know my rashi", "मुझे राशि पता है") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: mode === "birth" ? "btn btn-sm" : "btn-ghost btn-sm", "aria-pressed": mode === "birth", onClick: () => setMode("birth"), children: t("Use birth details", "जन्म विवरण से") })
            ] }),
            mode === "rashi" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", style: { maxWidth: 340 }, children: [
              t("Moon sign (rashi)", "चंद्र राशि"),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: "input", value: rashi, onChange: (e) => setRashi(e.target.value), children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("Choose…", "चुनें…") }),
                RASHIS.map((x, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: i, children: t(x.name) }, x.name.en))
              ] })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "180px", "--gap": "12px" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
                t("Date of birth", "जन्म तिथि"),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", className: "input", min: "1900-01-01", max: "2100-12-31", value: date, onChange: (e) => setDate(e.target.value) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
                t("Time of birth (if known)", "जन्म समय (पता हो तो)"),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "time", className: "input", value: time, onChange: (e) => setTime(e.target.value) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
                t("Place of birth", "जन्म स्थान"),
                /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: "input", value: city, onChange: (e) => setCity(e.target.value), children: CITIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id, children: t(c.name, c.nameHi) }, c.id)) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "muted", style: { fontSize: 13, margin: 0 }, children: [
              t("Sade Sati goes by the Moon sign (rashi), not the sun sign. ", "साढ़ेसाती चंद्र राशि से देखी जाती है, सूर्य राशि से नहीं। "),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rashi-nakshatra-calculator", children: t("Find your rashi", "अपनी राशि जानें") })
            ] }),
            err && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { role: "alert", style: { color: "var(--gold-2)", margin: 0 }, children: t("Please choose a rashi or enter the date of birth.", "कृपया राशि चुनें या जन्म तिथि डालें।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn", children: t("Check Sade Sati", "साढ़ेसाती देखें") }) })
          ] })
        ] }) }),
        res && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "result", className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "22px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "6px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "eyebrow", children: [
              t("Moon sign", "चंद्र राशि"),
              ": ",
              rname(moon)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", style: { margin: 0 }, children: t(STATUS[res.st.kind]) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "body", style: { margin: 0 }, children: [
              res.st.house === 1 ? t(`Saturn is now in ${RASHIS[res.st.saturnSign].name.en}, your own Moon sign.`, `शनि अभी ${RASHIS[res.st.saturnSign].name.hi} में, आपकी अपनी चंद्र राशि में है।`) : t(`Saturn is now in ${RASHIS[res.st.saturnSign].name.en}, the ${res.st.house}${["th", "st", "nd", "rd"][res.st.house % 10 > 3 || [11, 12, 13].includes(res.st.house) ? 0 : res.st.house % 10]} sign from your Moon sign.`, `शनि अभी ${RASHIS[res.st.saturnSign].name.hi} में है, आपकी चंद्र राशि से ${res.st.house}वीं राशि में।`),
              res.current && ` ${t("This period", "यह अवधि")}: ${fmt(res.current.start)} – ${fmt(res.current.end)}.`,
              !res.current && res.nextSs && ` ${t("Next Sade Sati starts", "अगली साढ़ेसाती शुरू")}: ${fmt(res.nextSs.start)}.`
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "8px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "serif", style: { fontSize: 24, margin: 0, fontWeight: 500 }, children: [
              t("Sade Sati periods for", ""),
              " ",
              rname(moon),
              " ",
              t("", "राशि की साढ़ेसाती")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: "clamp(13px,3.5vw,15px)" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Starts", "शुरू") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Peak (2nd phase)", "शिखर (दूसरा चरण)") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("3rd phase", "तीसरा चरण") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Ends", "समाप्त") })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: res.ss.map((p) => {
                const on = res.now >= p.start && res.now < p.end;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)", background: on ? "var(--bg-hover)" : void 0 }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { style: cell, children: [
                    fmt(p.start),
                    on && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chip", style: { marginLeft: 6, padding: "2px 8px", fontSize: 11 }, children: t("Now", "अभी") })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: fmt(p.phases[1]) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: fmt(p.phases[2]) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: fmt(p.end) })
                ] }, p.start);
              }) })
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "8px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "serif", style: { fontSize: 24, margin: 0, fontWeight: 500 }, children: t("Shani Dhaiya (small panoti), 1990–2060", "शनि ढैया (लघु पनौती), 1990–2060") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: "clamp(13px,3.5vw,15px)" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Type", "प्रकार") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("From", "से") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("To", "तक") })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: res.dh.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)", background: res.now >= p.start && res.now < p.end ? "var(--bg-hover)" : void 0 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: p.kind === "kantak" ? t("Kantak (4th)", "कंटक (चौथा)") : t("Ashtama (8th)", "अष्टम (आठवाँ)") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: fmt(p.start) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: fmt(p.end) })
              ] }, p.start)) })
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", style: { fontSize: 13, margin: 0 }, children: t("When Saturn turns retrograde near a sign boundary it can leave a sign and come back; the start and end dates above include those back-and-forth months. Dates are computed for the Lahiri ayanamsa and can differ by a day or two from printed panchangs.", "राशि की सीमा के पास वक्री होने पर शनि राशि छोड़कर वापस आ सकता है; ऊपर की शुरू और समाप्ति तिथियों में ये आने-जाने के महीने शामिल हैं। तारीखें लाहिड़ी अयनांश से गणित हैं और छपे पंचांगों से एक-दो दिन अलग हो सकती हैं।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: 24, gap: 12 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", style: { margin: 0 }, children: t("Sade Sati is not the same for everyone. Its effect depends on where Saturn sits in your birth chart, its strength, your Lagna and the dasha running at the time — for some people these are years of steady progress. Pt. Rajneesh Sharma reads the full chart before suggesting any remedy.", "साढ़ेसाती सबके लिए एक जैसी नहीं होती। इसका असर जन्म कुंडली में शनि की स्थिति, उसके बल, आपके लग्न और उस समय की दशा पर निर्भर है — कुछ लोगों के लिए ये साल लगातार उन्नति के होते हैं। पं. रजनीश शर्मा कोई भी उपाय बताने से पहले पूरी कुंडली देखते हैं।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "12px" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vedic-astrology", className: "btn btn-sm", children: t("Get your chart read", "कुंडली दिखाएँ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/yantra-shop", className: "btn-ghost btn-sm", children: t("Yantras", "यंत्र") })
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "18px", maxWidth: 940 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t(`Sade Sati and Dhaiya in ${YEAR}`, `${YEAR} में साढ़ेसाती और ढैया`),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("— all 12 rashis", "— सभी 12 राशियाँ") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", style: { margin: 0 }, children: t(`Saturn begins ${YEAR} in Pisces, moves into Aries in early June, turns retrograde and slips back into Pisces in October, and re-enters Aries for good in February ${YEAR + 1}. So in mid-${YEAR} the Sade Sati of Aquarius pauses and Taurus begins its own, and the Dhaiya moves from Leo and Sagittarius to Virgo and Capricorn — and back again for the last months of the year.`, `${YEAR} की शुरुआत में शनि मीन राशि में है, जून की शुरुआत में मेष में जाता है, अक्टूबर में वक्री होकर मीन में लौटता है और फरवरी ${YEAR + 1} में स्थायी रूप से मेष में आता है। इसलिए ${YEAR} के मध्य में कुंभ की साढ़ेसाती थमती है और वृषभ की शुरू होती है, और ढैया सिंह व धनु से हटकर कन्या व मकर पर आती है — और साल के अंतिम महीनों में फिर लौटती है।`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: "clamp(13px,3.5vw,15px)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Rashi", "राशि") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t(`1 Jan ${YEAR}`, `1 जनवरी ${YEAR}`) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t(`1 Jul ${YEAR}`, `1 जुलाई ${YEAR}`) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t(`31 Dec ${YEAR}`, `31 दिसंबर ${YEAR}`) })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: yearTable.map((x) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...cell, whiteSpace: "nowrap" }, children: rname(x.r) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: x.a.kind === "free" ? "muted" : void 0, style: cell, children: t(STATUS[x.a.kind]) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: x.m.kind === "free" ? "muted" : void 0, style: cell, children: t(STATUS[x.m.kind]) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: x.b.kind === "free" ? "muted" : void 0, style: cell, children: t(STATUS[x.b.kind]) })
            ] }, x.r)) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "prose", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: t("The three phases", "तीन चरण") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Each phase lasts about two and a half years — the time Saturn takes to cross one sign. The first phase (Saturn in the 12th from the Moon) is traditionally linked with expenses and travel, the second (over the Moon itself) is the most intense and affects the mind and health, and the third (2nd from the Moon) touches family and finances as things settle.", "हर चरण लगभग ढाई साल का होता है — जितना समय शनि एक राशि पार करने में लेता है। पहला चरण (चंद्र से बारहवाँ शनि) परंपरा से खर्च और यात्रा से जुड़ा है, दूसरा (चंद्रमा के ऊपर) सबसे तीव्र और मन व स्वास्थ्य पर असर डालता है, और तीसरा (चंद्र से दूसरा) परिवार और धन को छूता है जब हालात सँभलने लगते हैं।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: t("Shani Dhaiya", "शनि ढैया") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Dhaiya (two and a half years) is the shorter Saturn period when Saturn is 4th from the Moon (Kantak Shani — home, mother, peace of mind) or 8th from the Moon (Ashtama Shani — health, obstacles, sudden changes).", "ढैया (ढाई साल) शनि की छोटी अवधि है जब शनि चंद्र से चौथा (कंटक शनि — घर, माता, मानसिक शांति) या आठवाँ (अष्टम शनि — स्वास्थ्य, बाधाएँ, अचानक बदलाव) होता है।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: t("Traditional remedies", "परंपरागत उपाय") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Commonly followed: reciting the Hanuman Chalisa or the Shani mantra “Om Sham Shanaishcharaya Namah” on Saturdays, offering mustard oil and black sesame, feeding the poor and workers, and honest, disciplined work — Saturn rewards effort. Gemstones such as blue sapphire should never be worn without a full chart check.", "आमतौर पर किए जाने वाले उपाय: शनिवार को हनुमान चालीसा या शनि मंत्र “ॐ शं शनैश्चराय नमः” का जाप, सरसों का तेल और काले तिल अर्पण, ग़रीबों और मज़दूरों को भोजन, और ईमानदार, अनुशासित परिश्रम — शनि मेहनत का फल देते हैं। नीलम जैसे रत्न पूरी कुंडली दिखाए बिना कभी न पहनें।") })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L("Sade Sati — questions", "साढ़ेसाती — प्रश्न-उत्तर"), items: [
          [L("How is Sade Sati calculated?", "साढ़ेसाती की गणना कैसे होती है?"), L("From the Moon sign. It starts when Saturn enters the sign just before your Moon sign and ends when it leaves the sign just after — three signs of about two and a half years each.", "चंद्र राशि से। यह तब शुरू होती है जब शनि आपकी राशि से ठीक पिछली राशि में आता है और तब खत्म होती है जब अगली राशि से निकलता है — लगभग ढाई-ढाई साल की तीन राशियाँ।")],
          [L("How many times does Sade Sati come in life?", "जीवन में साढ़ेसाती कितनी बार आती है?"), L("Saturn goes round the zodiac in about 29.5 years, so Sade Sati comes about every 30 years — two or three times in a lifetime.", "शनि लगभग 29.5 साल में राशिचक्र का चक्कर लगाता है, इसलिए साढ़ेसाती लगभग हर 30 साल में आती है — जीवन में दो या तीन बार।")],
          [L("Is Sade Sati always bad?", "क्या साढ़ेसाती हमेशा बुरी होती है?"), L("No. If Saturn is a benefic for your Lagna, well placed or exalted in the birth chart, Sade Sati can bring promotion, property and maturity. It mainly asks for patience and hard work.", "नहीं। अगर शनि आपके लग्न के लिए शुभ है, जन्म कुंडली में अच्छी स्थिति में या उच्च का है, तो साढ़ेसाती पदोन्नति, संपत्ति और परिपक्वता भी दे सकती है। यह मुख्यतः धैर्य और मेहनत माँगती है।")],
          [L("Which rashis have Sade Sati in 2027?", "2027 में किन राशियों पर साढ़ेसाती है?"), L("Aquarius (last phase), Pisces and Aries until early June; then Pisces, Aries and Taurus. From late October 2027 to February 2028 Saturn is back in Pisces, so Aquarius, Pisces and Aries are under it again, and Taurus waits until Saturn re-enters Aries.", "जून की शुरुआत तक कुंभ (अंतिम चरण), मीन और मेष; फिर मीन, मेष और वृषभ। अक्टूबर 2027 के अंत से फरवरी 2028 तक शनि फिर मीन में रहता है, इसलिए कुंभ, मीन और मेष पर फिर साढ़ेसाती रहती है, और वृषभ की शनि के दोबारा मेष में आने पर।")]
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-tight", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap row center", style: { "--gap": "14px", justifyContent: "center" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rashifal-2027", className: "btn-ghost", children: t("Rashifal 2027", "राशिफल 2027") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rashi-nakshatra-calculator", className: "btn-ghost", children: t("Rashi & Nakshatra Calculator", "राशि और नक्षत्र कैलकुलेटर") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/guna-milan-calculator", className: "btn-ghost", children: t("Guna Milan Calculator", "गुण मिलान कैलकुलेटर") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog/shani-sade-sati-meaning-remedies", className: "btn-ghost", children: t("Sade Sati meaning & remedies", "साढ़ेसाती का अर्थ और उपाय") })
        ] }) })
      ]
    }
  );
}
export {
  SadeSati as default
};
