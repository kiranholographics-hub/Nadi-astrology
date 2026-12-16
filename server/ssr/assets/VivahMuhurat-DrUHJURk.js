import { b as useT, u as useApp, r as reactExports, j as jsxRuntimeExports } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, D as DISCLAIMER } from "./Layout-DEtBv-8T.js";
import { B as Breadcrumb, F as Faq } from "./ui-CRQ2bBGu.js";
import { C as CitySelect, M as MuhuratList, V as VIVAH_NAKSHATRAS, v as vivahMuhurats, b as byMonth } from "./muhurat-CB8jNZaW.js";
import { C as CITIES, b as fmtDate, M as MONTH_NAMES } from "./panchang-BfKxhOL3.js";
import { i as istParts } from "./dailyPanchang-ByHaxELo.js";
import { N as NAKSHATRAS } from "./jyotish-CNDIK36J.js";
import "stream";
import "util";
import "./festivals-g1cPxWGT.js";
import "./planets-dVcXTTmh.js";
const L = (en, hi) => ({ en, hi });
const YEAR = 2027;
function useData(city) {
  return reactExports.useMemo(() => {
    const r = vivahMuhurats(YEAR, city);
    return { ...r, byMonth: byMonth(r.days) };
  }, [city]);
}
function VivahMuhurat() {
  const t = useT();
  const { lang } = useApp();
  const [cityId, setCityId] = reactExports.useState("jaipur");
  const city = CITIES.find((c) => c.id === cityId) || CITIES[0];
  const data = useData(city);
  const en = useData(CITIES[0]);
  const dShort = (d, lg = lang) => `${d.d} ${MONTH_NAMES[lg][d.m - 1]}`;
  const jdShort = (jd, lg = lang) => dShort(istParts(jd).date, lg);
  const months = en.byMonth.map((xs, i) => ({ i, n: xs.length })).filter((x) => x.n);
  const busiest = [...months].sort((a, b) => b.n - a.n).slice(0, 2).sort((a, b) => a.i - b.i);
  const empty = en.byMonth.map((xs, i) => xs.length ? null : i).filter((x) => x !== null);
  const monthList = (ids, lg) => {
    const names = ids.map((i) => MONTH_NAMES[lg][i]);
    return names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} ${lg === "hi" ? "और" : "and"} ${names[names.length - 1]}`;
  };
  const total = en.days.length;
  const ch = en.chaturmas;
  const ab = Object.fromEntries(en.abujh.map((a) => [a.id, a]));
  const abText = (lg) => en.abujh.map((a) => `${a.name[lg]} (${dShort(a.date, lg)})`).join(", ");
  const nakText = (lg) => VIVAH_NAKSHATRAS.map((i) => NAKSHATRAS[i].name[lg]).join(", ");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageShell,
    {
      title: L(`Vivah Muhurat ${YEAR} — Shubh Marriage Dates Month by Month`, `विवाह मुहूर्त ${YEAR} — शादी की शुभ तारीखें, महीने के हिसाब से`),
      description: L(`All ${total} Hindu marriage muhurat dates of ${YEAR} with nakshatra, tithi and timings, plus Kharmas, Chaturmas and Guru–Shukra asta periods when weddings are not held.`, `${YEAR} की सभी ${total} विवाह मुहूर्त तारीखें — नक्षत्र, तिथि और समय के साथ, और खरमास, चातुर्मास व गुरु–शुक्र अस्त की अवधि जब विवाह नहीं होते।`),
      disclaimer: DISCLAIMER.jyotish,
      seed: 283,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "22px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L("Kundli Matching", "कुंडली मिलान"), to: "/kundli-milan" }, { label: L(`Vivah Muhurat ${YEAR}`, `विवाह मुहूर्त ${YEAR}`) }] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
            t("Vivah Muhurat", "विवाह मुहूर्त"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: YEAR })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 780 }, children: t(
            `${YEAR} has ${total} days with a marriage muhurat. They are worked out from the panchang: the Moon in a marriage nakshatra on a suitable tithi, outside Bhadra, with the Sun out of Kharmas, Jupiter and Venus not combust and Chaturmas over. The busiest months are ${monthList(busiest.map((x) => x.i), "en")}; there are no muhurats in ${monthList(empty, "en")}.`,
            `${YEAR} में ${total} दिन विवाह मुहूर्त हैं। ये पंचांग से निकाले गए हैं: चंद्रमा विवाह के नक्षत्र में, उचित तिथि, भद्रा नहीं, सूर्य खरमास से बाहर, गुरु और शुक्र अस्त नहीं और चातुर्मास समाप्त। सबसे ज़्यादा मुहूर्त ${monthList(busiest.map((x) => x.i), "hi")} में हैं; ${monthList(empty, "hi")} में कोई मुहूर्त नहीं है।`
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CitySelect, { city, setCity: setCityId })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(MuhuratList, { days: data.days, heading: (i) => L(`Vivah muhurat — ${MONTH_NAMES.en[i]} ${YEAR}`, `विवाह मुहूर्त — ${MONTH_NAMES.hi[i]} ${YEAR}`) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack prose", style: { "--gap": "14px", maxWidth: 900 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("When weddings", "कब नहीं होते"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("are not held", "विवाह") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { children: [
            en.kharmas.map((k, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: k.sign === 8 ? k.to ? t(`Kharmas (Sun in Dhanu): until ${jdShort(k.to, "en")} — Makar Sankranti reopens the season.`, `खरमास (सूर्य धनु में): ${jdShort(k.to, "hi")} तक — मकर संक्रांति से विवाह फिर शुरू।`) : t(`Kharmas (Sun in Dhanu): from ${jdShort(k.from, "en")} to mid-January ${YEAR + 1}.`, `खरमास (सूर्य धनु में): ${jdShort(k.from, "hi")} से जनवरी ${YEAR + 1} के मध्य तक।`) : t(`Malmas / Kharmas (Sun in Meena): ${jdShort(k.from, "en")} to ${jdShort(k.to, "en")}.`, `मलमास / खरमास (सूर्य मीन में): ${jdShort(k.from, "hi")} से ${jdShort(k.to, "hi")} तक।`) }, idx)),
            ch && /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t(`Chaturmas: from Devshayani Ekadashi (${dShort(ch.from, "en")}) to Devuthani Ekadashi (${dShort(ch.to, "en")}), when Lord Vishnu is in yoga-nidra.`, `चातुर्मास: देवशयनी एकादशी (${dShort(ch.from, "hi")}) से देवउठनी एकादशी (${dShort(ch.to, "hi")}) तक, जब भगवान विष्णु योगनिद्रा में होते हैं।`) }),
            en.asta.jupiter.map(([a, b], idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t(`Guru asta (Jupiter combust): about ${jdShort(a, "en")} to ${jdShort(b, "en")}.`, `गुरु अस्त: लगभग ${jdShort(a, "hi")} से ${jdShort(b, "hi")} तक।`) }, `j${idx}`)),
            en.asta.venus.map(([a, b], idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t(`Shukra asta (Venus combust): about ${jdShort(a, "en")} to ${jdShort(b, "en")}.`, `शुक्र अस्त: लगभग ${jdShort(a, "hi")} से ${jdShort(b, "hi")} तक।`) }, `v${idx}`))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Jupiter is the karaka of marriage for the bride and Venus for the groom, so a wedding is not held while either is combust — too close to the Sun to be seen. Kharmas is avoided because the Sun is in a sign of Jupiter and its strength is said to be low; Chaturmas because the gods are “asleep”. Bhadra (Vishti karana) hours are removed from every day in the list.", "वधू के लिए गुरु और वर के लिए शुक्र विवाह के कारक हैं, इसलिए जब इनमें से कोई अस्त हो — सूर्य के इतना पास कि दिखाई न दे — तब विवाह नहीं होता। खरमास में सूर्य गुरु की राशि में होता है और उसका बल कम माना जाता है; चातुर्मास में देव “शयन” में होते हैं। सूची के हर दिन से भद्रा (विष्टि करण) के घंटे हटा दिए गए हैं।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Abujh muhurat", "अबूझ मुहूर्त"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: YEAR })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t(`A few days are considered auspicious in themselves, and many families hold weddings on them without looking for a separate muhurat: ${abText("en")}.`, `कुछ दिन अपने आप में शुभ माने जाते हैं और कई परिवार इन पर अलग मुहूर्त देखे बिना विवाह करते हैं: ${abText("hi")}।`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("How a marriage muhurat", "विवाह मुहूर्त"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("is chosen", "कैसे चुना जाता है") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t(`The classical texts allow marriage when the Moon is in one of eleven nakshatras — ${nakText("en")}. Amavasya and the tithis next to it are avoided, as are Bhadra hours. The dates on this page meet these general conditions and are the same for the bride and groom of any rashi.`, `शास्त्रों में विवाह उन ग्यारह नक्षत्रों में बताया गया है जब चंद्रमा ${nakText("hi")} में हो। अमावस्या और उसके पास की तिथियाँ तथा भद्रा के घंटे टाले जाते हैं। इस पेज की तारीखें ये सामान्य शर्तें पूरी करती हैं और हर राशि के वर-वधू के लिए एक जैसी हैं।`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("The final muhurat for a couple goes one step further: the day’s Moon should not be in the 4th, 8th or 12th from either partner’s Moon sign (Chandra bala), the Tara bala should be good, and the wedding lagna — the sign rising at the time of the pheras — should be strong and free of malefics in the 7th and 8th. That is why two families with the same date list can still be given different hours.", "किसी जोड़े का अंतिम मुहूर्त इससे आगे देखा जाता है: उस दिन का चंद्रमा वर या वधू की चंद्र राशि से 4, 8 या 12वें न हो (चंद्र बल), तारा बल अच्छा हो, और विवाह लग्न — फेरों के समय उदित राशि — बलवान हो और 7वें व 8वें भाव में पाप ग्रह न हों। इसीलिए एक ही तारीख सूची होने पर भी दो परिवारों को अलग-अलग समय दिया जा सकता है।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            t("Before fixing the date, match the kundlis: try the free ", "तारीख तय करने से पहले कुंडली मिलाएँ: मुफ़्त "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/guna-milan-calculator", children: t("Guna Milan calculator", "गुण मिलान कैलकुलेटर") }),
            t(" and the ", " और "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/manglik-dosha-calculator", children: t("Manglik dosha check", "मांगलिक दोष जाँच") }),
            t(", or ask Pt. Rajneesh Sharma for a full ", " आज़माएँ, या पं. रजनीश शर्मा से पूरा "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/kundli-milan", children: t("kundli matching with a personal wedding muhurat", "कुंडली मिलान और व्यक्तिगत विवाह मुहूर्त") }),
            t(". For the day’s full panchang see ", " लें। दिन के पूरे पंचांग के लिए "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/hindu-calendar-${YEAR}`, children: t(`Hindu Calendar ${YEAR}`, `हिंदू कैलेंडर ${YEAR}`) }),
            t(".", " देखें।")
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L(`Vivah muhurat ${YEAR} — questions`, `विवाह मुहूर्त ${YEAR} — प्रश्न-उत्तर`), items: [
          [L(`How many marriage muhurats are there in ${YEAR}?`, `${YEAR} में कितने विवाह मुहूर्त हैं?`), L(`There are ${total} days with a vivah muhurat in ${YEAR}. The most are in ${monthList(busiest.map((x) => x.i), "en")}.`, `${YEAR} में ${total} दिन विवाह मुहूर्त हैं। सबसे ज़्यादा ${monthList(busiest.map((x) => x.i), "hi")} में हैं।`)],
          [L(`Why are there no wedding dates from July to November ${YEAR}?`, `${YEAR} में जुलाई से नवंबर तक शादी की तारीखें क्यों नहीं हैं?`), L(ch ? `Chaturmas runs from Devshayani Ekadashi on ${fmtDate(ch.from, "en")} to Devuthani Ekadashi on ${fmtDate(ch.to, "en")}. Weddings resume after Devuthani Ekadashi.` : "Chaturmas is not observed for weddings.", ch ? `चातुर्मास देवशयनी एकादशी (${fmtDate(ch.from, "hi")}) से देवउठनी एकादशी (${fmtDate(ch.to, "hi")}) तक है। देवउठनी एकादशी के बाद विवाह फिर शुरू होते हैं।` : "चातुर्मास में विवाह नहीं होते।")],
          [L(`Is Akshaya Tritiya ${YEAR} good for marriage?`, `क्या ${YEAR} की अक्षय तृतीया विवाह के लिए शुभ है?`), L(ab["akshaya-tritiya"] ? `Akshaya Tritiya falls on ${fmtDate(ab["akshaya-tritiya"].date, "en")}. It is an abujh muhurat, and in Rajasthan especially (as Akha Teej) many weddings are held on it without a separate muhurat.` : "Akshaya Tritiya is an abujh muhurat.", ab["akshaya-tritiya"] ? `अक्षय तृतीया ${fmtDate(ab["akshaya-tritiya"].date, "hi")} को है। यह अबूझ मुहूर्त है, और खासकर राजस्थान में (आखा तीज के रूप में) इस दिन बिना अलग मुहूर्त के बहुत विवाह होते हैं।` : "अक्षय तृतीया अबूझ मुहूर्त है।")],
          [L("Is a date from this list enough, or do we need a personal muhurat?", "क्या इस सूची की तारीख काफ़ी है, या व्यक्तिगत मुहूर्त चाहिए?"), L("The list gives days that pass the general rules. For the couple, the day is then checked against both Moon signs (Chandra and Tara bala) and the exact time of the pheras is fixed by a strong wedding lagna. A short consultation is enough for this.", "सूची में वे दिन हैं जो सामान्य नियम पूरे करते हैं। जोड़े के लिए उस दिन को दोनों की चंद्र राशि से (चंद्र और तारा बल) जाँचा जाता है और फेरों का सही समय बलवान विवाह लग्न से तय होता है। इसके लिए छोटा परामर्श काफ़ी है।")]
        ] })
      ]
    }
  );
}
export {
  VivahMuhurat as default
};
