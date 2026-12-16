import { b as useT, u as useApp, r as reactExports, j as jsxRuntimeExports } from "../entry-server.js";
import { u as useSearchParams, L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, D as DISCLAIMER } from "./Layout-DEtBv-8T.js";
import { B as Breadcrumb, F as Faq } from "./ui-CRQ2bBGu.js";
import { C as CITIES, t as todayIST, p as parseIso, s as sameDate, d as dayTimings, b as fmtDate, f as fmt, a as addDays, i as isoDate } from "./panchang-BfKxhOL3.js";
import { R as RASHIS } from "./jyotish-CNDIK36J.js";
import { d as dailyPanchang, u as upcomingTithis, i as istParts } from "./dailyPanchang-ByHaxELo.js";
import "stream";
import "util";
const L = (en, hi) => ({ en, hi });
const cell = { padding: "10px 12px" };
function AajKaPanchang() {
  const t = useT();
  const { lang } = useApp();
  const [params, setParams] = useSearchParams();
  const city = CITIES.find((c) => c.id === params.get("city")) || CITIES[0];
  const today = todayIST();
  const date = parseIso(params.get("date")) || today;
  const isToday = sameDate(date, today);
  const cityName = t(city.name, city.nameHi);
  const p = reactExports.useMemo(() => dailyPanchang(date, city), [date.y, date.m, date.d, city.id]);
  const d = reactExports.useMemo(() => dayTimings(date, city), [date.y, date.m, date.d, city.id]);
  const upcoming = reactExports.useMemo(() => upcomingTithis(Date.now() / 864e5 + 24405875e-1), [today.y, today.m, today.d]);
  const set = (next) => {
    const c = next.city ?? city.id;
    const dt = next.date ?? date;
    const q = {};
    if (c !== "jaipur") q.city = c;
    if (!sameDate(dt, today)) q.date = isoDate(dt);
    setParams(q, { replace: true });
  };
  const till = (min) => {
    const days = Math.floor(min / 1440);
    const when = fmt(min, lang);
    if (days <= 0) return when;
    const dd = addDays(date, days);
    return `${when}, ${dd.d} ${new Date(Date.UTC(dd.y, dd.m - 1, dd.d)).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-GB", { month: "short", timeZone: "UTC" })}`;
  };
  const chain = (arr) => arr.map((x, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "block" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { style: { color: i === 0 ? "var(--gold-2)" : void 0, fontWeight: i === 0 ? 600 : 500 }, children: t(x.name) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", children: t(` till ${till(x.end)}`, ` — ${till(x.end)} तक`) })
  ] }, i));
  const istText = (jd) => {
    const { date: dd, minutes } = istParts(jd);
    return `${dd.d}/${dd.m} ${fmt(minutes, lang)}`;
  };
  const rows = [
    [L("Tithi", "तिथि"), chain(p.tithi)],
    [L("Nakshatra", "नक्षत्र"), chain(p.nakshatra)],
    [L("Yoga", "योग"), chain(p.yoga)],
    [L("Karana", "करण"), chain(p.karana)],
    [L("Vara (weekday)", "वार"), t(fmtDate(date, "en").split(",")[0], fmtDate(date, "hi").split(",")[0])],
    [L("Paksha", "पक्ष"), t(p.paksha)],
    [L("Month (Purnimanta, North India)", "मास (पूर्णिमांत, उत्तर भारत)"), `${p.adhik ? t("Adhik ", "अधिक ") : ""}${t(p.purnimanta)}`],
    [L("Month (Amanta)", "मास (अमांत)"), `${p.adhik ? t("Adhik ", "अधिक ") : ""}${t(p.amanta)}`],
    [L("Vikram Samvat · Shaka", "विक्रम संवत · शक"), `${p.vikram} · ${p.shaka}`],
    [L("Moon sign at sunrise", "सूर्योदय पर चंद्र राशि"), t(RASHIS[p.moonRashi].name)],
    [L("Sun sign (sidereal)", "सूर्य राशि (निरयन)"), t(RASHIS[p.sunRashi].name)]
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageShell,
    {
      title: L("Aaj Ka Panchang Jaipur — Today’s Tithi, Nakshatra, Yoga, Karana", "आज का पंचांग जयपुर — आज की तिथि, नक्षत्र, योग, करण"),
      description: L("Today’s panchang for Jaipur and other Indian cities: tithi, nakshatra, yoga and karana with end times, paksha, Hindu month, Vikram Samvat, sunrise, Rahu Kaal and Abhijit muhurat, plus the next Ekadashi, Purnima and Amavasya.", "जयपुर और दूसरे शहरों का आज का पंचांग: तिथि, नक्षत्र, योग और करण समाप्ति समय के साथ, पक्ष, हिंदू मास, विक्रम संवत, सूर्योदय, राहु काल और अभिजीत मुहूर्त, साथ में अगली एकादशी, पूर्णिमा और अमावस्या।"),
      disclaimer: DISCLAIMER.jyotish,
      seed: 167,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "24px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L("Aaj Ka Panchang", "आज का पंचांग") }] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
            t("Aaj Ka Panchang —", "आज का पंचांग —"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: cityName })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 720 }, children: t(`The five limbs of the day for ${city.name} — tithi, nakshatra, yoga, karana and vara — as they stand at sunrise, with the time each one ends.`, `${city.nameHi} के लिए दिन के पाँच अंग — तिथि, नक्षत्र, योग, करण और वार — सूर्योदय के समय जैसे हैं, और हर एक कब समाप्त होता है।`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "serif", style: { fontSize: 24 }, children: [
            fmtDate(date, lang),
            isToday ? ` · ${t("today", "आज")}` : ""
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid", style: { "--min": "200px", "--gap": "14px" }, children: [
            [t("Tithi", "तिथि"), `${t(p.paksha).split(" ")[0]} ${t(p.tithi[0].name)}`],
            [t("Nakshatra", "नक्षत्र"), t(p.nakshatra[0].name)],
            [t("Sunrise · Sunset", "सूर्योदय · सूर्यास्त"), `${fmt(p.sunrise, lang)} · ${fmt(p.sunset, lang)}`],
            [t("Rahu Kaal", "राहु काल"), `${fmt(d.rahu.start, lang)} – ${fmt(d.rahu.end, lang)}`]
          ].map(([k, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: 20, gap: 6 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", style: { letterSpacing: ".2em", fontSize: 12 }, children: k }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 24, color: "var(--gold-2)" }, children: v })
          ] }, k)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "10px 14px", alignItems: "center" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", style: { flexDirection: "row", alignItems: "center", gap: 10 }, htmlFor: "pc-city", children: [
              t("City", "शहर"),
              /* @__PURE__ */ jsxRuntimeExports.jsx("select", { id: "pc-city", className: "input", style: { width: "auto", padding: "10px 14px" }, value: city.id, onChange: (e) => set({ city: e.target.value }), children: CITIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id, children: t(c.name, c.nameHi) }, c.id)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "8px", alignItems: "center" }, role: "group", "aria-label": t("Date", "तारीख"), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn-ghost btn-sm", onClick: () => set({ date: addDays(date, -1) }), "aria-label": t("Previous day", "पिछला दिन"), children: "‹" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", className: "input", style: { width: "auto", padding: "9px 12px" }, value: isoDate(date), onChange: (e) => {
                const x = parseIso(e.target.value);
                if (x) set({ date: x });
              }, "aria-label": t("Date", "तारीख") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn-ghost btn-sm", onClick: () => set({ date: addDays(date, 1) }), "aria-label": t("Next day", "अगला दिन"), children: "›" }),
              !isToday && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn-ghost btn-sm", onClick: () => set({ date: today }), children: t("Today", "आज") })
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "24px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Panchang", "पंचांग"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t(`for ${city.name}`, `— ${city.nameHi}`) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: 15 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map(([k, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { ...cell, textAlign: "left", fontWeight: 500, color: "var(--muted)", width: "38%", verticalAlign: "top" }, children: t(k) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...cell, lineHeight: 1.7 }, children: v })
          ] }, k.en)) }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "serif", style: { fontSize: 24, margin: 0, fontWeight: 500 }, children: t("Good and bad times today", "आज के शुभ और अशुभ समय") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid", style: { "--min": "200px", "--gap": "12px" }, children: [
            [t("Abhijit Muhurat", "अभिजीत मुहूर्त"), p.abhijit, true],
            [t("Rahu Kaal", "राहु काल"), d.rahu, false],
            [t("Yamaganda", "यमगंड"), d.yamaganda, false],
            [t("Gulika Kaal", "गुलिक काल"), d.gulika, false]
          ].map(([k, r, good]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: "14px 18px", gap: 4 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontWeight: 600 }, children: [
              k,
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "muted", style: { fontSize: 12, fontWeight: 400 }, children: [
                "· ",
                good ? t("auspicious", "शुभ") : t("avoid", "टालें")
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "muted", style: { fontVariantNumeric: "tabular-nums" }, children: [
              fmt(r.start, lang),
              " – ",
              fmt(r.end, lang)
            ] })
          ] }, k)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "muted", style: { fontSize: 14 }, children: [
            t("Day and night Choghadiya for this date: ", "इस तारीख का दिन और रात का चौघड़िया: "),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: `${city.id === "jaipur" ? "/rahu-kaal-jaipur" : `/rahu-kaal/${city.id}`}${isToday ? "" : `?date=${isoDate(date)}`}`, children: [
              t(`Rahu Kaal & Choghadiya, ${city.name}`, `राहु काल और चौघड़िया, ${city.nameHi}`),
              " →"
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "24px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Next Ekadashi, Purnima", "अगली एकादशी, पूर्णिमा"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("and Amavasya", "और अमावस्या") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: 15 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Tithi", "तिथि") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Begins (IST)", "आरंभ (IST)") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Ends (IST)", "समाप्ति (IST)") })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: upcoming.map((x) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { style: { ...cell, whiteSpace: "nowrap" }, children: [
                x.kind === "ekadashi" ? `${t(x.paksha)} ` : "",
                t(x.name)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", style: { ...cell, whiteSpace: "nowrap" }, children: x.start ? istText(x.start) : t("running now", "अभी चल रही") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", style: { ...cell, whiteSpace: "nowrap" }, children: istText(x.end) })
            ] }, x.end)) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "body", style: { margin: 0 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/ekadashi-2027", children: [
              t("Ekadashi 2027 — full list", "एकादशी 2027 — पूरी सूची"),
              " →"
            ] }),
            " · ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/purnima-amavasya-2027", children: [
              t("Purnima & Amavasya 2027", "पूर्णिमा और अमावस्या 2027"),
              " →"
            ] }),
            " · ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/pradosh-vrat-2027", children: [
              t("Pradosh Vrat 2027", "प्रदोष व्रत 2027"),
              " →"
            ] }),
            " · ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/masik-shivratri-2027", children: [
              t("Masik Shivratri 2027", "मासिक शिवरात्रि 2027"),
              " →"
            ] }),
            " · ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/hindu-calendar-2027", children: [
              t("Hindu Calendar 2027", "हिंदू कैलेंडर 2027"),
              " →"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", style: { fontSize: 14 }, children: t("These are the tithi times. The day a vrat is kept follows its own rules (for example the tithi at sunrise, or at moonrise for some Purnima fasts), so the fasting date can be the next day.", "ये तिथि के समय हैं। व्रत किस दिन रखा जाए, इसके अपने नियम हैं (जैसे सूर्योदय के समय की तिथि, या कुछ पूर्णिमा व्रतों में चंद्रोदय के समय की), इसलिए व्रत की तारीख अगले दिन भी हो सकती है।") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "22px", maxWidth: 900 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("What the five limbs", "पंचांग के पाँच अंग"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("of the panchang mean", "क्या बताते हैं") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "prose", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Panchang means “five limbs”. Tithi is the lunar day: each is the time the Moon takes to move 12° ahead of the Sun, so there are 30 in a lunar month — 15 in the bright half (Shukla Paksha, ending at Purnima) and 15 in the dark half (Krishna Paksha, ending at Amavasya). A tithi can last from about 19 to 26 hours, which is why one is sometimes skipped or repeated.", "पंचांग का अर्थ है “पाँच अंग”। तिथि चंद्र दिवस है: चंद्रमा को सूर्य से 12° आगे जाने में जितना समय लगता है, वह एक तिथि है, इसलिए चंद्र मास में 30 तिथियाँ होती हैं — 15 शुक्ल पक्ष में (पूर्णिमा तक) और 15 कृष्ण पक्ष में (अमावस्या तक)। एक तिथि लगभग 19 से 26 घंटे की होती है, इसीलिए कभी कोई तिथि छूट जाती है या दो दिन रहती है।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Nakshatra is the Moon’s lunar mansion — one of 27 divisions of 13°20′. Yoga comes from adding the Sun’s and Moon’s longitudes, again in 27 parts; Vyatipata and Vaidhriti are avoided for auspicious work. Karana is half a tithi: seven movable karanas repeat through the month and four fixed ones fall around Amavasya. Vishti, also called Bhadra, is avoided for new beginnings. Vara is the weekday, counted from sunrise to sunrise.", "नक्षत्र चंद्रमा का स्थान है — 13°20′ के 27 भागों में से एक। योग सूर्य और चंद्रमा के भोगांश को जोड़कर निकलता है, फिर 27 भागों में; व्यतीपात और वैधृति शुभ काम में टाले जाते हैं। करण आधी तिथि है: सात चर करण पूरे मास दोहराते हैं और चार स्थिर करण अमावस्या के आसपास आते हैं। विष्टि, जिसे भद्रा भी कहते हैं, नई शुरुआत में टाली जाती है। वार सप्ताह का दिन है, जो सूर्योदय से सूर्योदय तक गिना जाता है।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("North India, including Rajasthan, follows the purnimanta calendar, where a month ends at Purnima; Gujarat, Maharashtra and the south follow amanta, where it ends at Amavasya. The Shukla Paksha has the same month name in both; in Krishna Paksha the purnimanta name is one month ahead. When no solar sankranti falls between two new moons, that lunar month is Adhik (extra) Maas.", "राजस्थान सहित उत्तर भारत पूर्णिमांत पंचांग मानता है, जिसमें मास पूर्णिमा पर समाप्त होता है; गुजरात, महाराष्ट्र और दक्षिण भारत अमांत मानते हैं, जिसमें मास अमावस्या पर समाप्त होता है। शुक्ल पक्ष में दोनों में मास का नाम एक ही होता है; कृष्ण पक्ष में पूर्णिमांत का नाम एक मास आगे होता है। जब दो अमावस्याओं के बीच कोई संक्रांति नहीं पड़ती, तो वह चंद्र मास अधिक मास होता है।") })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L("Panchang — questions", "पंचांग — प्रश्न-उत्तर"), items: [
          [L("Why does the panchang change from city to city?", "पंचांग शहर के अनुसार क्यों बदलता है?"), L("The tithi, nakshatra and yoga end at the same moment everywhere, but the day is counted from local sunrise. So the limb “at sunrise” and times like Rahu Kaal and Abhijit muhurat differ between cities.", "तिथि, नक्षत्र और योग हर जगह एक ही क्षण पर समाप्त होते हैं, पर दिन स्थानीय सूर्योदय से गिना जाता है। इसलिए “सूर्योदय पर” का अंग और राहु काल, अभिजीत मुहूर्त जैसे समय शहरों में अलग होते हैं।")],
          [L("How is this panchang calculated?", "यह पंचांग कैसे निकाला जाता है?"), L("From the positions of the Sun and Moon computed with standard astronomical formulas, the Lahiri ayanamsa used by Indian panchangs, and the real sunrise of the city. End times usually match printed panchangs within a minute or two.", "मानक खगोलीय सूत्रों से निकाली गई सूर्य और चंद्रमा की स्थिति, भारतीय पंचांगों में प्रचलित लाहिड़ी अयनांश और शहर के असली सूर्योदय से। समाप्ति समय आमतौर पर छपे पंचांगों से एक-दो मिनट के अंदर मिलते हैं।")],
          [L("What is Abhijit Muhurat?", "अभिजीत मुहूर्त क्या है?"), L("The eighth of the fifteen muhurtas of the day, around local noon. It is considered auspicious for most work, though many avoid it on Wednesdays.", "दिन के पंद्रह मुहूर्तों में आठवाँ, स्थानीय दोपहर के आसपास। इसे ज़्यादातर कामों के लिए शुभ माना जाता है, हालाँकि बुधवार को कई लोग इसे टालते हैं।")],
          [L("Can I choose a muhurat from this page?", "क्या इस पेज से मुहूर्त चुन सकते हैं?"), L("It shows the day’s general quality. A muhurat for marriage, griha pravesh or a business opening also looks at your own chart, the lagna at that time and the planets’ positions — that needs a consultation.", "यह दिन की सामान्य स्थिति दिखाता है। विवाह, गृह प्रवेश या व्यापार शुरू करने के मुहूर्त में आपकी अपनी कुंडली, उस समय का लग्न और ग्रहों की स्थिति भी देखी जाती है — इसके लिए परामर्श चाहिए।")]
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-tight", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap row center", style: { "--gap": "14px", justifyContent: "center" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vedic-astrology", className: "btn", children: t("Ask for a muhurat", "मुहूर्त पूछें") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rashi-nakshatra-calculator", className: "btn-ghost", children: t("Find your rashi & nakshatra", "अपनी राशि और नक्षत्र जानें") })
        ] }) })
      ]
    }
  );
}
export {
  AajKaPanchang as default
};
