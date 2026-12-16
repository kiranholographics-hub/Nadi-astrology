import { b as useT, r as reactExports, j as jsxRuntimeExports } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, D as DISCLAIMER } from "./Layout-D0AJ_jQV.js";
import { B as Breadcrumb, F as Faq } from "./ui-CRQ2bBGu.js";
import { m as mundanMuhurats, b as byMonth, C as CitySelect, M as MuhuratList, e as MUNDAN_NAKSHATRAS } from "./muhurat-CB8jNZaW.js";
import { C as CITIES, b as fmtDate, M as MONTH_NAMES } from "./panchang-BfKxhOL3.js";
import { N as NAKSHATRAS } from "./jyotish-CNDIK36J.js";
import "stream";
import "util";
import "./dailyPanchang-ByHaxELo.js";
import "./festivals-g1cPxWGT.js";
import "./planets-dVcXTTmh.js";
const L = (en, hi) => ({ en, hi });
const YEAR = 2027;
const list = (names, lg) => names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} ${lg === "hi" ? "और" : "and"} ${names[names.length - 1]}`;
function MundanMuhurat() {
  const t = useT();
  const [cityId, setCityId] = reactExports.useState("jaipur");
  const city = CITIES.find((c) => c.id === cityId) || CITIES[0];
  const data = reactExports.useMemo(() => mundanMuhurats(YEAR, city), [city]);
  const en = reactExports.useMemo(() => mundanMuhurats(YEAR, CITIES[0]), []);
  const months = byMonth(en.days);
  const counts = months.map((xs, i) => ({ i, n: xs.length })).filter((x) => x.n);
  const busiest = [...counts].sort((a, b) => b.n - a.n).slice(0, 2).sort((a, b) => a.i - b.i);
  const empty = months.map((xs, i) => xs.length ? null : i).filter((x) => x !== null);
  const mNames = (ids, lg) => list(ids.map((i) => MONTH_NAMES[lg][i]), lg);
  const total = en.days.length;
  const ch = en.chaturmas;
  const dShort = (d, lg) => `${d.d} ${MONTH_NAMES[lg][d.m - 1]}`;
  const nakText = (lg) => list(MUNDAN_NAKSHATRAS.map((i) => NAKSHATRAS[i].name[lg]), lg);
  const nov = months[10][0];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageShell,
    {
      title: L(`Mundan Muhurat ${YEAR} — Auspicious Dates for a Child's First Haircut`, `मुंडन मुहूर्त ${YEAR} — बच्चे के मुंडन संस्कार की शुभ तारीखें`),
      description: L(`All ${total} mundan (chudakarma) muhurat dates of ${YEAR} with nakshatra, tithi and timings for your city, the right age and how the ceremony is done.`, `${YEAR} की सभी ${total} मुंडन (चूड़ाकर्म) मुहूर्त तारीखें — नक्षत्र, तिथि और आपके शहर के समय के साथ, सही उम्र और संस्कार की विधि।`),
      disclaimer: DISCLAIMER.jyotish,
      seed: 286,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "22px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L(`Hindu Calendar ${YEAR}`, `हिंदू कैलेंडर ${YEAR}`), to: `/hindu-calendar-${YEAR}` }, { label: L(`Mundan Muhurat ${YEAR}`, `मुंडन मुहूर्त ${YEAR}`) }] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
            t("Mundan Muhurat", "मुंडन मुहूर्त"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: YEAR })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 780 }, children: t(
            `Mundan, or chudakarma, is the eighth of the sixteen samskaras: the child’s first haircut, which removes the hair carried from the womb. ${YEAR} has ${total} muhurat days for it — the most in ${mNames(busiest.map((x) => x.i), "en")} and none in ${mNames(empty, "en")}, when Chaturmas is running. Each date has the Moon in a suitable nakshatra and tithi, outside Bhadra, on a Monday, Wednesday, Thursday or Friday.`,
            `मुंडन या चूड़ाकर्म सोलह संस्कारों में आठवाँ है: बच्चे के पहले बाल उतारना, जो गर्भ से आए बालों को हटाता है। ${YEAR} में इसके ${total} मुहूर्त दिन हैं — सबसे ज़्यादा ${mNames(busiest.map((x) => x.i), "hi")} में और ${mNames(empty, "hi")} में कोई नहीं, जब चातुर्मास चलता है। हर तारीख में चंद्रमा उचित नक्षत्र और तिथि में, भद्रा के बाहर, और दिन सोमवार, बुधवार, गुरुवार या शुक्रवार है।`
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CitySelect, { city, setCity: setCityId })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(MuhuratList, { days: data.days, heading: (i) => L(`Mundan muhurat — ${MONTH_NAMES.en[i]} ${YEAR}`, `मुंडन मुहूर्त — ${MONTH_NAMES.hi[i]} ${YEAR}`) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack prose", style: { "--gap": "14px", maxWidth: 900 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("At what age", "किस उम्र में"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("is mundan done?", "मुंडन होता है?") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("The Grihya Sutras place chudakarma in the first or third year of life, and many families follow the rule of an odd year — the 1st, 3rd, 5th or 7th. For boys and girls the rule is the same; in some communities girls’ mundan is done in an even year or not at all, so family custom decides. Many families wait until the child is at least a year old, and avoid the period when the mother is in an advanced stage of pregnancy.", "गृह्यसूत्र चूड़ाकर्म को जीवन के पहले या तीसरे वर्ष में बताते हैं, और कई परिवार विषम वर्ष का नियम मानते हैं — पहला, तीसरा, पाँचवाँ या सातवाँ। लड़के और लड़की के लिए नियम एक है; कुछ समुदायों में लड़कियों का मुंडन सम वर्ष में होता है या होता ही नहीं, इसलिए कुल की परंपरा निर्णायक है। कई परिवार बच्चे के कम से कम एक वर्ष का होने तक रुकते हैं, और माता की गर्भावस्था के अंतिम महीनों में मुंडन नहीं करते।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("How the muhurat", "मुहूर्त"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("is chosen", "कैसे चुना जाता है") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t(`The Moon should be in one of twelve nakshatras — ${nakText("en")}. The tithi should be Dwitiya, Tritiya, Panchami, Saptami or Dashami of either half, Ekadashi or Trayodashi of the bright half, or Krishna Dwadashi, and the day Monday, Wednesday, Thursday or Friday. Chaturmas${ch ? ` (${dShort(ch.from, "en")} to ${dShort(ch.to, "en")})` : ""} is avoided.`, `चंद्रमा बारह नक्षत्रों में से किसी में हो — ${nakText("hi")}। तिथि किसी भी पक्ष की द्वितीया, तृतीया, पंचमी, सप्तमी या दशमी, शुक्ल पक्ष की एकादशी या त्रयोदशी, या कृष्ण द्वादशी हो, और दिन सोमवार, बुधवार, गुरुवार या शुक्रवार। चातुर्मास${ch ? ` (${dShort(ch.from, "hi")} से ${dShort(ch.to, "hi")})` : ""} टाला जाता है।`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            t("For the child, the day’s Moon should be favourable from the child’s own Moon sign (Chandra bala) and the Tara bala should be good. If you know the birth nakshatra, check it with our ", "बच्चे के लिए उस दिन का चंद्रमा बच्चे की चंद्र राशि से अनुकूल (चंद्र बल) और तारा बल शुभ होना चाहिए। जन्म नक्षत्र जानने के लिए हमारा "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rashi-nakshatra-calculator", children: t("rashi and nakshatra calculator", "राशि और नक्षत्र कैलकुलेटर") }),
            t(" or the ", " या "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/free-kundli", children: t("free kundli", "फ्री कुंडली") }),
            t(".", " देखें।")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("The mundan", "मुंडन"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("ceremony", "संस्कार की विधि") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("Many families hold it at the kuldevta’s temple, at a tirtha such as Haridwar, Prayagraj or a Ganga ghat, or at home with a priest.", "कई परिवार इसे कुलदेवता के मंदिर में, हरिद्वार, प्रयागराज या गंगा घाट जैसे तीर्थ पर, या घर पर पंडित जी के साथ करते हैं।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("A Ganesh puja and havan are done first, and the child sits in the mother’s lap facing east or north.", "पहले गणेश पूजा और हवन होता है, और बच्चा माँ की गोद में पूर्व या उत्तर की ओर मुख करके बैठता है।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("The priest or the father cuts the first lock with mantras; the barber then shaves the head, often leaving a small tuft (shikha).", "पंडित जी या पिता मंत्रों के साथ पहली लट काटते हैं; फिर नाई सिर मुंडता है, अक्सर एक छोटी चोटी (शिखा) छोड़कर।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("The head is washed and a paste of sandalwood and turmeric applied to soothe the skin; the hair is offered in a river or at the temple.", "सिर धोकर चंदन और हल्दी का लेप लगाया जाता है ताकि त्वचा शांत रहे; बाल नदी में या मंदिर में अर्पित किए जाते हैं।") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            t("Other family muhurats for the year: ", "साल के अन्य पारिवारिक मुहूर्त: "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/griha-pravesh-muhurat-${YEAR}`, children: t("griha pravesh", "गृह प्रवेश") }),
            t(", ", ", "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/vivah-muhurat-${YEAR}`, children: t("vivah", "विवाह") }),
            t(", ", ", "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/vahan-kharid-muhurat-${YEAR}`, children: t("vehicle purchase", "वाहन खरीद") }),
            t(" and ", " और "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/annaprashan-muhurat-${YEAR}`, children: t("annaprashan", "अन्नप्राशन") }),
            t(" — all on one page in ", " — सब एक पेज पर: "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/shubh-muhurat-${YEAR}`, children: t(`shubh muhurat ${YEAR}`, `शुभ मुहूर्त ${YEAR}`) }),
            t(". For a muhurat matched to your child’s chart, ", "। बच्चे की कुंडली के अनुसार मुहूर्त के लिए "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book", children: t("book a consultation", "परामर्श बुक करें") }),
            t(".", "।")
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L(`Mundan muhurat ${YEAR} — questions`, `मुंडन मुहूर्त ${YEAR} — प्रश्न-उत्तर`), items: [
          [L(`How many mundan muhurats are there in ${YEAR}?`, `${YEAR} में मुंडन के कितने मुहूर्त हैं?`), L(`${total} days. The most are in ${mNames(busiest.map((x) => x.i), "en")}; there are none in ${mNames(empty, "en")}.`, `${total} दिन। सबसे ज़्यादा ${mNames(busiest.map((x) => x.i), "hi")} में हैं; ${mNames(empty, "hi")} में कोई नहीं।`)],
          [L("Can mundan be done in Chaturmas?", "क्या चातुर्मास में मुंडन हो सकता है?"), L(`Mundan is not done in Chaturmas.${nov ? ` After it, the first muhurat is on ${fmtDate(nov.date, "en")}.` : ""} Families who have a vow (mannat) at a particular temple sometimes follow that temple’s own calendar.`, `चातुर्मास में मुंडन नहीं किया जाता।${nov ? ` उसके बाद पहला मुहूर्त ${fmtDate(nov.date, "hi")} को है।` : ""} जिन परिवारों की किसी मंदिर में मन्नत होती है, वे कभी-कभी उस मंदिर का अपना कैलेंडर मानते हैं।`)],
          [L("Is mundan done in the birth month?", "क्या जन्म के महीने में मुंडन होता है?"), L("Traditionally the child’s birth month and birth nakshatra are avoided, and so is the day of the week the child was born on in some families.", "परंपरा से बच्चे के जन्म का महीना और जन्म नक्षत्र टाले जाते हैं, और कुछ परिवारों में जन्म का वार भी।")],
          [L("Why is the head shaved in mundan?", "मुंडन में सिर क्यों मुंडवाया जाता है?"), L("The samskara marks a fresh start: the hair from the womb is removed so that the child is free of past impurities and grows healthy hair, and the shikha is kept to protect the crown.", "यह संस्कार नई शुरुआत का प्रतीक है: गर्भ के बाल हटाए जाते हैं ताकि बच्चा पुराने दोषों से मुक्त हो और स्वस्थ बाल आएँ, और सिर के शीर्ष की रक्षा के लिए शिखा रखी जाती है।")]
        ] })
      ]
    }
  );
}
export {
  MundanMuhurat as default
};
