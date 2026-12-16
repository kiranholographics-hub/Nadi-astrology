import { b as useT, r as reactExports, j as jsxRuntimeExports } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, D as DISCLAIMER } from "./Layout-D0AJ_jQV.js";
import { B as Breadcrumb, F as Faq } from "./ui-CRQ2bBGu.js";
import { g as grihaPraveshMuhurats, b as byMonth, C as CitySelect, M as MuhuratList, G as GRIHA_NAKSHATRAS } from "./muhurat-CB8jNZaW.js";
import { C as CITIES, b as fmtDate, M as MONTH_NAMES } from "./panchang-BfKxhOL3.js";
import { i as istParts } from "./dailyPanchang-ByHaxELo.js";
import { N as NAKSHATRAS } from "./jyotish-CNDIK36J.js";
import "stream";
import "util";
import "./festivals-g1cPxWGT.js";
import "./planets-dVcXTTmh.js";
const L = (en, hi) => ({ en, hi });
const YEAR = 2027;
const list = (names, lg) => names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} ${lg === "hi" ? "और" : "and"} ${names[names.length - 1]}`;
function GrihaPravesh() {
  const t = useT();
  const [cityId, setCityId] = reactExports.useState("jaipur");
  const city = CITIES.find((c) => c.id === cityId) || CITIES[0];
  const data = reactExports.useMemo(() => grihaPraveshMuhurats(YEAR, city), [city]);
  const en = reactExports.useMemo(() => grihaPraveshMuhurats(YEAR, CITIES[0]), []);
  const months = byMonth(en.days);
  const counts = months.map((xs, i) => ({ i, n: xs.length })).filter((x) => x.n);
  const busiest = [...counts].sort((a, b) => b.n - a.n).slice(0, 2).sort((a, b) => a.i - b.i);
  const empty = months.map((xs, i) => xs.length ? null : i).filter((x) => x !== null);
  const mNames = (ids, lg) => list(ids.map((i) => MONTH_NAMES[lg][i]), lg);
  const total = en.days.length;
  const ch = en.chaturmas;
  const dShort = (d, lg) => `${d.d} ${MONTH_NAMES[lg][d.m - 1]}`;
  const jdShort = (jd, lg) => dShort(istParts(jd).date, lg);
  const nakText = (lg) => list(GRIHA_NAKSHATRAS.map((i) => NAKSHATRAS[i].name[lg]), lg);
  const ab = Object.fromEntries(en.abujh.map((a) => [a.id, a]));
  const first = en.days[0];
  const nov = months[10][0];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageShell,
    {
      title: L(`Griha Pravesh Muhurat ${YEAR} — Auspicious Dates to Move into a New Home`, `गृह प्रवेश मुहूर्त ${YEAR} — नए घर में प्रवेश की शुभ तारीखें`),
      description: L(`All ${total} griha pravesh muhurat dates of ${YEAR}, month by month, with nakshatra, tithi and timings for your city, the periods to avoid and the house-warming puja.`, `${YEAR} की सभी ${total} गृह प्रवेश मुहूर्त तारीखें, महीने के हिसाब से — नक्षत्र, तिथि और आपके शहर के समय के साथ, किन दिनों से बचें और गृह प्रवेश पूजा की विधि।`),
      disclaimer: DISCLAIMER.jyotish,
      seed: 284,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "22px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L("Vastu Consultant", "वास्तु सलाहकार"), to: "/vastu-consultant-jaipur" }, { label: L(`Griha Pravesh Muhurat ${YEAR}`, `गृह प्रवेश मुहूर्त ${YEAR}`) }] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
            t("Griha Pravesh Muhurat", "गृह प्रवेश मुहूर्त"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: YEAR })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 780 }, children: t(
            `There are ${total} days in ${YEAR} with a muhurat for entering a new home. Each one has the Moon in a fixed or soft nakshatra on a good tithi, outside Bhadra, on a day other than Tuesday or Sunday, with Jupiter and Venus visible and the Sun out of Kharmas. The most dates are in ${mNames(busiest.map((x) => x.i), "en")}; there are none in ${mNames(empty, "en")}.`,
            `${YEAR} में ${total} दिन नए घर में प्रवेश के मुहूर्त हैं। हर दिन चंद्रमा स्थिर या मृदु नक्षत्र में, शुभ तिथि पर, भद्रा के बाहर, मंगलवार और रविवार को छोड़कर, गुरु और शुक्र उदित और सूर्य खरमास से बाहर है। सबसे ज़्यादा तारीखें ${mNames(busiest.map((x) => x.i), "hi")} में हैं; ${mNames(empty, "hi")} में कोई नहीं।`
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CitySelect, { city, setCity: setCityId })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(MuhuratList, { days: data.days, heading: (i) => L(`Griha pravesh muhurat — ${MONTH_NAMES.en[i]} ${YEAR}`, `गृह प्रवेश मुहूर्त — ${MONTH_NAMES.hi[i]} ${YEAR}`) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack prose", style: { "--gap": "14px", maxWidth: 900 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Periods", "किन दिनों में"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("to avoid", "गृह प्रवेश न करें") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { children: [
            en.kharmas.map((k, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: k.sign === 8 ? k.to ? t(`Kharmas (Sun in Dhanu) until ${jdShort(k.to, "en")}.`, `खरमास (सूर्य धनु में) ${jdShort(k.to, "hi")} तक।`) : t(`Kharmas (Sun in Dhanu) from ${jdShort(k.from, "en")} into January ${YEAR + 1}.`, `खरमास (सूर्य धनु में) ${jdShort(k.from, "hi")} से जनवरी ${YEAR + 1} तक।`) : t(`Malmas (Sun in Meena): ${jdShort(k.from, "en")} to ${jdShort(k.to, "en")}.`, `मलमास (सूर्य मीन में): ${jdShort(k.from, "hi")} से ${jdShort(k.to, "hi")} तक।`) }, idx)),
            ch && /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t(`Chaturmas: ${dShort(ch.from, "en")} (Devshayani Ekadashi) to ${dShort(ch.to, "en")} (Devuthani Ekadashi).`, `चातुर्मास: ${dShort(ch.from, "hi")} (देवशयनी एकादशी) से ${dShort(ch.to, "hi")} (देवउठनी एकादशी) तक।`) }),
            en.asta.jupiter.map(([a, b], idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t(`Guru asta (Jupiter combust): about ${jdShort(a, "en")} to ${jdShort(b, "en")}.`, `गुरु अस्त: लगभग ${jdShort(a, "hi")} से ${jdShort(b, "hi")} तक।`) }, `j${idx}`)),
            en.asta.venus.map(([a, b], idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t(`Shukra asta (Venus combust): about ${jdShort(a, "en")} to ${jdShort(b, "en")}.`, `शुक्र अस्त: लगभग ${jdShort(a, "hi")} से ${jdShort(b, "hi")} तक।`) }, `v${idx}`)),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Tuesdays and Sundays, Amavasya, the Rikta tithis (Chaturthi, Navami, Chaturdashi) and Bhadra hours on any day.", "मंगलवार और रविवार, अमावस्या, रिक्ता तिथियाँ (चतुर्थी, नवमी, चतुर्दशी) और किसी भी दिन भद्रा के घंटे।") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("How the muhurat", "मुहूर्त"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("is chosen", "कैसे चुना जाता है") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t(`For entering a new house the Moon should be in a fixed (dhruva) or soft (mridu) nakshatra — ${nakText("en")} — so that the family settles and stays. The tithi should be one of the full or auspicious ones of either half of the month, and Jupiter and Venus, the planets of blessing and comfort, should not be combust.`, `नए घर में प्रवेश के लिए चंद्रमा स्थिर (ध्रुव) या मृदु नक्षत्र में होना चाहिए — ${nakText("hi")} — ताकि परिवार घर में टिके और सुख से रहे। तिथि दोनों पक्षों की शुभ तिथियों में से हो, और आशीर्वाद व सुख के ग्रह गुरु और शुक्र अस्त न हों।`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("For a particular family the date is then checked against the owner’s Moon sign, and the time of entry is fixed with a fixed lagna (Vrishabha, Simha, Vrishchika or Kumbha) rising and the 8th house empty. The main door’s direction also matters: Vastu texts link east-facing doors with some months and north- or south-facing doors with others.", "किसी परिवार के लिए फिर तारीख को मालिक की चंद्र राशि से जाँचा जाता है, और प्रवेश का समय स्थिर लग्न (वृषभ, सिंह, वृश्चिक या कुंभ) उदित होने और 8वें भाव के खाली होने पर तय किया जाता है। मुख्य द्वार की दिशा भी मायने रखती है: वास्तु ग्रंथ पूर्वमुखी द्वार को कुछ महीनों से और उत्तर या दक्षिणमुखी द्वार को दूसरे महीनों से जोड़ते हैं।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Three kinds of", "गृह प्रवेश के"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("griha pravesh", "तीन प्रकार") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Apurva — the first entry into a newly built house. This is the one that needs the full muhurat.", "अपूर्व — नए बने घर में पहला प्रवेश। पूरा मुहूर्त इसी के लिए ज़रूरी है।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Sapurva — moving back into a house after living elsewhere for a long time, or into a purchased house that was lived in before.", "सपूर्व — लंबे समय बाहर रहने के बाद घर लौटना, या पहले से रहे हुए खरीदे गए घर में जाना।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Dvandva — re-entering after a major repair or rebuilding, for example after a fire or flood.", "द्वंद्व — बड़ी मरम्मत या पुनर्निर्माण के बाद, जैसे आग या बाढ़ के बाद, फिर से प्रवेश।") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("The griha pravesh", "गृह प्रवेश"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("puja", "पूजा") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("The house is cleaned and the main door decorated with a toran of mango leaves and marigold, with a swastika and rangoli at the threshold.", "घर साफ़ किया जाता है और मुख्य द्वार पर आम के पत्तों और गेंदे का तोरण, दहलीज़ पर स्वस्तिक और रंगोली बनाई जाती है।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("At the muhurat the family enters with the right foot first, the lady of the house carrying a kalash of water with a coconut on it.", "मुहूर्त के समय परिवार दायाँ पैर पहले रखकर प्रवेश करता है, घर की स्वामिनी नारियल रखा जल-कलश लेकर।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Ganesh puja, Vastu puja and Navagraha shanti are done, usually with a small havan.", "गणेश पूजा, वास्तु पूजा और नवग्रह शांति की जाती है, सामान्यतः छोटे हवन के साथ।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Milk is boiled in the new kitchen until it rises over the rim — a sign of plenty — and the first food offered is a sweet.", "नई रसोई में दूध तब तक उबाला जाता है जब तक वह उफन न जाए — समृद्धि का संकेत — और पहला भोग मीठे का होता है।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Brahmins or guests are fed, and the family stays in the house that night rather than leaving it empty.", "ब्राह्मणों या अतिथियों को भोजन कराया जाता है, और परिवार उस रात घर में ही रहता है, उसे खाली नहीं छोड़ता।") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            t("Planning the layout before you move? Pt. Rajneesh Sharma also gives ", "घर में जाने से पहले व्यवस्था तय कर रहे हैं? पं. रजनीश शर्मा "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vastu-consultant-jaipur", children: t("Vastu consultation in Jaipur", "जयपुर में वास्तु परामर्श") }),
            t(" and ", " और "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/online-vastu-consultation", children: t("online Vastu consultation", "ऑनलाइन वास्तु परामर्श") }),
            t(". For weddings see ", " भी देते हैं। विवाह के लिए "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/vivah-muhurat-${YEAR}`, children: t(`Vivah Muhurat ${YEAR}`, `विवाह मुहूर्त ${YEAR}`) }),
            t(", and for the daily panchang the ", " देखें, और रोज़ के पंचांग के लिए "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/hindu-calendar-${YEAR}`, children: t(`Hindu Calendar ${YEAR}`, `हिंदू कैलेंडर ${YEAR}`) }),
            t(".", "।")
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L(`Griha pravesh ${YEAR} — questions`, `गृह प्रवेश ${YEAR} — प्रश्न-उत्तर`), items: [
          [L(`How many griha pravesh muhurats are there in ${YEAR}?`, `${YEAR} में गृह प्रवेश के कितने मुहूर्त हैं?`), L(`${total} days, the first on ${fmtDate(first.date, "en")}. The most are in ${mNames(busiest.map((x) => x.i), "en")}.`, `${total} दिन, पहला ${fmtDate(first.date, "hi")} को। सबसे ज़्यादा ${mNames(busiest.map((x) => x.i), "hi")} में हैं।`)],
          [L("Can we do griha pravesh during Chaturmas or Kharmas?", "क्या चातुर्मास या खरमास में गृह प्रवेश कर सकते हैं?"), L(`A first entry into a new house (apurva) is not done then. ${ch && nov ? `After Chaturmas the first muhurat is on ${fmtDate(nov.date, "en")}.` : ""} If you must shift for work, move your things in and do the griha pravesh puja on the next muhurat.`, `नए घर में पहला प्रवेश (अपूर्व) उस समय नहीं किया जाता। ${ch && nov ? `चातुर्मास के बाद पहला मुहूर्त ${fmtDate(nov.date, "hi")} को है।` : ""} अगर काम के कारण शिफ्ट होना ज़रूरी हो, तो सामान ले जाएँ और गृह प्रवेश पूजा अगले मुहूर्त पर करें।`)],
          [L(`Is Akshaya Tritiya ${YEAR} good for griha pravesh?`, `क्या ${YEAR} की अक्षय तृतीया गृह प्रवेश के लिए शुभ है?`), L(ab["akshaya-tritiya"] ? `Akshaya Tritiya (${fmtDate(ab["akshaya-tritiya"].date, "en")}) is an abujh muhurat and many families enter a new home on it; Basant Panchami and Devuthani Ekadashi are used the same way.` : "Akshaya Tritiya is an abujh muhurat.", ab["akshaya-tritiya"] ? `अक्षय तृतीया (${fmtDate(ab["akshaya-tritiya"].date, "hi")}) अबूझ मुहूर्त है और कई परिवार इस दिन नए घर में प्रवेश करते हैं; बसंत पंचमी और देवउठनी एकादशी भी इसी तरह मानी जाती हैं।` : "अक्षय तृतीया अबूझ मुहूर्त है।")],
          [L("Is a muhurat needed for a rented house?", "क्या किराए के घर के लिए मुहूर्त ज़रूरी है?"), L("A full griha pravesh is for a home you own. For a rented flat a good day from this list, a Ganesh puja and boiling milk in the kitchen are enough.", "पूरा गृह प्रवेश अपने घर के लिए होता है। किराए के फ्लैट के लिए इस सूची का कोई शुभ दिन, गणेश पूजा और रसोई में दूध उबालना पर्याप्त है।")]
        ] })
      ]
    }
  );
}
export {
  GrihaPravesh as default
};
