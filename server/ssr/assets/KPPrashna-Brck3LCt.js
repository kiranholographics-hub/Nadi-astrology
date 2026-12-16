import { b as useT, a as usePrice, r as reactExports, j as jsxRuntimeExports } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, D as DISCLAIMER } from "./Layout-D0AJ_jQV.js";
import { B as Breadcrumb, b as Steps, F as Faq } from "./ui-CRQ2bBGu.js";
import { B as BookingForm } from "./BookingForm-D5ds8YFu.js";
import "stream";
import "util";
const L = (en, hi) => ({ en, hi });
const QUESTIONS = [
  L("When will I get married?", "शादी कब होगी?"),
  L("When will I get a job?", "नौकरी कब मिलेगी?"),
  L("Will this property deal go through?", "यह प्रॉपर्टी डील होगी या नहीं?"),
  L("Will I move abroad?", "विदेश जाना होगा?"),
  L("When will I be promoted?", "प्रमोशन कब होगा?"),
  L("Is this business partnership right?", "क्या यह बिज़नेस पार्टनरशिप सही है?")
];
function KPPrashna() {
  const t = useT();
  const price = usePrice();
  const [num, setNum] = reactExports.useState("108");
  const onNum = (e) => {
    const v = e.target.value;
    if (v === "") return setNum("");
    const n = parseInt(v, 10);
    if (!Number.isNaN(n)) setNum(String(Math.max(1, Math.min(249, n))));
  };
  const cta = { to: "#form", label: L("Ask your question", "अपना प्रश्न पूछें") };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageShell, { title: L("KP Prashna — One Question, Answered with Timing", "केपी प्रश्न — एक प्रश्न, समय के साथ उत्तर"), description: L("KP Prashna (horary astrology) with Pt. Rajneesh Sharma: pick a number from 1–249 and get your specific question answered with timing. No birth time needed.", "पं. रजनीश शर्मा के साथ केपी प्रश्न: 1–249 में से एक नंबर चुनें और अपने विशेष प्रश्न का समय के साथ उत्तर पाएँ। जन्म समय की ज़रूरत नहीं।"), cta, disclaimer: DISCLAIMER.default, seed: 31, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap-wide stack", style: { "--gap": "36px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L("KP Prashna", "केपी प्रश्न") }] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-text rise", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow-lg", children: [
            "— ",
            t("KRISHNAMURTI PADDHATI · HORARY", "कृष्णमूर्ति पद्धति · प्रश्न ज्योतिष")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1", children: [
            t("KP Prashna:", "केपी प्रश्न:"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("one question, answered with timing", "एक प्रश्न, समय के साथ उत्तर") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", children: t("“When will I get married?”, “Will I get the job?” — KP Prashna is for one specific question. You choose a number between 1 and 249, and a horary chart is cast from it. No birth time needed.", "“शादी कब होगी?”, “नौकरी मिलेगी या नहीं?” — एक विशेष प्रश्न के लिए केपी प्रश्न। आप 1 से 249 के बीच एक नंबर चुनते हैं, उससे प्रश्न कुंडली बनती है। जन्म समय की ज़रूरत नहीं।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "14px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#form", className: "btn", children: t("Book KP Prashna", "केपी प्रश्न बुक करें") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#how", className: "btn-ghost", children: t("How it works", "कैसे काम करता है") })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: "1 1 520px", display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-art", style: { maxWidth: 560 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 600 600", "aria-hidden": "true", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { className: "spin", fill: "none", stroke: "#D9B26F", strokeOpacity: ".4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "300", r: "290" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "300", r: "268", strokeDasharray: "1.5 5.26", strokeWidth: "10", strokeOpacity: ".35" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { className: "spin-rev", fill: "none", stroke: "#EDE6D6", strokeOpacity: ".25", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "300", r: "230" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "300", r: "214", strokeDasharray: "2 44" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { style: { transformOrigin: "300px 300px", animation: "spin 12s linear infinite" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "300", y1: "300", x2: "300", y2: "56", stroke: "#D9B26F", strokeWidth: "1.2" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "56", r: "5", fill: "#F0D49B" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "300", r: "150", fill: "#0B0C18", stroke: "#D9B26F", strokeOpacity: ".6" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, textAlign: "center" }, "aria-live": "polite", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", style: { fontSize: 11, letterSpacing: ".3em" }, children: t("YOUR NUMBER", "आपका नंबर") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif pulse", style: { fontSize: 110, lineHeight: 1, color: "var(--gold-2)" }, children: num || "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", style: { fontSize: 13 }, children: "1 – 249" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "12px", alignItems: "flex-end", justifyContent: "center" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
              t("Think of a number (1–249)", "एक नंबर सोचिए (1–249)"),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: "1", max: "249", value: num, onChange: onNum, className: "input", style: { width: 180, fontSize: 18 } })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn-ghost", onClick: () => setNum(String(1 + Math.floor(Math.random() * 249))), children: t("Pick one at random", "बिना सोचे चुनें") })
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "36px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack reveal", style: { "--gap": "14px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow", children: [
          "— ",
          t("Who it’s for", "किसके लिए")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
          t("“When will it happen? Will it happen?”", "“कब होगा, होगा या नहीं”"),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("questions", "वाले प्रश्न") })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "row reveal", style: { "--gap": "12px" }, children: QUESTIONS.map((q) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chip serif", style: { fontSize: 22, padding: "14px 22px" }, children: t(q) }, q.en)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "28px", maxWidth: 900 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2 reveal", children: [
        t("What is", "केपी प्रश्न"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("KP Prashna?", "क्या है?") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "prose reveal", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("KP Prashna is horary astrology in the Krishnamurti Paddhati (KP) system, developed by Prof. K. S. Krishnamurti. Instead of your birth chart, a chart is cast for the moment your question is judged. You hold the question in your mind and choose a number from 1 to 249; that number fixes the Ascendant of the prashna chart.", "केपी प्रश्न, प्रो. के. एस. कृष्णमूर्ति द्वारा विकसित कृष्णमूर्ति पद्धति (केपी) का प्रश्न ज्योतिष है। इसमें आपकी जन्म कुंडली की जगह उस पल की कुंडली बनती है जब आपका प्रश्न देखा जाता है। आप प्रश्न मन में रखकर 1 से 249 के बीच एक नंबर चुनते हैं; वही नंबर प्रश्न कुंडली का लग्न तय करता है।") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Why 249? In KP, each sign is divided by nakshatra and then by sub-lord, which gives 249 divisions of the zodiac. The sub-lord of the house related to your question shows whether the matter will happen, and the dasha and ruling planets show when. That is why KP is known for precise yes/no answers with timing.", "249 ही क्यों? केपी में हर राशि को नक्षत्र और फिर सब-लॉर्ड से बाँटा जाता है, जिससे राशिचक्र के 249 भाग बनते हैं। आपके प्रश्न से जुड़े भाव का सब-लॉर्ड बताता है कि काम होगा या नहीं, और दशा व रूलिंग प्लैनेट्स बताते हैं कि कब। इसीलिए केपी समय के साथ सटीक हाँ/ना उत्तर के लिए जाना जाता है।") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Because the chart comes from the number and the moment, KP Prashna works even if you do not know your birth time — and it is often the fastest way to an answer when you face one urgent decision.", "चूँकि कुंडली नंबर और उस पल से बनती है, इसलिए जन्म समय न पता हो तब भी केपी प्रश्न काम करता है — और जब सामने एक ज़रूरी फ़ैसला हो, तो यह अक्सर उत्तर पाने का सबसे तेज़ तरीका है।") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid reveal", style: { "--min": "190px", "--gap": "16px" }, children: [
        [L("Job & career", "नौकरी और करियर"), L("Will I get this job? When will the promotion or transfer come?", "यह नौकरी मिलेगी? प्रमोशन या ट्रांसफ़र कब होगा?")],
        [L("Visa & abroad", "वीज़ा और विदेश"), L("Will my visa be approved? When can I travel or settle abroad?", "वीज़ा मिलेगा? विदेश जाना या बसना कब होगा?")],
        [L("Marriage", "विवाह"), L("Will this proposal work out? When will I get married?", "यह रिश्ता होगा? मेरी शादी कब होगी?")],
        [L("Property & money", "संपत्ति और धन"), L("Will the property deal go through? Will I recover my money? Will I win the case?", "प्रॉपर्टी का सौदा होगा? पैसा वापस मिलेगा? केस जीतूँगा?")]
      ].map(([h, d]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: 24, gap: 8 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "serif", style: { fontSize: 22, margin: 0, fontWeight: 500 }, children: t(h) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", children: t(d) })
      ] }, h.en)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "how", className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "44px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2 reveal", children: t("How it works", "कैसे काम करता है") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Steps, { items: [
        [L("One clear question", "एक साफ़ प्रश्न"), L("Only one specific question at a time.", "एक बार में एक ही विशेष प्रश्न।")],
        [L("A number from 1–249", "1–249 नंबर"), L("Hold your question in mind and choose a number.", "प्रश्न मन में रखकर एक नंबर चुनें।")],
        [L("Horary chart", "प्रश्न कुंडली"), L("A KP horary chart is cast from that number and the time.", "उस नंबर और समय से केपी प्रश्न कुंडली बनती है।")],
        [L("Answer with timing", "समय के साथ उत्तर"), L("The answer and likely timing on a 20–30 minute call.", "20–30 मिनट की कॉल पर उत्तर और संभावित समय।")]
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "form", className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section row", style: { "--gap": "48px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card featured reveal", style: { flex: "1 1 320px", alignSelf: "flex-start", padding: "var(--sp-box)" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", style: { letterSpacing: ".25em", fontSize: 12 }, children: t("20–30 MIN CALL", "20–30 मिनट कॉल") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "h3", style: { fontSize: 34 }, children: t("KP Prashna", "केपी प्रश्न") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-price", style: { fontSize: 48 }, children: price(null, null) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-list", children: [L("Horary chart from a number 1–249", "1–249 नंबर से प्रश्न कुंडली"), L("Answer with timing", "समय के साथ उत्तर"), L("No birth time needed", "जन्म समय की ज़रूरत नहीं"), L("Recording + WhatsApp summary", "रिकॉर्डिंग + WhatsApp सारांश")].map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tick", children: t(p) }, p.en)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "small", children: t("India: Razorpay · International: PayPal", "भारत: Razorpay · विदेश: PayPal") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        BookingForm,
        {
          title: L("Send your question", "अपना प्रश्न भेजें"),
          submitLabel: L("Choose a slot and pay", "स्लॉट चुनें और भुगतान करें"),
          services: [{ value: "kp-prashna", label: L("KP Prashna", "केपी प्रश्न") }],
          fields: [
            { name: "name", label: L("Full name", "पूरा नाम"), required: true },
            { name: "phone", label: L("Phone / WhatsApp", "फ़ोन / WhatsApp"), type: "tel", required: true },
            { name: "kpNumber", label: L("Your number (1–249)", "आपका नंबर (1–249)"), type: "number", min: 1, max: 249, value: num, onChange: onNum },
            { name: "city", label: L("Which city are you in right now?", "अभी आप किस शहर में हैं") },
            { name: "question", label: L("Your one question", "आपका एक प्रश्न"), type: "textarea", full: true, rows: 3 }
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { style: { paddingTop: "var(--sp-section)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L("KP Prashna FAQ", "केपी प्रश्न — प्रश्न-उत्तर"), items: [
      [L("I don’t know my birth time — will it still work?", "जन्म समय नहीं पता — फिर भी चलेगा?"), L("Yes. KP Prashna does not need a birth time; the chart is cast from the number you choose and the time of your question.", "हाँ। केपी प्रश्न में जन्म समय की ज़रूरत नहीं होती; कुंडली आपके चुने नंबर और प्रश्न के समय से बनती है।")],
      [L("How many questions per number?", "एक नंबर पर कितने प्रश्न?"), L("One number, one question. A second question needs a separate prashna.", "एक नंबर, एक प्रश्न। दूसरे प्रश्न के लिए अलग प्रश्न।")],
      [L("What is the difference between KP and Vedic astrology?", "केपी और वैदिक में क्या फ़र्क है?"), L("KP is built on Vedic astrology but adds the sub-lord and uses the Placidus house system, which makes it sharper for yes/no questions and timing. Vedic astrology is better for a full picture of life, nature and long-term planning. Pandit ji uses both.", "केपी वैदिक ज्योतिष पर ही आधारित है, लेकिन इसमें सब-लॉर्ड जुड़ता है और प्लेसिडस भाव पद्धति ली जाती है, जिससे हाँ/ना और समय बताने में यह ज़्यादा सटीक होती है। जीवन की पूरी तस्वीर, स्वभाव और लंबी योजना के लिए वैदिक ज्योतिष बेहतर है। पंडित जी दोनों का उपयोग करते हैं।")],
      [L("How do I choose the number?", "नंबर कैसे चुनें?"), L("Sit quietly, think about your question, and say the first number between 1 and 249 that comes to mind. Do not calculate or pick a “lucky” number.", "शांत बैठकर अपने प्रश्न के बारे में सोचें, और 1 से 249 के बीच जो पहला नंबर मन में आए वह बोलें। गिनती न करें और “लकी” नंबर न चुनें।")],
      [L("Can I ask the same question again?", "क्या वही प्रश्न दोबारा पूछ सकते हैं?"), L("Not soon after. Asking again with a new number because you did not like the answer does not give a reliable result. Ask again only when the situation has really changed.", "तुरंत नहीं। जवाब पसंद न आने पर नए नंबर से दोबारा पूछने से भरोसेमंद नतीजा नहीं मिलता। स्थिति सच में बदलने पर ही दोबारा पूछें।")],
      [L("Can I ask on behalf of someone else?", "क्या किसी और के लिए प्रश्न पूछ सकते हैं?"), L("Yes — for example a parent asking about a child’s job or marriage. The chart is then read from the house of that relative.", "हाँ — जैसे माता-पिता बच्चे की नौकरी या शादी के बारे में। तब कुंडली उस रिश्तेदार के भाव से पढ़ी जाती है।")]
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap row z", style: { "--gap": "10px 20px", fontSize: 14, color: "var(--muted)", paddingBottom: "var(--sp-section)", maxWidth: 860 }, children: [
      t("Related:", "संबंधित:"),
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog/kp-prashna-number-1-249", children: t("KP Prashna 1–249 explained", "केपी प्रश्न 1–249 विस्तार से") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vedic-astrology", children: t("Vedic birth chart reading", "वैदिक कुंडली विश्लेषण") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/kundli-milan", children: t("Kundli matching", "कुंडली मिलान") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/nadi-astrology", children: t("Nadi astrology", "नाड़ी ज्योतिष") })
    ] })
  ] });
}
export {
  KPPrashna as default
};
