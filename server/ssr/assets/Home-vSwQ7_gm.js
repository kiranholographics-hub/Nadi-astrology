import { u as useApp, a as usePrice, b as useT, c as useInitialData, r as reactExports, j as jsxRuntimeExports, S as SITE, s as show } from "../entry-server.js";
import { L as Link, P as PlayIcon, C as CameraIcon, a as ChevronLeft, b as ChevronRight } from "./Icons-DGrjQuJw.js";
import { g as getYantras, a as getPosts, P as PageShell } from "./Layout-DEtBv-8T.js";
import { S as Stats, M as Marquee, a as SectionHead, b as Steps, F as Faq } from "./ui-CRQ2bBGu.js";
import { Y as YantraCard } from "./Yantra-BXvnZnC8.js";
import { PostCard } from "./Blog-BM3bRHFy.js";
import { Y as YT_VIDEOS, y as ytEmbed } from "./videos-DbiRR2hv.js";
import { H as HOME_FAQ } from "./faqs-BgTx_8dC.js";
import { G as GALLERY, i as imgUrl } from "./gallery-DOiyTTq_.js";
import { P as PhotoRows } from "./PhotoRows-CxbD5Ovo.js";
import "stream";
import "util";
import "./yantraI18n-BARfoG7D.js";
import "./NotFound-CYjfMvZZ.js";
const RASHI = ["MESHA", "VRISHABHA", "MITHUNA", "KARKA", "SIMHA", "KANYA", "TULA", "VRISHCHIKA", "DHANU", "MAKARA", "KUMBHA", "MEENA"];
const RASHI_HI = ["मेष", "वृषभ", "मिथुन", "कर्क", "सिंह", "कन्या", "तुला", "वृश्चिक", "धनु", "मकर", "कुंभ", "मीन"];
const L = (en, hi) => ({ en, hi });
const PHOTO = L("Photo", "फोटो");
const SLIDE_PHOTOS = [
  ["5bbf2e74e39f9c000154e9fe.jpg", L("Pt. Rajneesh Sharma", "पं. रजनीश शर्मा")],
  ["6239c0b77c2b6200017f0b72.jpeg", L("At the Jaipur office", "जयपुर ऑफिस में")],
  ["65a8e4aba3262caf1dc07ffe.jpeg", L("Nadi reading for a client from abroad", "विदेशी क्लाइंट के लिए नाड़ी रीडिंग")],
  ["65a8e5c782390dd225e76837.jpeg", L("Clients from Switzerland", "स्विट्ज़रलैंड से आए क्लाइंट")],
  ["65a8e5c682390dd225e76835.jpeg", L("Clients from the USA", "अमेरिका से आए क्लाइंट")]
];
const SLIDES = SLIDE_PHOTOS.map(([file, title]) => {
  const g = GALLERY.find((x) => x.src === file);
  return { type: "photo", kind: PHOTO, title, label: g ? L(g.alt, g.altHi) : title, src: g ? imgUrl(g) : "" };
});
const BGS = ["#11132A", "#141127", "#0F1624", "#16122A", "#121426"];
const DURATION = 6e3;
function HeroMedia() {
  const t = useT();
  const [i, setI] = reactExports.useState(0);
  const timer = reactExports.useRef();
  const restart = reactExports.useCallback(() => {
    clearInterval(timer.current);
    timer.current = setInterval(() => setI((x) => (x + 1) % SLIDES.length), DURATION);
  }, []);
  reactExports.useEffect(() => {
    restart();
    return () => clearInterval(timer.current);
  }, [restart]);
  const go = (d) => {
    setI((x) => (x + d + SLIDES.length) % SLIDES.length);
    restart();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: "1 1 520px", display: "flex", flexDirection: "column", gap: 22, alignItems: "center" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-art", style: { flex: "none" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 600 600", "aria-hidden": "true", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { className: "spin", fill: "none", stroke: "#D9B26F", strokeOpacity: ".35", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "300", r: "290" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "300", r: "258", strokeDasharray: "2 8" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("g", { fontFamily: "Cormorant Garamond, serif", fontSize: "15", fill: "#D9B26F", fillOpacity: ".85", stroke: "none", textAnchor: "middle", letterSpacing: "3", children: RASHI.map((r, k) => /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: "300", y: "34", transform: `rotate(${k * 30} 300 300)`, children: t(r, RASHI_HI[k]) }, r)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { className: "spin-rev", fill: "none", stroke: "#D9B26F", strokeOpacity: ".55", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "300", r: "232" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "300,62 506,419 94,419" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "300,538 94,181 506,181" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "62", r: "5", fill: "#F0D49B" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "506", cy: "419", r: "4", fill: "#F0D49B" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "94", cy: "419", r: "4", fill: "#F0D49B" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("g", { className: "spin-fast", fill: "none", stroke: "#EDE6D6", strokeOpacity: ".3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "300", r: "212", strokeDasharray: "1 6" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { position: "absolute", inset: "16.5%", borderRadius: "50%", overflow: "hidden", border: "1px solid #D9B26F", background: "#0B0C18" }, children: SLIDES.map((s, k) => {
        const on = k === i;
        return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": !on, style: { position: "absolute", inset: 0, transition: "opacity 1.2s ease", opacity: on ? 1 : 0, zIndex: on ? 2 : 1 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { position: "absolute", inset: 0, background: BGS[k], display: "flex", alignItems: "center", justifyContent: "center", animation: on ? "kenburns 7s ease-out both" : "none" }, children: s.src ? s.type === "video" ? /* @__PURE__ */ jsxRuntimeExports.jsx("video", { src: s.src, autoPlay: true, muted: true, loop: true, playsInline: true, style: { width: "100%", height: "100%", objectFit: "cover" } }) : /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: s.src, alt: t(s.label), loading: k === 0 ? "eager" : "lazy", style: { width: "100%", height: "100%", objectFit: "cover" } }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 14, textAlign: "center", color: "var(--text-2)", padding: "0 18%" }, children: s.type === "video" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "play", style: { width: 72, height: 72 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(PlayIcon, { size: 22 }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CameraIcon, {}) }) }) }, k);
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { width: "100%", maxWidth: 600 }, className: "stack", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row between center", style: { "--gap": "16px", alignItems: "center" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "4px" }, "aria-live": "polite", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", style: { letterSpacing: ".3em" }, children: t(SLIDES[i].kind) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 22 }, children: t(SLIDES[i].title) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "10px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "round-btn", "aria-label": t("Previous", "पिछला"), onClick: () => go(-1), children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "round-btn", "aria-label": t("Next", "अगला"), onClick: () => go(1), children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, {}) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "grid", gridTemplateColumns: `repeat(${SLIDES.length}, minmax(0,1fr))`, gap: 8 }, children: SLIDES.map((s, k) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "aria-label": `${t("Slide", "स्लाइड")} ${k + 1}: ${t(s.title)}`, onClick: () => {
        setI(k);
        restart();
      }, style: { height: 24, padding: 0, border: 0, background: "transparent", cursor: "pointer", display: "flex", alignItems: "center" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { display: "block", width: "100%", height: 2, background: "var(--line-2)", position: "relative", overflow: "hidden" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { position: "absolute", left: 0, top: 0, bottom: 0, background: "var(--gold)", width: k < i ? "100%" : 0, animation: k === i ? `fill ${DURATION}ms linear both` : "none" } }, k === i ? `on-${i}` : "off") }) }, k)) })
    ] })
  ] });
}
const SERVICES = [
  { to: "/nadi-astrology", title: L("Nadi Reading", "नाड़ी रीडिंग"), text: L("Your leaf is searched for from your thumb impression, followed by Pandit ji’s Vedic/KP analysis.", "अंगूठे के निशान से पट्टा खोजा जाता है, फिर पंडित जी का वैदिक/केपी विश्लेषण।"), icon: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 34 C10 18 22 8 34 6 C32 18 22 30 6 34Z M10 30 L28 12" }) },
  { to: "/vedic-astrology", title: L("Vedic Birth Chart", "वैदिक कुंडली"), text: L("A complete analysis of career, marriage, business and dasha periods — 30 or 60 minutes.", "करियर, शादी, व्यापार और दशा का पूरा विश्लेषण, 30 या 60 मिनट।"), icon: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "6", y: "6", width: "28", height: "28" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 6 L34 34 M34 6 L6 34 M20 6 L34 20 L20 34 L6 20Z" })
  ] }) },
  { to: "/kp-prashna", title: L("KP Prashna", "केपी प्रश्न"), text: L("One question, answered with timing. No birth time needed.", "एक प्रश्न, समय के साथ उत्तर। जन्म समय की ज़रूरत नहीं।"), icon: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "20", cy: "20", r: "14" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20 10 L20 20 L27 24" })
  ] }) },
  { to: "/vastu-consultant-jaipur", title: L("Vastu Consultation", "वास्तु परामर्श"), text: L("Home, office, factory. Online from your floor plan or by site visit — remedies without demolition.", "घर, ऑफिस, फैक्ट्री। फ्लोर प्लान से ऑनलाइन या साइट विज़िट, बिना तोड़-फोड़ उपाय।"), icon: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 18 L20 6 L34 18 V34 H6Z" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M16 34 V24 H24 V34" })
  ] }), inrOnly: true }
];
function Home() {
  const { lang } = useApp();
  usePrice();
  const t = useT();
  const initialYantras = useInitialData("yantras");
  const initialPosts = useInitialData("posts");
  const [yantras, setYantras] = reactExports.useState(() => ((initialYantras == null ? void 0 : initialYantras.items) || []).filter((y) => y.bestseller).slice(0, 4));
  const [posts, setPosts] = reactExports.useState(() => (initialPosts || []).slice(0, 3));
  reactExports.useEffect(() => {
    if (!initialYantras) getYantras({ bestseller: true }).then((d) => setYantras(d.items.slice(0, 4)));
    if (!initialPosts) getPosts().then((list) => setPosts(list.slice(0, 3)));
  }, []);
  const hi = lang === "hi";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageShell, { seed: 7, revealKey: `${yantras.length}-${posts.length}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", style: { paddingTop: 64 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap-wide hero-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-text rise", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "eyebrow-lg", children: t("12 YEARS · JAIPUR · CLIENTS WORLDWIDE", "12 साल · जयपुर · दुनिया भर के क्लाइंट") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1", children: [
          hi ? "वैदिक, केपी और नाड़ी ज्योतिषी" : "Vedic, KP & Nadi Astrologer",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: hi ? "एवं वास्तु सलाहकार, जयपुर" : "and Vastu Consultant in Jaipur" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", children: t("See your life decisions clearly through your birth chart, your Nadi leaf and the Vastu of your home. Visit the office or consult by video call, in English or Hindi.", "कुंडली, नाड़ी पट्टा और घर के वास्तु से जीवन के फ़ैसले साफ़ देखिए। ऑफिस विज़िट या वीडियो कॉल, हिंदी और अंग्रेज़ी में।") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "14px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book", className: "btn", children: t("Book Consultation", "परामर्श बुक करें") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/yantra-shop", className: "btn-ghost", children: t("Shop Energized Yantras", "प्राण-प्रतिष्ठित यंत्र देखें") })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(HeroMedia, {})
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-tight", style: { paddingBottom: "var(--sp-section)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stats, { items: [["12+", L("years of experience", "साल का अनुभव")], ["4000+", L("office-visit clients", "ऑफिस विज़िट क्लाइंट")], ["60+", L("international office visits", "विदेशी क्लाइंट ऑफिस आए")], ["10+", L("years of Vedic & KP practice", "साल वैदिक और केपी अभ्यास")]] }),
      SITE.googleReviewUrl
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Marquee, { words: [L("Vedic Birth Chart", "वैदिक कुंडली"), L("KP Prashna", "केपी प्रश्न"), L("Nadi Leaf Reading", "नाड़ी पट्टा"), L("Astro-Vastu", "एस्ट्रो-वास्तु"), L("Kundli Matching", "कुंडली मिलान"), L("Energized Yantras", "प्राण-प्रतिष्ठित यंत्र")] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "40px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHead, { eyebrow: t("Gallery", "गैलरी"), title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        t("Our work,", "हमारा काम,"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("in pictures", "तस्वीरों में") })
      ] }), right: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/gallery", className: "link-arrow", children: [
        t("View full gallery", "पूरी गैलरी देखें"),
        " (",
        GALLERY.length,
        " ",
        t("photos", "फोटो"),
        ") →"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(PhotoRows, { limit: 8 })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "book", className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "44px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHead, { eyebrow: t("Services", "सेवाएँ"), title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        t("Astrology Consultation Services:", "ज्योतिष परामर्श सेवाएँ:"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("Vedic, KP & Nadi", "वैदिक, केपी और नाड़ी") })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid reveal", children: SERVICES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "40", height: "40", viewBox: "0 0 40 40", fill: "none", stroke: "#D9B26F", strokeWidth: "1.2", "aria-hidden": "true", children: s.icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "h3", style: { fontSize: 30 }, children: t(s.title) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", style: { flex: 1 }, children: t(s.text) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: s.to, className: "btn-ghost btn-sm", children: t("Details & Book", "विवरण और बुकिंग") })
      ] }, s.to)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "40px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHead, { eyebrow: t("Guidance for", "किस बात में"), title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        t("What do you need", "आपको किस बात में"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("guidance on?", "मार्गदर्शन चाहिए?") })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid reveal", style: { "--min": "320px", "--gap": "16px" }, children: [
        ["/vedic-astrology", L("Career & business", "करियर और व्यापार"), L("Job or business? Which field, and when to make the change — read from your birth chart and dasha.", "नौकरी या व्यापार? कौन-सा क्षेत्र, और बदलाव कब करें — कुंडली और दशा से।"), L("Vedic birth chart consultation", "वैदिक कुंडली परामर्श")],
        ["/kundli-milan", L("Marriage & matching", "विवाह और मिलान"), L("Guna milan, Manglik check and the right time for the wedding — before you say yes.", "गुण मिलान, मांगलिक जाँच और शादी का सही समय — हाँ कहने से पहले।"), L("Kundli matching", "कुंडली मिलान")],
        ["/kp-prashna", L("One urgent question", "एक ज़रूरी सवाल"), L("Will I get the job, the visa, the property? A yes/no answer with timing — no birth time needed.", "नौकरी, वीज़ा, प्रॉपर्टी मिलेगी? समय के साथ हाँ/ना उत्तर — जन्म समय की ज़रूरत नहीं।"), L("KP Prashna", "केपी प्रश्न")],
        ["/nadi-astrology", L("Your Nadi leaf", "आपका नाड़ी पट्टा"), L("Find your palm leaf from your thumb impression — at the Jaipur office or online from abroad.", "अंगूठे के निशान से अपना ताड़-पत्र खोजें — जयपुर ऑफिस में या विदेश से ऑनलाइन।"), L("Nadi palm leaf reading", "नाड़ी ताड़-पत्र रीडिंग")],
        ["/online-vastu-consultation", L("Home, office & new property", "घर, ऑफिस और नई प्रॉपर्टी"), L("Send your floor plan for an Astro-Vastu report — remedies without demolition first.", "एस्ट्रो-वास्तु रिपोर्ट के लिए फ्लोर प्लान भेजें — पहले बिना तोड़-फोड़ उपाय।"), L("Online Vastu consultation", "ऑनलाइन वास्तु परामर्श")],
        ["/yantra-shop", L("Remedies & yantras", "उपाय और यंत्र"), L("Energized yantras for wealth, business, planetary peace and protection, shipped worldwide.", "धन, व्यापार, ग्रह शांति और रक्षा के लिए प्राण-प्रतिष्ठित यंत्र, दुनिया भर में शिपिंग।"), L("Energized yantra shop", "प्राण-प्रतिष्ठित यंत्र शॉप")]
      ].map(([to, h, d, a]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to, className: "card", style: { padding: 26, gap: 10 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "serif", style: { fontSize: 24, margin: 0, fontWeight: 500 }, children: t(h) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", style: { flex: 1 }, children: t(d) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "link-arrow", style: { fontSize: 14 }, children: [
          t(a),
          " →"
        ] })
      ] }, to)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "24px", maxWidth: 900 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow reveal", children: [
        "— ",
        t("About Pandit ji", "पंडित जी के बारे में")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2 reveal", children: [
        t("An astrologer in Jaipur", "जयपुर के ज्योतिषी"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("for 12 years", "12 साल से") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "prose reveal", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Pt. Rajneesh Sharma is a Vedic and KP astrologer and Astro-Vastu consultant in Jaipur. For 12 years he has consulted from his office on New Sanganer Road, Sodala, near Shyam Nagar metro station — more than 4000 clients have visited in person, over 60 of them from abroad — and many more consult him online by video call from across India and the world.", "पं. रजनीश शर्मा जयपुर के वैदिक और केपी ज्योतिषी तथा एस्ट्रो-वास्तु सलाहकार हैं। 12 साल से वे न्यू सांगानेर रोड, सोडाला में श्याम नगर मेट्रो स्टेशन के पास अपने ऑफिस से परामर्श दे रहे हैं — 4000 से ज़्यादा क्लाइंट ख़ुद ऑफिस आ चुके हैं, जिनमें 60 से ज़्यादा विदेश से — और बहुत से लोग पूरे भारत और दुनिया भर से वीडियो कॉल पर ऑनलाइन परामर्श लेते हैं।") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("His approach is to read your birth chart, your Nadi leaf and the Vastu of your home together, so the advice fits your life as a whole. Consultations are in English or Hindi, you receive the recording and a written summary of the remedies, and the remedies are kept simple and practical — no fear, and no unnecessary expense.", "उनका तरीका है आपकी कुंडली, नाड़ी पट्टा और घर के वास्तु को साथ मिलाकर देखना, ताकि सलाह आपके पूरे जीवन के अनुकूल हो। परामर्श हिंदी या अंग्रेज़ी में होता है, आपको रिकॉर्डिंग और उपायों का लिखित सारांश मिलता है, और उपाय सरल व व्यावहारिक रखे जाते हैं — न डर, न बेवजह ख़र्च।") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/about", className: "link-arrow reveal", children: [
        t("More about Pt. Rajneesh Sharma", "पं. रजनीश शर्मा के बारे में और जानें"),
        " →"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "44px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2 reveal", children: t("How it works", "कैसे काम करता है") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Steps, { min: 260, items: [
        [L("Choose a service and slot", "सेवा और स्लॉट चुनें"), L("A calendar in your own time zone. Office visit or video call.", "आपके टाइम ज़ोन में कैलेंडर। ऑफिस विज़िट या वीडियो कॉल।")],
        [L("Send your details and pay", "जानकारी भेजें और भुगतान करें"), L("Birth details, thumb impression or floor plan. India: Razorpay · International: PayPal.", "जन्म विवरण, अंगूठे का निशान या फ्लोर प्लान। भारत: Razorpay · विदेश: PayPal।")],
        [L("Consultation and recording", "परामर्श और रिकॉर्डिंग"), L("Speak directly with Pandit ji; a written summary of remedies follows on WhatsApp.", "पंडित जी से सीधी बात, उपायों का लिखित सारांश WhatsApp पर।")]
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "40px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHead, { eyebrow: t("Yantra Shop", "यंत्र शॉप"), title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        t("Energized Yantras:", "प्राण-प्रतिष्ठित यंत्र:"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("Pran-Pratishtha by Pt. Rajneesh Sharma", "पं. रजनीश शर्मा द्वारा प्राण-प्रतिष्ठा") })
      ] }), right: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/yantra-shop", className: "link-arrow", children: [
        t("All 15 yantras", "सभी 15 यंत्र"),
        " →"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid reveal", style: { "--min": "240px" }, children: yantras.map((y) => /* @__PURE__ */ jsxRuntimeExports.jsx(YantraCard, { y }, y.slug)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "10px 28px", fontSize: 14, color: "var(--text-2)" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tick", children: t("Genuine metal guaranteed", "असली धातु की गारंटी") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tick", children: t("Video proof of pran-pratishtha", "प्राण-प्रतिष्ठा का वीडियो प्रमाण") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tick", children: t("Free replacement if it arrives broken", "टूटा पहुँचे तो मुफ़्त रिप्लेसमेंट") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tick", children: t("30 days of WhatsApp support", "30 दिन WhatsApp सपोर्ट") })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "40px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHead, { title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        t("Watch:", "देखें:"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("Astrology & Vastu Videos", "ज्योतिष और वास्तु वीडियो") })
      ] }), right: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: SITE.youtube, className: "link-arrow", children: [
        t("Subscribe on YouTube", "YouTube चैनल सब्सक्राइब करें"),
        " →"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid reveal", style: { "--min": "300px" }, children: YT_VIDEOS.slice(0, 3).map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "12px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { position: "relative", aspectRatio: "16 / 9", border: "1px solid var(--line-2)", borderRadius: 4, background: "var(--bg-2)", overflow: "hidden" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { title: t(v.title), src: ytEmbed(v.youtubeId), loading: "lazy", allowFullScreen: true, style: { position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 } }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 19, lineHeight: 1.25 }, children: t(v.title) })
      ] }, v.youtubeId)) })
    ] }) }),
    posts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "40px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHead, { eyebrow: t("Blog", "ब्लॉग"), title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        t("Articles on", "लेख —"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("Nadi, Vedic, KP & Vastu", "नाड़ी, वैदिक, केपी और वास्तु") })
      ] }), right: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/blog", className: "link-arrow", children: [
        t("All articles", "सभी लेख"),
        " →"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid", style: { "--min": "280px" }, children: posts.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(PostCard, { p }, p.slug)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-tight", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "12px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/aaj-ka-panchang", className: "card row between", style: { padding: "22px 26px", "--gap": "12px", alignItems: "center" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "stack", style: { "--gap": "4px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 24 }, children: t("Aaj Ka Panchang", "आज का पंचांग") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", children: t("Today’s tithi, nakshatra, yoga and karana with end times, and the next Ekadashi and Purnima.", "आज की तिथि, नक्षत्र, योग और करण समाप्ति समय के साथ, और अगली एकादशी व पूर्णिमा।") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "link-arrow", children: [
          t("See today’s panchang", "आज का पंचांग देखें"),
          " →"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/free-kundli", className: "card row between", style: { padding: "22px 26px", "--gap": "12px", alignItems: "center" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "stack", style: { "--gap": "4px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 24 }, children: t("Free Janam Kundli", "फ्री जन्म कुंडली") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", children: t("Lagna, Moon and Navamsa charts, all nine planets and your dasha dates from date, time and place of birth.", "जन्म तिथि, समय और स्थान से लग्न, चंद्र और नवांश कुंडली, नौ ग्रह और दशा की तारीखें।") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "link-arrow", children: [
          t("Make my kundli", "कुंडली बनाएँ"),
          " →"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/rashi-nakshatra-calculator", className: "card row between", style: { padding: "22px 26px", "--gap": "12px", alignItems: "center" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "stack", style: { "--gap": "4px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 24 }, children: t("Find your rashi & nakshatra", "अपनी राशि और नक्षत्र जानें") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", children: t("Moon sign, nakshatra and pada, name letters, Lagna and dasha from your birth details — free.", "जन्म विवरण से चंद्र राशि, नक्षत्र और चरण, नाम अक्षर, लग्न और दशा — मुफ़्त।") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "link-arrow", children: [
          t("Calculate", "गणना करें"),
          " →"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/rahu-kaal-jaipur", className: "card row between", style: { padding: "22px 26px", "--gap": "12px", alignItems: "center" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "stack", style: { "--gap": "4px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 24 }, children: t("Rahu Kaal & Choghadiya today", "आज का राहु काल और चौघड़िया") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", children: t("Daily timings for Jaipur and other cities, from the actual sunrise and sunset.", "जयपुर और दूसरे शहरों के रोज़ के समय — असली सूर्योदय-सूर्यास्त से।") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "link-arrow", children: [
          t("See today’s timings", "आज का समय देखें"),
          " →"
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-tight", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap row", style: { "--gap": "20px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "reveal", style: { flex: "1 1 440px", border: "1px solid var(--line)", borderRadius: 4, padding: "var(--sp-box)", background: "var(--bg-2)", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", gap: 20 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 200 200", style: { position: "absolute", right: -60, top: -60, width: 260, opacity: 0.25 }, fill: "none", stroke: "#D9B26F", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { className: "spin", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "100", cy: "100", r: "90" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "100", cy: "100", rx: "40", ry: "90" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "100", cy: "100", rx: "90", ry: "34" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M10 100 H190 M100 10 V190" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow", children: [
          "— ",
          t("Worldwide", "दुनिया भर में")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", style: { fontSize: "clamp(30px,3.4vw,44px)" }, children: t("Consult from the USA, UK, Dubai & worldwide", "USA, UK, दुबई और दुनिया भर से परामर्श") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", children: t("Zoom or WhatsApp video call. Slots are shown in your own time zone. Pay in USD via PayPal; yantras ship worldwide.", "Zoom या WhatsApp वीडियो कॉल। स्लॉट आपके टाइम ज़ोन में दिखते हैं। USD में PayPal से भुगतान, यंत्र की दुनिया भर में शिपिंग।") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "10px", fontSize: 15 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tick", children: t("English and Hindi", "हिंदी और अंग्रेज़ी") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tick", children: t("Call recording and a written summary", "कॉल की रिकॉर्डिंग और लिखित सारांश") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tick", children: t("Upload your thumb impression online for Nadi", "नाड़ी के लिए अंगूठे का निशान ऑनलाइन अपलोड") })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "reveal", style: { flex: "1 1 440px", border: "1px solid var(--line)", borderRadius: 4, padding: "var(--sp-box)", display: "flex", flexDirection: "column", gap: 20 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow", children: [
          "— ",
          t("Jaipur", "जयपुर")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", style: { fontSize: "clamp(30px,3.4vw,44px)" }, children: t("Visit Our Jaipur Office", "हमारे जयपुर ऑफिस आएँ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "body", children: [
          SITE.address,
          " · ",
          show(SITE.timings, t("[Timings]", "[समय]"))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { title: t("Office map", "ऑफिस का नक्शा"), src: SITE.mapEmbedUrl, loading: "lazy", style: { aspectRatio: "16/7", width: "100%", border: 0, borderRadius: 4 } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book?service=vedic-60", className: "btn", style: { alignSelf: "flex-start" }, children: t("Book an office visit", "ऑफिस विज़िट बुक करें") })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { id: "faq", title: L("Frequently Asked Questions", "अक्सर पूछे जाने वाले प्रश्न"), items: HOME_FAQ }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "wrap z", style: { maxWidth: 860, paddingBottom: "var(--sp-section)", textAlign: "center" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/faq", className: "link-arrow", children: [
      t("See all questions", "सभी प्रश्न-उत्तर देखें"),
      " →"
    ] }) })
  ] });
}
export {
  Home as default
};
