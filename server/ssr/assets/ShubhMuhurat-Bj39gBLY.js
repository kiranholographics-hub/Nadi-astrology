import { b as useT, u as useApp, r as reactExports, j as jsxRuntimeExports } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, D as DISCLAIMER } from "./Layout-k6VqlAQO.js";
import { B as Breadcrumb, F as Faq } from "./ui-CRQ2bBGu.js";
import { v as vivahMuhurats, g as grihaPraveshMuhurats, a as vahanMuhurats, m as mundanMuhurats, d as annaprashanMuhurats, b as byMonth } from "./muhurat-Co8QAIrl.js";
import { C as CITIES, M as MONTH_NAMES, b as fmtDate } from "./panchang-BfKxhOL3.js";
import { i as istParts } from "./dailyPanchang-ByHaxELo.js";
import "stream";
import "util";
import "./festivals-g1cPxWGT.js";
import "./jyotish-CNDIK36J.js";
import "./planets-C2NIJiXD.js";
const L = (en, hi) => ({ en, hi });
const YEAR = 2027;
const cell = { padding: "8px 6px", textAlign: "center" };
const KINDS = [
  {
    id: "vivah",
    fn: vivahMuhurats,
    to: `/vivah-muhurat-${YEAR}`,
    name: L("Vivah (marriage)", "विवाह"),
    short: L("Vivah", "विवाह"),
    about: L("Weddings — avoided in Kharmas, Chaturmas and while Jupiter or Venus is combust.", "शादी — खरमास, चातुर्मास और गुरु या शुक्र अस्त होने पर टाली जाती है।")
  },
  {
    id: "griha",
    fn: grihaPraveshMuhurats,
    to: `/griha-pravesh-muhurat-${YEAR}`,
    name: L("Griha pravesh", "गृह प्रवेश"),
    short: L("Griha", "गृह"),
    about: L("Entering a new home — the strictest list: fixed and soft nakshatras, no Tuesday or Sunday.", "नए घर में प्रवेश — सबसे कड़ी सूची: स्थिर और मृदु नक्षत्र, मंगलवार और रविवार नहीं।")
  },
  {
    id: "vahan",
    fn: vahanMuhurats,
    to: `/vahan-kharid-muhurat-${YEAR}`,
    name: L("Vahan kharid (vehicle)", "वाहन खरीद"),
    short: L("Vahan", "वाहन"),
    about: L("Buying a car or bike — open all year except Adhik maas and Pitru Paksha.", "कार या बाइक खरीदना — अधिक मास और पितृ पक्ष को छोड़ पूरे साल।")
  },
  {
    id: "mundan",
    fn: mundanMuhurats,
    to: `/mundan-muhurat-${YEAR}`,
    name: L("Mundan", "मुंडन"),
    short: L("Mundan", "मुंडन"),
    about: L("A child’s first haircut — not done in Chaturmas.", "बच्चे के पहले बाल उतारना — चातुर्मास में नहीं।")
  },
  {
    id: "annaprashan",
    fn: annaprashanMuhurats,
    to: `/annaprashan-muhurat-${YEAR}`,
    name: L("Annaprashan", "अन्नप्राशन"),
    short: L("Anna", "अन्न"),
    about: L("A baby’s first rice — through the whole year, as the child’s age decides the month.", "शिशु को पहली बार अन्न — पूरे साल, क्योंकि महीना बच्चे की उम्र तय करती है।")
  }
];
const list = (names, lg) => names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} ${lg === "hi" ? "और" : "and"} ${names[names.length - 1]}`;
function ShubhMuhurat() {
  const t = useT();
  const { lang } = useApp();
  const rows = reactExports.useMemo(() => KINDS.map((k) => {
    const r = k.fn(YEAR, CITIES[0]);
    return { ...k, r, months: byMonth(r.days).map((xs) => xs.length) };
  }), []);
  const [vivah, , vahan] = rows;
  const dShort = (d, lg) => `${d.d} ${MONTH_NAMES[lg][d.m - 1]}`;
  const jdShort = (jd, lg) => dShort(istParts(jd).date, lg);
  const ch = vivah.r.chaturmas;
  const pitru = vahan.r.pitru;
  const total = (k) => k.r.days.length;
  const quiet = vivah.months.map((n, i) => n ? null : i).filter((x) => x !== null);
  const sum = (lg) => list(rows.map((k) => `${total(k)} ${lg === "hi" ? k.name.hi : k.name.en.replace(/ \(.*/, "").toLowerCase()}`), lg);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageShell,
    {
      title: L(`Shubh Muhurat ${YEAR} — All Auspicious Dates in One Place`, `शुभ मुहूर्त ${YEAR} — सभी शुभ तारीखें एक जगह`),
      description: L(`Shubh muhurat ${YEAR} month by month: vivah, griha pravesh, vehicle purchase, mundan and annaprashan dates, Abujh days, and the periods to avoid.`, `${YEAR} के शुभ मुहूर्त महीनेवार: विवाह, गृह प्रवेश, वाहन खरीद, मुंडन और अन्नप्राशन की तारीखें, अबूझ मुहूर्त और टालने वाली अवधि।`),
      disclaimer: DISCLAIMER.jyotish,
      seed: 288,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "22px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L(`Hindu Calendar ${YEAR}`, `हिंदू कैलेंडर ${YEAR}`), to: `/hindu-calendar-${YEAR}` }, { label: L(`Shubh Muhurat ${YEAR}`, `शुभ मुहूर्त ${YEAR}`) }] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
            t("Shubh Muhurat", "शुभ मुहूर्त"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: YEAR })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 780 }, children: t(
            `A muhurat is a stretch of time when the panchang — nakshatra, tithi, weekday, karana and the Sun’s month — supports a particular kind of work. Each kind has its own rules, so the dates differ: ${YEAR} has ${sum("en")} days. The table below shows how many fall in each month; open a page for the full list with timings for your city.`,
            `मुहूर्त वह समय है जब पंचांग — नक्षत्र, तिथि, वार, करण और सूर्य का मास — किसी विशेष काम के अनुकूल हो। हर काम के अपने नियम हैं, इसलिए तारीखें अलग होती हैं: ${YEAR} में ${sum("hi")} के दिन हैं। नीचे की तालिका बताती है कि किस महीने में कितने हैं; अपने शहर के समय के साथ पूरी सूची के लिए संबंधित पेज खोलें।`
          ) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "14px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Muhurat days", "मुहूर्त के दिन"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t(`month by month, ${YEAR}`, `महीनेवार, ${YEAR}`) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: "clamp(13px,3.6vw,15px)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { ...cell, textAlign: "left" }, children: t("Month", "महीना") }),
              rows.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: k.to, children: t(k.short) }) }, k.id))
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
              MONTH_NAMES.en.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...cell, textAlign: "left" }, children: t(MONTH_NAMES.en[i], MONTH_NAMES.hi[i]) }),
                rows.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, className: k.months[i] ? "" : "muted", children: k.months[i] || "—" }, k.id))
              ] }, i)),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "2px solid var(--line)" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...cell, textAlign: "left" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: t("Total", "कुल") }) }),
                rows.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: total(k) }) }, k.id))
              ] })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", style: { fontSize: 14 }, children: t("Counted for Jaipur. A day near the edge of a window can move by a day in a city far to the east or west.", "जयपुर के लिए गिने गए। बहुत पूर्व या पश्चिम के शहर में किसी समय-सीमा के किनारे का दिन एक दिन आगे-पीछे हो सकता है।") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "18px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Muhurat", "मुहूर्त"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("by occasion", "काम के अनुसार") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }, children: rows.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card stack", style: { "--gap": "8px", padding: 18 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "h3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: k.to, children: t(`${k.name.en} muhurat ${YEAR}`, `${k.name.hi} मुहूर्त ${YEAR}`) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", style: { fontSize: 15 }, children: t(k.about) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { fontSize: 15 }, children: [
              t(`${total(k)} days. First dates: `, `${total(k)} दिन। पहली तारीखें: `),
              k.r.days.slice(0, 4).map((d) => t(dShort(d.date, "en"), dShort(d.date, "hi"))).join(", "),
              t("…", "…")
            ] })
          ] }, k.id)) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack prose", style: { "--gap": "14px", maxWidth: 900 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Abujh muhurat", "अबूझ मुहूर्त"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: YEAR })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("On these days the whole day is held to be auspicious, so weddings, griha pravesh and new beginnings are done without looking for a separate muhurat:", "इन दिनों पूरा दिन शुभ माना जाता है, इसलिए विवाह, गृह प्रवेश और नए काम अलग मुहूर्त देखे बिना किए जाते हैं:") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { children: vivah.r.abujh.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: t(a.name) }),
            " — ",
            fmtDate(a.date, lang)
          ] }, a.id)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("When auspicious work", "कब टाले जाते हैं"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t(`is avoided in ${YEAR}`, `शुभ काम, ${YEAR} में`) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { children: [
            vivah.r.kharmas.map((k, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: k.sign === 8 ? k.to ? t(`Kharmas (Sun in Dhanu): until ${jdShort(k.to, "en")}.`, `खरमास (सूर्य धनु में): ${jdShort(k.to, "hi")} तक।`) : t(`Kharmas (Sun in Dhanu): from ${jdShort(k.from, "en")} to mid-January ${YEAR + 1}.`, `खरमास (सूर्य धनु में): ${jdShort(k.from, "hi")} से जनवरी ${YEAR + 1} के मध्य तक।`) : t(`Malmas / Kharmas (Sun in Meena): ${jdShort(k.from, "en")} to ${jdShort(k.to, "en")}.`, `मलमास / खरमास (सूर्य मीन में): ${jdShort(k.from, "hi")} से ${jdShort(k.to, "hi")} तक।`) }, idx)),
            ch && /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t(`Chaturmas: Devshayani Ekadashi (${dShort(ch.from, "en")}) to Devuthani Ekadashi (${dShort(ch.to, "en")}).`, `चातुर्मास: देवशयनी एकादशी (${dShort(ch.from, "hi")}) से देवउठनी एकादशी (${dShort(ch.to, "hi")}) तक।`) }),
            pitru && /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t(`Pitru Paksha: ${dShort(pitru.from, "en")} to ${dShort(pitru.to, "en")} — no purchases or new beginnings.`, `पितृ पक्ष: ${dShort(pitru.from, "hi")} से ${dShort(pitru.to, "hi")} तक — खरीदारी या नई शुरुआत नहीं।`) }),
            vivah.r.asta.jupiter.map(([a, b], idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t(`Guru asta (Jupiter combust): about ${jdShort(a, "en")} to ${jdShort(b, "en")}.`, `गुरु अस्त: लगभग ${jdShort(a, "hi")} से ${jdShort(b, "hi")} तक।`) }, `j${idx}`)),
            vivah.r.asta.venus.map(([a, b], idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t(`Shukra asta (Venus combust): about ${jdShort(a, "en")} to ${jdShort(b, "en")}.`, `शुक्र अस्त: लगभग ${jdShort(a, "hi")} से ${jdShort(b, "hi")} तक।`) }, `v${idx}`))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Not every rule applies to every occasion: vehicle purchase and annaprashan go on through Kharmas and Chaturmas, while weddings and griha pravesh stop. Bhadra (Vishti karana) is removed from every list on this site.", "हर नियम हर काम पर लागू नहीं होता: वाहन खरीद और अन्नप्राशन खरमास और चातुर्मास में भी होते हैं, जबकि विवाह और गृह प्रवेश रुक जाते हैं। इस साइट की हर सूची से भद्रा (विष्टि करण) हटा दी गई है।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("A general muhurat", "सामान्य मुहूर्त"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("vs your own", "बनाम आपका अपना") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            t("These lists give panchang shuddhi — the days that are good for everyone. For an important event a jyotishi also checks the day against the person’s own chart: Chandra bala and Tara bala from the birth Moon, the lagna at the chosen time, and any dasha or transit that needs care. For a wedding, the couple’s ", "ये सूचियाँ पंचांग शुद्धि देती हैं — वे दिन जो सबके लिए शुभ हैं। किसी महत्वपूर्ण काम के लिए ज्योतिषी दिन को व्यक्ति की अपनी कुंडली से भी मिलाते हैं: जन्म चंद्र से चंद्र बल और तारा बल, चुने गए समय का लग्न, और कोई दशा या गोचर जिसमें सावधानी चाहिए। विवाह के लिए वर-वधू का "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/kundli-milan", children: t("kundli milan", "कुंडली मिलान") }),
            t(" comes first. Daily timings are on ", " पहले आता है। रोज़ का समय "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/aaj-ka-panchang", children: t("aaj ka panchang", "आज का पंचांग") }),
            t("; for a muhurat matched to your chart, ", " पर है; अपनी कुंडली के अनुसार मुहूर्त के लिए "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book", children: t("book a consultation", "परामर्श बुक करें") }),
            t(".", "।")
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L(`Shubh muhurat ${YEAR} — questions`, `शुभ मुहूर्त ${YEAR} — प्रश्न-उत्तर`), items: [
          [L(`Which months of ${YEAR} have no wedding muhurat?`, `${YEAR} के किन महीनों में विवाह मुहूर्त नहीं है?`), L(`${list(quiet.map((i) => MONTH_NAMES.en[i]), "en")}, because Chaturmas runs${ch ? ` from ${dShort(ch.from, "en")} to ${dShort(ch.to, "en")}` : ""}. Weddings resume after Devuthani Ekadashi.`, `${list(quiet.map((i) => MONTH_NAMES.hi[i]), "hi")}, क्योंकि चातुर्मास${ch ? ` ${dShort(ch.from, "hi")} से ${dShort(ch.to, "hi")} तक` : ""} चलता है। देवउठनी एकादशी के बाद विवाह फिर शुरू होते हैं।`)],
          [L("What is an Abujh muhurat?", "अबूझ मुहूर्त क्या है?"), L(`A day that is auspicious in itself, such as Akshaya Tritiya or Devuthani Ekadashi, so no separate muhurat is needed. ${YEAR} has ${vivah.r.abujh.length} of them listed above.`, `ऐसा दिन जो स्वयं में शुभ है, जैसे अक्षय तृतीया या देवउठनी एकादशी, इसलिए अलग मुहूर्त की ज़रूरत नहीं। ${YEAR} के ${vivah.r.abujh.length} अबूझ दिन ऊपर दिए गए हैं।`)],
          [L("Can I buy a car in Kharmas?", "क्या खरमास में कार खरीद सकते हैं?"), L(`Yes — vehicle purchase is not stopped by Kharmas or Chaturmas; only Adhik maas and Pitru Paksha are avoided. ${YEAR} has ${total(vahan)} vahan muhurat days.`, `हाँ — वाहन खरीद खरमास या चातुर्मास में नहीं रुकती; केवल अधिक मास और पितृ पक्ष टाले जाते हैं। ${YEAR} में ${total(vahan)} वाहन मुहूर्त दिन हैं।`)],
          [L("Why do muhurat lists from different websites differ?", "अलग-अलग वेबसाइटों की मुहूर्त सूचियाँ अलग क्यों होती हैं?"), L("Panchang traditions differ in which tithis and nakshatras they allow, whether a short window is counted, and for which city the times are worked out. Our lists state their rules on each page; your family priest’s panchang decides in case of doubt.", "पंचांग परंपराओं में अंतर है कि कौन-सी तिथियाँ और नक्षत्र मान्य हैं, छोटी अवधि गिनी जाए या नहीं, और समय किस शहर के लिए निकाला गया। हमारी सूचियाँ हर पेज पर अपने नियम बताती हैं; संदेह होने पर आपके पुरोहित का पंचांग निर्णायक है।")]
        ] })
      ]
    }
  );
}
export {
  ShubhMuhurat as default
};
