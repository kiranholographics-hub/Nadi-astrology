import { d as useParams, j as jsxRuntimeExports, b as useT, r as reactExports, u as useApp } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, D as DISCLAIMER } from "./Layout-DEtBv-8T.js";
import { B as Breadcrumb, F as Faq } from "./ui-CRQ2bBGu.js";
import { R as RASHIS } from "./jyotish-CNDIK36J.js";
import { R as RASHI_SLUGS, y as yearTransits, p as periodScore, s as scoreLabel, h as houseFrom, G as GOOD, L as LORD_REMEDY, a as GOCHAR } from "./rashifal-JtbuLGd9.js";
import NotFound from "./NotFound-CYjfMvZZ.js";
import "stream";
import "util";
import "./planets-dVcXTTmh.js";
const RASHIFAL_YEAR = 2027;
const L = (en, hi) => ({ en, hi });
const cell = { padding: "9px 10px" };
const translit = (i) => RASHI_SLUGS[i][0].toUpperCase() + RASHI_SLUGS[i].slice(1);
const english = (i) => RASHIS[i].name.en.split(" ")[0];
const PLANET = { jupiter: L("Jupiter (Guru)", "गुरु (बृहस्पति)"), saturn: L("Saturn (Shani)", "शनि"), rahu: L("Rahu", "राहु"), ketu: L("Ketu", "केतु") };
const ord = (n) => `${n}${["th", "st", "nd", "rd"][n % 10 > 3 || [11, 12, 13].includes(n) ? 0 : n % 10]}`;
function useFmt() {
  const { lang } = useApp();
  return (jd, withYear = false) => new Date((jd - 24405875e-1) * 864e5 + 5.5 * 36e5).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-GB", { day: "numeric", month: "short", ...withYear ? { year: "numeric" } : {}, timeZone: "UTC" });
}
function runsFor(periods, key, moon) {
  const out = [];
  for (const p of periods) {
    const sign = key === "ketu" ? (p.rahu + 6) % 12 : p[key];
    const h = houseFrom(sign, moon);
    const last = out[out.length - 1];
    if (last && last.house === h) last.end = p.end;
    else out.push({ house: h, sign, start: p.start, end: p.end });
  }
  return out;
}
function RashifalRoute() {
  const { rashi } = useParams();
  if (!rashi) return /* @__PURE__ */ jsxRuntimeExports.jsx(RashifalIndex, {});
  const i = RASHI_SLUGS.indexOf(rashi);
  if (i < 0) return /* @__PURE__ */ jsxRuntimeExports.jsx(NotFound, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsx(RashifalPage, { moon: i }, i);
}
function RashifalPage({ moon }) {
  const t = useT();
  const fmt = useFmt();
  const Y = RASHIFAL_YEAR;
  const data = reactExports.useMemo(() => {
    const yt2 = yearTransits(Y);
    const span = yt2.end - yt2.start;
    const avg2 = yt2.periods.reduce((s, p) => s + periodScore(p, moon) * (p.end - p.start), 0) / span;
    const runs2 = Object.fromEntries(["jupiter", "saturn", "rahu", "ketu"].map((k) => [k, runsFor(yt2.periods, k, moon)]));
    return { yt: yt2, avg: avg2, runs: runs2 };
  }, [moon, Y]);
  const { yt, avg, runs } = data;
  const nameEn = `${translit(moon)} (${english(moon)})`;
  const nameHi = RASHIS[moon].name.hi;
  const first = yt.periods[0];
  const jh0 = houseFrom(first.jupiter, moon);
  const sh0 = houseFrom(first.saturn, moon);
  const rh0 = houseFrom(first.rahu, moon);
  const overall = scoreLabel(avg);
  const best = yt.periods.filter((p) => periodScore(p, moon) >= 2 && p.end - p.start > 10);
  const saturnHouses = [...new Set(runs.saturn.map((r) => r.house))];
  const ssNote = saturnHouses.some((h) => [12, 1, 2].includes(h)) ? L("Sade Sati is running for this sign during 2027.", "2027 में इस राशि पर साढ़ेसाती चल रही है।") : saturnHouses.some((h) => [4, 8].includes(h)) ? L("Shani Dhaiya (small panoti) is running for this sign during part of 2027.", "2027 के कुछ समय इस राशि पर शनि की ढैया चल रही है।") : L("There is no Sade Sati or Dhaiya for this sign in 2027.", "2027 में इस राशि पर न साढ़ेसाती है, न ढैया।");
  const weak = ["jupiter", "saturn", "rahu"].filter((k) => runs[k].some((r) => !GOOD[k].includes(r.house)));
  const PLANET_REMEDY = {
    jupiter: L("For Jupiter: fast or eat simply on Thursdays, donate turmeric, chana dal or yellow cloth, and recite “Om Brim Brihaspataye Namah”.", "गुरु के लिए: गुरुवार को व्रत या सात्विक भोजन, हल्दी, चने की दाल या पीला वस्त्र दान, और “ॐ बृं बृहस्पतये नमः” का जाप।"),
    saturn: L("For Saturn: light a mustard-oil lamp on Saturdays, recite the Hanuman Chalisa or “Om Sham Shanaishcharaya Namah”, and help workers and the needy.", "शनि के लिए: शनिवार को सरसों के तेल का दीपक, हनुमान चालीसा या “ॐ शं शनैश्चराय नमः” का जाप, और मज़दूरों व ज़रूरतमंदों की मदद।"),
    rahu: L("For Rahu: worship Goddess Durga, recite “Om Ram Rahave Namah” and keep away from intoxicants and shortcuts.", "राहु के लिए: माँ दुर्गा की आराधना, “ॐ रां राहवे नमः” का जाप और नशे व शॉर्टकट से दूरी।")
  };
  const section = (k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "10px" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "serif", style: { fontSize: 24, margin: 0, fontWeight: 500 }, children: [
      t(PLANET[k]),
      " ",
      t(`in ${Y}`, `${Y} में`)
    ] }),
    runs[k].map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: "16px 20px", gap: 6 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "eyebrow", style: { fontSize: 11, letterSpacing: ".15em" }, children: [
        fmt(r.start),
        " – ",
        fmt(r.end - 0.5),
        " · ",
        t(RASHIS[r.sign].name),
        " · ",
        t(`${ord(r.house)} from your Moon`, `चंद्र से ${r.house}वाँ`)
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", style: { margin: 0 }, children: t(GOCHAR[k][r.house]) })
    ] }, r.start))
  ] }, k);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageShell,
    {
      title: L(`${translit(moon)} Rashifal ${Y} — ${english(moon)} Horoscope ${Y} by Moon Sign`, `${nameHi} राशिफल ${Y} — गुरु, शनि और राहु का गोचर फल`),
      description: L(`${nameEn} rashifal ${Y}: Jupiter, Saturn and Rahu–Ketu transits for the ${english(moon)} Moon sign with exact dates, what each means, favourable periods, Sade Sati status and remedies.`, `${nameHi} राशिफल ${Y}: ${nameHi} राशि के लिए गुरु, शनि और राहु-केतु का गोचर, सटीक तारीखें, हर गोचर का फल, अनुकूल समय, साढ़ेसाती की स्थिति और उपाय।`),
      disclaimer: DISCLAIMER.jyotish,
      seed: 230 + moon,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "22px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L(`Rashifal ${Y}`, `राशिफल ${Y}`), to: `/rashifal-${Y}` }, { label: L(translit(moon), nameHi) }] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
            t(`${translit(moon)} Rashifal`, `${nameHi} राशिफल`),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: Y })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 780 }, children: t(
            `For the ${english(moon)} (${translit(moon)}) Moon sign, ${Y} opens with Jupiter in your ${ord(jh0)} house, Saturn in your ${ord(sh0)} and Rahu in your ${ord(rh0)}. Taken together the year looks ${overall.en.toLowerCase()}. Below are the exact dates of every change, what each transit means for you and the remedies that help.`,
            `${nameHi} राशि के लिए ${Y} की शुरुआत में गुरु आपके ${jh0}वें भाव में, शनि ${sh0}वें में और राहु ${rh0}वें भाव में है। कुल मिलाकर वर्ष ${overall.hi} दिखता है। नीचे हर बदलाव की सटीक तारीख, हर गोचर का आप पर फल और सहायक उपाय दिए गए हैं।`
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "10px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "chip", children: [
              t("Overall", "कुल मिलाकर"),
              ": ",
              t(overall)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chip", children: t(ssNote) })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "16px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", children: t(`${Y} at a glance`, `${Y} एक नज़र में`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: "clamp(12.5px,3.4vw,15px)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Period", "अवधि") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Jupiter", "गुरु") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Saturn", "शनि") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Rahu", "राहु") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Overall", "कुल") })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: yt.periods.map((p) => {
              const sc = periodScore(p, moon);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { style: { ...cell, whiteSpace: "nowrap" }, children: [
                  fmt(p.start),
                  " – ",
                  fmt(p.end - 0.5)
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: houseFrom(p.jupiter, moon) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: houseFrom(p.saturn, moon) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: houseFrom(p.rahu, moon) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...cell, color: sc >= 2 ? "var(--gold-2)" : sc < 0 ? "var(--muted)" : void 0 }, children: t(scoreLabel(sc)) })
              ] }, p.start);
            }) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", style: { fontSize: 13, margin: 0 }, children: t("Numbers are houses counted from your Moon sign (1 = your own sign). Jupiter is classically good in the 2nd, 5th, 7th, 9th and 11th; Saturn, Rahu and Ketu in the 3rd, 6th and 11th.", "संख्याएँ आपकी चंद्र राशि से गिने भाव हैं (1 = आपकी अपनी राशि)। शास्त्रों में गुरु दूसरे, पाँचवें, सातवें, नौवें और ग्यारहवें भाव में शुभ है; शनि, राहु और केतु तीसरे, छठे और ग्यारहवें में।") }),
          best.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "body", style: { margin: 0 }, children: [
            t("Most favourable stretch", "सबसे अनुकूल समय"),
            ": ",
            best.map((p) => `${fmt(p.start)} – ${fmt(p.end - 0.5)}`).join(", "),
            "."
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "28px", maxWidth: 920 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", children: t("Transit by transit", "हर गोचर का फल") }),
          section("jupiter"),
          section("saturn"),
          section("rahu"),
          section("ketu")
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "14px", maxWidth: 920 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", children: t(`Remedies for ${translit(moon)} in ${Y}`, `${Y} में ${nameHi} राशि के उपाय`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "body", style: { margin: 0 }, children: [
            "• ",
            t(LORD_REMEDY[moon])
          ] }),
          weak.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "body", style: { margin: 0 }, children: [
            "• ",
            t(PLANET_REMEDY[k])
          ] }, k)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "muted", style: { fontSize: 14, margin: 0 }, children: [
            t("This rashifal goes by the Moon sign only, so it is the same for everyone with this rashi. Your Lagna, the dasha you are running and the strength of these planets in your own chart decide how strongly you feel each transit. ", "यह राशिफल केवल चंद्र राशि से है, इसलिए इस राशि वाले सभी के लिए एक है। आपका लग्न, चल रही दशा और आपकी कुंडली में इन ग्रहों का बल तय करते हैं कि हर गोचर कितना असर करेगा। "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vedic-astrology", children: t("Get a personal reading", "व्यक्तिगत परामर्श लें") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "10px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/sade-sati-calculator", className: "btn-ghost btn-sm", children: t("Sade Sati calculator", "साढ़ेसाती कैलकुलेटर") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rashi-nakshatra-calculator", className: "btn-ghost btn-sm", children: t("Find your rashi", "अपनी राशि जानें") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/hindu-calendar-${Y}`, className: "btn-ghost btn-sm", children: t(`Hindu Calendar ${Y}`, `हिंदू कैलेंडर ${Y}`) })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L(`${translit(moon)} rashifal ${Y} — questions`, `${nameHi} राशिफल ${Y} — प्रश्न-उत्तर`), items: [
          [L(`How will ${Y} be for ${translit(moon)} rashi?`, `${nameHi} राशि के लिए ${Y} कैसा रहेगा?`), L(`Overall ${overall.en.toLowerCase()}. Jupiter starts the year in your ${ord(jh0)} house and Saturn in your ${ord(sh0)}; the table above shows how this changes through the year and which months are best.`, `कुल मिलाकर ${overall.hi}। वर्ष की शुरुआत में गुरु आपके ${jh0}वें और शनि ${sh0}वें भाव में है; ऊपर की तालिका में साल भर के बदलाव और सबसे अच्छे महीने दिए हैं।`)],
          [L(`Is there Sade Sati for ${translit(moon)} in ${Y}?`, `क्या ${Y} में ${nameHi} राशि पर साढ़ेसाती है?`), ssNote],
          [L("Is this based on the Moon sign or the sun sign?", "यह चंद्र राशि पर आधारित है या सूर्य राशि पर?"), L("On the Moon sign (rashi), as Vedic rashifal always is. If you do not know your rashi, find it from your birth details with the Rashi & Nakshatra Calculator.", "चंद्र राशि पर, जैसा वैदिक राशिफल हमेशा होता है। राशि पता न हो तो राशि और नक्षत्र कैलकुलेटर से जन्म विवरण डालकर जानें।")],
          [L("How are the dates worked out?", "तारीखें कैसे निकाली गई हैं?"), L("The transits are computed from planetary positions with the Lahiri ayanamsa used in Indian panchangs. Dates can differ by a day from printed panchangs.", "गोचर ग्रहों की स्थिति से भारतीय पंचांगों में प्रयुक्त लाहिड़ी अयनांश के साथ गणित हैं। छपे पंचांगों से एक दिन का अंतर हो सकता है।")]
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-tight", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "14px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", style: { fontSize: 28 }, children: t(`Rashifal ${Y} for other signs`, `अन्य राशियों का राशिफल ${Y}`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "row", style: { "--gap": "8px" }, children: RASHI_SLUGS.map((s, i) => i !== moon && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/rashifal-${Y}/${s}`, className: "chip", children: t(translit(i), RASHIS[i].name.hi) }, s)) })
        ] }) })
      ]
    }
  );
}
function RashifalIndex() {
  const t = useT();
  const fmt = useFmt();
  const Y = RASHIFAL_YEAR;
  const yt = reactExports.useMemo(() => yearTransits(Y), [Y]);
  const evName = (e) => e.planet === "jupiter" ? L("Jupiter", "गुरु") : e.planet === "saturn" ? L("Saturn", "शनि") : L("Rahu", "राहु");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageShell,
    {
      title: L(`Rashifal ${Y} — Yearly Horoscope for All 12 Moon Signs`, `राशिफल ${Y} — सभी 12 राशियों का वार्षिक राशिफल`),
      description: L(`Vedic rashifal ${Y} for all 12 Moon signs, based on the year’s Jupiter, Saturn and Rahu–Ketu transits with exact dates, favourable periods and remedies.`, `सभी 12 राशियों का वैदिक राशिफल ${Y} — वर्ष के गुरु, शनि और राहु-केतु गोचर पर आधारित, सटीक तारीखें, अनुकूल समय और उपाय।`),
      disclaimer: DISCLAIMER.jyotish,
      seed: 229,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "22px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L(`Rashifal ${Y}`, `राशिफल ${Y}`) }] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
            t("Rashifal", "राशिफल"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: Y })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 760 }, children: t(`The big picture of a year comes from the slow planets. In ${Y} Jupiter moves between Leo, Cancer and Virgo, Saturn crosses from Pisces into Aries and back, and Rahu stays in Capricorn with Ketu in Cancer. Choose your Moon sign for what these transits mean for you.`, `वर्ष की बड़ी तस्वीर धीमे ग्रहों से बनती है। ${Y} में गुरु सिंह, कर्क और कन्या के बीच, शनि मीन से मेष और वापस, और राहु मकर में तथा केतु कर्क में रहता है। अपनी चंद्र राशि चुनकर जानें कि ये गोचर आपके लिए क्या कहते हैं।`) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "wrap section stack", style: { "--gap": "18px" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid", style: { "--min": "220px", "--gap": "12px" }, children: RASHI_SLUGS.map((s, i) => {
          const avg = yt.periods.reduce((a, p) => a + periodScore(p, i) * (p.end - p.start), 0) / (yt.end - yt.start);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: `/rashifal-${Y}/${s}`, className: "card", style: { padding: "18px 20px", gap: 4 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 24, color: "var(--gold-2)" }, children: t(`${translit(i)} (${english(i)})`, RASHIS[i].name.hi) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "muted", style: { fontSize: 14 }, children: [
              t(`Rashifal ${Y}`, `राशिफल ${Y}`),
              " · ",
              t(scoreLabel(avg))
            ] })
          ] }, s);
        }) }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "14px", maxWidth: 820 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", children: t(`Major transits of ${Y}`, `${Y} के प्रमुख गोचर`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: 15 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Date", "तारीख") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Planet", "ग्रह") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Moves", "गोचर") })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: yt.events.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...cell, whiteSpace: "nowrap" }, children: fmt(e.jd, true) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: t(evName(e)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "muted", style: cell, children: [
                t(RASHIS[e.from].name),
                " → ",
                t(RASHIS[e.to].name)
              ] })
            ] }, `${e.planet}-${e.jd}`)) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", style: { fontSize: 14, margin: 0 }, children: t("Retrograde planets can step back into the previous sign, which is why Jupiter and Saturn each appear more than once. Rahu stays in Capricorn for the whole year.", "वक्री ग्रह पिछली राशि में लौट सकते हैं, इसीलिए गुरु और शनि एक से अधिक बार दिखते हैं। राहु पूरे वर्ष मकर में रहता है।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { margin: 0 }, children: [
            t("Each planet in detail, with retrograde dates and its effect on all twelve signs: ", "हर ग्रह विस्तार से, वक्री तारीखों और बारहों राशियों पर प्रभाव के साथ: "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/shani-gochar-${Y}`, children: t(`Shani gochar ${Y}`, `शनि गोचर ${Y}`) }),
            " · ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/guru-gochar-${Y}`, children: t(`Guru gochar ${Y}`, `गुरु गोचर ${Y}`) }),
            " · ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/rahu-ketu-gochar-${Y}`, children: t(`Rahu Ketu gochar ${Y}`, `राहु केतु गोचर ${Y}`) })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack prose", style: { "--gap": "14px", maxWidth: 900 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", children: t("How this rashifal is made", "यह राशिफल कैसे बना है") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Vedic yearly predictions are read from gochar — the transit of the planets counted from your Moon sign. Jupiter takes about a year to cross a sign, Saturn about two and a half years and Rahu–Ketu about eighteen months, so these three set the tone of the year. The faster planets change every few weeks and shape individual months instead.", "वैदिक वार्षिक फल गोचर से देखा जाता है — ग्रहों का चंद्र राशि से गिना गया भ्रमण। गुरु एक राशि लगभग एक साल में, शनि लगभग ढाई साल में और राहु-केतु लगभग अठारह महीने में पार करते हैं, इसलिए यही तीन वर्ष की दिशा तय करते हैं। तेज़ ग्रह कुछ हफ़्तों में बदलते हैं और अलग-अलग महीनों को प्रभावित करते हैं।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Classical texts list the houses where each planet gives good results in transit: Jupiter in the 2nd, 5th, 7th, 9th and 11th from the Moon; Saturn, Rahu and Ketu in the 3rd, 6th and 11th. Saturn in the 12th, 1st and 2nd is Sade Sati, and in the 4th or 8th it is Dhaiya. Each sign page applies these rules to the exact transit dates of the year, period by period.", "शास्त्रों में बताया गया है कि गोचर में कौन-सा ग्रह किस भाव में शुभ फल देता है: गुरु चंद्र से दूसरे, पाँचवें, सातवें, नौवें और ग्यारहवें में; शनि, राहु और केतु तीसरे, छठे और ग्यारहवें में। बारहवें, पहले और दूसरे का शनि साढ़ेसाती है, और चौथे या आठवें का ढैया। हर राशि का पेज इन नियमों को वर्ष की सटीक गोचर तारीखों पर, अवधि-दर-अवधि लागू करता है।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Because it goes by the Moon sign alone, a rashifal is the same for everyone of that sign. The Lagna, the running dasha and the strength of each planet in your own chart decide how strongly a transit is felt — for that, a personal reading is needed.", "केवल चंद्र राशि पर आधारित होने से राशिफल उस राशि के सभी लोगों के लिए एक होता है। लग्न, चल रही दशा और आपकी कुंडली में हर ग्रह का बल तय करते हैं कि गोचर कितना असर करेगा — इसके लिए व्यक्तिगत परामर्श ज़रूरी है।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rashi-nakshatra-calculator", children: t("Don’t know your rashi? Find it from your birth details.", "राशि नहीं पता? जन्म विवरण से जानें।") }),
            " · ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/sade-sati-calculator", children: t("Sade Sati calculator", "साढ़ेसाती कैलकुलेटर") }),
            " · ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vedic-astrology", children: t("Personal consultation", "व्यक्तिगत परामर्श") })
          ] })
        ] }) })
      ]
    }
  );
}
export {
  RASHIFAL_YEAR,
  RashifalRoute as default
};
