import { b as useT, r as reactExports, j as jsxRuntimeExports } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, D as DISCLAIMER } from "./Layout-k6VqlAQO.js";
import { B as Breadcrumb, F as Faq } from "./ui-CRQ2bBGu.js";
import { d as annaprashanMuhurats, b as byMonth, C as CitySelect, M as MuhuratList, A as ANNAPRASHAN_NAKSHATRAS } from "./muhurat-Co8QAIrl.js";
import { C as CITIES, M as MONTH_NAMES, b as fmtDate } from "./panchang-BfKxhOL3.js";
import { N as NAKSHATRAS } from "./jyotish-CNDIK36J.js";
import "stream";
import "util";
import "./dailyPanchang-ByHaxELo.js";
import "./festivals-g1cPxWGT.js";
import "./planets-C2NIJiXD.js";
const L = (en, hi) => ({ en, hi });
const YEAR = 2027;
const list = (names, lg) => names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} ${lg === "hi" ? "और" : "and"} ${names[names.length - 1]}`;
function AnnaprashanMuhurat() {
  const t = useT();
  const [cityId, setCityId] = reactExports.useState("jaipur");
  const city = CITIES.find((c) => c.id === cityId) || CITIES[0];
  const data = reactExports.useMemo(() => annaprashanMuhurats(YEAR, city), [city]);
  const en = reactExports.useMemo(() => annaprashanMuhurats(YEAR, CITIES[0]), []);
  const months = byMonth(en.days);
  const counts = months.map((xs, i) => ({ i, n: xs.length }));
  const busiest = [...counts].sort((a, b) => b.n - a.n).slice(0, 2).sort((a, b) => a.i - b.i);
  const fewest = [...counts].sort((a, b) => a.n - b.n)[0];
  const mNames = (ids, lg) => list(ids.map((i) => MONTH_NAMES[lg][i]), lg);
  const total = en.days.length;
  const nakText = (lg) => list(ANNAPRASHAN_NAKSHATRAS.map((i) => NAKSHATRAS[i].name[lg]), lg);
  const first = en.days[0];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageShell,
    {
      title: L(`Annaprashan Muhurat ${YEAR} — Dates for a Baby's First Rice Feeding`, `अन्नप्राशन मुहूर्त ${YEAR} — शिशु को पहली बार अन्न खिलाने की शुभ तारीखें`),
      description: L(`All ${total} annaprashan muhurat dates of ${YEAR} with nakshatra, tithi and timings for your city, the right month for a boy or girl, and the ceremony.`, `${YEAR} की सभी ${total} अन्नप्राशन मुहूर्त तारीखें — नक्षत्र, तिथि और आपके शहर के समय के साथ, लड़के-लड़की के लिए सही महीना और विधि।`),
      disclaimer: DISCLAIMER.jyotish,
      seed: 287,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "22px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L(`Shubh Muhurat ${YEAR}`, `शुभ मुहूर्त ${YEAR}`), to: `/shubh-muhurat-${YEAR}` }, { label: L(`Annaprashan Muhurat ${YEAR}`, `अन्नप्राशन मुहूर्त ${YEAR}`) }] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
            t("Annaprashan Muhurat", "अन्नप्राशन मुहूर्त"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: YEAR })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 780 }, children: t(
            `Annaprashan is the seventh of the sixteen samskaras: the day a baby is first fed cooked grain, usually rice kheer. ${YEAR} has ${total} muhurat days for it, spread through the whole year — the most in ${mNames(busiest.map((x) => x.i), "en")} and the fewest in ${MONTH_NAMES.en[fewest.i]}. Each date has the Moon in a suitable nakshatra and tithi, outside Bhadra, on a Monday, Wednesday, Thursday or Friday.`,
            `अन्नप्राशन सोलह संस्कारों में सातवाँ है: वह दिन जब शिशु को पहली बार पका हुआ अन्न, आमतौर पर चावल की खीर, खिलाई जाती है। ${YEAR} में इसके ${total} मुहूर्त दिन हैं जो पूरे साल फैले हैं — सबसे ज़्यादा ${mNames(busiest.map((x) => x.i), "hi")} में और सबसे कम ${MONTH_NAMES.hi[fewest.i]} में। हर तारीख में चंद्रमा उचित नक्षत्र और तिथि में, भद्रा के बाहर, और दिन सोमवार, बुधवार, गुरुवार या शुक्रवार है।`
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CitySelect, { city, setCity: setCityId })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(MuhuratList, { days: data.days, heading: (i) => L(`Annaprashan muhurat — ${MONTH_NAMES.en[i]} ${YEAR}`, `अन्नप्राशन मुहूर्त — ${MONTH_NAMES.hi[i]} ${YEAR}`) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack prose", style: { "--gap": "14px", maxWidth: 900 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("In which month", "किस महीने में"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("is annaprashan done?", "अन्नप्राशन होता है?") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("The Grihya Sutras place annaprashan in the sixth month after birth. The common rule is an even month for a boy — the 6th or 8th — and an odd month for a girl — the 5th or 7th. Unlike vivah or griha pravesh, it is not put off for Chaturmas or Kharmas, because the child’s age decides the month; that is why the dates above run through every month of the year. Only Adhik (Mal) maas is avoided.", "गृह्यसूत्र अन्नप्राशन को जन्म के छठे महीने में बताते हैं। सामान्य नियम है कि लड़के का सम महीने में — छठे या आठवें — और लड़की का विषम महीने में — पाँचवें या सातवें। विवाह या गृह प्रवेश की तरह इसे चातुर्मास या खरमास के लिए नहीं टाला जाता, क्योंकि महीना बच्चे की उम्र से तय होता है; इसीलिए ऊपर की तारीखें साल के हर महीने में हैं। केवल अधिक (मल) मास टाला जाता है।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("How the muhurat", "मुहूर्त"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("is chosen", "कैसे चुना जाता है") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t(`The Moon should be in one of sixteen nakshatras — ${nakText("en")}. The tithi should be Dwitiya, Tritiya, Panchami, Saptami, Dashami or Trayodashi of either half, or Purnima; the Rikta tithis (Chaturthi, Navami, Chaturdashi), Ashtami and Amavasya are left out. The day should be Monday, Wednesday, Thursday or Friday, and Bhadra (Vishti karana) is avoided.`, `चंद्रमा सोलह नक्षत्रों में से किसी में हो — ${nakText("hi")}। तिथि किसी भी पक्ष की द्वितीया, तृतीया, पंचमी, सप्तमी, दशमी या त्रयोदशी, या पूर्णिमा हो; रिक्ता तिथियाँ (चतुर्थी, नवमी, चतुर्दशी), अष्टमी और अमावस्या छोड़ी जाती हैं। दिन सोमवार, बुधवार, गुरुवार या शुक्रवार हो, और भद्रा (विष्टि करण) टाली जाती है।`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            t("For the child, the day’s Moon should be favourable from the child’s own Moon sign (Chandra bala), and the birth nakshatra is avoided. Find the birth nakshatra with our ", "बच्चे के लिए उस दिन का चंद्रमा बच्चे की चंद्र राशि से अनुकूल (चंद्र बल) हो, और जन्म नक्षत्र टाला जाता है। जन्म नक्षत्र जानने के लिए हमारा "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rashi-nakshatra-calculator", children: t("rashi and nakshatra calculator", "राशि और नक्षत्र कैलकुलेटर") }),
            t(" or the ", " या "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/free-kundli", children: t("free kundli", "फ्री कुंडली") }),
            t(".", " देखें।")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("The annaprashan", "अन्नप्राशन"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("ceremony", "संस्कार की विधि") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("It is held at home or in a temple, in the morning or before noon within the muhurat window.", "यह घर पर या मंदिर में, मुहूर्त के समय के भीतर सुबह या दोपहर से पहले किया जाता है।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("A Ganesh puja is done first, and many families also worship the family deity and offer the kheer to God before the child tastes it.", "पहले गणेश पूजा होती है, और कई परिवार कुलदेवता की पूजा करके खीर पहले भगवान को भोग लगाते हैं, फिर बच्चे को चखाते हैं।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("The child sits in the father’s or maternal uncle’s lap, facing east, and is given a few spoons of kheer from a silver bowl and spoon.", "बच्चा पिता या मामा की गोद में पूर्व की ओर मुख करके बैठता है, और उसे चाँदी की कटोरी-चम्मच से खीर के कुछ चम्मच खिलाए जाते हैं।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("In many homes a book, a pen, money, jewellery and food are placed before the child; what the child touches first is taken as a playful sign of its interests.", "कई घरों में बच्चे के सामने किताब, कलम, पैसे, गहने और भोजन रखे जाते हैं; बच्चा जो पहले छूता है, उसे खेल-खेल में उसकी रुचि का संकेत माना जाता है।") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            t("Ask your paediatrician when your baby is ready for solid food; the muhurat only fixes the day for the first, ceremonial feeding. Other family muhurats of the year are on our ", "बच्चा ठोस आहार के लिए कब तैयार है, यह अपने शिशु रोग विशेषज्ञ से पूछें; मुहूर्त केवल पहली, संस्कार वाली खिलाई का दिन तय करता है। साल के अन्य पारिवारिक मुहूर्त हमारे "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/shubh-muhurat-${YEAR}`, children: t(`shubh muhurat ${YEAR}`, `शुभ मुहूर्त ${YEAR}`) }),
            t(" page, including ", " पेज पर हैं, जिनमें "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/mundan-muhurat-${YEAR}`, children: t("mundan", "मुंडन") }),
            t(". For a muhurat matched to your child’s chart, ", " भी है। बच्चे की कुंडली के अनुसार मुहूर्त के लिए "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book", children: t("book a consultation", "परामर्श बुक करें") }),
            t(".", "।")
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L(`Annaprashan muhurat ${YEAR} — questions`, `अन्नप्राशन मुहूर्त ${YEAR} — प्रश्न-उत्तर`), items: [
          [L(`How many annaprashan muhurats are there in ${YEAR}?`, `${YEAR} में अन्नप्राशन के कितने मुहूर्त हैं?`), L(`${total} days${first ? `, the first on ${fmtDate(first.date, "en")}` : ""}. Every month has some; the most are in ${mNames(busiest.map((x) => x.i), "en")}.`, `${total} दिन${first ? `, पहला ${fmtDate(first.date, "hi")} को` : ""}। हर महीने में कुछ मुहूर्त हैं; सबसे ज़्यादा ${mNames(busiest.map((x) => x.i), "hi")} में।`)],
          [L("In which month is annaprashan done for a boy and for a girl?", "लड़के और लड़की का अन्नप्राशन किस महीने में होता है?"), L("For a boy in an even month — usually the 6th, or the 8th; for a girl in an odd month — the 5th or 7th. Count the months from the date of birth.", "लड़के का सम महीने में — आमतौर पर छठे, या आठवें; लड़की का विषम महीने में — पाँचवें या सातवें। महीने जन्म की तारीख से गिनें।")],
          [L("Can annaprashan be done in Kharmas or Chaturmas?", "क्या खरमास या चातुर्मास में अन्नप्राशन हो सकता है?"), L("Yes. Since the right month depends on the child’s age, the published lists and this page keep annaprashan dates in Kharmas and Chaturmas; only Adhik maas is avoided.", "हाँ। सही महीना बच्चे की उम्र पर निर्भर है, इसलिए प्रकाशित सूचियाँ और यह पेज खरमास और चातुर्मास में भी अन्नप्राशन की तारीखें रखते हैं; केवल अधिक मास टाला जाता है।")],
          [L("What is fed at annaprashan?", "अन्नप्राशन में क्या खिलाया जाता है?"), L("Usually kheer — rice cooked in milk with a little sugar or jaggery — offered first to God. Some families use dal-rice or a little ghee and honey, as per custom.", "आमतौर पर खीर — दूध में पका चावल, थोड़ी चीनी या गुड़ के साथ — जो पहले भगवान को भोग लगाई जाती है। कुछ परिवार परंपरा के अनुसार दाल-चावल या थोड़ा घी-शहद भी देते हैं।")]
        ] })
      ]
    }
  );
}
export {
  AnnaprashanMuhurat as default
};
