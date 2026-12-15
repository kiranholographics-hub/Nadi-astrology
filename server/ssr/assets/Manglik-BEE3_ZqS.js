import { b as useT, r as reactExports, j as jsxRuntimeExports } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, D as DISCLAIMER } from "./Layout-k6VqlAQO.js";
import { B as Breadcrumb, F as Faq } from "./ui-CRQ2bBGu.js";
import { C as CITIES } from "./panchang-BfKxhOL3.js";
import { b as birthChart, j as julianDay, R as RASHIS, d as dms } from "./jyotish-CNDIK36J.js";
import { a as planetLongitude } from "./planets-C2NIJiXD.js";
import "stream";
import "util";
const L = (en, hi) => ({ en, hi });
const cell = { padding: "9px 10px" };
const MANGLIK_HOUSES = [1, 4, 7, 8, 12];
const ord = (n) => `${n}${["th", "st", "nd", "rd"][n % 10 > 3 || [11, 12, 13].includes(n) ? 0 : n % 10]}`;
const houseFrom = (sign, from) => (sign - from + 12) % 12 + 1;
const HOUSE_MEANING = {
  1: L("1st (self) — temper, impatience and a strong will that can dominate the partner.", "प्रथम (स्वयं) — क्रोध, अधीरता और प्रबल इच्छा जो साथी पर हावी हो सकती है।"),
  2: L("2nd (family, speech) — harsh words and friction with the in-laws; counted by some traditions only.", "द्वितीय (कुटुंब, वाणी) — कठोर वाणी और ससुराल से मनमुटाव; कुछ परंपराओं में ही गिना जाता है।"),
  4: L("4th (home, peace) — restlessness at home, property disputes and frequent moves.", "चतुर्थ (घर, सुख) — घर में अशांति, संपत्ति विवाद और बार-बार स्थान परिवर्तन।"),
  7: L("7th (spouse) — the strongest placement: arguments, ego clashes and delay in marriage.", "सप्तम (जीवनसाथी) — सबसे प्रबल स्थिति: वाद-विवाद, अहं का टकराव और विवाह में देरी।"),
  8: L("8th (longevity) — sudden upheavals, health of the spouse and in-law matters.", "अष्टम (आयु) — अचानक उथल-पुथल, जीवनसाथी का स्वास्थ्य और ससुराल के मामले।"),
  12: L("12th (bed, expenses) — expenses, distance or lack of harmony in married life.", "द्वादश (शय्या, व्यय) — खर्च, दूरी या दांपत्य में सामंजस्य की कमी।")
};
function Manglik() {
  const t = useT();
  const [date, setDate] = reactExports.useState("");
  const [time, setTime] = reactExports.useState("");
  const [noTime, setNoTime] = reactExports.useState(false);
  const [city, setCity] = reactExports.useState("jaipur");
  const [custom, setCustom] = reactExports.useState({ lat: "", lon: "", off: "5.5" });
  const [input, setInput] = reactExports.useState(null);
  const [err, setErr] = reactExports.useState(false);
  const onSubmit = (e) => {
    e.preventDefault();
    const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
    const tm = /^(\d{1,2}):(\d{2})/.exec(time);
    let place;
    if (city === "other") {
      const lat = parseFloat(custom.lat);
      const lon = parseFloat(custom.lon);
      const off = parseFloat(custom.off);
      if ([lat, lon, off].every(Number.isFinite) && Math.abs(lat) < 67) place = { lat, lon, utcOffset: off };
    } else {
      const c = CITIES.find((x) => x.id === city) || CITIES[0];
      place = { lat: c.lat, lon: c.lon, utcOffset: 5.5 };
    }
    if (!d || +d[1] < 1900 || +d[1] > 2100 || !noTime && !tm || !place) {
      setErr(true);
      return;
    }
    setErr(false);
    setInput({ date: { y: +d[1], m: +d[2], d: +d[3] }, time: noTime ? { h: 12, min: 0 } : { h: +tm[1], min: +tm[2] }, place, noTime });
    setTimeout(() => {
      var _a;
      return (_a = document.getElementById("result")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };
  const r = reactExports.useMemo(() => {
    if (!input) return null;
    const { date: dt, time: tm, place, noTime: nt } = input;
    const chart = birthChart(dt, tm, place);
    const jd = julianDay(dt.y, dt.m, dt.d, tm.h, tm.min, place.utcOffset);
    const mars = planetLongitude("mars", jd);
    const jup = planetLongitude("jupiter", jd);
    const marsSign = Math.floor(mars / 30);
    const jupSign = Math.floor(jup / 30);
    const fromLagna = nt ? null : houseFrom(marsSign, chart.lagnaRashi);
    const fromMoon = houseFrom(marsSign, chart.rashi);
    const lagnaManglik = fromLagna !== null && MANGLIK_HOUSES.includes(fromLagna);
    const moonManglik = MANGLIK_HOUSES.includes(fromMoon);
    const reducers = [];
    if ([0, 7].includes(marsSign)) reducers.push(L("Mars is in its own sign (Aries or Scorpio), which classical texts say softens the dosha.", "मंगल अपनी राशि (मेष या वृश्चिक) में है, जिससे शास्त्रों के अनुसार दोष हल्का होता है।"));
    if (marsSign === 9) reducers.push(L("Mars is exalted in Capricorn, which classical texts say softens the dosha.", "मंगल मकर में उच्च का है, जिससे शास्त्रों के अनुसार दोष हल्का होता है।"));
    const jh = houseFrom(marsSign, jupSign);
    if ([1, 5, 7, 9].includes(jh)) reducers.push(jh === 1 ? L("Jupiter is in the same sign as Mars — its company is a well-known softening factor.", "गुरु मंगल के साथ उसी राशि में है — यह दोष हल्का करने वाला प्रसिद्ध योग है।") : L(`Jupiter aspects Mars (Mars is ${ord(jh)} from Jupiter) — Jupiter’s aspect is a well-known softening factor.`, `गुरु की मंगल पर दृष्टि है (मंगल गुरु से ${jh}वें भाव में) — गुरु की दृष्टि दोष हल्का करने वाला प्रसिद्ध योग है।`));
    const level = lagnaManglik ? moonManglik ? "strong" : "yes" : moonManglik ? "mild" : fromLagna === 2 ? "second" : "no";
    const near = Math.min(mars % 30, 30 - mars % 30) < 0.6;
    return { chart, mars, marsSign, fromLagna, fromMoon, level, reducers, near, nt };
  }, [input]);
  const VERDICT = {
    strong: L("Manglik — from both the Lagna and the Moon", "मांगलिक — लग्न और चंद्र दोनों से"),
    yes: L("Manglik — from the Lagna", "मांगलिक — लग्न से"),
    mild: L("Partly Manglik (anshik) — from the Moon only", "आंशिक मांगलिक — केवल चंद्र से"),
    second: L("Not Manglik by the usual rule (Mars in the 2nd is counted by some traditions)", "सामान्य नियम से मांगलिक नहीं (दूसरे भाव का मंगल कुछ परंपराओं में गिना जाता है)"),
    no: L("Not Manglik", "मांगलिक नहीं")
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageShell,
    {
      title: L("Manglik Dosha Calculator — Check Mangal Dosh by Date of Birth", "मांगलिक दोष कैलकुलेटर — जन्म तिथि से मंगल दोष जाँचें"),
      description: L("Free Manglik dosha check: enter date, time and place of birth to see which house Mars is in from the Lagna and the Moon, whether you are Manglik or partly Manglik, and the factors that cancel it.", "मुफ़्त मांगलिक दोष जाँच: जन्म तिथि, समय और स्थान डालें और देखें कि मंगल लग्न और चंद्र से किस भाव में है, आप मांगलिक या आंशिक मांगलिक हैं या नहीं, और दोष के परिहार।"),
      disclaimer: DISCLAIMER.jyotish,
      seed: 187,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "24px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L("Kundli Matching", "कुंडली मिलान"), to: "/kundli-milan" }, { label: L("Manglik Dosha Calculator", "मांगलिक दोष कैलकुलेटर") }] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
            t("Manglik dosha", "मांगलिक दोष"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("calculator", "कैलकुलेटर") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 740 }, children: t("A person is called Manglik when Mars sits in the 1st, 4th, 7th, 8th or 12th house of the birth chart. Enter the date, time and place of birth to see where Mars is from the Lagna and from the Moon, whether the dosha is full or partial, and the classical factors that soften it.", "जब जन्म कुंडली में मंगल पहले, चौथे, सातवें, आठवें या बारहवें भाव में हो तो व्यक्ति मांगलिक कहलाता है। जन्म तिथि, समय और स्थान डालें और देखें कि मंगल लग्न और चंद्र से कहाँ है, दोष पूरा है या आंशिक, और कौन-से शास्त्रीय योग इसे हल्का करते हैं।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit, className: "card", style: { padding: "clamp(18px,3vw,26px)", gap: 14 }, noValidate: true, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "190px", "--gap": "12px" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
                t("Date of birth", "जन्म तिथि"),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", className: "input", min: "1900-01-01", max: "2100-12-31", value: date, onChange: (e) => setDate(e.target.value) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
                t("Time of birth", "जन्म समय"),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "time", className: "input", value: time, onChange: (e) => setTime(e.target.value), disabled: noTime })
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
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "flex", gap: 10, alignItems: "center", fontSize: 14, color: "var(--muted)" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: noTime, onChange: (e) => setNoTime(e.target.checked) }),
              " ",
              t("Birth time not known (check from the Moon only)", "जन्म समय नहीं पता (केवल चंद्र से जाँच)")
            ] }),
            err && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { role: "alert", style: { color: "var(--gold-2)", margin: 0 }, children: t("Please enter the date and time of birth (or tick “not known”) and a valid place.", "कृपया जन्म तिथि और समय (या “नहीं पता”) और सही स्थान डालें।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn", children: t("Check Manglik dosha", "मांगलिक दोष जाँचें") }) })
          ] })
        ] }) }),
        r && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "result", className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "20px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", style: { margin: 0 }, children: t(VERDICT[r.level]) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "200px", "--gap": "12px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: 20, gap: 4 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", style: { fontSize: 11 }, children: t("Mars (Mangal)", "मंगल") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 24, color: "var(--gold-2)" }, children: t(RASHIS[r.marsSign].name) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", style: { fontSize: 14 }, children: dms(r.mars) })
            ] }),
            !r.nt && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: 20, gap: 4 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", style: { fontSize: 11 }, children: t("House from Lagna", "लग्न से भाव") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 24, color: "var(--gold-2)" }, children: t(ord(r.fromLagna), `${r.fromLagna}वाँ`) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "muted", style: { fontSize: 14 }, children: [
                t("Lagna", "लग्न"),
                ": ",
                t(RASHIS[r.chart.lagnaRashi].name)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: 20, gap: 4 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", style: { fontSize: 11 }, children: t("House from Moon", "चंद्र से भाव") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 24, color: "var(--gold-2)" }, children: t(ord(r.fromMoon), `${r.fromMoon}वाँ`) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "muted", style: { fontSize: 14 }, children: [
                t("Rashi", "राशि"),
                ": ",
                t(RASHIS[r.chart.rashi].name)
              ] })
            ] })
          ] }),
          (r.level === "strong" || r.level === "yes") && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", style: { margin: 0 }, children: t(HOUSE_MEANING[r.fromLagna]) }),
          r.level === "mild" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", style: { margin: 0 }, children: t("Mars is in a Manglik house counted from the Moon but not from the Lagna. Most astrologers treat this as a mild (anshik) dosha.", "मंगल चंद्र से गिनने पर मांगलिक भाव में है पर लग्न से नहीं। ज़्यादातर ज्योतिषी इसे हल्का (आंशिक) दोष मानते हैं।") }),
          r.level !== "no" && r.level !== "second" && r.reducers.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "8px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "serif", style: { fontSize: 22, margin: 0, fontWeight: 500 }, children: t("Factors that soften it in your chart", "आपकी कुंडली में दोष हल्का करने वाले योग") }),
            r.reducers.map((x) => /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "body", style: { margin: 0 }, children: [
              "• ",
              t(x)
            ] }, x.en))
          ] }),
          r.nt && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", style: { fontSize: 14, margin: 0 }, children: t("Without the birth time the Lagna is unknown, so only the Moon was checked. The full check needs the time.", "जन्म समय के बिना लग्न पता नहीं, इसलिए केवल चंद्र से जाँच हुई। पूरी जाँच के लिए समय चाहिए।") }),
          r.near && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", style: { fontSize: 14, margin: 0 }, children: t("Mars was very close to the edge of a sign at this time, so the house can change — confirm with a full chart.", "इस समय मंगल राशि की सीमा के बहुत पास था, इसलिए भाव बदल सकता है — पूरी कुंडली से पुष्टि करें।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: 24, gap: 12 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", style: { margin: 0 }, children: t("Manglik dosha is matched, not feared: when both partners are Manglik the dosha is considered balanced. Pt. Rajneesh Sharma checks Mars, its strength and its cancellations in both charts before advising on a marriage.", "मांगलिक दोष से डरने की नहीं, मिलान की ज़रूरत है: दोनों साथी मांगलिक हों तो दोष संतुलित माना जाता है। पं. रजनीश शर्मा विवाह की सलाह से पहले दोनों कुंडलियों में मंगल, उसका बल और परिहार देखते हैं।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "12px" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/kundli-milan", className: "btn btn-sm", children: t("Get kundli matching", "कुंडली मिलान कराएँ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/guna-milan-calculator", className: "btn-ghost btn-sm", children: t("Guna Milan Calculator", "गुण मिलान कैलकुलेटर") })
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "18px", maxWidth: 920 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Mars in each Manglik house", "हर मांगलिक भाव में"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("", "मंगल") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: "clamp(13px,3.5vw,15px)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("House", "भाव") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Traditional effect", "परंपरागत प्रभाव") })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: [1, 2, 4, 7, 8, 12].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...cell, fontWeight: 600 }, children: h }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", style: cell, children: t(HOUSE_MEANING[h]) })
            ] }, h)) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "prose", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: t("Lagna, Moon and Venus", "लग्न, चंद्र और शुक्र") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("The dosha is counted first from the Lagna (ascendant). Many astrologers also count from the Moon and from Venus; a dosha that shows only from the Moon or Venus is treated as mild. This calculator uses whole-sign houses, as in a North Indian chart.", "दोष पहले लग्न से गिना जाता है। कई ज्योतिषी चंद्र और शुक्र से भी गिनते हैं; जो दोष केवल चंद्र या शुक्र से दिखे उसे हल्का माना जाता है। यह कैलकुलेटर उत्तर भारतीय कुंडली की तरह पूर्ण राशि भाव लेता है।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: t("When the dosha is cancelled", "दोष का परिहार कब होता है") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Commonly accepted cancellations: both partners are Manglik; Mars is in its own sign (Aries, Scorpio) or exalted (Capricorn); Jupiter is with Mars or aspects it; and Mars is weak or combust. Many families also hold that the effect reduces after the age of 28. The exact rules differ between texts, which is why the full chart matters.", "आमतौर पर माने जाने वाले परिहार: दोनों साथी मांगलिक हों; मंगल अपनी राशि (मेष, वृश्चिक) या उच्च (मकर) में हो; गुरु मंगल के साथ हो या उस पर दृष्टि डाले; मंगल निर्बल या अस्त हो। कई परिवार मानते हैं कि 28 वर्ष की आयु के बाद प्रभाव कम होता है। अलग-अलग ग्रंथों में नियम अलग हैं, इसलिए पूरी कुंडली देखना ज़रूरी है।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: t("Traditional remedies", "परंपरागत उपाय") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Kumbh vivah or Ark vivah before marriage, Mangal shanti puja (Bhat puja at the Mangalnath temple in Ujjain is well known), reciting the Hanuman Chalisa and fasting on Tuesdays, and offering red lentils (masoor) are the remedies most families follow. They are done after an astrologer confirms the dosha.", "विवाह से पहले कुंभ विवाह या अर्क विवाह, मंगल शांति पूजा (उज्जैन के मंगलनाथ मंदिर की भात पूजा प्रसिद्ध है), हनुमान चालीसा का पाठ और मंगलवार का व्रत, और लाल मसूर दान — ये उपाय ज़्यादातर परिवार करते हैं। ये ज्योतिषी द्वारा दोष की पुष्टि के बाद किए जाते हैं।") })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L("Manglik dosha — questions", "मांगलिक दोष — प्रश्न-उत्तर"), items: [
          [L("How do I know if I am Manglik?", "कैसे पता करें कि मैं मांगलिक हूँ?"), L("Check which house Mars occupies from your Lagna. If it is the 1st, 4th, 7th, 8th or 12th (and in some traditions the 2nd), you are Manglik. The calculator above does this from your birth details.", "देखें कि मंगल आपके लग्न से किस भाव में है। अगर पहले, चौथे, सातवें, आठवें या बारहवें (कुछ परंपराओं में दूसरे) में है तो आप मांगलिक हैं। ऊपर का कैलकुलेटर जन्म विवरण से यही जाँचता है।")],
          [L("Can a Manglik marry a non-Manglik?", "क्या मांगलिक का विवाह गैर-मांगलिक से हो सकता है?"), L("Yes, if the dosha is cancelled in the chart or is mild, or if the partner’s chart has strong balancing factors. Many such marriages are happy; the decision should come from matching both full charts.", "हाँ, अगर कुंडली में दोष का परिहार हो या दोष हल्का हो, या साथी की कुंडली में मज़बूत संतुलन हो। ऐसे कई विवाह सुखी हैं; निर्णय दोनों पूरी कुंडलियों के मिलान से होना चाहिए।")],
          [L("What is anshik (partial) Manglik?", "आंशिक मांगलिक क्या है?"), L("When Mars is in a Manglik house only from the Moon or Venus, not from the Lagna — or when the dosha is present but softened by a cancellation. It is usually considered mild.", "जब मंगल केवल चंद्र या शुक्र से मांगलिक भाव में हो, लग्न से नहीं — या दोष हो पर परिहार से हल्का हो गया हो। इसे आमतौर पर हल्का माना जाता है।")],
          [L("Does Manglik dosha end at 28?", "क्या मांगलिक दोष 28 साल में खत्म हो जाता है?"), L("It is a popular belief that Mars matures at 28 and the effect softens, but there is no single classical rule that the dosha disappears. A chart check is the reliable way.", "यह प्रचलित मान्यता है कि मंगल 28 वर्ष में परिपक्व होता है और प्रभाव हल्का होता है, पर ऐसा कोई एक शास्त्रीय नियम नहीं कि दोष समाप्त हो जाता है। कुंडली जाँच ही भरोसेमंद तरीका है।")]
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-tight", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap row center", style: { "--gap": "14px", justifyContent: "center" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog/manglik-dosha-meaning-cancellation-remedies", className: "btn-ghost", children: t("Manglik dosha: meaning & remedies", "मांगलिक दोष: अर्थ और उपाय") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/guna-milan-calculator", className: "btn-ghost", children: t("Guna Milan Calculator", "गुण मिलान कैलकुलेटर") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/sade-sati-calculator", className: "btn-ghost", children: t("Sade Sati Calculator", "साढ़ेसाती कैलकुलेटर") })
        ] }) })
      ]
    }
  );
}
export {
  Manglik as default
};
