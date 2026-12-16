import { b as useT, u as useApp, r as reactExports, j as jsxRuntimeExports } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, D as DISCLAIMER } from "./Layout-DEtBv-8T.js";
import { B as Breadcrumb, F as Faq } from "./ui-CRQ2bBGu.js";
import { w as weekday, W as WEEKDAYS, f as fmt, C as CITIES } from "./panchang-BfKxhOL3.js";
import { y as yearTithis, i as istParts } from "./dailyPanchang-ByHaxELo.js";
import "stream";
import "util";
import "./jyotish-CNDIK36J.js";
const L = (en, hi) => ({ en, hi });
const cell = { padding: "10px 12px" };
const MON = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  hi: ["जन॰", "फ़र॰", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अग॰", "सित॰", "अक्टू॰", "नव॰", "दिस॰"]
};
function TithiYear({ kind, year }) {
  const t = useT();
  const { lang } = useApp();
  const city = CITIES[0];
  const list = reactExports.useMemo(() => yearTithis(year, city, kind === "ekadashi" ? ["ekadashi"] : ["purnima", "amavasya"]), [year, kind]);
  const dayText = (d) => `${d.d} ${MON[lang][d.m - 1]}, ${t(WEEKDAYS[weekday(d)])}`;
  const at = (jd) => {
    const { date, minutes } = istParts(jd);
    return `${date.d} ${MON[lang][date.m - 1]}, ${fmt(minutes, lang)}`;
  };
  const table = (rows, showFest) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: 15 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Date", "तारीख") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: kind === "ekadashi" ? t("Ekadashi", "एकादशी") : t("Name", "नाम") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Tithi begins", "तिथि आरंभ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Tithi ends", "तिथि समाप्त") }),
      showFest && /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Also", "विशेष") })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map((x) => {
      const wd = weekday(x.day);
      const special = x.kind === "amavasya" && (wd === 1 ? L("Somvati Amavasya", "सोमवती अमावस्या") : wd === 6 ? L("Shani Amavasya", "शनि अमावस्या") : null);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...cell, whiteSpace: "nowrap", fontWeight: 600 }, children: dayText(x.day) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { style: { ...cell, whiteSpace: "nowrap", color: "var(--gold-2)" }, children: [
          t(x.name),
          kind === "ekadashi" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "muted", style: { fontSize: 12 }, children: [
            " · ",
            t(x.paksha)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", style: { ...cell, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }, children: at(x.start) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", style: { ...cell, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }, children: at(x.end) }),
        showFest && /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: [x.festival && t(x.festival), special && t(special)].filter(Boolean).join(" · ") })
      ] }, x.start);
    }) })
  ] }) });
  const isE = kind === "ekadashi";
  const purnimas = list.filter((x) => x.kind === "purnima");
  const amavasyas = list.filter((x) => x.kind === "amavasya");
  const somvati = amavasyas.filter((x) => weekday(x.day) === 1);
  const adhik = list.find((x) => x.adhik);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageShell,
    {
      title: isE ? L(`Ekadashi ${year} List — All Ekadashi Dates with Tithi Timings`, `एकादशी ${year} सूची — सभी एकादशी की तारीख और तिथि समय`) : L(`Purnima & Amavasya ${year} — Full Moon and New Moon Dates with Timings`, `पूर्णिमा और अमावस्या ${year} — सभी तारीख और तिथि समय`),
      description: isE ? L(`All ${list.length} Ekadashi fasts of ${year} with their names, dates, and the exact time each Ekadashi tithi begins and ends (IST), worked out for Jaipur.`, `${year} की सभी ${list.length} एकादशी — नाम, तारीख और हर एकादशी तिथि के आरंभ व समाप्ति का सटीक समय (IST), जयपुर के अनुसार।`) : L(`Every Purnima and Amavasya of ${year} with dates and exact tithi start and end times (IST), Somvati Amavasya and the festivals that fall on them.`, `${year} की हर पूर्णिमा और अमावस्या — तारीख, तिथि के आरंभ और समाप्ति का सटीक समय (IST), सोमवती अमावस्या और इन पर पड़ने वाले त्योहार।`),
      disclaimer: DISCLAIMER.jyotish,
      seed: isE ? 171 : 173,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "24px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: isE ? L(`Ekadashi ${year}`, `एकादशी ${year}`) : L(`Purnima & Amavasya ${year}`, `पूर्णिमा और अमावस्या ${year}`) }] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "h1 rise", children: isE ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            t("Ekadashi", "एकादशी"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: year }),
            " ",
            t("— full list", "— पूरी सूची")
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            t("Purnima & Amavasya", "पूर्णिमा और अमावस्या"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: year })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 760 }, children: isE ? t(`There are ${list.length} Ekadashis in ${year}${adhik ? `, including the Adhik Maas Ekadashis` : ""}. The date shown is the day on which Ekadashi is current at sunrise in Jaipur — the day the fast is generally kept — with the exact time the tithi begins and ends.`, `${year} में ${list.length} एकादशी हैं${adhik ? ", अधिक मास की एकादशी सहित" : ""}। दी गई तारीख वह दिन है जब जयपुर में सूर्योदय के समय एकादशी हो — जिस दिन आमतौर पर व्रत रखा जाता है — साथ में तिथि के आरंभ और समाप्ति का सटीक समय।`) : t(`${year} has ${purnimas.length} Purnimas and ${amavasyas.length} Amavasyas${somvati.length ? `, with ${somvati.length} Somvati Amavasya${somvati.length > 1 ? "s" : ""}` : ""}. Each date is the day the tithi is current at sunrise in Jaipur, with its exact start and end time.`, `${year} में ${purnimas.length} पूर्णिमा और ${amavasyas.length} अमावस्या हैं${somvati.length ? `, जिनमें ${somvati.length} सोमवती अमावस्या` : ""}। हर तारीख वह दिन है जब जयपुर में सूर्योदय के समय तिथि हो, साथ में आरंभ और समाप्ति का सटीक समय।`) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "28px" }, children: [
          isE ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
              t("All Ekadashi dates", "सभी एकादशी तारीख"),
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: year })
            ] }),
            table(list, false)
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
              t("Purnima dates", "पूर्णिमा तारीख"),
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: year })
            ] }),
            table(purnimas, true),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
              t("Amavasya dates", "अमावस्या तारीख"),
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: year })
            ] }),
            table(amavasyas, true)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", style: { fontSize: 14 }, children: isE ? t("Times are in IST. When Ekadashi covers two sunrises, Smarta households usually fast on the first day and Vaishnava (ISKCON) followers often on the second; outside India the date can differ by a day. Parana (breaking the fast) is done on Dwadashi, after sunrise.", "समय IST में हैं। जब एकादशी दो सूर्योदयों तक रहे, तो स्मार्त परिवार आमतौर पर पहले दिन और वैष्णव (इस्कॉन) अक्सर दूसरे दिन व्रत रखते हैं; भारत के बाहर तारीख एक दिन अलग हो सकती है। पारण (व्रत खोलना) द्वादशी को सूर्योदय के बाद होता है।") : t("Times are in IST. Some observances follow the moon at night or in the evening rather than sunrise — Sharad Purnima, Holika Dahan and some Purnima vrats among them — so they can fall a day earlier than the date shown. Shraddha on Amavasya follows the afternoon.", "समय IST में हैं। कुछ पर्व सूर्योदय नहीं, बल्कि रात या शाम के चंद्रमा से मनाए जाते हैं — जैसे शरद पूर्णिमा, होलिका दहन और कुछ पूर्णिमा व्रत — इसलिए वे दी गई तारीख से एक दिन पहले हो सकते हैं। अमावस्या का श्राद्ध दोपहर के समय से होता है।") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "wrap stack", style: { "--gap": "22px", maxWidth: 900 }, children: isE ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("What is", "एकादशी"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("Ekadashi?", "क्या है?") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "prose", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Ekadashi is the eleventh tithi of each half of the lunar month, so it comes twice a month — once in Shukla Paksha (the waxing Moon) and once in Krishna Paksha (the waning Moon). It is dedicated to Lord Vishnu, and each of the 24 Ekadashis of the year has its own name and story; in a year with Adhik Maas there are two more, Padmini and Parama.", "एकादशी चंद्र मास के हर पक्ष की ग्यारहवीं तिथि है, इसलिए यह महीने में दो बार आती है — शुक्ल पक्ष (बढ़ता चंद्रमा) में और कृष्ण पक्ष (घटता चंद्रमा) में। यह भगवान विष्णु को समर्पित है, और साल की 24 एकादशियों में हर एक का अपना नाम और कथा है; अधिक मास वाले साल में दो और होती हैं — पद्मिनी और परमा।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("The fast traditionally begins after a light meal on Dashami and is broken (parana) on Dwadashi after sunrise. Grains and rice are avoided on Ekadashi; many keep a phalahar fast of fruit, milk and sabudana, and Nirjala Ekadashi is kept without water. Those who are unwell, pregnant, elderly or on medication should keep a lighter fast.", "व्रत परंपरा से दशमी को हल्के भोजन के बाद शुरू होता है और द्वादशी को सूर्योदय के बाद खोला (पारण) जाता है। एकादशी पर अन्न और चावल नहीं खाए जाते; कई लोग फल, दूध और साबूदाना का फलाहार करते हैं, और निर्जला एकादशी बिना पानी के रखी जाती है। बीमार, गर्भवती, बुज़ुर्ग या दवा लेने वाले लोग हल्का व्रत रखें।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Some Ekadashis are especially observed: Nirjala (Jyeshtha), Devshayani (Ashadha), when Lord Vishnu is said to go to sleep and Chaturmas begins, and Devutthana or Prabodhini (Kartika), when he wakes and the marriage season opens with Tulsi Vivah. Mokshada Ekadashi in Margashirsha is also Gita Jayanti.", "कुछ एकादशी विशेष रूप से मानी जाती हैं: निर्जला (ज्येष्ठ), देवशयनी (आषाढ़), जब भगवान विष्णु शयन करते हैं और चातुर्मास शुरू होता है, और देवउठनी या प्रबोधिनी (कार्तिक), जब वे जागते हैं और तुलसी विवाह के साथ विवाह का मौसम शुरू होता है। मार्गशीर्ष की मोक्षदा एकादशी गीता जयंती भी है।") })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Purnima and Amavasya", "पूर्णिमा और अमावस्या"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("in brief", "संक्षेप में") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "prose", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Purnima is the full-Moon tithi that ends Shukla Paksha, when the Moon is 168°–180° ahead of the Sun. It is kept for Satyanarayan katha, holy baths, charity and many festivals — Guru Purnima, Raksha Bandhan, Buddha Purnima and Kartik Purnima among them. In the purnimanta calendar of North India a month ends on Purnima.", "पूर्णिमा पूरे चंद्रमा की तिथि है जो शुक्ल पक्ष को समाप्त करती है, जब चंद्रमा सूर्य से 168°–180° आगे होता है। इस दिन सत्यनारायण कथा, पवित्र स्नान, दान और कई त्योहार होते हैं — गुरु पूर्णिमा, रक्षा बंधन, बुद्ध पूर्णिमा और कार्तिक पूर्णिमा आदि। उत्तर भारत के पूर्णिमांत पंचांग में मास पूर्णिमा पर समाप्त होता है।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Amavasya is the new-Moon tithi that ends Krishna Paksha. It is the day for tarpan and shraddha for the ancestors, and Diwali falls on Kartika Amavasya. An Amavasya on a Monday is Somvati Amavasya, observed with a holy bath and prayers to Lord Shiva; on a Saturday it is Shani Amavasya, linked to Saturn remedies.", "अमावस्या नए चंद्रमा की तिथि है जो कृष्ण पक्ष को समाप्त करती है। यह पितरों के तर्पण और श्राद्ध का दिन है, और दीपावली कार्तिक अमावस्या को होती है। सोमवार की अमावस्या सोमवती अमावस्या है, जिसमें पवित्र स्नान और भगवान शिव की पूजा होती है; शनिवार की अमावस्या शनि अमावस्या है, जो शनि के उपायों से जुड़ी है।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Neither is considered suitable for starting new work like a marriage or griha pravesh; Amavasya in particular is avoided for auspicious beginnings.", "दोनों में से कोई भी विवाह या गृह प्रवेश जैसे नए काम शुरू करने के लिए उचित नहीं माना जाता; विशेष रूप से अमावस्या शुभ शुरुआत के लिए टाली जाती है।") })
          ] })
        ] }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: isE ? L(`Ekadashi ${year} — questions`, `एकादशी ${year} — प्रश्न-उत्तर`) : L(`Purnima & Amavasya ${year} — questions`, `पूर्णिमा और अमावस्या ${year} — प्रश्न-उत्तर`), items: isE ? [
          [L(`How many Ekadashis are there in ${year}?`, `${year} में कितनी एकादशी हैं?`), L(`${list.length}, counting every Ekadashi tithi that begins in ${year}.`, `${list.length}, ${year} में शुरू होने वाली हर एकादशी तिथि को गिनकर।`)],
          ...(() => {
            const paush = list.filter((x) => x.purnimanta === 9 && !x.adhik);
            if (!paush.length) return [];
            const join = (xs, and) => xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} ${and} ${xs[xs.length - 1]}`;
            const en = join(paush.map((x) => `${x.name.en} on ${x.day.d} ${MON.en[x.day.m - 1]}`), "and");
            const hi = join(paush.map((x) => `${x.name.hi} ${x.day.d} ${MON.hi[x.day.m - 1]} को`), "और");
            return [[L(`When is Paush Ekadashi in ${year}?`, `${year} में पौष एकादशी कब है?`), L(`The Ekadashis of the month of Paush in ${year} are ${en}. Paush Putrada Ekadashi, in the bright half, is kept for the well-being of children; Saphala Ekadashi, in the dark half, for success in work.`, `${year} में पौष मास की एकादशी: ${hi}। शुक्ल पक्ष की पौष पुत्रदा एकादशी संतान के कल्याण के लिए और कृष्ण पक्ष की सफला एकादशी कार्य में सफलता के लिए रखी जाती है।`)]];
          })(),
          [L("Why do two calendars show different dates for the same Ekadashi?", "एक ही एकादशी की तारीख दो कैलेंडर में अलग क्यों?"), L("When Ekadashi is current at two sunrises, or when Dashami runs into the early morning, Smarta and Vaishnava traditions choose different days. The place also matters, because the day is counted from local sunrise.", "जब एकादशी दो सूर्योदयों पर हो, या दशमी सुबह-सुबह तक चले, तो स्मार्त और वैष्णव परंपराएँ अलग दिन चुनती हैं। जगह भी मायने रखती है, क्योंकि दिन स्थानीय सूर्योदय से गिना जाता है।")],
          [L("When should I break the Ekadashi fast?", "एकादशी व्रत कब खोलें?"), L("On Dwadashi, after sunrise and before Dwadashi tithi ends. Many avoid the first quarter of Dwadashi (Hari Vasar) and prefer the morning.", "द्वादशी को, सूर्योदय के बाद और द्वादशी तिथि समाप्त होने से पहले। कई लोग द्वादशी का पहला चौथाई भाग (हरि वासर) टालते हैं और सुबह का समय चुनते हैं।")],
          [L("Is the Ekadashi date the same in Delhi, Mumbai and abroad?", "क्या दिल्ली, मुंबई और विदेश में एकादशी की तारीख एक ही है?"), L("Within India it is almost always the same day. Abroad, especially in the Americas, the local sunrise can make it a day earlier or later.", "भारत में लगभग हमेशा एक ही दिन होती है। विदेश में, ख़ासकर अमेरिका में, स्थानीय सूर्योदय के कारण एक दिन पहले या बाद हो सकती है।")]
        ] : [
          [L("Is Purnima the same as the full Moon?", "क्या पूर्णिमा और पूर्ण चंद्रमा एक ही हैं?"), L("Purnima is the tithi that ends at the exact full Moon, so it covers the hours before it. The astronomical full Moon is the moment Purnima tithi ends.", "पूर्णिमा वह तिथि है जो ठीक पूर्ण चंद्रमा पर समाप्त होती है, इसलिए उससे पहले के घंटे इसमें आते हैं। खगोलीय पूर्ण चंद्रमा वह क्षण है जब पूर्णिमा तिथि समाप्त होती है।")],
          [L("What is Somvati Amavasya?", "सोमवती अमावस्या क्या है?"), L(`An Amavasya that falls on a Monday. ${somvati.length ? `In ${year} it falls on ${somvati.map((x) => `${x.day.d}/${x.day.m}`).join(", ")}.` : ""}`, `सोमवार को पड़ने वाली अमावस्या। ${somvati.length ? `${year} में यह ${somvati.map((x) => `${x.day.d}/${x.day.m}`).join(", ")} को है।` : ""}`)],
          [L("Which day is Purnima vrat kept?", "पूर्णिमा व्रत किस दिन रखें?"), L("Many keep the vrat on the day the Moon rises during Purnima tithi, which can be the day before the date shown here. Satyanarayan puja is usually done on the evening of that day.", "कई लोग उस दिन व्रत रखते हैं जब पूर्णिमा तिथि में चंद्रोदय हो, जो यहाँ दी गई तारीख से एक दिन पहले हो सकता है। सत्यनारायण पूजा आमतौर पर उसी दिन शाम को होती है।")]
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-tight", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap row center", style: { "--gap": "14px", justifyContent: "center" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/aaj-ka-panchang", className: "btn-ghost", children: t("Aaj Ka Panchang", "आज का पंचांग") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/hindu-calendar-${year}`, className: "btn-ghost", children: t(`Hindu Calendar ${year}`, `हिंदू कैलेंडर ${year}`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: isE ? `/purnima-amavasya-${year}` : `/ekadashi-${year}`, className: "btn-ghost", children: isE ? t(`Purnima & Amavasya ${year}`, `पूर्णिमा और अमावस्या ${year}`) : t(`Ekadashi ${year}`, `एकादशी ${year}`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vedic-astrology", className: "btn", children: t("Ask for a muhurat", "मुहूर्त पूछें") })
        ] }) })
      ]
    }
  );
}
export {
  TithiYear as default
};
