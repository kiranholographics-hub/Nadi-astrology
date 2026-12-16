import { b as useT, u as useApp, j as jsxRuntimeExports, r as reactExports } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, D as DISCLAIMER } from "./Layout-DEtBv-8T.js";
import { B as Breadcrumb, F as Faq } from "./ui-CRQ2bBGu.js";
import { R as RASHIS } from "./jyotish-CNDIK36J.js";
import { a as planetSign, i as ingresses, s as stations, j as jdFromDate, b as jdToIstDate } from "./planets-dVcXTTmh.js";
import { R as RASHI_SLUGS, G as GOOD, a as GOCHAR, h as houseFrom } from "./rashifal-JtbuLGd9.js";
import "stream";
import "util";
const GOCHAR_YEAR = 2027;
const Y = GOCHAR_YEAR;
const L = (en, hi) => ({ en, hi });
const cell = { padding: "8px 8px", verticalAlign: "top" };
const EN_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const HI_MONTHS = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
const ord = (n) => `${n}${["th", "st", "nd", "rd"][n % 10 > 3 || [11, 12, 13].includes(n) ? 0 : n % 10]}`;
const signEn = (i) => RASHIS[i].name.en.split(" ")[0];
const signHi = (i) => RASHIS[i].name.hi;
const translit = (i) => RASHI_SLUGS[i][0].toUpperCase() + RASHI_SLUGS[i].slice(1);
const dayOf = (jd) => jdToIstDate(jd);
const dEn = (jd, year = true) => {
  const d = dayOf(jd);
  return `${d.d} ${EN_MONTHS[d.m - 1]}${year ? ` ${d.y}` : ""}`;
};
const dHi = (jd, year = true) => {
  const d = dayOf(jd);
  return `${d.d} ${HI_MONTHS[d.m - 1]}${year ? ` ${d.y}` : ""}`;
};
const list = (xs, lg) => xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} ${lg === "hi" ? "और" : "and"} ${xs[xs.length - 1]}`;
const GOCHAR_PAGES = [
  { slug: `shani-gochar-${Y}`, planet: "saturn", seed: 289 },
  { slug: `guru-gochar-${Y}`, planet: "jupiter", seed: 290 },
  { slug: `rahu-ketu-gochar-${Y}`, planet: "rahu", seed: 291 }
];
const NAME = {
  saturn: { en: "Shani (Saturn)", hi: "शनि", short: L("Shani", "शनि") },
  jupiter: { en: "Guru (Jupiter)", hi: "गुरु (बृहस्पति)", short: L("Guru", "गुरु") },
  rahu: { en: "Rahu–Ketu", hi: "राहु-केतु", short: L("Rahu–Ketu", "राहु-केतु") }
};
const REMEDIES = {
  saturn: [
    L("Light a mustard-oil lamp under a peepal tree on Saturday evenings.", "शनिवार शाम पीपल के नीचे सरसों के तेल का दीपक जलाएँ।"),
    L("Recite the Hanuman Chalisa, or chant “Om Sham Shanaishcharaya Namah” 108 times on Saturdays.", "हनुमान चालीसा पढ़ें, या शनिवार को “ॐ शं शनैश्चराय नमः” का 108 बार जप करें।"),
    L("Donate black sesame, urad dal, mustard oil or a blanket to someone in need on a Saturday.", "शनिवार को ज़रूरतमंद को काले तिल, उड़द दाल, सरसों का तेल या कंबल दान करें।"),
    L("Treat workers, servants and the elderly fairly — Saturn rewards honesty and discipline above any ritual.", "मज़दूरों, सेवकों और बुज़ुर्गों से उचित व्यवहार करें — शनि किसी भी अनुष्ठान से ऊपर ईमानदारी और अनुशासन का फल देते हैं।")
  ],
  jupiter: [
    L("Worship Lord Vishnu on Thursdays and offer yellow flowers, chana dal or turmeric.", "गुरुवार को भगवान विष्णु की पूजा करें और पीले फूल, चने की दाल या हल्दी अर्पण करें।"),
    L("Chant “Om Brim Brihaspataye Namah” 108 times on Thursdays.", "गुरुवार को “ॐ बृं बृहस्पतये नमः” का 108 बार जप करें।"),
    L("Respect teachers, elders and priests; help a student with books or fees.", "गुरुजनों, बड़ों और पुरोहितों का सम्मान करें; किसी विद्यार्थी की किताबों या फीस में मदद करें।"),
    L("Water a banana tree on Thursdays and keep a fast if your health allows.", "गुरुवार को केले के पेड़ में जल दें और स्वास्थ्य अनुमति दे तो व्रत रखें।")
  ],
  rahu: [
    L("For Rahu: worship Goddess Durga, and chant “Om Ram Rahave Namah” 108 times on Saturdays.", "राहु के लिए: माँ दुर्गा की पूजा करें, और शनिवार को “ॐ रां राहवे नमः” का 108 बार जप करें।"),
    L("For Ketu: worship Lord Ganesha, and chant “Om Kem Ketave Namah” on Tuesdays or Saturdays.", "केतु के लिए: गणेश जी की पूजा करें, और मंगलवार या शनिवार को “ॐ कें केतवे नमः” का जप करें।"),
    L("Feed stray dogs and donate a blanket or coconut; avoid intoxicants and shortcuts in money matters.", "आवारा कुत्तों को भोजन दें और कंबल या नारियल दान करें; नशे और पैसों में शॉर्टकट से बचें।"),
    L("Keep commitments in writing — Rahu periods bring confusion and over-promising.", "वादे लिखित में रखें — राहु के समय भ्रम और ज़रूरत से ज़्यादा वादे होते हैं।")
  ]
};
function periodsOf(body, a, b) {
  const cuts = [a, ...ingresses(body, a, b, 1).map((x) => x.jd), b];
  const out = [];
  for (let i = 0; i < cuts.length - 1; i++) {
    const sign = planetSign(body, (cuts[i] + cuts[i + 1]) / 2);
    const last = out[out.length - 1];
    if (last && last.sign === sign) last.end = cuts[i + 1];
    else out.push({ sign, start: cuts[i], end: cuts[i + 1] });
  }
  return out;
}
function useGochar(planet) {
  return reactExports.useMemo(() => {
    const a = jdFromDate(Y, 1, 1);
    const b = jdFromDate(Y + 1, 1, 1);
    const periods = periodsOf(planet, a, b);
    const events = ingresses(planet, a, b, 1);
    const before = ingresses(planet, jdFromDate(Y - 2, 1, 1), a, 1).pop() || null;
    const st = planet === "rahu" ? [] : stations(planet, jdFromDate(Y - 1, 9, 1), jdFromDate(Y + 1, 3, 1));
    const days = {};
    for (const p of periods) days[p.sign] = (days[p.sign] || 0) + (p.end - p.start);
    const signs = [...new Set(periods.map((p) => p.sign))];
    return { a, b, periods, events, before, stations: st, days, signs };
  }, [planet]);
}
const sadeLabel = (h) => h === 12 ? L("Sade Sati — 1st phase", "साढ़ेसाती — पहला चरण") : h === 1 ? L("Sade Sati — 2nd phase (peak)", "साढ़ेसाती — दूसरा चरण (शिखर)") : h === 2 ? L("Sade Sati — last phase", "साढ़ेसाती — अंतिम चरण") : h === 4 ? L("Kantak Shani (Dhaiya)", "कंटक शनि (ढैया)") : h === 8 ? L("Ashtama Shani (Dhaiya)", "अष्टम शनि (ढैया)") : null;
function Gochar({ slug }) {
  const t = useT();
  const { lang } = useApp();
  const page = GOCHAR_PAGES.find((p) => p.slug === slug);
  const planet = page.planet;
  const g = useGochar(planet);
  const nm = NAME[planet];
  const d = (jd, year = true) => lang === "hi" ? dHi(jd, year) : dEn(jd, year);
  const isRahu = planet === "rahu";
  const ketuOf = (s) => (s + 6) % 12;
  const pName = (lg) => planet === "saturn" ? lg === "hi" ? "शनि" : "Saturn" : planet === "jupiter" ? lg === "hi" ? "गुरु" : "Jupiter" : lg === "hi" ? "राहु" : "Rahu";
  const signsText = (lg) => list(g.signs.map((s) => lg === "hi" ? signHi(s) : signEn(s)), lg);
  const first = g.events[0];
  const retro = g.stations.filter((s) => s.retro && s.jd < g.b + 60);
  const rs = g.periods[0].sign;
  const leadEn = isRahu ? `Rahu entered ${signEn(rs)} (${translit(rs)}) and Ketu ${signEn(ketuOf(rs))} (${translit(ketuOf(rs))}) on ${g.before ? dEn(g.before.jd) : "—"}, and the pair stays there through all of ${Y} — Rahu and Ketu move backwards and change sign only about every 18 months. Below: what this axis means for each of the twelve Moon signs, and the remedies.` : `In ${Y} ${pName("en")} moves through ${signsText("en")}${first ? `: it enters ${signEn(first.to)} on ${dEn(first.jd)}` : ""}${g.events.length > 1 ? `, and changes sign ${g.events.length} times in the year, counting its retrograde returns` : ""}. Below are the exact dates, the retrograde (vakri) period and what the transit means for each of the twelve Moon signs.`;
  const leadHi = isRahu ? `राहु ${signHi(rs)} और केतु ${signHi(ketuOf(rs))} राशि में ${g.before ? dHi(g.before.jd) : "—"} को आए, और पूरे ${Y} वहीं रहेंगे — राहु-केतु उल्टी चाल से लगभग हर 18 महीने में राशि बदलते हैं। नीचे: बारहों चंद्र राशियों के लिए इस अक्ष का अर्थ और उपाय।` : `${Y} में ${pName("hi")} ${signsText("hi")} राशि से गुज़रेंगे${first ? `: ${dHi(first.jd)} को ${signHi(first.to)} में प्रवेश` : ""}${g.events.length > 1 ? `, और वक्री वापसी सहित साल में ${g.events.length} बार राशि बदलेंगे` : ""}। नीचे सटीक तारीखें, वक्री अवधि और बारहों चंद्र राशियों पर गोचर का फल है।`;
  const main = planet === "saturn" && first ? first.to : null;
  const title = planet === "saturn" ? L(`Shani Gochar ${Y} — Saturn Transit to ${signEn(main)}, Dates & Effects on 12 Rashis`, `शनि गोचर ${Y} — ${signHi(main)} में शनि, तारीखें और 12 राशियों पर प्रभाव`) : planet === "jupiter" ? L(`Guru Gochar ${Y} — Jupiter Transit Dates, Vakri Period & Effects on 12 Rashis`, `गुरु गोचर ${Y} — बृहस्पति गोचर की तारीखें, वक्री अवधि और 12 राशियों पर प्रभाव`) : L(`Rahu Ketu Gochar ${Y} — Rahu in ${signEn(rs)}, Ketu in ${signEn(ketuOf(rs))}: Effects on 12 Rashis`, `राहु केतु गोचर ${Y} — राहु ${signHi(rs)} और केतु ${signHi(ketuOf(rs))} में: 12 राशियों पर प्रभाव`);
  const description = isRahu ? L(`Rahu Ketu gochar ${Y}: Rahu in ${signEn(rs)} and Ketu in ${signEn(ketuOf(rs))} all year — date of entry, effects on all 12 Moon signs and remedies.`, `राहु केतु गोचर ${Y}: पूरे साल राहु ${signHi(rs)} और केतु ${signHi(ketuOf(rs))} में — प्रवेश की तारीख, 12 राशियों पर प्रभाव और उपाय।`) : L(`${nm.en.split(" ")[0]} gochar ${Y}: exact dates of ${pName("en")}'s sign changes and retrograde period, effects on all 12 Moon signs${planet === "saturn" ? ", Sade Sati and Dhaiya" : ""}, and remedies.`, `${nm.hi.split(" ")[0]} गोचर ${Y}: ${pName("hi")} के राशि परिवर्तन और वक्री अवधि की सटीक तारीखें, 12 राशियों पर प्रभाव${planet === "saturn" ? ", साढ़ेसाती व ढैया" : ""} और उपाय।`);
  const label = (body, h) => GOOD[body].includes(h) ? L("Favourable", "अनुकूल") : L("Testing", "चुनौतीपूर्ण");
  const bodies = isRahu ? ["rahu", "ketu"] : [planet];
  const signFor = (body, s) => body === "ketu" ? ketuOf(s) : s;
  const faq = [];
  if (!isRahu) {
    faq.push([
      L(`When does ${pName("en")} change sign in ${Y}?`, `${Y} में ${pName("hi")} कब राशि बदलेंगे?`),
      L(g.events.map((e) => `${dEn(e.jd)}: ${signEn(e.from)} → ${signEn(e.to)}`).join("; ") + ".", g.events.map((e) => `${dHi(e.jd)}: ${signHi(e.from)} → ${signHi(e.to)}`).join("; ") + "।")
    ]);
    if (retro.length) {
      faq.push([
        L(`When is ${pName("en")} retrograde (vakri)?`, `${pName("hi")} कब वक्री हैं?`),
        L(g.stations.map((s) => `${s.retro ? "retrograde from" : "direct from"} about ${dEn(s.jd)}`).join("; ") + ". A retrograde planet seems to move backwards from Earth; its results are often delayed or revisited.", g.stations.map((s) => `लगभग ${dHi(s.jd)} से ${s.retro ? "वक्री" : "मार्गी"}`).join("; ") + "। वक्री ग्रह पृथ्वी से पीछे चलता दिखता है; उसके फल अक्सर देर से मिलते हैं या दोबारा सामने आते हैं।")
      ]);
    }
  } else if (g.before) {
    faq.push([
      L(`When did Rahu and Ketu last change sign?`, "राहु और केतु ने पिछली बार कब राशि बदली?"),
      L(`On ${dEn(g.before.jd)}, when Rahu moved from ${signEn(g.before.from)} to ${signEn(g.before.to)} and Ketu from ${signEn(ketuOf(g.before.from))} to ${signEn(ketuOf(g.before.to))}. They stay there for about 18 months.`, `${dHi(g.before.jd)} को, जब राहु ${signHi(g.before.from)} से ${signHi(g.before.to)} और केतु ${signHi(ketuOf(g.before.from))} से ${signHi(ketuOf(g.before.to))} में गए। वे लगभग 18 महीने वहाँ रहते हैं।`)
    ]);
  }
  if (planet === "saturn") {
    const ss = [11, 0, 1].map((k) => (main + k) % 12);
    const prev = [10, 11, 0].map((k) => (main + k) % 12);
    faq.push([
      L(`Which rashis have Sade Sati in ${Y}?`, `${Y} में किन राशियों पर साढ़ेसाती है?`),
      L(`While Saturn is in ${signEn(main)}: ${list(ss.map(signEn), "en")}. While it is in ${signEn((main + 11) % 12)}: ${list(prev.map(signEn), "en")}. Check the table above for your sign, or the Sade Sati calculator for your exact dates.`, `जब शनि ${signHi(main)} में हैं: ${list(ss.map(signHi), "hi")}। जब वे ${signHi((main + 11) % 12)} में हों: ${list(prev.map(signHi), "hi")}। अपनी राशि के लिए ऊपर की तालिका, या सटीक तारीखों के लिए साढ़ेसाती कैलकुलेटर देखें।`)
    ]);
  }
  faq.push([
    L("Is the gochar the same for everyone of my rashi?", "क्या गोचर मेरी राशि वाले सभी के लिए एक-सा है?"),
    L("The house counted from the Moon sign is the same, but how strongly you feel a transit depends on your Lagna, the dasha you are running and the planet’s strength in your own chart. A personal reading looks at all three.", "चंद्र राशि से गिना गया भाव एक-सा है, पर गोचर का असर कितना होगा यह आपके लग्न, चल रही दशा और आपकी कुंडली में ग्रह के बल पर निर्भर है। व्यक्तिगत परामर्श तीनों देखता है।")
  ]);
  faq.push([
    L("How are these dates worked out?", "ये तारीखें कैसे निकाली गई हैं?"),
    L("From planetary positions with the Lahiri ayanamsa used in Indian panchangs. Sign-change dates can differ by a day from printed panchangs; retrograde stations by a few days.", "भारतीय पंचांगों में प्रयुक्त लाहिड़ी अयनांश के साथ ग्रहों की स्थिति से। राशि परिवर्तन की तारीख छपे पंचांग से एक दिन और वक्री-मार्गी की तारीख कुछ दिन अलग हो सकती है।")
  ]);
  const others = GOCHAR_PAGES.filter((p) => p.slug !== slug);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageShell, { title, description, disclaimer: DISCLAIMER.jyotish, seed: page.seed, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "22px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L(`Rashifal ${Y}`, `राशिफल ${Y}`), to: `/rashifal-${Y}` }, { label: L(`${isRahu ? "Rahu Ketu" : nm.en.split(" ")[0]} Gochar ${Y}`, `${isRahu ? "राहु केतु" : nm.hi.split(" ")[0]} गोचर ${Y}`) }] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
        t(isRahu ? "Rahu Ketu Gochar" : `${nm.en.split(" ")[0]} Gochar`, isRahu ? "राहु केतु गोचर" : `${nm.hi.split(" ")[0]} गोचर`),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: Y })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 780 }, children: t(leadEn, leadHi) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "14px", maxWidth: 900 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
        t("Dates", "तारीखें"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: Y })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: "clamp(13px,3.6vw,15px)" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Date", "तारीख") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Event", "घटना") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: [
          ...isRahu && g.before ? [{ jd: g.before.jd, en: `Rahu enters ${signEn(g.before.to)}, Ketu enters ${signEn(ketuOf(g.before.to))}`, hi: `राहु ${signHi(g.before.to)} में, केतु ${signHi(ketuOf(g.before.to))} में` }] : [],
          ...g.events.map((e) => isRahu ? { jd: e.jd, en: `Rahu enters ${signEn(e.to)}, Ketu enters ${signEn(ketuOf(e.to))}`, hi: `राहु ${signHi(e.to)} में, केतु ${signHi(ketuOf(e.to))} में` } : { jd: e.jd, en: `${pName("en")} enters ${signEn(e.to)} (from ${signEn(e.from)})${e.to === (e.from + 11) % 12 ? " — retrograde return" : ""}`, hi: `${pName("hi")} ${signHi(e.to)} में (${signHi(e.from)} से)${e.to === (e.from + 11) % 12 ? " — वक्री वापसी" : ""}` }),
          ...g.stations.map((s) => ({ jd: s.jd, approx: true, en: `${pName("en")} turns ${s.retro ? "retrograde (vakri)" : "direct (margi)"} in ${signEn(planetSign(planet, s.jd))}`, hi: `${pName("hi")} ${signHi(planetSign(planet, s.jd))} में ${s.retro ? "वक्री" : "मार्गी"}` }))
        ].sort((x, y) => x.jd - y.jd).map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...cell, whiteSpace: "nowrap" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
            r.approx ? t("about ", "लगभग ") : "",
            d(r.jd)
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: t(r.en, r.hi) })
        ] }, i)) })
      ] }) }),
      !isRahu && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", style: { fontSize: 14 }, children: t(
        `Time in each sign during ${Y}: ${g.signs.map((s) => `${signEn(s)} ${Math.round(g.days[s])} days`).join(", ")}.`,
        `${Y} में हर राशि में समय: ${g.signs.map((s) => `${signHi(s)} ${Math.round(g.days[s])} दिन`).join(", ")}।`
      ) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "14px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
        t("House from your Moon sign", "आपकी चंद्र राशि से भाव"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("— all 12 rashis", "— सभी 12 राशियाँ") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: "clamp(13px,3.6vw,15px)" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Moon sign", "चंद्र राशि") }),
          isRahu ? [/* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t(`Rahu in ${signEn(rs)}`, `राहु ${signHi(rs)} में`) }, "r"), /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t(`Ketu in ${signEn(ketuOf(rs))}`, `केतु ${signHi(ketuOf(rs))} में`) }, "k")] : g.signs.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t(`${pName("en")} in ${signEn(s)}`, `${pName("hi")} ${signHi(s)} में`) }, s)),
          planet === "saturn" && /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Sade Sati / Dhaiya", "साढ़ेसाती / ढैया") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: RASHIS.map((_, moon) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/rashifal-${Y}/${RASHI_SLUGS[moon]}`, children: t(`${translit(moon)} (${signEn(moon)})`, signHi(moon)) }) }),
          (isRahu ? bodies.map((b) => [b, signFor(b, rs)]) : g.signs.map((s) => [planet, s])).map(([b, s]) => {
            const h = houseFrom(s, moon);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { style: cell, children: [
              t(`${ord(h)}`, `${h}वाँ`),
              " · ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: GOOD[b].includes(h) ? "" : "muted", children: t(label(b, h)) })
            ] }, `${b}${s}`);
          }),
          planet === "saturn" && /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: g.signs.map((s) => sadeLabel(houseFrom(s, moon))).filter(Boolean).map((x) => t(x)).filter((x, i, a) => a.indexOf(x) === i).join(" → ") || "—" })
        ] }, moon)) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", style: { fontSize: 14 }, children: t(
        `Favourable houses: ${isRahu ? "Rahu and Ketu in the 3rd, 6th or 11th" : planet === "saturn" ? "Saturn in the 3rd, 6th or 11th" : "Jupiter in the 2nd, 5th, 7th, 9th or 11th"} from the Moon. Open your rashi for its full ${Y} rashifal.`,
        `अनुकूल भाव: चंद्र से ${isRahu ? "राहु और केतु तीसरे, छठे या ग्यारहवें" : planet === "saturn" ? "शनि तीसरे, छठे या ग्यारहवें" : "गुरु दूसरे, पाँचवें, सातवें, नौवें या ग्यारहवें"} भाव में। पूरा ${Y} राशिफल देखने के लिए अपनी राशि खोलें।`
      ) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "22px", maxWidth: 900 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", children: t("Effect on each rashi", "हर राशि पर प्रभाव") }),
      RASHIS.map((_, moon) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "8px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "h3", children: t(`${translit(moon)} (${signEn(moon)})`, `${signHi(moon)} राशि`) }),
        (isRahu ? bodies.map((b) => [b, signFor(b, rs), null]) : g.signs.map((s) => [planet, s, g.periods.filter((p) => p.sign === s)])).map(([b, s, ps]) => {
          const h = houseFrom(s, moon);
          const when = ps ? ps.map((p) => `${d(p.start, false)} – ${d(p.end - 1, false)}`).join(", ") : t(`all of ${Y}`, `पूरा ${Y}`);
          const who = b === "ketu" ? t("Ketu", "केतु") : b === "rahu" ? t("Rahu", "राहु") : pName(lang);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { margin: 0 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: t(`${who} in ${signEn(s)}, ${ord(h)} house (${when}): `, `${who} ${signHi(s)} में, ${h}वाँ भाव (${when}): `) }),
            t(GOCHAR[b][h])
          ] }, `${b}${s}`);
        })
      ] }, moon))
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack prose", style: { "--gap": "14px", maxWidth: 900 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
        t("Remedies", "उपाय"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t(`for ${nm.short.en} gochar`, `${nm.short.hi} गोचर के लिए`) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { children: REMEDIES[planet].map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t(r) }, i)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        t("Gemstones such as blue sapphire, yellow sapphire, gomed or cat’s eye should be worn only after the birth chart is checked — the same stone can help one person and harm another. ", "नीलम, पुखराज, गोमेद या लहसुनिया जैसे रत्न केवल कुंडली जाँचने के बाद ही पहनें — वही रत्न एक व्यक्ति को लाभ और दूसरे को हानि दे सकता है। "),
        planet === "saturn" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          t("Find your own Sade Sati dates with the ", "अपनी साढ़ेसाती की तारीखें "),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/sade-sati-calculator", children: t("Sade Sati calculator", "साढ़ेसाती कैलकुलेटर") }),
          t(". ", " से जानें। ")
        ] }),
        t("Not sure of your Moon sign? Use the ", "अपनी चंद्र राशि नहीं पता? "),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rashi-nakshatra-calculator", children: t("rashi calculator", "राशि कैलकुलेटर") }),
        t(" or the ", " या "),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/free-kundli", children: t("free kundli", "फ्री कुंडली") }),
        t(". For a reading of how this transit works in your own chart, ", " देखें। अपनी कुंडली में इस गोचर के असर के लिए "),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book", children: t("book a consultation", "परामर्श बुक करें") }),
        t(" with Pt. Rajneesh Sharma.", " — पं. रजनीश शर्मा के साथ।")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        t("Other transits of the year: ", "साल के अन्य गोचर: "),
        others.map((o, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          i ? t(" and ", " और ") : "",
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/${o.slug}`, children: t(`${NAME[o.planet].short.en} gochar ${Y}`, `${NAME[o.planet].short.hi} गोचर ${Y}`) })
        ] }, o.slug)),
        t(", and the ", ", और "),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/rashifal-${Y}`, children: t(`rashifal ${Y}`, `राशिफल ${Y}`) }),
        t(" for all three together.", " जिसमें तीनों साथ हैं।")
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L(`${isRahu ? "Rahu Ketu" : nm.en.split(" ")[0]} gochar ${Y} — questions`, `${isRahu ? "राहु केतु" : nm.hi.split(" ")[0]} गोचर ${Y} — प्रश्न-उत्तर`), items: faq })
  ] });
}
export {
  GOCHAR_PAGES,
  GOCHAR_YEAR,
  Gochar as default
};
