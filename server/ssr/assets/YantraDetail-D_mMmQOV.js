import { b as useT, d as useParams, u as useApp, a as usePrice, c as useInitialData, r as reactExports, e as collectJsonLd, f as faqSchema, g as setJsonLd, j as jsxRuntimeExports, w as waLink } from "../entry-server.js";
import { c as useNavigate, P as PlayIcon, L as Link, d as PlusIcon } from "./Icons-DGrjQuJw.js";
import { b as getYantra, P as PageShell, D as DISCLAIMER } from "./Layout-k6VqlAQO.js";
import { B as Breadcrumb, c as PlayBox } from "./ui-CRQ2bBGu.js";
import { a as YantraArt } from "./Yantra-BXvnZnC8.js";
import { y as yName, c as catLabel, S as SIZE_HI } from "./yantraI18n-BARfoG7D.js";
import NotFound from "./NotFound-BsP07LOL.js";
import "stream";
import "util";
const L = (en, hi) => ({ en, hi });
const clip160 = (x) => x.length > 160 ? `${x.slice(0, 159).replace(/\s+\S*$/, "")}…` : x;
const VIEWS = [L("Front", "सामने"), L("Back", "पीछे"), L("Size in hand", "हाथ में साइज़"), L("Packaging", "पैकिंग"), L("Video", "वीडियो")];
const DEFAULT_BOX = L("Yantra, installation guide (PDF), mantra card, certificate", "यंत्र, स्थापना विधि PDF, मंत्र कार्ड, सर्टिफ़िकेट");
function YantraDetail() {
  var _a, _b, _c, _d, _e, _f;
  const t = useT();
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart, currency } = useApp();
  const price = usePrice();
  const initial = useInitialData(`yantra:${slug}`);
  const [data, setData] = reactExports.useState(initial || null);
  const [missing, setMissing] = reactExports.useState(initial === null);
  const [view, setView] = reactExports.useState(0);
  const [size, setSize] = reactExports.useState(1);
  const [sankalp, setSankalp] = reactExports.useState(false);
  reactExports.useEffect(() => {
    setView(0);
    if (initial !== void 0) {
      setData(initial);
      setMissing(initial === null);
      return;
    }
    setData(null);
    setMissing(false);
    getYantra(slug).then(setData).catch(() => setMissing(true));
  }, [slug]);
  const y = data == null ? void 0 : data.item;
  const sizes = ((_a = y == null ? void 0 : y.sizes) == null ? void 0 : _a.length) ? y.sizes : ["2 x 2 inch", "3 x 3 inch", "6 x 6 inch"];
  const s = (y == null ? void 0 : y.sthapana) || {};
  const c = (data == null ? void 0 : data.content) || null;
  const ct = (v) => v ? t(v) : "";
  const cs = (c == null ? void 0 : c.sthapana) || {};
  const descText = (y == null ? void 0 : y.description) || ct(c == null ? void 0 : c.description);
  const faqs = [
    ...(c == null ? void 0 : c.faqs) || []
  ];
  const faqKey = `${y == null ? void 0 : y.slug}|${faqs.length}|${t("a", "b")}`;
  if (y) collectJsonLd("faq", faqSchema(faqs.map(([q, a]) => [t(q), t(a)]).filter(([, a]) => !a.includes("["))));
  reactExports.useEffect(() => {
    if (!y) return void 0;
    setJsonLd("faq", faqSchema(faqs.map(([q, a]) => [t(q), t(a)]).filter(([, a]) => !a.includes("["))));
    return () => setJsonLd("faq", null);
  }, [faqKey]);
  const img = (_c = (_b = y == null ? void 0 : y.images) == null ? void 0 : _b[view]) == null ? void 0 : _c.url;
  const name = y ? t(yName(y)) : "…";
  const energized = t("Energized", "प्राण-प्रतिष्ठित");
  const sizeText = (z) => t(z, SIZE_HI(z));
  const schema = y ? {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${y.name}, Energized`,
    category: y.category,
    description: y.description || ((_d = c == null ? void 0 : c.description) == null ? void 0 : _d.en) || void 0,
    image: (_e = y.images) == null ? void 0 : _e.map((i) => i.url),
    brand: { "@type": "Person", name: "Pt. Rajneesh Sharma" },
    offers: y.priceINR != null ? { "@type": "Offer", priceCurrency: "INR", price: y.priceINR, availability: y.stock === "out_of_stock" ? "https://schema.org/OutOfStock" : "https://schema.org/InStock" } : void 0
  } : null;
  if (missing) return /* @__PURE__ */ jsxRuntimeExports.jsx(NotFound, {});
  const add = () => y && addToCart({ slug: y.slug, name: y.name, nameHi: yName(y).hi, size: sizes[size], sankalp, priceINR: y.priceINR, priceUSD: y.priceUSD, sankalpPriceINR: y.sankalpPriceINR, sankalpPriceUSD: y.sankalpPriceUSD });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageShell, { title: y ? `${name}, ${energized}` : L("Yantra", "यंत्र"), description: y ? (descText ? { en: clip160(descText), hi: clip160(descText) } : void 0) || t(`${y.name} — energized by Pt. Rajneesh Sharma. Size, metal, installation guide and video. Shipping in India and worldwide.`, `${name} — पं. रजनीश शर्मा द्वारा प्राण-प्रतिष्ठित। साइज़, धातु, स्थापना विधि और वीडियो। भारत और विदेश में शिपिंग।`) : void 0, schema, disclaimer: DISCLAIMER.yantra, seed: 61, mobileCta: { to: "/cart", label: L("Cart · Checkout", "कार्ट · चेकआउट") }, revealKey: y == null ? void 0 : y.slug, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", style: { paddingBottom: "var(--sp-section)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap-wide stack", style: { "--gap": "32px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L("Yantra Shop", "यंत्र शॉप"), to: "/yantra-shop" }, { label: y ? catLabel(y.category) : "…", to: y ? `/yantra-shop?category=${encodeURIComponent(y.category)}` : void 0 }, { label: name }] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "56px", alignItems: "flex-start" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { flex: "1.1 1 480px", minWidth: 0, "--gap": "14px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { position: "relative", aspectRatio: "1 / 1", border: "1px solid var(--line-2)", borderRadius: 4, background: "var(--bg-2)", overflow: "hidden" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 600 600", style: { position: "absolute", inset: 0, width: "100%", height: "100%" }, fill: "none", stroke: "#D9B26F", "aria-hidden": "true", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "300", r: "260", strokeOpacity: ".4", className: "pulse" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("g", { className: "spin-rev", children: /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "300", r: "280", strokeDasharray: "2 10", strokeOpacity: ".4" }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fade-in", style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, padding: "12%" }, children: view === 4 ? (y == null ? void 0 : y.videoUrl) ? /* @__PURE__ */ jsxRuntimeExports.jsx("video", { src: y.videoUrl, controls: true, playsInline: true, style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" } }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "play", style: { width: 84, height: 84 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(PlayIcon, { size: 26 }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "muted", style: { fontSize: 13, textAlign: "center" }, children: t("30–60 sec video: Pandit ji — the yantra, its pran-pratishtha and installation", "30–60 सेकंड वीडियो: पंडित जी — यंत्र, प्राण-प्रतिष्ठा, स्थापना") })
            ] }) : img ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: img, alt: `${name} — ${t(VIEWS[view])}`, style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" } }) : /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: "78%" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(YantraArt, { variant: (y == null ? void 0 : y.art) || "A" }) }) }) }, view)
          ] }),
          (((_f = y == null ? void 0 : y.images) == null ? void 0 : _f.length) > 0 || (y == null ? void 0 : y.videoUrl)) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(5, minmax(0,1fr))", gap: 10 }, children: VIEWS.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "aria-pressed": i === view, onClick: () => setView(i), style: { minHeight: 56, padding: 6, borderRadius: 4, fontSize: 12, cursor: "pointer", background: "var(--bg-2)", color: i === view ? "var(--gold-2)" : "var(--muted)", border: `1px solid ${i === view ? "var(--gold)" : "var(--line-2)"}` }, children: t(v) }, v.en)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { flex: "1 1 420px", "--gap": "22px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "eyebrow-lg", children: y ? t(catLabel(y.category)).toUpperCase() : "" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1", style: { fontSize: "clamp(38px,4.4vw,58px)" }, children: [
            name,
            ", ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: energized })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { fontSize: 16 }, children: descText || t("[2–3 lines: which deity/planet the yantra is linked to and what it is traditionally installed for. No guarantee language.]", "[2–3 पंक्ति: यंत्र किस देवता/ग्रह से जुड़ा है, पारंपरिक रूप से किस काम के लिए स्थापित किया जाता है। गारंटी की भाषा नहीं।]") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "14px", alignItems: "baseline" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 44, color: "var(--gold-2)", lineHeight: 1 }, children: price(y == null ? void 0 : y.priceINR, y == null ? void 0 : y.priceUSD) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small", children: currency === "USD" ? t("International · PayPal", "विदेश · PayPal") : (y == null ? void 0 : y.priceUSD) != null ? `$${y.priceUSD} ${t("international", "विदेश")}` : "" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "10px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", style: { fontSize: 13 }, children: t("Size", "साइज़") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "row", style: { "--gap": "10px" }, role: "group", "aria-label": t("Size", "साइज़"), children: sizes.map((z, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "aria-pressed": i === size, className: `chip${i === size ? " on" : ""}`, style: { minHeight: 44 }, onClick: () => setSize(i), children: sizeText(z) }, z)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "flex", alignItems: "flex-start", gap: 14, padding: "18px 20px", border: "1px solid var(--line-2)", borderRadius: 4, cursor: "pointer", background: "var(--bg-2)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: sankalp, onChange: (e) => setSankalp(e.target.checked), style: { width: 20, height: 20, marginTop: 2, accentColor: "var(--gold)" } }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "stack", style: { "--gap": "4px" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontSize: 15 }, children: [
                t("Pran-pratishtha with a personal sankalp", "व्यक्तिगत संकल्प के साथ प्राण-प्रतिष्ठा"),
                " (+",
                price(y == null ? void 0 : y.sankalpPriceINR, y == null ? void 0 : y.sankalpPriceUSD),
                ")"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", style: { fontSize: 13 }, children: t("In your name and gotra, with video proof on WhatsApp", "आपके नाम और गोत्र से, वीडियो प्रमाण WhatsApp पर") })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "12px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", style: { flex: "1 1 180px" }, onClick: add, children: t("Add to cart", "कार्ट में जोड़ें") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn-ghost", style: { flex: "1 1 180px", borderColor: "var(--gold)" }, onClick: () => {
              add();
              navigate("/cart");
            }, children: t("Buy now", "अभी खरीदें") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "small", children: [
            t("India: Razorpay (UPI, card) · International: PayPal · Delivery time confirmed on WhatsApp before dispatch", "भारत: Razorpay (UPI, कार्ड) · विदेश: PayPal · डिलीवरी का समय डिस्पैच से पहले WhatsApp पर"),
            ""
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "200px", "--gap": "10px 20px", fontSize: 14, color: "var(--text-2)", paddingTop: 14, borderTop: "1px solid var(--line)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tick", children: t("Genuine metal, or your money back", "असली धातु, नहीं तो पैसा वापस") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tick", children: t("Video proof of pran-pratishtha", "प्राण-प्रतिष्ठा का वीडियो प्रमाण") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tick", children: t("Free replacement if it arrives broken", "टूटा पहुँचे तो मुफ़्त रिप्लेसमेंट") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tick", children: t("30 days of WhatsApp support", "30 दिन WhatsApp सपोर्ट") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: waLink(t(`Hello, I would like advice about the ${(y == null ? void 0 : y.name) || "yantra"}.`, `नमस्ते, मुझे ${name} के बारे में सलाह चाहिए।`)), className: "link-arrow", children: [
            t("Not sure this yantra is right for you? Get 10 minutes of free advice", "पक्का नहीं कि यह यंत्र आपके लिए सही है? 10 मिनट मुफ़्त सलाह लें"),
            " →"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book?service=vedic-30", className: "btn-ghost btn-sm", style: { alignSelf: "flex-start" }, children: t("Which yantra is right? Book a consultation first", "कौन-सा यंत्र सही है? पहले परामर्श लें") })
        ] })
      ] })
    ] }) }),
    (c == null ? void 0 : c.about) && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-tight", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "20px", maxWidth: 900 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2 reveal", style: { fontSize: "clamp(32px,3.6vw,46px)" }, children: [
        t("About the", "जानिए"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: name })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "prose reveal", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t(c.about) }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section row", style: { "--gap": "56px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack reveal", style: { flex: "1.2 1 440px", "--gap": "24px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", style: { fontSize: "clamp(32px,3.6vw,46px)" }, children: t("Full yantra details", "यंत्र की पूरी जानकारी") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: [
          [t("Size", "साइज़"), y ? sizeText(sizes[size]) : ""],
          [t("Metal / material", "धातु / सामग्री"), (y == null ? void 0 : y.material) || ""],
          [t("Weight", "वज़न"), (y == null ? void 0 : y.weightGrams) ? `${y.weightGrams} ${t("g", "ग्राम")}` : ""],
          [t("Pran-pratishtha", "प्राण-प्रतिष्ठा"), (y == null ? void 0 : y.pranPratishtha) || t("By Pt. Rajneesh Sharma, with its mantras on an auspicious muhurta — you receive the video", "पं. रजनीश शर्मा द्वारा, शुभ मुहूर्त में मंत्रों के साथ — वीडियो आपको मिलता है")],
          [t("Deity / planet", "देवता / ग्रह"), (y == null ? void 0 : y.deity) || ct(c == null ? void 0 : c.deity) || ""],
          [t("Used for", "किसके लिए"), (y == null ? void 0 : y.purpose) || ct(c == null ? void 0 : c.purpose) || ""],
          [t("Care", "देखभाल"), (y == null ? void 0 : y.care) || ct(c == null ? void 0 : c.care) || ""],
          [t("Stock", "स्टॉक"), (y == null ? void 0 : y.stock) === "made_to_order" ? t("Made to order", "ऑर्डर पर बनता है") : (y == null ? void 0 : y.stock) === "out_of_stock" ? t("Currently unavailable", "अभी उपलब्ध नहीं") : t("Available", "उपलब्ध")],
          [t("In the box", "बॉक्स में"), (y == null ? void 0 : y.boxContents) && y.boxContents !== DEFAULT_BOX.en ? y.boxContents : t(DEFAULT_BOX)],
          [t("Shipping", "शिपिंग"), t("Across India and worldwide; delivery time is confirmed on WhatsApp before dispatch", "पूरे भारत और दुनिया भर में; डिलीवरी का समय डिस्पैच से पहले WhatsApp पर बताया जाता है")]
        ].filter(([, v]) => v).map(([k, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 20, padding: "16px 0", borderBottom: "1px solid var(--line)", fontSize: 15 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", style: { flex: "0 0 160px" }, children: k }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: v })
        ] }, k)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack reveal", style: { flex: "1 1 380px", "--gap": "24px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", style: { fontSize: "clamp(32px,3.6vw,46px)" }, children: t("How to install", "स्थापना विधि") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "stack", style: { "--gap": "14px", fontSize: 15 }, children: [[t("Day", "दिन"), s.day || ct(cs.day) || t("[auspicious day and time]", "[शुभ दिन और समय]")], [t("Direction", "दिशा"), s.direction || ct(cs.direction) || t("[which direction, which place]", "[किस दिशा में, किस जगह]")], [t("Purification", "शुद्धि"), s.shuddhi || ct(cs.shuddhi) || t("[Ganga jal / raw milk]", "[गंगाजल / कच्चा दूध]")], [t("Mantra", "मंत्र"), s.mantra || ct(cs.mantra) || t("[mantra, how many times]", "[मंत्र, कितनी बार]")], [t("Daily", "रोज़"), s.daily || ct(cs.daily) || t("[lamp, incense, upkeep]", "[दीपक, धूप, देखभाल]")]].map(([k, v], i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 14 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif gold", style: { fontSize: 20, width: 24 }, children: i + 1 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "muted", children: [
              k,
              ":"
            ] }),
            " ",
            v
          ] })
        ] }, k)) }),
        (y == null ? void 0 : y.videoUrl) && /* @__PURE__ */ jsxRuntimeExports.jsx(PlayBox, { label: L("Installation video (Pandit ji)", "स्थापना विधि वीडियो (पंडित जी)"), src: y.videoUrl })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-tight", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap row", style: { "--gap": "56px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "faq reveal", style: { flex: "1.6 1 480px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", style: { fontSize: "clamp(32px,3.6vw,46px)", marginBottom: 12 }, children: t("Questions & answers", "प्रश्न-उत्तर") }),
        faqs.map(([q, a]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { children: [
            t(q),
            /* @__PURE__ */ jsxRuntimeExports.jsx(PlusIcon, {})
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t(a) })
        ] }, q.en))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack reveal", style: { flex: "1 1 280px", "--gap": "16px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "h3", style: { fontSize: 30 }, children: t("You may also like", "साथ में देखें") }),
        ((data == null ? void 0 : data.related) || []).map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: `/yantra-shop/${r.slug}`, className: "card", style: { flexDirection: "row", alignItems: "center", padding: 14 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: "0 0 72px", height: 72, borderRadius: 4, background: "var(--bg-2)", padding: 6 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(YantraArt, { variant: r.art }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "stack", style: { "--gap": "4px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 20 }, children: t(yName(r)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", style: { fontSize: 13 }, children: price(r.priceINR, r.priceUSD) })
          ] })
        ] }, r.slug)),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "8px", fontSize: 14, paddingTop: 10 }, children: [
          t("Related:", "संबंधित:"),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vedic-astrology", children: t("Vedic birth chart consultation", "वैदिक कुंडली परामर्श") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vedic-astrology", children: t("Which yantra suits your birth chart", "कौन-सा यंत्र आपकी कुंडली के लिए सही है") })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  YantraDetail as default
};
