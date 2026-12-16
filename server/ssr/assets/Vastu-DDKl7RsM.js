import { b as useT, a as usePrice, u as useApp, j as jsxRuntimeExports } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, D as DISCLAIMER } from "./Layout-D0AJ_jQV.js";
import { B as Breadcrumb, P as PriceCard, F as Faq } from "./ui-CRQ2bBGu.js";
import { B as BookingForm } from "./BookingForm-D5ds8YFu.js";
import "stream";
import "util";
const L = (en, hi) => ({ en, hi });
const ZONES = [[300, 40], [400, 60], [484, 116], [540, 200], [560, 300], [540, 400], [484, 484], [400, 540], [300, 560], [200, 540], [116, 484], [60, 400], [40, 300], [60, 200], [116, 116], [200, 60]];
const DIRS = [["N", 300, 30], ["NE", 500, 105], ["E", 575, 304], ["SE", 500, 508], ["S", 300, 582], ["SW", 100, 508], ["W", 25, 304], ["NW", 100, 105]];
const PROPERTIES = [
  [L("Vastu for Home", "घर का वास्तु"), /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 18 L20 6 L34 18 V34 H6Z" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M16 34 V24 H24 V34" })
  ] })],
  [L("Flat / Apartment", "फ्लैट / अपार्टमेंट"), /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "10", y: "4", width: "20", height: "32" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M15 10 H18 M22 10 H25 M15 16 H18 M22 16 H25 M15 22 H18 M22 22 H25 M18 36 V30 H22 V36" })
  ] })],
  [L("Plot & new home", "प्लॉट और नया घर"), /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "6", y: "10", width: "28", height: "22", strokeDasharray: "3 3" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20 4 V10" })
  ] })],
  [L("Office", "ऑफिस"), /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "6", y: "12", width: "28", height: "20", rx: "2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M15 12 V8 H25 V12 M6 20 H34" })
  ] })],
  [L("Shop", "दुकान"), /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 14 L9 6 H31 L34 14 Z M8 14 V34 H32 V14" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M16 34 V24 H24 V34" })
  ] })],
  [L("Factory", "फैक्ट्री"), /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 34 V18 L14 24 V18 L24 24 V8 H32 V34 Z" })]
];
const ROOMS = [
  [L("East facing house", "पूर्वमुखी घर"), L("Linked with the Sun, health and recognition. Keep the east side open and light; avoid heavy storage or a toilet in the north-east corner.", "सूर्य, स्वास्थ्य और मान-सम्मान से जुड़ा। पूर्व दिशा खुली और हल्की रखें; उत्तर-पूर्व कोने में भारी सामान या शौचालय से बचें।")],
  [L("West facing house", "पश्चिममुखी घर"), L("Often good for business and gains when the entrance is in the right pada (segment) of the west wall. The south-west should stay heavy and closed.", "मुख्य द्वार पश्चिम दीवार के सही पद में हो तो अक्सर व्यापार और लाभ के लिए अच्छा। दक्षिण-पश्चिम भारी और बंद रहना चाहिए।")],
  [L("North facing house", "उत्तरमुखी घर"), L("The north is the zone of Kuber — money and opportunities. Keep it clutter-free, with water or green elements rather than heavy furniture.", "उत्तर कुबेर का क्षेत्र है — धन और अवसर। इसे साफ़-सुथरा रखें, भारी फर्नीचर की बजाय पानी या हरियाली रखें।")],
  [L("South facing house", "दक्षिणमुखी घर"), L("Not bad by itself, as many fear. What matters is the entrance pada and the birth charts of the family — this is where Astro-Vastu helps most.", "जैसा लोग डरते हैं, अपने आप में बुरा नहीं। असली बात मुख्य द्वार का पद और परिवार की कुंडलियाँ हैं — यहीं एस्ट्रो-वास्तु सबसे ज़्यादा मदद करता है।")],
  [L("Main door", "मुख्य द्वार"), L("The door decides much of the energy coming in. Each wall has 8 padas; the right one depends on the direction and on the owner’s chart.", "घर में आने वाली ऊर्जा का बड़ा हिस्सा मुख्य द्वार तय करता है। हर दीवार के 8 पद होते हैं; सही पद दिशा और मालिक की कुंडली पर निर्भर है।")],
  [L("Kitchen", "रसोई"), L("Best in the south-east (Agni zone), with the cook facing east. North-east and directly opposite the main door are avoided.", "सबसे अच्छी दक्षिण-पूर्व (अग्नि कोण) में, खाना बनाते समय मुख पूर्व की ओर। उत्तर-पूर्व और मुख्य द्वार के ठीक सामने रसोई से बचें।")],
  [L("Master bedroom", "मुख्य शयनकक्ष"), L("South-west gives stability to the head of the family. Sleep with the head to the south or east; avoid mirrors facing the bed.", "दक्षिण-पश्चिम परिवार के मुखिया को स्थिरता देता है। सिर दक्षिण या पूर्व की ओर रखकर सोएँ; बेड के सामने शीशा न रखें।")],
  [L("Pooja room", "पूजा कक्ष"), L("North-east (Ishaan) is ideal, facing east or north while praying. Not under a staircase or next to a toilet wall.", "उत्तर-पूर्व (ईशान) सबसे अच्छा, पूजा करते समय मुख पूर्व या उत्तर की ओर। सीढ़ी के नीचे या शौचालय की दीवार से सटा न हो।")],
  [L("Toilet", "शौचालय"), L("Preferred in the west or north-west; never in the north-east or the centre (Brahmasthan). Many toilet doshas can be corrected without demolition.", "पश्चिम या उत्तर-पश्चिम बेहतर; उत्तर-पूर्व या घर के बीच (ब्रह्मस्थान) में कभी नहीं। कई शौचालय दोष बिना तोड़-फोड़ ठीक किए जा सकते हैं।")],
  [L("Wealth zone", "धन क्षेत्र"), L("The north (and south-west for savings). Keep the locker in the south-west, opening towards the north.", "उत्तर (और बचत के लिए दक्षिण-पश्चिम)। तिजोरी दक्षिण-पश्चिम में रखें, जिसका दरवाज़ा उत्तर की ओर खुले।")]
];
function Vastu() {
  const t = useT();
  const price = usePrice();
  const { currency } = useApp();
  const cta = { to: "#form", label: L("Send floor plan", "फ्लोर प्लान भेजें") };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageShell, { title: L("Vastu Consultant in Jaipur: Home, Office & Factory", "जयपुर में वास्तु सलाहकार: घर, ऑफिस और फैक्ट्री"), description: L("Astro-Vastu by Pt. Rajneesh Sharma, Jaipur: your floor plan read together with the birth charts of up to 5 family members. Remedies without demolition first. Online report, quick call or site visit.", "पं. रजनीश शर्मा, जयपुर द्वारा एस्ट्रो-वास्तु: घर के प्लान के साथ परिवार के 5 सदस्यों तक की कुंडली। पहले बिना तोड़-फोड़ उपाय। ऑनलाइन रिपोर्ट, क्विक कॉल या साइट विज़िट।"), cta, disclaimer: DISCLAIMER.vastu, seed: 41, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap-wide stack", style: { "--gap": "36px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L("Vastu Consultant", "वास्तु सलाहकार") }] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-text rise", style: { flexBasis: 440 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow-lg", children: [
            "— ",
            t("ASTRO-VASTU", "एस्ट्रो-वास्तु")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1", children: [
            t("Vastu Consultant in Jaipur:", "जयपुर में वास्तु सलाहकार:"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("Home, Office & Factory", "घर, ऑफिस और फैक्ट्री") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", children: t("Astro-Vastu: your floor plan is studied together with the birth charts of up to 5 family members. Remedies without demolition come first; structural changes only when truly needed.", "एस्ट्रो-वास्तु: घर के प्लान के साथ परिवार के 5 सदस्यों तक की कुंडली देखी जाती है। पहले बिना तोड़-फोड़ उपाय, निर्माण में बदलाव सिर्फ़ ज़रूरत पर।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "14px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#form", className: "btn", children: t("Online Vastu report", "ऑनलाइन वास्तु रिपोर्ट") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/online-vastu-consultation", className: "btn-ghost", children: t("How online Vastu works", "ऑनलाइन वास्तु कैसे होता है") })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: "1 1 560px", display: "flex", flexDirection: "column", gap: 12 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { position: "relative", aspectRatio: "1 / 1", maxWidth: 620, width: "100%", border: "1px solid var(--line-2)", borderRadius: 4, background: "var(--bg-2)", overflow: "hidden" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 600 600", style: { position: "absolute", inset: 0, width: "100%", height: "100%" }, "aria-hidden": "true", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { className: "draw", fill: "none", stroke: "#C9C3D6", strokeOpacity: ".7", strokeWidth: "2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "110", y: "110", width: "380", height: "380" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M110 270 H290 V110 M290 270 V490 M290 360 H490 M380 360 V490 M110 400 H290" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M240 490 V470 M200 490 V470", strokeWidth: "3" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { fontFamily: "Manrope, sans-serif", fontSize: "13", fill: "#8E89A3", textAnchor: "middle", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: "200", y: "195", children: t("Bedroom", "शयनकक्ष") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: "390", y: "240", children: t("Living", "बैठक") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: "200", y: "340", children: t("Pooja", "पूजा") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: "200", y: "450", children: t("Kitchen", "रसोई") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: "335", y: "430", children: t("Toilet", "शौचालय") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: "435", y: "430", children: t("Bedroom", "शयनकक्ष") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { fill: "none", stroke: "#D9B26F", strokeWidth: "1", style: { animation: "pulse 4s ease-in-out infinite" }, children: [
              ZONES.map(([x, y]) => /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "300", y1: "300", x2: x, y2: y }, `${x}-${y}`)),
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "300", r: "40" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { fontFamily: "Manrope, sans-serif", fontSize: "12", fill: "#F0D49B", textAnchor: "middle", letterSpacing: "1", children: [
              DIRS.map(([d, x, y]) => /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x, y, children: d }, d)),
              /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: "300", y: "304", fill: "#D9B26F", children: t("BRAHMA", "ब्रह्म") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { style: { transformOrigin: "520px 80px", animation: "needle 5s ease-in-out infinite" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "520", cy: "80", r: "30", fill: "#06070D", stroke: "#D9B26F" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M520 56 L526 80 L520 104 L514 80Z", fill: "#D9B26F" })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "small", children: t("Example of a 16-zone Vastu grid over a floor plan (a real client plan, name removed)", "फ्लोर प्लान पर 16-ज़ोन वास्तु ग्रिड का उदाहरण (असली क्लाइंट प्लान, नाम हटाकर)") })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "tiers", className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "40px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2 reveal", children: [
        t("3 types of", "3 तरह का"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("Vastu consultation", "वास्तु परामर्श") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid reveal", style: { "--min": "280px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(PriceCard, { title: L("Quick call", "क्विक कॉल"), price: price(null, null), sub: L("30 min · before buying a flat or plot", "30 मिनट · फ्लैट/प्लॉट लेने से पहले"), points: [L("Verbal guidance on your floor plan", "फ्लोर प्लान पर मौखिक मार्गदर्शन"), L("WhatsApp summary", "WhatsApp सारांश")], cta: L("Book a call", "कॉल बुक करें") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(PriceCard, { featured: true, badge: L("ASTRO-VASTU", "एस्ट्रो-वास्तु"), title: L("Online Astro-Vastu report", "ऑनलाइन एस्ट्रो-वास्तु रिपोर्ट"), price: t("Quote by area", "क्षेत्रफल के अनुसार"), sub: L("Per sq.ft of built-up area · India + international", "निर्मित क्षेत्रफल के प्रति वर्ग फ़ुट · भारत + विदेश"), points: [L("PDF report: doshas, zone-wise markings", "PDF रिपोर्ट: दोष, ज़ोन-वार मार्किंग"), L("Matched with birth charts of up to 5 members", "5 सदस्यों तक कुंडली मिलान"), L("Remedies without demolition, priority list", "बिना तोड़-फोड़ उपाय, प्राथमिकता सूची"), L("Follow-up call", "फॉलो-अप कॉल")], cta: L("Upload your plan", "प्लान अपलोड करें") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(PriceCard, { title: L("Site visit", "साइट विज़िट"), price: price(null, null), sub: L("Jaipur · Rajasthan · outstation", "जयपुर · राजस्थान · बाहर"), points: [L("On-site compass reading", "साइट पर कंपास रीडिंग"), L("Home, office, shop, factory", "घर, ऑफिस, दुकान, फैक्ट्री"), L("Report + follow-up", "रिपोर्ट + फॉलो-अप")], cta: L("Book a visit", "विज़िट बुक करें") })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "64px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "32px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2 reveal", style: { fontSize: "clamp(32px,3.6vw,48px)" }, children: t("Vastu for which property?", "किस प्रॉपर्टी के लिए वास्तु?") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid reveal", style: { "--min": "170px", "--gap": "14px" }, children: PROPERTIES.map(([name, icon]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#form", className: "card", style: { padding: "28px 22px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "36", height: "36", viewBox: "0 0 40 40", fill: "none", stroke: "#D9B26F", strokeWidth: "1.3", "aria-hidden": "true", children: icon }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 22 }, children: t(name) })
        ] }, name.en)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "28px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2 reveal", style: { fontSize: "clamp(32px,3.6vw,48px)" }, children: t("Directions and rooms", "घर की दिशा और कमरे") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid reveal", style: { "--min": "260px", "--gap": "14px" }, children: ROOMS.map(([r, d]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: 24, gap: 8 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "serif", style: { fontSize: 22, margin: 0, fontWeight: 500 }, children: t(r) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", children: t(d) })
        ] }, r.en)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body reveal", style: { fontSize: 14 }, children: t("These are general guidelines. In Astro-Vastu, the right placement also depends on the birth charts of the people living in the house.", "ये सामान्य दिशानिर्देश हैं। एस्ट्रो-वास्तु में सही स्थान घर में रहने वालों की कुंडली पर भी निर्भर करता है।") })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section row center", style: { "--gap": "56px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack reveal", style: { flex: "1 1 380px", "--gap": "20px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow", children: [
          "— ",
          t("What sets us apart", "हमारी विशेषता")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", children: t("Why Astro-Vastu?", "एस्ट्रो-वास्तु क्यों?") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { fontSize: 16, lineHeight: 1.8 }, children: t("The same home affects each family member differently. So Pandit ji studies the 16 zones of the home together with each member’s birth chart, and suggests remedies accordingly — drawing on 10+ years of Vedic and KP experience.", "एक ही घर अलग-अलग सदस्यों पर अलग असर करता है। इसलिए पंडित जी घर के 16 ज़ोन के साथ हर सदस्य की कुंडली देखते हैं, और उसी हिसाब से उपाय बताते हैं। यह 10+ साल के वैदिक और केपी अनुभव से आता है।") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "row center reveal", style: { flex: "1.2 1 480px", "--gap": "16px", justifyContent: "center" }, children: [
        [L("Floor plan", "फ्लोर प्लान"), L("16 zones", "16 ज़ोन"), /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "8", y: "8", width: "44", height: "44" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 28 H30 V8 M30 28 V52 M30 38 H52" })
        ] })],
        "+",
        [L("Birth charts", "कुंडली"), L("up to 5 members", "5 सदस्यों तक"), /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "8", y: "8", width: "44", height: "44" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 8 L52 52 M52 8 L8 52 M30 8 L52 30 L30 52 L8 30Z" })
        ] })],
        "=",
        [L("Remedies per member", "सदस्य-वार उपाय"), L("without demolition first", "पहले बिना तोड़-फोड़"), /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "20", cy: "22", r: "7" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "40", cy: "22", r: "7" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 50 C8 38 32 38 32 50 M28 50 C28 38 52 38 52 50" })
        ] }), true]
      ].map((b, i) => typeof b === "string" ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif gold", style: { fontSize: 40 }, children: b }, i) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: "1 1 140px", border: `1px solid ${b[3] ? "var(--gold)" : "var(--line-2)"}`, borderRadius: 4, padding: 24, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, background: b[3] ? "var(--bg-hover)" : "var(--bg)", textAlign: "center" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "64", height: "64", viewBox: "0 0 60 60", fill: "none", stroke: "#D9B26F", strokeWidth: "1.2", "aria-hidden": "true", children: b[2] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 15 }, children: t(b[0]) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", style: { fontSize: 12 }, children: t(b[1]) })
      ] }, i)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap row center", style: { "--gap": "48px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack reveal", style: { flex: "1 1 420px", "--gap": "16px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow", children: [
          "— ",
          t("For a new home or plot", "नए घर / प्लॉट के लिए")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", style: { fontSize: "clamp(32px,3.6vw,48px)" }, children: [
          t("Vastu planning", "निर्माण से पहले"),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("before construction", "वास्तु प्लानिंग") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", style: { fontSize: 16 }, children: t("If Vastu is checked before buying a plot and while the plan is being drawn, no changes are needed later. If required, Pandit ji coordinates with your architect.", "प्लॉट लेने से पहले और नक्शा बनते समय ही वास्तु देख लिया जाए तो बाद में बदलाव नहीं करने पड़ते। ज़रूरत हो तो पंडित जी आपके आर्किटेक्ट के साथ तालमेल करते हैं।") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack reveal", style: { flex: "1 1 340px", "--gap": "12px" }, children: [
        [L("Plot selection — direction and shape", "प्लॉट चयन — दिशा और आकार"), L("Floor plan review — with your architect", "नक्शा (फ्लोर प्लान) समीक्षा — आर्किटेक्ट के साथ"), L("Placement of main door, kitchen, pooja room, bedroom", "मुख्य द्वार, रसोई, पूजा कक्ष, शयनकक्ष की जगह"), L("Site visits during construction", "निर्माण के दौरान साइट विज़िट")].map((x) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tick", style: { fontSize: 16 }, children: t(x) }, x.en)),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#form", className: "btn", style: { alignSelf: "flex-start", marginTop: 10 }, children: t("Contact us for planning", "प्लानिंग के लिए संपर्क करें") })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "28px", maxWidth: 900 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2 reveal", children: [
        t("Vastu consultant", "जयपुर में"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("in Jaipur", "वास्तु सलाहकार") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "prose reveal", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Pt. Rajneesh Sharma’s office is on New Sanganer Road, Sodala, near Shyam Nagar metro station, and site visits are done across Jaipur — homes and flats in Mansarovar, Malviya Nagar, Vaishali Nagar, Jagatpura, C-Scheme, Raja Park and along Tonk Road and Ajmer Road, and shops, offices and factories in areas such as Sitapura and VKI. Site visits elsewhere in Rajasthan and outstation are arranged on request.", "पं. रजनीश शर्मा का ऑफिस न्यू सांगानेर रोड, सोडाला में श्याम नगर मेट्रो स्टेशन के पास है, और पूरे जयपुर में साइट विज़िट होती है — मानसरोवर, मालवीय नगर, वैशाली नगर, जगतपुरा, सी-स्कीम, राजा पार्क और टोंक रोड व अजमेर रोड पर घर और फ्लैट, तथा सीतापुरा और वीकेआई जैसे इलाक़ों में दुकान, ऑफिस और फैक्ट्री। राजस्थान में और बाहर साइट विज़िट अनुरोध पर तय की जाती है।") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("In a site visit the true North is measured with a compass on site, each zone of the building is checked, and the birth charts of the family are read alongside the plan. You receive a written report with a priority list — what to change first — and remedies without demolition wherever possible. For flats, homes abroad or a quick check before buying, the online Astro-Vastu report is often enough.", "साइट विज़िट में असली उत्तर दिशा साइट पर कंपास से नापी जाती है, भवन का हर ज़ोन जाँचा जाता है, और नक्शे के साथ परिवार की कुंडलियाँ पढ़ी जाती हैं। आपको प्राथमिकता सूची के साथ लिखित रिपोर्ट मिलती है — पहले क्या बदलें — और जहाँ संभव हो बिना तोड़-फोड़ के उपाय। फ्लैट, विदेश में घर या ख़रीदने से पहले जल्दी जाँच के लिए ऑनलाइन एस्ट्रो-वास्तु रिपोर्ट अक्सर काफ़ी होती है।") })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "form", className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section row", style: { "--gap": "48px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        BookingForm,
        {
          title: L("Send your floor plan", "अपना फ्लोर प्लान भेजें"),
          submitLabel: L("See quote and pay", "कोटेशन देखें और भुगतान करें"),
          services: [
            { value: "vastu-online-report", label: L("Online Astro-Vastu report", "ऑनलाइन एस्ट्रो-वास्तु रिपोर्ट") },
            { value: "vastu-quick-call", label: L("Quick call (30 min)", "क्विक कॉल (30 मिनट)") },
            { value: "vastu-site-visit", label: L("Site visit", "साइट विज़िट") }
          ],
          fields: [
            { name: "name", label: L("Full name", "पूरा नाम"), required: true },
            { name: "phone", label: L("Phone / WhatsApp", "फ़ोन / WhatsApp"), type: "tel", required: true },
            { name: "propertyType", label: L("Property type", "प्रॉपर्टी का प्रकार"), type: "select", options: [{ value: "Home", label: L("Home", "घर") }, { value: "Flat / Apartment", label: L("Flat / Apartment", "फ्लैट / अपार्टमेंट") }, { value: "Plot", label: L("Plot", "प्लॉट") }, { value: "Office", label: L("Office", "ऑफिस") }, { value: "Shop", label: L("Shop", "दुकान") }, { value: "Factory", label: L("Factory", "फैक्ट्री") }] },
            { name: "areaSqft", label: L("Area (sq.ft)", "क्षेत्रफल (वर्ग फ़ुट)"), type: "number", min: 1 },
            { name: "floorPlan", label: L("Floor plan (PDF / photo — please mark North)", "फ्लोर प्लान (PDF / फोटो, उत्तर दिशा मार्क करें)"), type: "file", full: true },
            { name: "membersText", label: L("Date, time and place of birth of family members (up to 5)", "सदस्यों की जन्म तिथि, समय, स्थान (5 तक)"), type: "textarea", full: true },
            { name: "mainProblem", label: L("Main concern", "मुख्य समस्या"), type: "textarea", full: true, rows: 3 }
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack reveal", style: { flex: "1 1 340px", "--gap": "20px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow", children: [
          "— ",
          t("What the report includes", "रिपोर्ट में क्या मिलेगा")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "row", style: { "--gap": "12px", flexWrap: "nowrap" }, children: [0, 1].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, aspectRatio: "3 / 4", border: "1px solid var(--line-2)", borderRadius: 4, background: "var(--bg-2)", padding: 18, display: "flex", flexDirection: "column", gap: 10 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 10, width: k ? "50%" : "60%", background: "var(--line-2)" } }),
          k === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1, border: "1px solid var(--line-2)", display: "flex", alignItems: "center", justifyContent: "center" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "60%", viewBox: "0 0 60 60", fill: "none", stroke: "#D9B26F", strokeOpacity: ".7", "aria-hidden": "true", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "6", y: "6", width: "48", height: "48" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M30 6 V54 M6 30 H54 M6 6 L54 54 M54 6 L6 54" })
          ] }) }),
          [100, 80, 90, 70, 100, 85].slice(0, k ? 6 : 2).map((w, j) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 6, width: `${w}%`, background: "var(--line)" } }, j))
        ] }, k)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "small", children: t("Preview of a sample PDF report (2 pages)", "सैंपल PDF रिपोर्ट का प्रीव्यू (2 पेज)") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/yantra-shop/vastu-dosh-nivaran-yantra", className: "link-arrow", children: [
          t("See the Vastu Dosh yantra", "वास्तु दोष यंत्र देखें"),
          " →"
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: "var(--sp-section)" } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L("Vastu FAQ", "वास्तु — प्रश्न-उत्तर"), items: [
      [L("Will I need to demolish anything?", "क्या तोड़-फोड़ करनी पड़ेगी?"), L("Remedies without demolition come first; structural changes only if truly needed.", "पहले बिना तोड़-फोड़ के उपाय दिए जाते हैं; बदलाव सिर्फ़ ज़रूरत पर।")],
      [L("How does online Vastu work?", "ऑनलाइन वास्तु कैसे होता है?"), L("A report is prepared from your floor plan, North direction and family details, followed by a call.", "फ्लोर प्लान, उत्तर दिशा और सदस्यों की जानकारी से रिपोर्ट बनती है, फिर कॉल।")],
      [L("Is a south-facing home bad?", "क्या दक्षिणमुखी घर बुरा होता है?"), L("No. A south-facing home is not bad by itself. What matters is the pada (segment) of the south wall where the entrance sits, the layout inside, and the birth charts of the family. Many south-facing homes do very well; where there is a dosha, it can usually be corrected without demolition.", "नहीं। दक्षिणमुखी घर अपने-आप में बुरा नहीं होता। असली बात यह है कि मुख्य द्वार दक्षिण दीवार के किस पद में है, अंदर का नक्शा कैसा है, और परिवार की कुंडलियाँ क्या कहती हैं। बहुत से दक्षिणमुखी घर बहुत अच्छे रहते हैं; जहाँ दोष हो, वहाँ आमतौर पर बिना तोड़-फोड़ ठीक किया जा सकता है।")],
      [L("Do you do site visits outside Jaipur?", "क्या जयपुर से बाहर साइट विज़िट करते हैं?"), L("Yes, across Rajasthan and outstation on request; travel is charged separately. For a home or flat far away, the online Astro-Vastu report is often the simpler choice.", "हाँ, अनुरोध पर पूरे राजस्थान और बाहर भी; यात्रा का ख़र्च अलग होता है। दूर के घर या फ्लैट के लिए ऑनलाइन एस्ट्रो-वास्तु रिपोर्ट अक्सर आसान विकल्प है।")],
      [L("Should I check Vastu before buying a flat?", "क्या फ्लैट ख़रीदने से पहले वास्तु देखना चाहिए?"), L("Yes — it is the cheapest time. A quick call with the builder’s floor plan shows the entrance pada, kitchen and toilet positions and whether the flat suits your family’s charts.", "हाँ — यही सबसे सस्ता समय है। बिल्डर के फ्लोर प्लान के साथ क्विक कॉल से मुख्य द्वार का पद, रसोई और शौचालय की जगह, और फ्लैट आपके परिवार की कुंडलियों के अनुकूल है या नहीं, पता चल जाता है।")],
      [L("Does Vastu work for offices and factories?", "क्या ऑफिस और फैक्ट्री के लिए वास्तु काम करता है?"), L("Yes. In a workplace the owner’s seat, cash and accounts, the entrance, machinery, raw material and finished goods each have their own zone. A site visit is recommended for factories.", "हाँ। कार्यस्थल में मालिक की सीट, कैश और अकाउंट, प्रवेश द्वार, मशीनें, कच्चा माल और तैयार माल — हर एक का अपना ज़ोन होता है। फैक्ट्री के लिए साइट विज़िट की सलाह दी जाती है।")]
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap row z", style: { "--gap": "10px 20px", fontSize: 14, color: "var(--muted)", paddingBottom: "var(--sp-section)", maxWidth: 860 }, children: [
      t("Related:", "संबंधित:"),
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/online-vastu-consultation", children: t("Online Vastu consultation", "ऑनलाइन वास्तु परामर्श") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog/vastu-remedies-without-demolition", children: t("Vastu remedies without demolition", "बिना तोड़-फोड़ वास्तु उपाय") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog/main-door-vastu-direction-remedies", children: t("Main door Vastu", "मुख्य द्वार का वास्तु") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/yantra-shop/vastu-dosh-nivaran-yantra", children: t("Vastu Dosh Nivaran Yantra", "वास्तु दोष निवारण यंत्र") })
    ] })
  ] });
}
export {
  Vastu as default
};
