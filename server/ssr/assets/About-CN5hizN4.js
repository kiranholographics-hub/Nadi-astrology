import { b as useT, j as jsxRuntimeExports, S as SITE, s as show, w as waLink } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell } from "./Layout-DEtBv-8T.js";
import { B as Breadcrumb, S as Stats, F as Faq } from "./ui-CRQ2bBGu.js";
import "stream";
import "util";
const L = (en, hi) => ({ en, hi });
const WORK = [
  ["/vedic-astrology", "I · Vedic", L("Birth chart consultation", "कुंडली परामर्श"), L("Career, marriage, business and dasha analysis. Kundli matching too.", "करियर, शादी, व्यापार और दशा का विश्लेषण। कुंडली मिलान भी।")],
  ["/kp-prashna", "II · KP", L("KP Prashna", "केपी प्रश्न"), L("One question, answered with timing. No birth time needed.", "एक प्रश्न, समय के साथ उत्तर। जन्म समय की ज़रूरत नहीं।")],
  ["/vastu-consultant-jaipur", "III · Vastu", L("Astro-Vastu", "एस्ट्रो-वास्तु"), L("Your floor plan + your family’s birth charts. Remedies without demolition come first.", "घर का प्लान + परिवार की कुंडली। पहले बिना तोड़-फोड़ के उपाय।")],
  ["/nadi-astrology", "IV · Nadi", L("Nadi reading", "नाड़ी रीडिंग"), L("Nadi readers of the Vaitheeswaran Koil tradition read the leaf; Pandit ji adds Vedic/KP analysis and remedies.", "वैथीश्वरन कोइल परंपरा के नाड़ी रीडर पट्टा पढ़ते हैं; पंडित जी वैदिक/केपी विश्लेषण और उपाय बताते हैं।")]
];
const ORIGIN = (typeof window !== "undefined" ? window.location.origin : "").replace(/\/$/, "");
const PROFILE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${ORIGIN}/about`,
  mainEntity: { "@id": `${ORIGIN}/#person` }
};
const PRINCIPLES = [
  [L("The chart comes first", "पहले कुंडली"), L("Every answer is based on your birth chart, dasha and transits — not on your sun sign or a general prediction.", "हर उत्तर आपकी कुंडली, दशा और गोचर पर आधारित होता है — राशिफल या सामान्य भविष्यवाणी पर नहीं।")],
  [L("No fear", "डर नहीं"), L("Doshas such as Manglik, Kaal Sarp or Sade Sati are explained calmly, with what they really mean in your chart.", "मांगलिक, कालसर्प या साढ़ेसाती जैसे दोष शांति से समझाए जाते हैं — आपकी कुंडली में उनका असली अर्थ क्या है।")],
  [L("Simple remedies first", "पहले सरल उपाय"), L("Mantra, daan and small changes come before costly gemstones or poojas; in Vastu, remedies without demolition come first.", "महँगे रत्न या पूजा से पहले मंत्र, दान और छोटे बदलाव; वास्तु में पहले बिना तोड़-फोड़ के उपाय।")],
  [L("Astrology and Vastu together", "ज्योतिष और वास्तु साथ"), L("Your home is read with the birth charts of the family (Astro-Vastu), so the advice fits the people living there.", "घर को परिवार की कुंडलियों के साथ पढ़ा जाता है (एस्ट्रो-वास्तु), ताकि सलाह वहाँ रहने वालों के अनुकूल हो।")],
  [L("Recording and summary", "रिकॉर्डिंग और सारांश"), L("You receive the call recording and a written summary of the remedies on WhatsApp, so nothing is forgotten.", "आपको कॉल की रिकॉर्डिंग और उपायों का लिखित सारांश WhatsApp पर मिलता है, ताकि कुछ भूले नहीं।")],
  [L("English or Hindi", "हिंदी या अंग्रेज़ी"), L("Consultations in English or Hindi; Nadi readings are translated from Tamil.", "परामर्श हिंदी या अंग्रेज़ी में; नाड़ी रीडिंग तमिल से अनुवाद के साथ।")]
];
function About() {
  const t = useT();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageShell, { title: { en: "About — Vedic, KP & Nadi Astrologer in Jaipur", hi: "परिचय — जयपुर के वैदिक, केपी और नाड़ी ज्योतिषी" }, description: { en: "Pt. Rajneesh Sharma: Vedic, KP and Nadi astrologer and Astro-Vastu consultant in Jaipur with 12 years of experience and 4000+ office-visit clients.", hi: "पं. रजनीश शर्मा: जयपुर के वैदिक, केपी और नाड़ी ज्योतिषी तथा एस्ट्रो-वास्तु सलाहकार — 12 वर्ष का अनुभव, 4000+ ऑफिस विज़िट क्लाइंट।" }, cta: { to: "#office", label: { en: "Book Consultation", hi: "परामर्श बुक करें" } }, schema: PROFILE_SCHEMA, seed: 83, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap-wide stack", style: { "--gap": "36px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: { en: "About", hi: "परिचय" } }] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-row", style: { gap: 56 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-art", style: { flex: "1 1 440px", maxWidth: 560 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 600 600", "aria-hidden": "true", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { className: "spin", fill: "none", stroke: "#D9B26F", strokeOpacity: ".35", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "300", r: "290" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "300", r: "262", strokeDasharray: "2 8" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { className: "spin-rev", fill: "none", stroke: "#D9B26F", strokeOpacity: ".5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "300,40 525,430 75,430" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "300,560 75,170 525,170" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://fpimages.withfloats.com/actual/5bbf2e74e39f9c000154e9fe.jpg", alt: t("Pt. Rajneesh Sharma — Vedic, KP, Nadi and Vastu consultant, Jaipur", "पं. रजनीश शर्मा — वैदिक, केपी, नाड़ी और वास्तु सलाहकार, जयपुर"), loading: "eager", style: { position: "absolute", left: "22%", right: "22%", top: "14%", bottom: "10%", width: "56%", height: "76%", objectFit: "cover", borderRadius: "200px 200px 6px 6px", border: "1px solid var(--gold)" } })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-text rise", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow-lg", children: [
            "— ",
            t("ABOUT", "परिचय")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "h1", style: { fontSize: "clamp(44px,5.4vw,76px)", lineHeight: 1 }, children: t("Pt. Rajneesh Sharma", "पं. रजनीश शर्मा") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 18 }, children: t("Vedic, KP & Vastu Consultant, Jaipur", "वैदिक, केपी और वास्तु सलाहकार, जयपुर") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "serif gold", style: { margin: 0, fontStyle: "italic", fontSize: 28, lineHeight: 1.3 }, children: t("“From your birth chart to your home — astrology and Vastu together”", "“कुंडली से घर तक — ज्योतिष और वास्तु एक साथ”") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { fontSize: 16, lineHeight: 1.8 }, children: t("Consulting at the Jaipur office for 12 years, with 10+ years of experience in Vedic and KP astrology alongside Vastu consultancy. 4000+ clients have visited the office, 60+ of them from abroad.", "12 साल से जयपुर ऑफिस में परामर्श। वैदिक और केपी ज्योतिष में 10+ साल का अनुभव, साथ में वास्तु परामर्श। 4000+ क्लाइंट ऑफिस आ चुके हैं, जिनमें 60+ विदेश से।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "14px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/#book", className: "btn", children: t("Book Consultation", "परामर्श बुक करें") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/videos", className: "btn-ghost", children: t("Pandit ji’s videos", "पंडित जी के वीडियो") })
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-tight", style: { paddingBottom: "var(--sp-section)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Stats, { items: [["12+", L("years of experience", "साल का अनुभव")], ["4000+", L("office-visit clients", "ऑफिस विज़िट क्लाइंट")], ["60+", L("international office visits", "विदेशी क्लाइंट ऑफिस आए")], ["10+", L("years of Vedic & KP practice", "साल वैदिक और केपी अभ्यास")]] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "40px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2 reveal", children: t("Pandit ji’s work", "पंडित जी का काम") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid reveal", style: { "--min": "260px" }, children: WORK.map(([to, k, title, d]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to, className: "card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", style: { letterSpacing: ".25em", fontSize: 12 }, children: k }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 26 }, children: t(title) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", style: { fontSize: 14, lineHeight: 1.7 }, children: t(d) })
      ] }, to)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap row center", style: { "--gap": "56px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack reveal", style: { flex: "1 1 400px", "--gap": "20px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow", children: [
          "— ",
          t("Story", "कहानी")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
          t("12 years. 4000+ families.", "12 साल। 4000+ परिवार।"),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("60+ international clients.", "60+ विदेशी क्लाइंट।") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { fontSize: 16, lineHeight: 1.8 }, children: t("For 12 years Pt. Rajneesh Sharma has been consulting at his office on New Sanganer Road, Sodala, Jaipur, near Shyam Nagar metro station. More than 4000 clients have visited the office in person — over 60 of them from abroad — for Vedic birth chart readings, KP Prashna, kundli matching, Nadi readings and Vastu.", "12 साल से पं. रजनीश शर्मा जयपुर में न्यू सांगानेर रोड, सोडाला, श्याम नगर मेट्रो स्टेशन के पास अपने ऑफिस में परामर्श दे रहे हैं। 4000 से ज़्यादा क्लाइंट वैदिक कुंडली, केपी प्रश्न, कुंडली मिलान, नाड़ी रीडिंग और वास्तु के लिए ख़ुद ऑफिस आ चुके हैं — जिनमें 60 से ज़्यादा विदेश से।") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { fontSize: 16, lineHeight: 1.8 }, children: t("Alongside Vedic and KP astrology he practises Astro-Vastu, reading a home or office together with the birth charts of the family. For Nadi readings he works with traditional Nadi readers of the Vaitheeswaran Koil tradition, adding his own Vedic/KP analysis and remedies to the leaf reading. Today clients from across India and abroad also consult him online by video call.", "वैदिक और केपी ज्योतिष के साथ वे एस्ट्रो-वास्तु करते हैं, जिसमें घर या ऑफिस को परिवार की कुंडलियों के साथ पढ़ा जाता है। नाड़ी रीडिंग के लिए वे वैथीश्वरन कोइल परंपरा के पारंपरिक नाड़ी रीडर्स के साथ काम करते हैं, और पट्टे की रीडिंग में अपना वैदिक/केपी विश्लेषण और उपाय जोड़ते हैं। आज पूरे भारत और विदेश से क्लाइंट वीडियो कॉल पर भी ऑनलाइन परामर्श लेते हैं।") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", children: t("We speak to experience and process, not guaranteed results — remedies and guidance rooted in the shastras, in English and Hindi.", "हम अनुभव और प्रक्रिया की बात करते हैं, परिणाम की गारंटी नहीं — शास्त्र-आधारित उपाय और मार्गदर्शन, हिंदी और अंग्रेज़ी में।") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "reveal", style: { flex: "1.1 1 460px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: 14 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://fpimages.withfloats.com/actual/6239c0b77c2b6200017f0b72.jpeg", alt: t("Pt. Rajneesh Sharma at his Jaipur office", "जयपुर ऑफिस में पं. रजनीश शर्मा"), loading: "lazy", style: { gridRow: "span 2", width: "100%", height: "100%", minHeight: 360, objectFit: "cover", borderRadius: 4 } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://fpimages.withfloats.com/actual/65a8e4aba3262caf1dc07ffc.jpg", alt: t("Havan — shanti ritual", "हवन — शांति अनुष्ठान"), loading: "lazy", style: { width: "100%", aspectRatio: "4 / 3", objectFit: "cover", borderRadius: 4 } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://fpimages.withfloats.com/actual/65a8e5c682390dd225e76835.jpeg", alt: t("Clients from the USA with Pt. Rajneesh Sharma", "अमेरिका से आए क्लाइंट पं. रजनीश शर्मा के साथ"), loading: "lazy", style: { width: "100%", aspectRatio: "4 / 3", objectFit: "cover", borderRadius: 4 } })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "40px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2 reveal", children: [
        t("How Pandit ji", "पंडित जी"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("works", "कैसे काम करते हैं") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid reveal", style: { "--min": "320px", "--gap": "16px" }, children: PRINCIPLES.map(([h, d]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: 26, gap: 8 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "serif", style: { fontSize: 24, margin: 0, fontWeight: 500 }, children: t(h) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", children: t(d) })
      ] }, h.en)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "office", className: "section-tight", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap row", style: { "--gap": "20px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack reveal", style: { flex: "1 1 420px", border: "1px solid var(--line)", borderRadius: 4, padding: "var(--sp-box)", background: "var(--bg-2)", "--gap": "18px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow", children: [
          "— ",
          t("Jaipur office", "जयपुर ऑफिस")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", style: { fontSize: "clamp(30px,3.4vw,44px)" }, children: t("Visit Our Jaipur Office", "हमारे जयपुर ऑफिस आएँ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { fontSize: 16 }, children: SITE.address }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "body", children: [
          show(SITE.timings, t("[Timings]", "[समय]")),
          " · WhatsApp: ",
          show(`+${SITE.whatsappNumber}`, "[NUMBER]"),
          " · ",
          show(SITE.email, "[EMAIL]")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "12px", paddingTop: 6 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: waLink(t("Hello, I would like to book a visit to the Jaipur office.", "नमस्ते, मुझे जयपुर ऑफिस विज़िट बुक करनी है।")), className: "btn", children: t("Book an office visit", "ऑफिस विज़िट बुक करें") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: waLink(t("Hello, I would like to book a video call consultation.", "नमस्ते, मुझे वीडियो कॉल परामर्श बुक करना है।")), className: "btn-ghost", children: t("Book a video call", "वीडियो कॉल बुक करें") })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { title: t("Office map", "ऑफिस का नक्शा"), src: SITE.mapEmbedUrl, loading: "lazy", style: { flex: "1 1 420px", minHeight: 320, border: 0, borderRadius: 4 } })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 40 } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L("About Pt. Rajneesh Sharma — FAQ", "पं. रजनीश शर्मा — प्रश्न-उत्तर"), items: [
      [L("Who is Pt. Rajneesh Sharma?", "पं. रजनीश शर्मा कौन हैं?"), L("A Vedic and KP astrologer and Astro-Vastu consultant based in Jaipur, consulting for 12 years. More than 4000 clients have visited his office, and he also consults online worldwide.", "जयपुर के वैदिक और केपी ज्योतिषी तथा एस्ट्रो-वास्तु सलाहकार, जो 12 साल से परामर्श दे रहे हैं। 4000 से ज़्यादा क्लाइंट उनके ऑफिस आ चुके हैं, और वे दुनिया भर में ऑनलाइन परामर्श भी देते हैं।")],
      [L("Where is the office in Jaipur?", "जयपुर में ऑफिस कहाँ है?"), L("Near Shyam Nagar metro station, opposite pillar no. 118, New Sanganer Road, Sodala, Jaipur 302019. Open Monday to Saturday, 10 am to 7 pm.", "श्याम नगर मेट्रो स्टेशन के पास, पिलर नंबर 118 के सामने, न्यू सांगानेर रोड, सोडाला, जयपुर 302019। सोमवार से शनिवार, सुबह 10 से शाम 7 बजे तक।")],
      [L("Can I consult Pandit ji online?", "क्या पंडित जी से ऑनलाइन परामर्श ले सकते हैं?"), L("Yes. Every service is available by Zoom or WhatsApp video call, with slots shown in your own time zone. International clients pay in USD via PayPal.", "हाँ। हर सेवा Zoom या WhatsApp वीडियो कॉल पर उपलब्ध है, और स्लॉट आपके टाइम ज़ोन में दिखते हैं। विदेशी क्लाइंट PayPal से USD में भुगतान करते हैं।")],
      [L("Which services does Pandit ji offer?", "पंडित जी कौन-सी सेवाएँ देते हैं?"), L("Vedic birth chart consultation, kundli matching, KP Prashna, Nadi palm leaf reading (with traditional Nadi readers), Vastu consultation for homes, offices and factories, and energized yantras.", "वैदिक कुंडली परामर्श, कुंडली मिलान, केपी प्रश्न, नाड़ी ताड़-पत्र रीडिंग (पारंपरिक नाड़ी रीडर्स के साथ), घर, ऑफिस और फैक्ट्री के लिए वास्तु परामर्श, और प्राण-प्रतिष्ठित यंत्र।")]
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 60 } })
  ] });
}
export {
  About as default
};
