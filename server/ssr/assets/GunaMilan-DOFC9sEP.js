import { b as useT, r as reactExports, j as jsxRuntimeExports } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, D as DISCLAIMER } from "./Layout-k6VqlAQO.js";
import { B as Breadcrumb, F as Faq } from "./ui-CRQ2bBGu.js";
import { C as CITIES } from "./panchang-BfKxhOL3.js";
import { R as RASHIS, N as NAKSHATRAS, b as birthChart } from "./jyotish-CNDIK36J.js";
import { g as gunaMilan, v as verdict, K as KOOTAS, p as personFromNak, b as personFromMoon, n as nakRashis } from "./gunaMilan-C4QLUdQa.js";
import "stream";
import "util";
const L = (en, hi) => ({ en, hi });
const cell = { padding: "10px 12px" };
const EMPTY = { mode: "birth", date: "", time: "", noTime: false, city: "jaipur", lat: "", lon: "", off: "5.5", nak: "", rashi: "" };
function resolvePerson(p) {
  if (p.mode === "nak") {
    if (p.nak === "") return { error: true };
    const nak = +p.nak;
    const opts = nakRashis(nak);
    const rashi = p.rashi !== "" && opts.includes(+p.rashi) ? +p.rashi : opts[0];
    return { person: personFromNak(nak, rashi) };
  }
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(p.date);
  const tm = /^(\d{1,2}):(\d{2})/.exec(p.time);
  if (!d || +d[1] < 1900 || +d[1] > 2100 || !p.noTime && !tm) return { error: true };
  let place;
  if (p.city === "other") {
    const lat = parseFloat(p.lat);
    const lon = parseFloat(p.lon);
    const off = parseFloat(p.off);
    if (![lat, lon, off].every(Number.isFinite)) return { error: true };
    place = { lat, lon, utcOffset: off };
  } else {
    const c2 = CITIES.find((x) => x.id === p.city) || CITIES[0];
    place = { lat: c2.lat, lon: c2.lon, utcOffset: 5.5 };
  }
  const date = { y: +d[1], m: +d[2], d: +d[3] };
  if (p.noTime) {
    const a = birthChart(date, { h: 0, min: 0 }, place);
    const b = birthChart(date, { h: 23, min: 59 }, place);
    const mid = birthChart(date, { h: 12, min: 0 }, place);
    return { person: personFromMoon(mid.moon), warn: a.nakshatra !== b.nakshatra || a.rashi !== b.rashi };
  }
  const c = birthChart(date, { h: +tm[1], min: +tm[2] }, place);
  return { person: personFromMoon(c.moon), warn: c.nearBoundary };
}
function PersonForm({ title, value, onChange }) {
  const t = useT();
  const set = (k) => (e) => onChange({ ...value, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const rashiOpts = value.nak === "" ? [] : nakRashis(+value.nak);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "card", style: { padding: "clamp(16px,3vw,24px)", gap: 14, border: "1px solid var(--line)", margin: 0, minWidth: 0 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "serif", style: { fontSize: 22, padding: "0 6px", color: "var(--gold-2)" }, children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "8px", fontSize: 14 }, role: "radiogroup", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: value.mode === "birth" ? "btn btn-sm" : "btn-ghost btn-sm", "aria-pressed": value.mode === "birth", onClick: () => onChange({ ...value, mode: "birth" }), children: t("Birth details", "जन्म विवरण") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: value.mode === "nak" ? "btn btn-sm" : "btn-ghost btn-sm", "aria-pressed": value.mode === "nak", onClick: () => onChange({ ...value, mode: "nak" }), children: t("I know the nakshatra", "मुझे नक्षत्र पता है") })
    ] }),
    value.mode === "birth" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "150px", "--gap": "12px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
          t("Date of birth", "जन्म तिथि"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", className: "input", min: "1900-01-01", max: "2100-12-31", value: value.date, onChange: set("date"), required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
          t("Time of birth", "जन्म समय"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "time", className: "input", value: value.time, onChange: set("time"), disabled: value.noTime, required: !value.noTime })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
        t("Place of birth", "जन्म स्थान"),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: "input", value: value.city, onChange: set("city"), children: [
          CITIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id, children: t(c.name, c.nameHi) }, c.id)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "other", children: t("Other place (enter coordinates)", "दूसरी जगह (निर्देशांक डालें)") })
        ] })
      ] }),
      value.city === "other" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "110px", "--gap": "10px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
          t("Latitude", "अक्षांश"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input", inputMode: "decimal", placeholder: "26.91", value: value.lat, onChange: set("lat"), required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
          t("Longitude", "देशांतर"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input", inputMode: "decimal", placeholder: "75.79", value: value.lon, onChange: set("lon"), required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
          t("UTC offset", "UTC अंतर"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input", inputMode: "decimal", placeholder: "5.5", value: value.off, onChange: set("off"), required: true })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "flex", gap: 10, alignItems: "center", fontSize: 14, color: "var(--muted)" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: value.noTime, onChange: set("noTime") }),
        " ",
        t("Birth time not known", "जन्म समय नहीं पता")
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "150px", "--gap": "12px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
        t("Nakshatra", "नक्षत्र"),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: "input", value: value.nak, onChange: (e) => onChange({ ...value, nak: e.target.value, rashi: "" }), required: true, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("Choose…", "चुनें…") }),
          NAKSHATRAS.map((n, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: i, children: t(n.name) }, n.name.en))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
        t("Rashi (Moon sign)", "राशि"),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: "input", value: value.rashi === "" ? rashiOpts[0] ?? "" : value.rashi, onChange: set("rashi"), disabled: rashiOpts.length < 2, children: [
          rashiOpts.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "—" }),
          rashiOpts.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: r, children: t(RASHIS[r].name) }, r))
        ] })
      ] })
    ] })
  ] });
}
const NOTE_TEXT = {
  nadiDosha: L("Nadi dosha: both have the same nadi, so Nadi gives 0 of 8. This is treated as the most serious mismatch, and it needs a full-chart check before deciding.", "नाड़ी दोष: दोनों की नाड़ी एक है, इसलिए नाड़ी के 8 में से 0 गुण। इसे सबसे गंभीर दोष माना जाता है; निर्णय से पहले पूरी कुंडली देखना ज़रूरी है।"),
  nadiSameRashi: L("Same nadi, but the Moon sign is the same and the nakshatras differ — classical texts treat Nadi dosha as cancelled in this case.", "नाड़ी एक है, पर राशि एक और नक्षत्र अलग हैं — शास्त्रों में इस स्थिति में नाड़ी दोष का परिहार (निरस्त) माना गया है।"),
  nadiSameNak: L("Same nadi and same nakshatra, but different Moon signs — classical texts treat Nadi dosha as cancelled in this case.", "नाड़ी और नक्षत्र एक, पर राशि अलग — शास्त्रों में इस स्थिति में नाड़ी दोष का परिहार माना गया है।"),
  bhakootDosha: L("Bhakoot dosha: the Moon signs are 2/12, 5/9 or 6/8 from each other, so Bhakoot gives 0 of 7.", "भकूट दोष: राशियाँ एक-दूसरे से 2/12, 5/9 या 6/8 पर हैं, इसलिए भकूट के 7 में से 0 गुण।"),
  bhakootLords: L("The Moon signs are 2/12, 5/9 or 6/8, but their lords are the same planet or mutual friends — this is the classical cancellation of Bhakoot dosha.", "राशियाँ 2/12, 5/9 या 6/8 पर हैं, पर उनके स्वामी एक ही ग्रह या आपस में मित्र हैं — यह भकूट दोष का शास्त्रीय परिहार है।"),
  ganaDosha: L("Gana dosha: one nature is Rakshasa and the other is not, so Gana scores low. Graha Maitri and Bhakoot are looked at alongside it.", "गण दोष: एक का गण राक्षस है और दूसरे का नहीं, इसलिए गण कम है। इसके साथ ग्रह मैत्री और भकूट भी देखे जाते हैं।")
};
function GunaMilan() {
  const t = useT();
  const [boy, setBoy] = reactExports.useState(EMPTY);
  const [girl, setGirl] = reactExports.useState(EMPTY);
  const [submitted, setSubmitted] = reactExports.useState(null);
  const [error, setError] = reactExports.useState(false);
  const result = reactExports.useMemo(() => {
    if (!submitted) return null;
    const b = resolvePerson(submitted.boy);
    const g = resolvePerson(submitted.girl);
    if (b.error || g.error) return null;
    return { ...gunaMilan(b.person, g.person), b: b.person, g: g.person, warn: b.warn || g.warn };
  }, [submitted]);
  const onSubmit = (e) => {
    e.preventDefault();
    if (resolvePerson(boy).error || resolvePerson(girl).error) {
      setError(true);
      return;
    }
    setError(false);
    setSubmitted({ boy, girl });
    setTimeout(() => {
      var _a;
      return (_a = document.getElementById("result")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };
  const r = result;
  const v = r && verdict(r.total);
  const who = (p) => `${t(NAKSHATRAS[p.nak].name)}, ${t(RASHIS[p.rashi].name)}`;
  const show = (x) => typeof x === "number" ? x : t(x);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageShell,
    {
      title: L("Guna Milan Calculator — Free 36 Gun Kundli Matching by Date of Birth", "गुण मिलान कैलकुलेटर — जन्म तिथि से मुफ़्त 36 गुण कुंडली मिलान"),
      description: L("Free Ashtakoot guna milan: enter the boy’s and girl’s birth details or nakshatra and get the score out of 36 with all 8 kootas, Nadi, Bhakoot and Gana dosha and their cancellations.", "मुफ़्त अष्टकूट गुण मिलान: लड़के और लड़की का जन्म विवरण या नक्षत्र डालें और 36 में से गुण, आठों कूट, नाड़ी, भकूट व गण दोष और उनका परिहार जानें।"),
      disclaimer: DISCLAIMER.jyotish,
      seed: 171,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "26px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L("Kundli Matching", "कुंडली मिलान"), to: "/kundli-milan" }, { label: L("Guna Milan Calculator", "गुण मिलान कैलकुलेटर") }] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
            t("Guna Milan", "गुण मिलान"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("calculator", "कैलकुलेटर") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 740 }, children: t("Free 36-gun kundli matching by the Ashtakoot method used in North India. Enter the date, time and place of birth of both — or just the nakshatra if you know it — and see all eight kootas, the total out of 36 and whether Nadi, Bhakoot or Gana dosha is present.", "उत्तर भारत में प्रचलित अष्टकूट पद्धति से मुफ़्त 36 गुण कुंडली मिलान। दोनों की जन्म तिथि, समय और स्थान डालें — या नक्षत्र पता हो तो सिर्फ़ नक्षत्र — और आठों कूट, 36 में से कुल गुण और नाड़ी, भकूट या गण दोष देखें।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit, className: "stack", style: { "--gap": "18px" }, noValidate: true, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "290px", "--gap": "18px" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(PersonForm, { title: t("Boy", "लड़का"), value: boy, onChange: setBoy }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(PersonForm, { title: t("Girl", "लड़की"), value: girl, onChange: setGirl })
            ] }),
            error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { role: "alert", style: { color: "var(--gold-2)", margin: 0 }, children: t("Please fill the date and time of birth (or tick “not known”), or choose a nakshatra, for both.", "कृपया दोनों के लिए जन्म तिथि और समय भरें (या “नहीं पता” चुनें), या नक्षत्र चुनें।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn", children: t("Match kundli", "कुंडली मिलाएँ") }) })
          ] })
        ] }) }),
        r && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "result", className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "24px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "28px", alignItems: "center" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "serif", style: { fontSize: "clamp(64px,12vw,96px)", lineHeight: 1, color: "var(--gold-2)" }, children: [
              r.total,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.4em", color: "var(--muted)" }, children: " / 36" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "6px", flex: "1 1 260px" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", style: { margin: 0 }, children: [
                t("Guna milan", "गुण मिलान"),
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("result", "परिणाम") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 18 }, children: t(v.label) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "muted", style: { fontSize: 14 }, children: [
                t("Boy", "लड़का"),
                ": ",
                who(r.b),
                " · ",
                t("Girl", "लड़की"),
                ": ",
                who(r.g)
              ] })
            ] })
          ] }),
          r.warn && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", style: { fontSize: 14, margin: 0 }, children: t("Note: for one of you the Moon was near the edge of a nakshatra or sign (or changed during the day, if the time is not known). A small change in birth time can change the result — confirm the exact time.", "ध्यान दें: किसी एक के लिए चंद्रमा नक्षत्र या राशि की सीमा के पास था (या समय न पता होने पर दिन में बदल गया)। जन्म समय में थोड़ा अंतर परिणाम बदल सकता है — सही समय की पुष्टि करें।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: "@media (max-width: 640px) { .guna-table .k-about { display: none } }" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "guna-table", style: { width: "100%", borderCollapse: "collapse", fontSize: "clamp(13px,3.6vw,15px)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { ...cell, paddingLeft: 0 }, children: t("Koota", "कूट") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Boy", "लड़का") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Girl", "लड़की") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { ...cell, textAlign: "right" }, children: t("Points", "गुण") })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
              KOOTAS.map((k) => {
                const x = r.kootas[k.key];
                const low = x.score < k.max / 2;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { style: { ...cell, paddingLeft: 0 }, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: t(k.name) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "muted k-about", style: { fontSize: 12.5 }, children: t(k.about) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: k.key === "bhakoot" ? t(RASHIS[r.b.rashi].name) : k.key === "tara" ? show(x.boy) : show(x.boy) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: k.key === "bhakoot" ? t(RASHIS[r.g.rashi].name) : show(x.girl) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { style: { ...cell, textAlign: "right", whiteSpace: "nowrap", color: low ? "var(--muted)" : "var(--gold-2)", fontWeight: 600 }, children: [
                    x.score,
                    " / ",
                    k.max
                  ] })
                ] }, k.key);
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "2px solid var(--line)" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...cell, paddingLeft: 0 }, colSpan: 3, children: /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: t("Total", "कुल") }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { style: { ...cell, textAlign: "right", fontWeight: 700, color: "var(--gold-2)" }, children: [
                  r.total,
                  " / 36"
                ] })
              ] })
            ] })
          ] }) }),
          r.notes.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "stack", style: { "--gap": "10px" }, children: r.notes.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "body", style: { margin: 0 }, children: [
            "• ",
            t(NOTE_TEXT[n])
          ] }, n)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: 24, gap: 12 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", style: { margin: 0 }, children: t("Guna milan compares only the Moon’s position. It does not check Manglik dosha, the 7th house, the dashas running at the time of marriage or the strength of the two charts — and a high score with a weak 7th house, or a low score with strong charts, is common. Pt. Rajneesh Sharma reads both full horoscopes before advising on a marriage.", "गुण मिलान सिर्फ़ चंद्रमा की स्थिति की तुलना करता है। इसमें मांगलिक दोष, सप्तम भाव, विवाह के समय चल रही दशा या दोनों कुंडलियों की मज़बूती नहीं देखी जाती — ऊँचे गुण पर कमज़ोर सप्तम भाव, या कम गुण पर मज़बूत कुंडलियाँ, आम बात है। पं. रजनीश शर्मा विवाह की सलाह से पहले दोनों पूरी कुंडलियाँ देखते हैं।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "12px" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/kundli-milan", className: "btn btn-sm", children: t("Get full kundli matching", "पूरा कुंडली मिलान कराएँ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/manglik-dosha-calculator", className: "btn-ghost btn-sm", children: t("Check Manglik dosha", "मांगलिक दोष जाँचें") })
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "22px", maxWidth: 920 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("The 8 kootas and", "8 कूट और"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("their 36 points", "उनके 36 गुण") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "prose", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Ashtakoot milan compares the Moon’s nakshatra and rashi of the bride and groom on eight counts. Each koota carries more points than the one before, from Varna (1) to Nadi (8), so the later ones weigh more. The total is out of 36.", "अष्टकूट मिलान में वर और वधू के चंद्र नक्षत्र और राशि की आठ आधारों पर तुलना होती है। हर कूट के गुण पिछले से एक ज़्यादा हैं — वर्ण (1) से नाड़ी (8) तक — इसलिए बाद वाले कूट ज़्यादा महत्त्व रखते हैं। कुल गुण 36 होते हैं।") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: 15 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: "#" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Koota", "कूट") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Max", "अधिकतम") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("What it checks", "क्या देखता है") })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: KOOTAS.map((k, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", style: cell, children: i + 1 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...cell, whiteSpace: "nowrap" }, children: t(k.name) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: k.max }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", style: cell, children: t(k.about) })
            ] }, k.key)) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "serif", style: { fontSize: 26, margin: 0, fontWeight: 500 }, children: t("What the score means", "गुणों का अर्थ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid", style: { "--min": "200px", "--gap": "12px" }, children: [[0, "var(--muted)"], [18, "var(--text)"], [25, "var(--gold-2)"], [33, "var(--gold-2)"]].map(([n, c]) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card", style: { padding: 18, gap: 4 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: c, fontWeight: 600 }, children: t(verdict(n).label) }) }, n)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "prose", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("18 is the traditional minimum. But the points are only half the story: a match with 26 points and Nadi dosha is usually looked at more carefully than one with 20 points and no dosha. The three doshas that matter most are Nadi (same nadi, 0 of 8), Bhakoot (Moon signs 2/12, 5/9 or 6/8, 0 of 7) and Gana (Rakshasa with Deva or Manushya).", "18 परंपरागत न्यूनतम है। पर गुण आधी बात हैं: 26 गुण और नाड़ी दोष वाले मिलान को अक्सर 20 गुण और बिना दोष वाले मिलान से ज़्यादा ध्यान से देखा जाता है। सबसे अहम तीन दोष हैं — नाड़ी (एक ही नाड़ी, 8 में 0), भकूट (राशियाँ 2/12, 5/9 या 6/8, 7 में 0) और गण (राक्षस के साथ देव या मनुष्य)।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Classical texts also give cancellations (parihara). Nadi dosha is treated as cancelled when both have the same rashi but different nakshatras, or the same nakshatra but different rashis. Bhakoot dosha is cancelled when the two Moon-sign lords are the same planet or friends. This calculator shows the cancellations it finds but keeps the plain score, as most panchangs do.", "शास्त्रों में परिहार भी बताए गए हैं। राशि एक और नक्षत्र अलग हों, या नक्षत्र एक और राशि अलग हों, तो नाड़ी दोष का परिहार माना जाता है। दोनों राशियों के स्वामी एक ही ग्रह या मित्र हों तो भकूट दोष का परिहार होता है। यह कैलकुलेटर मिले हुए परिहार दिखाता है, पर ज़्यादातर पंचांगों की तरह मूल गुण ही रखता है।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Different software use slightly different tables for Vashya, Yoni and Gana, so another website may show a score 1–2 points apart. The Moon positions here use the Lahiri ayanamsa, as in Indian panchangs.", "अलग-अलग सॉफ़्टवेयर वश्य, योनि और गण के लिए थोड़ी अलग तालिकाएँ लेते हैं, इसलिए किसी दूसरी वेबसाइट पर गुण 1–2 अंक अलग आ सकते हैं। यहाँ चंद्र स्थिति लाहिड़ी अयनांश से है, जैसे भारतीय पंचांगों में।") })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L("Guna milan — questions", "गुण मिलान — प्रश्न-उत्तर"), items: [
          [L("How many gunas should match for marriage?", "शादी के लिए कितने गुण मिलने चाहिए?"), L("Traditionally at least 18 of 36. 25 and above is considered good. But doshas such as Nadi and Bhakoot, and the full charts, matter as much as the number.", "परंपरागत रूप से 36 में से कम से कम 18। 25 या अधिक अच्छा माना जाता है। पर नाड़ी और भकूट जैसे दोष और पूरी कुंडली भी उतनी ही अहम हैं।")],
          [L("Can I match kundli by name only?", "क्या सिर्फ़ नाम से कुंडली मिलान हो सकता है?"), L("Name-based matching takes the nakshatra from the first letter of the name, which is often not the real birth nakshatra. Use the date and time of birth when you have them; if you know the nakshatra from the family priest, choose “I know the nakshatra”.", "नाम से मिलान में नाम के पहले अक्षर से नक्षत्र लिया जाता है, जो अक्सर असली जन्म नक्षत्र नहीं होता। जन्म तिथि और समय हो तो वही डालें; पुरोहित से नक्षत्र पता हो तो “मुझे नक्षत्र पता है” चुनें।")],
          [L("What if the birth time is not known?", "जन्म समय न पता हो तो?"), L("Tick “Birth time not known”. The Moon changes nakshatra about once a day, so the result is reliable on most days; the calculator warns you when the Moon changed nakshatra or sign that day.", "“जन्म समय नहीं पता” चुनें। चंद्रमा लगभग रोज़ एक बार नक्षत्र बदलता है, इसलिए ज़्यादातर दिनों में परिणाम सही रहता है; जिस दिन चंद्रमा ने नक्षत्र या राशि बदली हो, कैलकुलेटर चेतावनी देता है।")],
          [L("Does this check Manglik dosha?", "क्या इसमें मांगलिक दोष देखा जाता है?"), L("No. Manglik dosha depends on Mars and the houses, which need the full chart. Pandit ji checks Manglik dosha and its cancellations in the full kundli matching.", "नहीं। मांगलिक दोष मंगल और भावों पर निर्भर है, जिसके लिए पूरी कुंडली चाहिए। पंडित जी पूरे कुंडली मिलान में मांगलिक दोष और उसका परिहार देखते हैं।")],
          [L("Same nakshatra for both — is that bad?", "दोनों का नक्षत्र एक हो तो क्या बुरा है?"), L("Same nakshatra and same rashi gives 28 points but with Nadi dosha. Some nakshatras are considered acceptable for this and others not, so it is best shown to an astrologer.", "नक्षत्र और राशि दोनों एक हों तो 28 गुण आते हैं, पर नाड़ी दोष के साथ। कुछ नक्षत्रों में यह स्वीकार्य माना जाता है और कुछ में नहीं, इसलिए ज्योतिषी को दिखाना बेहतर है।")]
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-tight", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap row center", style: { "--gap": "14px", justifyContent: "center" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rashi-nakshatra-calculator", className: "btn-ghost", children: t("Find your rashi & nakshatra", "अपनी राशि और नक्षत्र जानें") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/kundli-milan", className: "btn-ghost", children: t("Kundli Milan consultation", "कुंडली मिलान परामर्श") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/nakshatra", className: "btn-ghost", children: t("Nakshatra compatibility", "नक्षत्र मिलान") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog/guna-milan-36-gunas-explained", className: "btn-ghost", children: t("36 gunas explained", "36 गुण विस्तार से") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/aaj-ka-panchang", className: "btn-ghost", children: t("Aaj Ka Panchang", "आज का पंचांग") })
        ] }) })
      ]
    }
  );
}
export {
  GunaMilan as default
};
