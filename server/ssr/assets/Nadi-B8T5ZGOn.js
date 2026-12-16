import { b as useT, a as usePrice, u as useApp, j as jsxRuntimeExports } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { u as useCountries, P as PageShell, D as DISCLAIMER } from "./Layout-D0AJ_jQV.js";
import { B as Breadcrumb, b as Steps, P as PriceCard, C as ClientQuote, F as Faq } from "./ui-CRQ2bBGu.js";
import { B as BookingForm } from "./BookingForm-D5ds8YFu.js";
import "stream";
import "util";
const L = (en, hi) => ({ en, hi });
const NADI_PHOTO = "https://fpimages.withfloats.com/actual/65a8e4aba3262caf1dc07ffe.jpeg";
const KANDAMS = [
  [L("Kandam 1 · General", "कांडम 1 · सामान्य"), L("The essence of your life", "जीवन का सार")],
  [L("Kandam 2 · Family, wealth", "कांडम 2 · परिवार, धन"), L("Education and family", "शिक्षा और कुटुंब")],
  [L("Kandam 7 · Marriage", "कांडम 7 · विवाह"), L("Marriage and life partner", "शादी और जीवनसाथी")],
  [L("Kandam 10 · Career", "कांडम 10 · करियर"), L("Job and business", "नौकरी और व्यापार")],
  [L("Kandam 12 · Foreign lands", "कांडम 12 · विदेश"), L("Expenses, travel, moksha", "खर्च, यात्रा, मोक्ष")],
  [L("Kandam 13 · Shanti", "कांडम 13 · शांति"), L("Past karma and remedies", "पूर्व कर्म और उपाय")]
];
const ALL_KANDAMS = [
  L("1 · General — a summary of your whole life, with your name and family details", "1 · सामान्य — पूरे जीवन का सार, आपके नाम और परिवार के विवरण के साथ"),
  L("2 · Family, wealth, education and speech", "2 · परिवार, धन, शिक्षा और वाणी"),
  L("3 · Siblings, courage and effort", "3 · भाई-बहन, साहस और पराक्रम"),
  L("4 · Mother, home, land, vehicles and comforts", "4 · माता, घर, ज़मीन, वाहन और सुख"),
  L("5 · Children and their future", "5 · संतान और उनका भविष्य"),
  L("6 · Health problems, debts, enemies and court cases", "6 · रोग, कर्ज़, शत्रु और कोर्ट-केस"),
  L("7 · Marriage and life partner", "7 · विवाह और जीवनसाथी"),
  L("8 · Longevity and accidents", "8 · आयु और दुर्घटनाएँ"),
  L("9 · Father, fortune, spirituality and pilgrimages", "9 · पिता, भाग्य, आध्यात्म और तीर्थ"),
  L("10 · Career, job and business", "10 · करियर, नौकरी और व्यापार"),
  L("11 · Gains, profits and second marriage", "11 · लाभ, आय और दूसरा विवाह"),
  L("12 · Expenses, foreign travel and settlement abroad, moksha", "12 · खर्च, विदेश यात्रा और विदेश में बसना, मोक्ष"),
  L("13 · Shanti — past-life karma and the remedies for it", "13 · शांति — पूर्व जन्म के कर्म और उनके उपाय"),
  L("14 · Deeksha — mantra and protection (raksha)", "14 · दीक्षा — मंत्र और रक्षा"),
  L("15 · Aushadha — traditional medicine for illnesses", "15 · औषध — रोगों के लिए पारंपरिक औषधि"),
  L("16 · Dasa-Bhukti — predictions period by period (planetary dashas)", "16 · दशा-भुक्ति — ग्रहों की दशा के अनुसार समय-समय की भविष्यवाणी")
];
function Nadi() {
  const t = useT();
  const countries = useCountries();
  const price = usePrice();
  const { currency } = useApp();
  const note = currency === "USD" ? L("for international clients · PayPal", "विदेशी क्लाइंट के लिए · PayPal") : L("India · Razorpay (UPI, card)", "भारत · Razorpay (UPI, कार्ड)");
  const cta = { to: "#form", label: L("Book Nadi Reading", "नाड़ी रीडिंग बुक करें") };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageShell, { title: L("Nadi Astrology in Jaipur — Palm Leaf Reading, Office & Online", "नाड़ी ज्योतिष जयपुर — ताड़-पत्र रीडिंग, ऑफिस और ऑनलाइन"), description: L("Nadi palm leaf reading by traditional Nadi readers, with Vedic/KP analysis and remedies by Pt. Rajneesh Sharma. Office visit in Jaipur or online video call.", "पारंपरिक नाड़ी रीडर्स द्वारा ताड़-पत्र रीडिंग, साथ में पं. रजनीश शर्मा का वैदिक/केपी विश्लेषण और उपाय। जयपुर ऑफिस या ऑनलाइन वीडियो कॉल।"), cta, disclaimer: DISCLAIMER.jyotish, seed: 11, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap-wide stack", style: { "--gap": "36px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L("Nadi Astrology", "नाड़ी ज्योतिष") }] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-text rise", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow-lg", children: [
            "— ",
            t("NADI ASTROLOGY", "नाड़ी ज्योतिष")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1", children: [
            t("Nadi Astrology: Palm Leaf Reading", "नाड़ी ज्योतिष: ताड़-पत्र रीडिंग"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("in Jaipur & Online", "जयपुर और ऑनलाइन") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", children: t("Experienced Nadi readers of the Vaitheeswaran Koil tradition search for and read your leaf. Pt. Rajneesh Sharma then studies it alongside your birth chart with Vedic/KP analysis and explains the remedies and the way forward.", "वैथीश्वरन कोइल परंपरा के अनुभवी नाड़ी रीडर आपका पट्टा खोजते और पढ़ते हैं। उसके बाद पं. रजनीश शर्मा आपकी कुंडली के साथ वैदिक/केपी विश्लेषण करके उपाय और आगे का रास्ता समझाते हैं।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "14px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#form", className: "btn", children: t("Book Nadi Reading", "नाड़ी रीडिंग बुक करें") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#process", className: "btn-ghost", children: t("See the process", "प्रक्रिया देखें") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "10px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chip", children: t("Office visit or video call", "ऑफिस विज़िट या वीडियो कॉल") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chip", children: t("English · Hindi · Tamil", "हिंदी · अंग्रेज़ी · तमिल") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chip", children: t("Refund if no leaf is found", "पट्टा न मिले तो रिफंड") })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-art", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 600 600", "aria-hidden": "true", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { className: "spin", fill: "none", stroke: "#D9B26F", strokeOpacity: ".35", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "300", r: "290" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "300", r: "262", strokeDasharray: "2 8" })
            ] }),
            [[-24, 0, "#2A2238", ".4"], [-12, 0.6, "#2E2640", ".5"], [12, 1.2, "#2E2640", ".5"], [24, 1.8, "#2A2238", ".4"]].map(([r, d, f, o]) => /* @__PURE__ */ jsxRuntimeExports.jsx("g", { style: { "--r": `${r}deg`, transformOrigin: "300px 300px", animation: `sway 7s ease-in-out ${d}s infinite` }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "70", y: "282", width: "460", height: "36", rx: "18", fill: f, stroke: "#D9B26F", strokeOpacity: o }) }, r))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { position: "absolute", left: "50%", top: "50%", width: "64%", transform: "translate(-50%,-50%)", boxShadow: "0 30px 80px rgba(0,0,0,.6)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: NADI_PHOTO, alt: t("Nadi astrology consultation with an international client at the Jaipur office", "जयपुर ऑफिस में विदेशी क्लाइंट के साथ नाड़ी ज्योतिष परामर्श"), loading: "eager", style: { display: "block", width: "100%", aspectRatio: "16 / 10", objectFit: "cover", border: "1px solid var(--gold)", borderRadius: 4 } }) })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "28px", maxWidth: 900 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2 reveal", children: [
        t("What is", "नाड़ी ज्योतिष"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("Nadi Astrology?", "क्या है?") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "prose reveal", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Nadi astrology (Nadi Jyotish) is an ancient South Indian tradition in which predictions are read from palm leaves (taada patra) written in old Tamil script. According to the tradition, these leaves were written by sages such as Agastya and Kaushika, and each leaf describes the life of one person. The best-known centre of the Nadi tradition is Vaitheeswaran Koil in Tamil Nadu, where families of Nadi readers have kept and read the leaves for generations.", "नाड़ी ज्योतिष दक्षिण भारत की एक प्राचीन परंपरा है, जिसमें पुरानी तमिल लिपि में लिखे ताड़-पत्रों से भविष्य पढ़ा जाता है। परंपरा के अनुसार ये पत्र अगस्त्य, कौशिक जैसे ऋषियों ने लिखे थे, और हर पत्र में एक व्यक्ति के जीवन का वर्णन होता है। नाड़ी परंपरा का सबसे प्रसिद्ध केंद्र तमिलनाडु का वैथीश्वरन कोइल है, जहाँ नाड़ी रीडर्स के परिवार पीढ़ियों से इन पत्रों को सँभालते और पढ़ते आए हैं।") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Your leaf is found from your thumb impression — the right thumb for men and the left thumb for women. The leaves are grouped by thumb-print patterns; the Nadi reader then reads out short statements from each bundle and you answer only “yes” or “no”. When your name, your parents’ names and other details match, your leaf has been found. No birth chart or birth time is needed to find it.", "आपका पट्टा अंगूठे के निशान से खोजा जाता है — पुरुषों का दायाँ और महिलाओं का बायाँ अंगूठा। पत्र अंगूठे की रेखाओं के प्रकार के अनुसार बँटे होते हैं; नाड़ी रीडर हर गड्डी से छोटे-छोटे वाक्य पढ़ते हैं और आप सिर्फ़ “हाँ” या “ना” कहते हैं। जब आपका नाम, माता-पिता के नाम और बाकी बातें मिल जाती हैं, तो आपका पट्टा मिल गया। पट्टा खोजने के लिए कुंडली या जन्म समय की ज़रूरत नहीं होती।") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Once the leaf is found, it is read chapter by chapter (kandam) — general life, career, marriage, health, foreign travel, and the Shanti kandam with remedies for past karma. Pt. Rajneesh Sharma, a Vedic and KP astrologer in Jaipur, then checks what the leaf says against your birth chart and current dasha, so you get both: the Nadi reading and a clear, practical plan with remedies and timing.", "पट्टा मिलने के बाद उसे अध्याय (कांडम) के अनुसार पढ़ा जाता है — सामान्य जीवन, करियर, विवाह, स्वास्थ्य, विदेश यात्रा, और शांति कांडम जिसमें पूर्व कर्मों के उपाय होते हैं। इसके बाद जयपुर के वैदिक और केपी ज्योतिषी पं. रजनीश शर्मा पट्टे की बातों को आपकी कुंडली और चल रही दशा से मिलाकर देखते हैं, ताकि आपको दोनों मिलें: नाड़ी रीडिंग और उपाय व समय के साथ एक साफ़, व्यावहारिक योजना।") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid reveal", style: { "--min": "240px", "--gap": "16px" }, children: [
        [L("Nadi reading in Jaipur", "जयपुर में नाड़ी रीडिंग"), L("Come to the office in Jaipur, give your thumb impression and sit through the reading with a translator.", "जयपुर ऑफिस आएँ, अंगूठे का निशान दें और अनुवादक के साथ रीडिंग में बैठें।")],
        [L("Online Nadi reading", "ऑनलाइन नाड़ी रीडिंग"), L("From anywhere in India or abroad: upload a thumb photo and join the reading on a video call.", "भारत या विदेश में कहीं से भी: अंगूठे की फोटो अपलोड करें और वीडियो कॉल पर रीडिंग में जुड़ें।")],
        [L("Reading + astrology", "रीडिंग + ज्योतिष"), L("The leaf reading is cross-checked with Vedic/KP astrology, so remedies and timing are practical.", "पट्टे की रीडिंग को वैदिक/केपी ज्योतिष से मिलाया जाता है, ताकि उपाय और समय व्यावहारिक हों।")]
      ].map(([h, d]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: 26, gap: 8 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "serif", style: { fontSize: 24, margin: 0, fontWeight: 500 }, children: t(h) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", children: t(d) })
      ] }, h.en)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "process", className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "44px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2 reveal", children: [
        t("Nadi Reading Procedure:", "नाड़ी रीडिंग की प्रक्रिया:"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("4 Steps", "4 चरण") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Steps, { items: [
        [L("Send your thumb impression", "अंगूठे का निशान भेजें"), L("Men: right thumb · Women: left thumb. Upload online or give it at the office.", "पुरुष: दायाँ अंगूठा · महिला: बायाँ। ऑनलाइन अपलोड या ऑफिस में।")],
        [L("Your leaf is searched for", "पट्टा खोजा जाता है"), L("The Nadi reader asks questions; you simply answer yes or no.", "नाड़ी रीडर प्रश्न पूछते हैं, आप सिर्फ़ हाँ या ना कहते हैं।")],
        [L("Your leaf is read", "पट्टा पढ़ा जाता है"), L("On a video call or at the office, with translation. You receive the recording.", "वीडियो कॉल या ऑफिस में, अनुवाद के साथ। रिकॉर्डिंग मिलती है।")],
        [L("Pandit ji’s analysis", "पंडित जी का विश्लेषण"), L("Vedic/KP analysis with your birth chart, remedies and yantra advice.", "कुंडली के साथ वैदिक/केपी विश्लेषण, उपाय और यंत्र सलाह।")]
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "36px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2 reveal", children: [
        t("Nadi Kandams:", "नाड़ी कांडम:"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("what is read", "क्या-क्या पढ़ा जाता है") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid reveal", style: { "--min": "260px", "--gap": "16px" }, children: KANDAMS.map(([k, d]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: 26, gap: 8 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", style: { letterSpacing: ".25em", fontSize: 12 }, children: t(k) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 24 }, children: t(d) })
      ] }, k.en)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { id: "all-kandams", className: "card reveal", style: { padding: "22px 26px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { className: "link-arrow", style: { cursor: "pointer" }, children: [
          t("List of all 16 kandams", "सभी 16 कांडम की सूची"),
          " →"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "body", style: { listStyle: "none", padding: 0, margin: "18px 0 0", display: "grid", gap: 10, fontSize: 16 }, children: ALL_KANDAMS.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t(k) }, k.en)) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "40px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2 reveal", children: t("Packages & Fees", "पैकेज और फ़ीस") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid reveal", style: { "--min": "280px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(PriceCard, { title: L("General (Kandam 1)", "सामान्य (कांडम 1)"), price: price(null, null), sub: note, points: [L("Leaf search + general reading", "पट्टा खोज + सामान्य रीडिंग"), L("Recording", "रिकॉर्डिंग")] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(PriceCard, { featured: true, badge: L("RECOMMENDED", "सुझाया गया"), title: L("General + 2 Kandams + Analysis", "सामान्य + 2 कांडम + विश्लेषण"), price: price(null, null), sub: note, points: [L("2 kandams of your choice", "आपकी पसंद के 2 कांडम"), L("Vedic/KP analysis by Pt. Rajneesh Sharma", "पं. रजनीश शर्मा का वैदिक/केपी विश्लेषण"), L("Written summary of remedies", "उपायों का लिखित सारांश")] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(PriceCard, { title: L("Shanti Kandam (remedies)", "शांति कांडम (उपाय)"), price: price(null, null), sub: note, points: [L("Past karma and traditional remedies", "पूर्व कर्म और पारंपरिक उपाय"), L("Yantra advice", "यंत्र सलाह")] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", style: { fontSize: 14 }, children: t("If no leaf is found, ask on WhatsApp about the refund terms before you book. India: Razorpay (UPI, card) · International: PayPal.", "पट्टा न मिले तो क्या होगा, यह बुकिंग से पहले WhatsApp पर पूछ लें। भारत: Razorpay (UPI, कार्ड) · विदेश: PayPal।") })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "form", className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap row", style: { "--gap": "48px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        BookingForm,
        {
          title: L("Send your thumb impression and details", "अंगूठे का निशान और जानकारी भेजें"),
          services: [
            { value: "nadi-general-2-kandam", label: L("General + 2 Kandams + Analysis", "सामान्य + 2 कांडम + विश्लेषण") },
            { value: "nadi-general", label: L("General (Kandam 1)", "सामान्य (कांडम 1)") },
            { value: "nadi-shanti", label: L("Shanti Kandam (remedies)", "शांति कांडम (उपाय)") }
          ],
          fields: [
            { name: "name", label: L("Full name", "पूरा नाम"), required: true },
            { name: "phone", label: L("WhatsApp number", "WhatsApp नंबर"), type: "tel", required: true },
            { name: "gender", label: L("Gender", "लिंग"), type: "select", options: [{ value: "purush", label: L("Male", "पुरुष") }, { value: "mahila", label: L("Female", "महिला") }] },
            { name: "country", label: L("Country", "देश") },
            { name: "thumbImpression", label: L("Thumb impression photo", "अंगूठे के निशान की फोटो"), type: "file", full: true, icon: "thumb", accept: "image/*", hint: L("Upload a photo (Men: right thumb · Women: left thumb)", "फोटो अपलोड करें (पुरुष: दायाँ · महिला: बायाँ)") }
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ClientQuote, { label: L("Nadi client video testimonial", "नाड़ी क्लाइंट का वीडियो अनुभव") })
    ] }) }),
    countries.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-tight", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "24px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack reveal", style: { "--gap": "10px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow", children: [
          "— ",
          t("Worldwide", "दुनिया भर में")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", style: { fontSize: "clamp(30px,3.4vw,46px)" }, children: [
          t("Online Nadi readings", "ऑनलाइन नाड़ी रीडिंग"),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("from abroad", "विदेश से") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", children: t("Slot times in your time zone, fees in USD, and yantra shipping to your country.", "आपके टाइम ज़ोन में स्लॉट का समय, USD में फ़ीस, और आपके देश तक यंत्र शिपिंग।") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid reveal", style: { "--min": "200px", "--gap": "12px" }, children: countries.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: `/nadi-astrology/${c.slug}`, className: "card", style: { padding: "20px 22px", gap: 6 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", style: { letterSpacing: ".25em", fontSize: 11 }, children: c.code }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 24 }, children: t(c.name, c.nameHi || null) })
      ] }, c.slug)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L("Nadi Astrology FAQ", "नाड़ी ज्योतिष — प्रश्न-उत्तर"), items: [
      [L("Is a leaf found for everyone?", "क्या हर व्यक्ति का पट्टा मिलता है?"), L("Not everyone has a leaf. Please ask on WhatsApp about the refund terms before you book.", "हर व्यक्ति का पट्टा होना ज़रूरी नहीं। बुकिंग से पहले WhatsApp पर रिफंड की शर्तें पूछ लें।")],
      [L("Is an online reading as accurate as one at the office?", "क्या ऑनलाइन रीडिंग ऑफिस जितनी ही सही होती है?"), L("Yes. The leaf is searched from your thumb impression, so the process is the same — you answer the reader’s yes/no questions live on the video call, and you receive the recording.", "हाँ। पट्टा अंगूठे के निशान से खोजा जाता है, इसलिए प्रक्रिया वही रहती है — आप वीडियो कॉल पर लाइव रीडर के हाँ/ना वाले सवालों का जवाब देते हैं, और रिकॉर्डिंग आपको मिलती है।")],
      [L("Who reads the leaf, and what is Pandit ji’s role?", "पट्टा कौन पढ़ता है और पंडित जी की भूमिका क्या है?"), L("Traditional Nadi readers read the leaf; Pandit ji interprets it alongside your birth chart and suggests remedies.", "पट्टा पारंपरिक नाड़ी रीडर पढ़ते हैं; पंडित जी कुंडली के साथ विश्लेषण और उपाय बताते हैं।")],
      [L("Do I need my birth time or birth chart for a Nadi reading?", "क्या नाड़ी रीडिंग के लिए जन्म समय या कुंडली चाहिए?"), L("No. The leaf is found from the thumb impression alone. If you know your birth details, Pandit ji also uses them for the Vedic/KP analysis.", "नहीं। पट्टा सिर्फ़ अंगूठे के निशान से मिलता है। जन्म विवरण पता हो तो पंडित जी उसे वैदिक/केपी विश्लेषण में भी इस्तेमाल करते हैं।")],
      [L("Which thumb impression should I send?", "किस अंगूठे का निशान भेजें?"), L("Men send the right thumb and women the left thumb. Press the thumb on an ink pad, roll it gently on white paper, and send a clear, well-lit photo.", "पुरुष दाएँ और महिलाएँ बाएँ अंगूठे का निशान भेजें। अंगूठे को स्याही पैड पर लगाकर सफ़ेद कागज़ पर हल्का घुमाएँ, और साफ़, अच्छी रोशनी में फोटो भेजें।")],
      [L("In which language is the leaf read?", "पट्टा किस भाषा में पढ़ा जाता है?"), L("The leaves are written in old Tamil. The reader reads them in Tamil and it is translated into Hindi or English for you during the session.", "पत्र पुरानी तमिल में लिखे होते हैं। रीडर तमिल में पढ़ते हैं और सत्र के दौरान आपके लिए हिंदी या अंग्रेज़ी में अनुवाद किया जाता है।")],
      [L("What is the Shanti kandam?", "शांति कांडम क्या है?"), L("Kandam 13 describes karma from past lives that is said to cause present problems, and the traditional remedies for it — pooja, mantra, temple visits and charity.", "कांडम 13 में पूर्व जन्म के उन कर्मों का वर्णन होता है जिन्हें वर्तमान समस्याओं का कारण माना जाता है, और उनके पारंपरिक उपाय — पूजा, मंत्र, मंदिर दर्शन और दान।")]
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap row z", style: { "--gap": "10px 20px", fontSize: 14, color: "var(--muted)", paddingBottom: "var(--sp-section)", maxWidth: 860 }, children: [
      t("Related:", "संबंधित:"),
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book?service=nadi-general-2-kandam", children: t("Book an Online Nadi Reading", "ऑनलाइन नाड़ी रीडिंग बुक करें") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", children: t("Nadi Astrology office in Jaipur", "जयपुर में नाड़ी ज्योतिष ऑफिस") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog/what-is-nadi-astrology", children: t("What is Nadi astrology?", "नाड़ी ज्योतिष क्या है?") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vedic-astrology", children: t("Vedic birth chart reading", "वैदिक कुंडली विश्लेषण") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog/vaitheeswaran-koil-nadi-tradition", children: t("Vaitheeswaran Koil history", "वैथीश्वरन कोइल का इतिहास") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/yantra-shop", children: t("Shanti yantras", "शांति यंत्र") })
    ] })
  ] });
}
export {
  Nadi as default
};
