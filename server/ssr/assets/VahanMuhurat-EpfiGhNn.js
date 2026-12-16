import { b as useT, r as reactExports, j as jsxRuntimeExports } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, D as DISCLAIMER } from "./Layout-D0AJ_jQV.js";
import { B as Breadcrumb, F as Faq } from "./ui-CRQ2bBGu.js";
import { a as vahanMuhurats, b as byMonth, C as CitySelect, M as MuhuratList, c as VAHAN_NAKSHATRAS } from "./muhurat-CB8jNZaW.js";
import { C as CITIES, M as MONTH_NAMES, b as fmtDate } from "./panchang-BfKxhOL3.js";
import { N as NAKSHATRAS } from "./jyotish-CNDIK36J.js";
import "stream";
import "util";
import "./dailyPanchang-ByHaxELo.js";
import "./festivals-g1cPxWGT.js";
import "./planets-dVcXTTmh.js";
const L = (en, hi) => ({ en, hi });
const YEAR = 2027;
const list = (names, lg) => names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} ${lg === "hi" ? "और" : "and"} ${names[names.length - 1]}`;
const DHANTERAS = L("Dhanteras", "धनतेरस");
function VahanMuhurat() {
  const t = useT();
  const [cityId, setCityId] = reactExports.useState("jaipur");
  const city = CITIES.find((c) => c.id === cityId) || CITIES[0];
  const data = reactExports.useMemo(() => vahanMuhurats(YEAR, city), [city]);
  const en = reactExports.useMemo(() => vahanMuhurats(YEAR, CITIES[0]), []);
  const months = byMonth(en.days);
  const counts = months.map((xs, i) => ({ i, n: xs.length }));
  const most = [...counts].sort((a, b) => b.n - a.n)[0];
  const least = [...counts].sort((a, b) => a.n - b.n)[0];
  const total = en.days.length;
  const pitru = en.pitru;
  const dShort = (d, lg) => `${d.d} ${MONTH_NAMES[lg][d.m - 1]}`;
  const nakText = (lg) => list(VAHAN_NAKSHATRAS.map((i) => NAKSHATRAS[i].name[lg]), lg);
  const ab = Object.fromEntries(en.abujh.map((a) => [a.id, a]));
  const next = en.days[0];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageShell,
    {
      title: L(`Vehicle Purchase Muhurat ${YEAR} — Shubh Dates to Buy a Car or Bike`, `वाहन खरीद मुहूर्त ${YEAR} — कार या बाइक खरीदने की शुभ तारीखें`),
      description: L(`All ${total} vahan kharid muhurat dates of ${YEAR} with nakshatra, tithi and timings for your city, the days to avoid and the vehicle puja.`, `${YEAR} की सभी ${total} वाहन खरीद मुहूर्त तारीखें — नक्षत्र, तिथि और आपके शहर के समय के साथ, किन दिनों से बचें और वाहन पूजा।`),
      disclaimer: DISCLAIMER.jyotish,
      seed: 285,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "22px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L(`Hindu Calendar ${YEAR}`, `हिंदू कैलेंडर ${YEAR}`), to: `/hindu-calendar-${YEAR}` }, { label: L(`Vahan Muhurat ${YEAR}`, `वाहन मुहूर्त ${YEAR}`) }] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
            t("Vehicle Purchase Muhurat", "वाहन खरीद मुहूर्त"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: YEAR })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 780 }, children: t(
            `${YEAR} has ${total} good days to buy or take delivery of a car, bike, scooter or tractor. Unlike a wedding, a vehicle can be bought in any month — only Pitru Paksha is left out — so every month has dates, from ${least.n} in ${MONTH_NAMES.en[least.i]} to ${most.n} in ${MONTH_NAMES.en[most.i]}. Each date has the Moon in a suitable nakshatra and tithi, outside Bhadra, and is not a Tuesday or Saturday.`,
            `${YEAR} में कार, बाइक, स्कूटर या ट्रैक्टर खरीदने या डिलीवरी लेने के ${total} शुभ दिन हैं। विवाह के विपरीत वाहन किसी भी महीने खरीदा जा सकता है — केवल पितृ पक्ष छोड़ा जाता है — इसलिए हर महीने तारीखें हैं, ${MONTH_NAMES.hi[least.i]} में ${least.n} से ${MONTH_NAMES.hi[most.i]} में ${most.n} तक। हर तारीख में चंद्रमा उचित नक्षत्र और तिथि में है, भद्रा नहीं है, और दिन मंगलवार या शनिवार नहीं है।`
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CitySelect, { city, setCity: setCityId })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(MuhuratList, { days: data.days, heading: (i) => L(`Vehicle purchase muhurat — ${MONTH_NAMES.en[i]} ${YEAR}`, `वाहन खरीद मुहूर्त — ${MONTH_NAMES.hi[i]} ${YEAR}`) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack prose", style: { "--gap": "14px", maxWidth: 900 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Days to", "किन दिनों में"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("avoid", "वाहन न खरीदें") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { children: [
            pitru && /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t(`Pitru Paksha: ${dShort(pitru.from, "en")} to ${dShort(pitru.to, "en")}. New purchases are put off while the ancestors are being remembered.`, `पितृ पक्ष: ${dShort(pitru.from, "hi")} से ${dShort(pitru.to, "hi")} तक। पितरों के स्मरण के इन दिनों में नई खरीद टाली जाती है।`) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Tuesday (Mars — accidents and disputes) and Saturday (Saturn — delays and breakdowns).", "मंगलवार (मंगल — दुर्घटना और विवाद) और शनिवार (शनि — देरी और खराबी)।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Amavasya, Ashtami and the Rikta tithis — Chaturthi, Navami and Chaturdashi.", "अमावस्या, अष्टमी और रिक्ता तिथियाँ — चतुर्थी, नवमी और चतुर्दशी।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
              t("Bhadra hours on any day, and Rahu Kaal — check today’s ", "किसी भी दिन भद्रा के घंटे, और राहु काल — आज का "),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rahu-kaal-jaipur", children: t("Rahu Kaal timing", "राहु काल समय") }),
              t(" before you sign or drive out.", " देखकर ही कागज़ पर साइन करें या गाड़ी निकालें।")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("How the dates", "तारीखें"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("are chosen", "कैसे चुनी जाती हैं") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t(`For a vehicle the Moon should be in a movable (chara), light (kshipra), soft (mridu) or fixed (dhruva) nakshatra — ${nakText("en")}. These favour movement, speed and safety. Fierce and sharp nakshatras such as Bharani, Ardra, Ashlesha and Mula are left out.`, `वाहन के लिए चंद्रमा चर, क्षिप्र, मृदु या ध्रुव नक्षत्र में होना चाहिए — ${nakText("hi")}। ये गति, तेज़ी और सुरक्षा के लिए अनुकूल हैं। भरणी, आर्द्रा, आश्लेषा और मूल जैसे उग्र और तीक्ष्ण नक्षत्र छोड़ दिए जाते हैं।`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Venus is the karaka of vehicles and comforts, so a strong Venus in your own chart — or a running Venus dasha — makes the purchase smoother. If you are buying for business (a truck, taxi or tractor), the 10th and 11th houses matter as well. A personal muhurat also fixes the hour with a good lagna.", "शुक्र वाहन और सुख-सुविधा का कारक है, इसलिए आपकी कुंडली में बलवान शुक्र — या शुक्र की दशा — खरीद को आसान बनाता है। अगर वाहन व्यापार के लिए है (ट्रक, टैक्सी या ट्रैक्टर), तो 10वाँ और 11वाँ भाव भी देखे जाते हैं। व्यक्तिगत मुहूर्त में शुभ लग्न से समय भी तय किया जाता है।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Festival days", "त्योहार के दिन"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("for buying", "खरीद के लिए") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            t(`Many families buy on days that are auspicious in themselves: Dhanteras, Navratri and Dussehra, Akshaya Tritiya${ab["akshaya-tritiya"] ? ` (${dShort(ab["akshaya-tritiya"].date, "en")})` : ""} and Gudi Padwa. See the `, `कई परिवार उन दिनों खरीदारी करते हैं जो अपने आप में शुभ हैं: धनतेरस, नवरात्रि और दशहरा, अक्षय तृतीया${ab["akshaya-tritiya"] ? ` (${dShort(ab["akshaya-tritiya"].date, "hi")})` : ""} और गुड़ी पड़वा। `),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/dhanteras-${YEAR}`, children: t(`${DHANTERAS.en} ${YEAR}`, `${DHANTERAS.hi} ${YEAR}`) }),
            t(" page for its puja muhurat, and the ", " पेज पर उसका पूजा मुहूर्त देखें, और "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/festivals-${YEAR}`, children: t(`festival calendar ${YEAR}`, `त्योहार कैलेंडर ${YEAR}`) }),
            t(" for the other dates.", " में बाकी तारीखें।")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Vahan", "वाहन"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("puja", "पूजा") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Take delivery in the muhurat window; if the paperwork is done earlier, the first drive can be in the muhurat.", "डिलीवरी मुहूर्त के समय में लें; अगर कागज़ पहले हो जाएँ, तो पहली ड्राइव मुहूर्त में करें।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Draw a swastika with roli or kumkum on the bonnet, tie a mauli (sacred thread) on the steering or handle, and offer flowers.", "बोनट पर रोली या कुमकुम से स्वस्तिक बनाएँ, स्टीयरिंग या हैंडल पर मौली बाँधें और फूल चढ़ाएँ।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Break a coconut in front of the vehicle and place a lemon under each front wheel to be crushed as you move forward.", "वाहन के सामने नारियल फोड़ें और आगे के हर पहिये के नीचे एक नींबू रखें जो आगे बढ़ते समय कुचल जाए।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Do a short Ganesh puja and aarti, offer sweets, and make the first trip to a temple.", "छोटी गणेश पूजा और आरती करें, मिठाई चढ़ाएँ, और पहली यात्रा मंदिर की करें।") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            t("Want the hour fixed for your own chart? ", "अपनी कुंडली के अनुसार समय तय करवाना है? "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book", children: t("Book a consultation", "परामर्श बुक करें") }),
            t(" with Pt. Rajneesh Sharma. Other muhurats: ", " पं. रजनीश शर्मा के साथ। अन्य मुहूर्त: "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/griha-pravesh-muhurat-${YEAR}`, children: t("griha pravesh", "गृह प्रवेश") }),
            t(", ", ", "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/vivah-muhurat-${YEAR}`, children: t("vivah", "विवाह") }),
            t(" and ", " और "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/mundan-muhurat-${YEAR}`, children: t("mundan", "मुंडन") }),
            t(".", "।")
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L(`Vehicle purchase muhurat ${YEAR} — questions`, `वाहन खरीद मुहूर्त ${YEAR} — प्रश्न-उत्तर`), items: [
          [L(`How many vehicle purchase muhurats are there in ${YEAR}?`, `${YEAR} में वाहन खरीद के कितने मुहूर्त हैं?`), L(`${total} days, starting ${fmtDate(next.date, "en")}. Every month has some, most of all ${MONTH_NAMES.en[most.i]}.`, `${total} दिन, ${fmtDate(next.date, "hi")} से शुरू। हर महीने में हैं, सबसे ज़्यादा ${MONTH_NAMES.hi[most.i]} में।`)],
          [L("Is Kharmas or Chaturmas bad for buying a car?", "क्या खरमास या चातुर्मास में कार खरीदना अशुभ है?"), L("No. Kharmas and Chaturmas restrict samskaras such as marriage and griha pravesh, not purchases. Only Pitru Paksha is avoided for a new vehicle.", "नहीं। खरमास और चातुर्मास विवाह और गृह प्रवेश जैसे संस्कारों पर लागू हैं, खरीदारी पर नहीं। नए वाहन के लिए केवल पितृ पक्ष टाला जाता है।")],
          [L("Should I take delivery or pay on the muhurat day?", "मुहूर्त के दिन डिलीवरी लें या भुगतान करें?"), L("What matters most is when the vehicle first comes into your hands and is driven — the delivery and first drive. Booking and payment can be on any good day.", "सबसे ज़्यादा महत्व उस समय का है जब वाहन पहली बार आपके हाथ में आता है और चलाया जाता है — डिलीवरी और पहली ड्राइव। बुकिंग और भुगतान किसी भी शुभ दिन हो सकता है।")],
          [L("Which colour of vehicle is lucky for me?", "मेरे लिए किस रंग का वाहन शुभ है?"), L("It is usually taken from the lord of your Moon sign or Lagna — for example white or silver for Venus and the Moon, red for Mars, yellow or gold for Jupiter. Your full chart gives a firmer answer.", "यह सामान्यतः आपकी चंद्र राशि या लग्न के स्वामी से लिया जाता है — जैसे शुक्र और चंद्र के लिए सफ़ेद या सिल्वर, मंगल के लिए लाल, गुरु के लिए पीला या सुनहरा। पूरी कुंडली से पक्का उत्तर मिलता है।")]
        ] })
      ]
    }
  );
}
export {
  VahanMuhurat as default
};
