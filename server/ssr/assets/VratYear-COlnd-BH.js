import { b as useT, u as useApp, r as reactExports, j as jsxRuntimeExports } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, D as DISCLAIMER } from "./Layout-DEtBv-8T.js";
import { B as Breadcrumb, F as Faq } from "./ui-CRQ2bBGu.js";
import { w as weekday, f as fmt, W as WEEKDAYS, C as CITIES } from "./panchang-BfKxhOL3.js";
import { i as istParts, M as MONTHS } from "./dailyPanchang-ByHaxELo.js";
import { t as tithisBetween, o as observe } from "./festivals-g1cPxWGT.js";
import "stream";
import "util";
import "./jyotish-CNDIK36J.js";
const L = (en, hi) => ({ en, hi });
const cell = { padding: "9px 10px", verticalAlign: "top" };
const MON = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  hi: ["जन॰", "फ़र॰", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अग॰", "सित॰", "अक्टू॰", "नव॰", "दिस॰"]
};
const MONTH_FULL = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  hi: ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"]
};
const PRADOSH_DAY = [
  L("Ravi Pradosh", "रवि प्रदोष"),
  L("Som Pradosh", "सोम प्रदोष"),
  L("Bhaum Pradosh", "भौम प्रदोष"),
  L("Budh Pradosh", "बुध प्रदोष"),
  L("Guru Pradosh", "गुरु प्रदोष"),
  L("Shukra Pradosh", "शुक्र प्रदोष"),
  L("Shani Pradosh", "शनि प्रदोष")
];
const PRADOSH_BENEFIT = [
  L("health and long life", "स्वास्थ्य और दीर्घायु"),
  L("fulfilment of wishes", "मनोकामना पूर्ति"),
  L("relief from debt and illness", "कर्ज़ और रोग से मुक्ति"),
  L("learning and success", "विद्या और सफलता"),
  L("removal of enemies and obstacles", "शत्रु और बाधा निवारण"),
  L("marital harmony and prosperity", "दांपत्य सुख और समृद्धि"),
  L("relief from Saturn’s troubles; also kept for children", "शनि दोष से राहत; संतान के लिए भी")
];
const VRAT_PAGES = [
  { slug: "pradosh-vrat-2027", kind: "pradosh", year: 2027, seed: 292 },
  { slug: "masik-shivratri-2027", kind: "shivratri", year: 2027, seed: 293 }
];
function vratList(kind, year, city) {
  const idxs = kind === "pradosh" ? [12, 27] : [28];
  const rule = kind === "pradosh" ? "pradosh" : "nishita";
  const seen = /* @__PURE__ */ new Set();
  const ts = [...tithisBetween(year - 1), ...tithisBetween(year)];
  const out = [];
  for (const t of ts) {
    if (!idxs.includes(t.idx) || seen.has(t.start)) continue;
    seen.add(t.start);
    const o = observe(t, rule, city);
    if (o.date.y !== year) continue;
    const jdAt = (min) => Date.UTC(o.date.y, o.date.m - 1, o.date.d) / 864e5 + 24405875e-1 - 5.5 / 24 + min / 1440;
    const from = Math.max(jdAt(o.window.from), t.start);
    const to = Math.min(jdAt(o.window.to), t.end);
    const shukla = t.idx < 15;
    const month = shukla || t.adhik ? t.amanta : (t.amanta + 1) % 12;
    out.push({ t, date: o.date, from, to: to > from ? to : null, shukla, month, adhik: t.adhik, maha: kind === "shivratri" && t.amanta === 10 && !t.adhik });
  }
  return out.sort((a, b) => a.t.start - b.t.start);
}
function VratYear({ slug }) {
  const t = useT();
  const { lang } = useApp();
  const page = VRAT_PAGES.find((p) => p.slug === slug);
  const { kind, year: Y } = page;
  const city = CITIES[0];
  const list = reactExports.useMemo(() => vratList(kind, Y, city), [kind, Y]);
  const isP = kind === "pradosh";
  const time = (jd) => fmt(istParts(jd).minutes, lang);
  const at = (jd) => {
    const { date, minutes } = istParts(jd);
    return `${date.d} ${MON[lang][date.m - 1]}, ${fmt(minutes, lang)}`;
  };
  const dayText = (d) => `${d.d} ${MON[lang][d.m - 1]}, ${t(WEEKDAYS[weekday(d)])}`;
  const full = (d, lg) => `${d.d} ${MONTH_FULL[lg][d.m - 1]} ${d.y}`;
  const monthName = (x) => t(L(`${x.adhik ? "Adhik " : ""}${MONTHS[x.month].en}`, `${x.adhik ? "अधिक " : ""}${MONTHS[x.month].hi}`));
  const byDay = Array(7).fill(0);
  list.forEach((x) => {
    byDay[weekday(x.date)] += 1;
  });
  const som = list.filter((x) => weekday(x.date) === 1);
  const shani = list.filter((x) => weekday(x.date) === 6);
  const maha = list.find((x) => x.maha);
  const listDates = (xs, lg) => xs.map((x) => `${x.date.d} ${MONTH_FULL[lg][x.date.m - 1]}`).join(", ");
  const title = isP ? L(`Pradosh Vrat ${Y} — All ${list.length} Dates with Puja Time`, `प्रदोष व्रत ${Y} — सभी ${list.length} तारीखें और पूजा का समय`) : L(`Masik Shivratri ${Y} — All ${list.length} Dates with Nishita Puja Time`, `मासिक शिवरात्रि ${Y} — सभी ${list.length} तारीखें और निशीथ पूजा समय`);
  const description = isP ? L(`Pradosh vrat ${Y} list: all ${list.length} dates with pradosh kaal puja time, Som, Bhaum and Shani Pradosh, vrat vidhi and what each weekday's pradosh is kept for.`, `प्रदोष व्रत ${Y} सूची: सभी ${list.length} तारीखें प्रदोष काल पूजा समय के साथ, सोम, भौम और शनि प्रदोष, व्रत विधि और हर वार के प्रदोष का फल।`) : L(`Masik Shivratri ${Y} list: all ${list.length} monthly Shivratri dates with nishita kaal puja time, Maha Shivratri, vrat vidhi and Shiva mantras.`, `मासिक शिवरात्रि ${Y} सूची: सभी ${list.length} तारीखें निशीथ काल पूजा समय के साथ, महाशिवरात्रि, व्रत विधि और शिव मंत्र।`);
  const faq = isP ? [
    [L(`How many Pradosh vrats are there in ${Y}?`, `${Y} में कितने प्रदोष व्रत हैं?`), L(`${list.length} — one on each Trayodashi, twice a month. ${som.length} fall on a Monday (Som Pradosh) and ${shani.length} on a Saturday (Shani Pradosh).`, `${list.length} — हर त्रयोदशी को, महीने में दो बार। ${som.length} सोमवार (सोम प्रदोष) और ${shani.length} शनिवार (शनि प्रदोष) को हैं।`)],
    [L(`When is Som Pradosh in ${Y}?`, `${Y} में सोम प्रदोष कब है?`), L(som.length ? `${listDates(som, "en")}.` : `There is no Som Pradosh in ${Y}.`, som.length ? `${listDates(som, "hi")}।` : `${Y} में कोई सोम प्रदोष नहीं है।`)],
    [L(`When is Shani Pradosh in ${Y}?`, `${Y} में शनि प्रदोष कब है?`), L(shani.length ? `${listDates(shani, "en")}.` : `There is no Shani Pradosh in ${Y}.`, shani.length ? `${listDates(shani, "hi")}।` : `${Y} में कोई शनि प्रदोष नहीं है।`)],
    [L("What is pradosh kaal?", "प्रदोष काल क्या है?"), L("The twilight after sunset — about 2 hours 24 minutes (six ghatis) from sunset. The vrat is kept on the day Trayodashi falls in this window, which is why the date can differ from the day the tithi begins.", "सूर्यास्त के बाद का संध्या काल — सूर्यास्त से लगभग 2 घंटे 24 मिनट (छह घटी)। व्रत उस दिन रखा जाता है जिस दिन त्रयोदशी इस समय में हो, इसीलिए तारीख तिथि शुरू होने के दिन से अलग हो सकती है।")]
  ] : [
    [L(`How many Masik Shivratris are there in ${Y}?`, `${Y} में कितनी मासिक शिवरात्रि हैं?`), L(`${list.length}, one on every Krishna Chaturdashi.${maha ? ` The one on ${full(maha.date, "en")} is Maha Shivratri.` : ""}`, `${list.length}, हर कृष्ण चतुर्दशी को।${maha ? ` ${full(maha.date, "hi")} वाली महाशिवरात्रि है।` : ""}`)],
    [L("What is the difference between Masik Shivratri and Maha Shivratri?", "मासिक शिवरात्रि और महाशिवरात्रि में क्या अंतर है?"), L("Every Krishna Chaturdashi is a Masik (monthly) Shivratri. The one in Phalguna (Magha in the amanta calendar) is Maha Shivratri, the most important of the year.", "हर कृष्ण चतुर्दशी मासिक शिवरात्रि है। फाल्गुन (अमांत में माघ) वाली महाशिवरात्रि है, जो साल की सबसे महत्वपूर्ण है।")],
    [L("What is nishita kaal?", "निशीथ काल क्या है?"), L("The middle of the night — the eighth muhurat of the night, about 48 minutes around midnight. Shivratri is kept on the night Chaturdashi covers this time, and the main puja is done then.", "रात्रि का मध्य — रात्रि का आठवाँ मुहूर्त, आधी रात के आसपास लगभग 48 मिनट। शिवरात्रि उस रात मानी जाती है जिसमें चतुर्दशी इस समय हो, और मुख्य पूजा तभी होती है।")],
    [L("Who should keep the Masik Shivratri vrat?", "मासिक शिवरात्रि व्रत किसे रखना चाहिए?"), L("Anyone devoted to Shiva. It is traditionally kept for a good marriage, peace in the family and relief from a troubled Moon or Saturn. Many begin it from Maha Shivratri and keep it for a year.", "शिव में आस्था रखने वाला कोई भी। परंपरा से यह अच्छे विवाह, परिवार में शांति और चंद्र या शनि की पीड़ा से राहत के लिए रखा जाता है। कई लोग इसे महाशिवरात्रि से शुरू कर एक वर्ष तक रखते हैं।")]
  ];
  faq.push([L("Do these dates change by city?", "क्या ये तारीखें शहर के अनुसार बदलती हैं?"), L("The table is worked out for Jaipur. Since the day depends on sunset or midnight, a city far to the east or west can occasionally keep the vrat a day apart; the puja times also shift by a few minutes.", "तालिका जयपुर के लिए है। चूँकि दिन सूर्यास्त या आधी रात पर निर्भर है, बहुत पूर्व या पश्चिम का शहर कभी-कभी एक दिन आगे-पीछे व्रत रख सकता है; पूजा का समय भी कुछ मिनट बदलता है।")]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageShell, { title, description, disclaimer: DISCLAIMER.jyotish, seed: page.seed, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "22px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L(`Hindu Calendar ${Y}`, `हिंदू कैलेंडर ${Y}`), to: `/hindu-calendar-${Y}` }, { label: isP ? L(`Pradosh Vrat ${Y}`, `प्रदोष व्रत ${Y}`) : L(`Masik Shivratri ${Y}`, `मासिक शिवरात्रि ${Y}`) }] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
        isP ? t("Pradosh Vrat", "प्रदोष व्रत") : t("Masik Shivratri", "मासिक शिवरात्रि"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: Y })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 780 }, children: isP ? t(
        `Pradosh vrat is kept for Lord Shiva on the Trayodashi of each fortnight, with the puja in pradosh kaal — the twilight after sunset. ${Y} has ${list.length} Pradosh vrats: ${som.length} Som Pradosh on Mondays and ${shani.length} Shani Pradosh on Saturdays, which are held especially auspicious. Dates and puja times below are for Jaipur.`,
        `प्रदोष व्रत हर पक्ष की त्रयोदशी को भगवान शिव के लिए रखा जाता है, और पूजा प्रदोष काल — सूर्यास्त के बाद के संध्या काल — में होती है। ${Y} में ${list.length} प्रदोष व्रत हैं: ${som.length} सोमवार को सोम प्रदोष और ${shani.length} शनिवार को शनि प्रदोष, जो विशेष शुभ माने जाते हैं। नीचे की तारीखें और पूजा समय जयपुर के लिए हैं।`
      ) : t(
        `Masik Shivratri is the monthly night of Shiva, kept on every Krishna Chaturdashi with the main puja at nishita kaal, around midnight. ${Y} has ${list.length} of them${maha ? `; the one on ${full(maha.date, "en")} is Maha Shivratri` : ""}. Dates and nishita puja times below are for Jaipur.`,
        `मासिक शिवरात्रि शिव की मासिक रात्रि है, जो हर कृष्ण चतुर्दशी को मनाई जाती है और मुख्य पूजा निशीथ काल, आधी रात के आसपास होती है। ${Y} में ${list.length} मासिक शिवरात्रि हैं${maha ? `; ${full(maha.date, "hi")} वाली महाशिवरात्रि है` : ""}। नीचे की तारीखें और निशीथ पूजा समय जयपुर के लिए हैं।`
      ) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "14px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
        isP ? t(`Pradosh vrat ${Y}`, `प्रदोष व्रत ${Y}`) : t(`Masik Shivratri ${Y}`, `मासिक शिवरात्रि ${Y}`),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("— full list", "— पूरी सूची") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: "clamp(13px,3.6vw,15px)" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Date", "तारीख") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: isP ? t("Pradosh", "प्रदोष") : t("Month", "मास") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: isP ? t("Puja time (pradosh kaal)", "पूजा समय (प्रदोष काल)") : t("Nishita puja", "निशीथ पूजा") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Tithi", "तिथि") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: list.map((x) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...cell, whiteSpace: "nowrap", fontWeight: 600 }, children: dayText(x.date) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { style: { ...cell, color: "var(--gold-2)" }, children: [
            isP ? t(PRADOSH_DAY[weekday(x.date)]) : x.maha ? t("Maha Shivratri", "महाशिवरात्रि") : t("Masik Shivratri", "मासिक शिवरात्रि"),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "muted", style: { fontSize: 12 }, children: [
              monthName(x),
              " · ",
              t(x.shukla ? L("Shukla", "शुक्ल") : L("Krishna", "कृष्ण"))
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...cell, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }, children: x.to ? `${time(x.from)} – ${time(x.to)}` : "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "muted", style: { ...cell, fontSize: 13, fontVariantNumeric: "tabular-nums" }, children: [
            at(x.t.start),
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            t("to ", "से "),
            at(x.t.end)
          ] })
        ] }, x.t.start)) })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack prose", style: { "--gap": "14px", maxWidth: 900 }, children: [
      isP ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
          t("Pradosh by", "वार के अनुसार"),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("weekday", "प्रदोष") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("The day of the week gives each Pradosh its name and, by tradition, its particular blessing:", "सप्ताह का दिन हर प्रदोष को उसका नाम और, परंपरा से, उसका विशेष फल देता है:") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { children: PRADOSH_DAY.map((n, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: t(n) }),
          " — ",
          t(PRADOSH_BENEFIT[i]),
          t(` (${byDay[i]} in ${Y})`, ` (${Y} में ${byDay[i]})`)
        ] }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
          t("How to keep", "प्रदोष व्रत"),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("the Pradosh vrat", "की विधि") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Take a bath at sunrise and make a sankalp for the vrat. Most people keep a fast with fruit and milk; some take only water until the evening puja.", "सूर्योदय पर स्नान करके व्रत का संकल्प लें। अधिकतर लोग फल और दूध के साथ उपवास रखते हैं; कुछ शाम की पूजा तक केवल जल लेते हैं।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Bathe again before sunset. In pradosh kaal, offer water, milk, curd, honey and Ganga jal to the Shivling, then bel leaves, white flowers, dhatura and sandalwood.", "सूर्यास्त से पहले फिर स्नान करें। प्रदोष काल में शिवलिंग पर जल, दूध, दही, शहद और गंगाजल चढ़ाएँ, फिर बेलपत्र, सफ़ेद फूल, धतूरा और चंदन अर्पित करें।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Chant “Om Namah Shivaya” or the Mahamrityunjaya mantra, read the Pradosh vrat katha and do the aarti.", "“ॐ नमः शिवाय” या महामृत्युंजय मंत्र का जप करें, प्रदोष व्रत कथा पढ़ें और आरती करें।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Break the fast after the puja, or the next morning, with satvik food.", "पूजा के बाद, या अगली सुबह, सात्विक भोजन से व्रत खोलें।") })
        ] })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
          t("How to keep", "मासिक शिवरात्रि"),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("Masik Shivratri", "की विधि") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Fast through the day — fruit and milk, or a single satvik meal — and keep the mind on Shiva.", "दिन भर उपवास रखें — फल और दूध, या एक बार सात्विक भोजन — और मन शिव में लगाएँ।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("In the evening and again at nishita kaal, bathe the Shivling with water, milk, curd, ghee, honey and Ganga jal (panchamrit abhishek), and offer bel leaves, bhasma and white flowers.", "शाम को और फिर निशीथ काल में शिवलिंग का जल, दूध, दही, घी, शहद और गंगाजल से (पंचामृत) अभिषेक करें, और बेलपत्र, भस्म और सफ़ेद फूल अर्पित करें।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Chant “Om Namah Shivaya”, the Shiva Panchakshara stotra or the Mahamrityunjaya mantra; many stay awake through the night.", "“ॐ नमः शिवाय”, शिव पंचाक्षर स्तोत्र या महामृत्युंजय मंत्र का जप करें; कई लोग रात भर जागरण करते हैं।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Break the fast the next morning after sunrise, within the Chaturdashi if possible.", "अगली सुबह सूर्योदय के बाद, हो सके तो चतुर्दशी के रहते, व्रत खोलें।") })
        ] }),
        maha && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          t(`Maha Shivratri ${Y} has its own page with the four prahar puja times: `, `महाशिवरात्रि ${Y} का अलग पेज चार प्रहर पूजा समय के साथ: `),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/maha-shivratri-${Y}`, children: t(`Maha Shivratri ${Y}`, `महाशिवरात्रि ${Y}`) }),
          t(".", "।")
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        t("Shiva vrats are especially recommended when the Moon or Saturn is troubled in the birth chart, or during Sade Sati — see ", "जन्म कुंडली में चंद्र या शनि पीड़ित हों, या साढ़ेसाती चल रही हो, तब शिव व्रत विशेष रूप से बताए जाते हैं — देखें "),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/shani-gochar-${Y}`, children: t(`Shani gochar ${Y}`, `शनि गोचर ${Y}`) }),
        t(". Other vrat dates of the year: ", "। साल की अन्य व्रत तारीखें: "),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/ekadashi-${Y}`, children: t("Ekadashi", "एकादशी") }),
        t(", ", ", "),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/purnima-amavasya-${Y}`, children: t("Purnima and Amavasya", "पूर्णिमा और अमावस्या") }),
        t(" and ", " और "),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: isP ? `/masik-shivratri-${Y}` : `/pradosh-vrat-${Y}`, children: isP ? t("Masik Shivratri", "मासिक शिवरात्रि") : t("Pradosh vrat", "प्रदोष व्रत") }),
        t(".", "।")
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: isP ? L(`Pradosh vrat ${Y} — questions`, `प्रदोष व्रत ${Y} — प्रश्न-उत्तर`) : L(`Masik Shivratri ${Y} — questions`, `मासिक शिवरात्रि ${Y} — प्रश्न-उत्तर`), items: faq })
  ] });
}
export {
  VRAT_PAGES,
  VratYear as default
};
