import { u as useApp, b as useT, r as reactExports, j as jsxRuntimeExports, c as useInitialData, k as useLocation, B as applySeo, C as trackPage, e as collectJsonLd, E as BASE_SCHEMA, g as setJsonLd, w as waLink, s as show, S as SITE, F as stripLang } from "../entry-server.js";
import { e as ChatIcon, L as Link, f as LogoMark, N as NavLink, g as CartIcon, B as BurgerIcon } from "./Icons-DGrjQuJw.js";
const AUTO_LANGS = [
  ["de", "Deutsch"],
  ["fr", "Français"],
  ["es", "Español"],
  ["it", "Italiano"],
  ["pt", "Português"],
  ["nl", "Nederlands"],
  ["ru", "Русский"],
  ["pl", "Polski"],
  ["ar", "العربية"],
  ["tr", "Türkçe"],
  ["ja", "日本語"],
  ["zh-CN", "中文 (简体)"],
  ["ko", "한국어"],
  ["th", "ไทย"],
  ["vi", "Tiếng Việt"],
  ["id", "Bahasa Indonesia"],
  ["ms", "Bahasa Melayu"],
  ["ne", "नेपाली"],
  ["ta", "தமிழ்"],
  ["te", "తెలుగు"],
  ["gu", "ગુજરાતી"],
  ["mr", "मराठी"],
  ["bn", "বাংলা"],
  ["pa", "ਪੰਜਾਬੀ"]
];
const CODES = AUTO_LANGS.map(([c]) => c);
function readCookieLang() {
  try {
    const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]*\/([^;]+)/);
    const code = m ? decodeURIComponent(m[1]) : "";
    return CODES.includes(code) ? code : "";
  } catch {
    return "";
  }
}
function setCookie(value) {
  const host = window.location.hostname;
  const parts = host.split(".");
  const domains = ["", host, parts.length > 1 ? `.${parts.slice(-2).join(".")}` : ""];
  domains.forEach((d) => {
    const dom = d ? `;domain=${d}` : "";
    document.cookie = value ? `googtrans=${value};path=/${dom}` : `googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${dom}`;
  });
}
let scriptPromise;
function loadGoogle() {
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve, reject) => {
    if (!document.getElementById("gt-host")) {
      const host = document.createElement("div");
      host.id = "gt-host";
      host.style.display = "none";
      document.body.appendChild(host);
    }
    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement({ pageLanguage: "en", includedLanguages: CODES.join(","), autoDisplay: false }, "gt-host");
      resolve();
    };
    const s = document.createElement("script");
    s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    s.async = true;
    s.onerror = () => {
      scriptPromise = null;
      reject(new Error("Translator could not load"));
    };
    document.head.appendChild(s);
  });
  return scriptPromise;
}
function applyCombo(code, tries = 40) {
  const combo = document.querySelector("#gt-host select.goog-te-combo");
  if (combo && combo.options.length > 1) {
    combo.value = code;
    combo.dispatchEvent(new Event("change"));
    return;
  }
  if (tries > 0) setTimeout(() => applyCombo(code, tries - 1), 150);
}
function LanguageSwitcher() {
  var _a;
  const { lang, setLang } = useApp();
  const t = useT();
  const [auto, setAuto] = reactExports.useState(readCookieLang);
  const [open, setOpen] = reactExports.useState(false);
  const [err, setErr] = reactExports.useState("");
  const box = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (auto) {
      if (lang !== "en") setLang("en");
      loadGoogle().then(() => applyCombo(auto)).catch(() => setErr("x"));
    }
  }, []);
  reactExports.useEffect(() => {
    if (!open) return void 0;
    const close = (e) => {
      if (box.current && !box.current.contains(e.target)) setOpen(false);
    };
    const esc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  function pickManual(code) {
    setOpen(false);
    setLang(code);
    if (auto) {
      setCookie("");
      try {
        localStorage.setItem("ptrs.lang", JSON.stringify(code));
      } catch {
      }
      window.location.reload();
    }
  }
  function pickAuto(code) {
    setOpen(false);
    setErr("");
    setLang("en");
    setCookie(`/en/${code}`);
    setAuto(code);
    loadGoogle().then(() => applyCombo(code)).catch(() => setErr("x"));
  }
  const current = auto ? (_a = AUTO_LANGS.find(([c]) => c === auto)) == null ? void 0 : _a[1] : lang === "hi" ? "हिंदी" : "English";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lang-switch notranslate", translate: "no", ref: box, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "lang-btn", "aria-haspopup": "listbox", "aria-expanded": open, "aria-label": t("Choose language", "भाषा चुनें"), onClick: () => setOpen((o) => !o), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", "aria-hidden": "true", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "9.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2.5 12h19M12 2.5c2.6 2.8 3.9 6 3.9 9.5S14.6 18.7 12 21.5M12 2.5C9.4 5.3 8.1 8.5 8.1 12s1.3 6.7 3.9 9.5" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: current }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "10", height: "10", viewBox: "0 0 10 10", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M1 3l4 4 4-4", fill: "none", stroke: "currentColor", strokeWidth: "1.4" }) })
    ] }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lang-menu", role: "listbox", "aria-label": t("Languages", "भाषाएँ"), children: [
      [["en", "English"], ["hi", "हिंदी"]].map(([c, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", role: "option", "aria-selected": !auto && lang === c, className: !auto && lang === c ? "on" : "", onClick: () => pickManual(c), children: label }, c)),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lang-sep", children: t("Auto-translated (Google)", "अपने-आप अनुवाद (Google)") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lang-grid", children: AUTO_LANGS.map(([c, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", role: "option", lang: c, dir: c === "ar" ? "rtl" : void 0, "aria-selected": auto === c, className: auto === c ? "on" : "", onClick: () => pickAuto(c), children: label }, c)) })
    ] }),
    err && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lang-err", role: "status", children: t("Translation is not available right now.", "अनुवाद अभी उपलब्ध नहीं है।") })
  ] });
}
const base = {
  sizes: ["2 x 2 inch", "3 x 3 inch", "6 x 6 inch"],
  priceINR: null,
  priceUSD: null,
  sankalpPriceINR: null,
  sankalpPriceUSD: null,
  material: null,
  // e.g. "Tamba, gold plated" / "Ashtadhatu" / "Bhojpatra"
  weightGrams: null,
  deity: null,
  pranPratishtha: null,
  description: null,
  purpose: null,
  care: null,
  sthapana: { day: null, direction: null, shuddhi: null, mantra: null, daily: null },
  boxContents: "Yantra, installation guide (PDF), mantra card, certificate",
  images: [],
  videoUrl: null,
  stock: "available"
};
const yantras = [
  { name: "Shree Yantra", slug: "shree-yantra", category: "Dhan", art: "A", bestseller: true },
  { name: "Meru Shree Yantra", slug: "meru-shree-yantra", category: "Dhan", art: "A" },
  { name: "Kuber Yantra", slug: "kuber-yantra", category: "Dhan", art: "C", bestseller: true },
  { name: "Mahalaxmi Yantra", slug: "mahalaxmi-yantra", category: "Dhan", art: "A" },
  { name: "Vyapar Vriddhi Yantra", slug: "vyapar-vriddhi-yantra", category: "Vyapar", art: "C" },
  { name: "Navgrah Yantra", slug: "navgrah-yantra", category: "Grah shanti", art: "C", bestseller: true },
  { name: "Shani Yantra", slug: "shani-yantra", category: "Grah shanti", art: "B" },
  { name: "Mahamrityunjay Yantra", slug: "mahamrityunjay-yantra", category: "Raksha", art: "B" },
  { name: "Baglamukhi Yantra", slug: "baglamukhi-yantra", category: "Raksha", art: "A" },
  { name: "Kaal Sarp Yantra", slug: "kaal-sarp-yantra", category: "Grah shanti", art: "B" },
  { name: "Vastu Dosh Nivaran Yantra", slug: "vastu-dosh-nivaran-yantra", category: "Vastu", art: "C", bestseller: true },
  { name: "Saraswati Yantra", slug: "saraswati-yantra", category: "Shiksha", art: "A" },
  { name: "Mangal Yantra", slug: "mangal-yantra", category: "Vivah", art: "C" },
  { name: "Hanuman Yantra", slug: "hanuman-yantra", category: "Raksha", art: "B" },
  { name: "Sarva Karya Siddhi Yantra", slug: "sarva-karya-siddhi-yantra", category: "Vyapar", art: "B" }
].map((y, i) => ({ ...base, bestseller: false, order: i + 1, ...y }));
const categories = ["Dhan", "Vyapar", "Grah shanti", "Raksha", "Vastu", "Shiksha", "Vivah"];
async function json(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}
async function getYantras(params = {}) {
  const qs = new URLSearchParams(params).toString();
  try {
    return await json(await fetch(`/api/yantras${qs ? `?${qs}` : ""}`));
  } catch {
    let items = yantras;
    if (params.category) items = items.filter((y) => y.category === params.category);
    if (params.bestseller) items = items.filter((y) => y.bestseller);
    return { categories, count: items.length, items, offline: true };
  }
}
async function getYantra(slug) {
  try {
    return await json(await fetch(`/api/yantras/${encodeURIComponent(slug)}`));
  } catch (err) {
    const item = yantras.find((y) => y.slug === slug);
    if (!item) throw err;
    const related = yantras.filter((y) => y.category === item.category && y.slug !== slug).slice(0, 2);
    return { item, related, offline: true };
  }
}
async function createBooking(formData) {
  return json(await fetch("/api/bookings", { method: "POST", body: formData }));
}
async function createOrder(payload) {
  return json(
    await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
  );
}
async function createLead(payload) {
  return json(
    await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
  );
}
let countriesPromise;
function getCountries() {
  countriesPromise || (countriesPromise = fetch("/api/countries").then((r) => r.ok ? r.json() : { items: [] }).catch(() => ({ items: [] })).then((d) => d.items || []));
  return countriesPromise;
}
async function getCountry(slug) {
  const res = await fetch(`/api/countries/${encodeURIComponent(slug)}`);
  if (res.status === 404) return null;
  return json(res);
}
async function getPosts(params = {}) {
  const qs = new URLSearchParams(params).toString();
  try {
    const d = await json(await fetch(`/api/posts${qs ? `?${qs}` : ""}`));
    return d.items || [];
  } catch {
    return [];
  }
}
async function getPost(slug) {
  const res = await fetch(`/api/posts/${encodeURIComponent(slug)}`);
  if (res.status === 404) return null;
  return json(res);
}
function useCountries() {
  const initial = useInitialData("countries");
  const [items, setItems] = reactExports.useState(initial || []);
  reactExports.useEffect(() => {
    if (initial) return void 0;
    let alive = true;
    getCountries().then((list) => alive && setItems(list));
    return () => {
      alive = false;
    };
  }, []);
  return items;
}
const NAV = [
  { to: "/nadi-astrology", label: { en: "Nadi Astrology", hi: "नाड़ी ज्योतिष" } },
  { to: "/vedic-astrology", label: { en: "Vedic", hi: "वैदिक" } },
  { to: "/kp-prashna", label: { en: "KP Prashna", hi: "केपी प्रश्न" } },
  { to: "/vastu-consultant-jaipur", label: { en: "Vastu", hi: "वास्तु" } },
  { to: "/yantra-shop", label: { en: "Yantra Shop", hi: "यंत्र शॉप" } },
  { to: "/videos", label: { en: "Videos", hi: "वीडियो" } },
  { to: "/about", label: { en: "About", hi: "परिचय" } }
];
const DISCLAIMER = {
  default: {
    en: "Astrology and Vastu are offered as guidance. They are not a substitute for medical, legal or financial advice. Outcomes depend on the individual and their circumstances.",
    hi: "ज्योतिष और वास्तु मार्गदर्शन के लिए हैं; यह चिकित्सीय, कानूनी या वित्तीय सलाह का विकल्प नहीं हैं। परिणाम व्यक्ति और परिस्थिति पर निर्भर करते हैं।"
  },
  jyotish: {
    en: "Astrology is offered as guidance; outcomes depend on the individual and their circumstances.",
    hi: "ज्योतिष मार्गदर्शन के लिए है; परिणाम व्यक्ति और परिस्थिति पर निर्भर करते हैं।"
  },
  vastu: {
    en: "Vastu is offered as guidance; outcomes depend on circumstances.",
    hi: "वास्तु मार्गदर्शन के लिए है; परिणाम परिस्थिति पर निर्भर करते हैं।"
  },
  yantra: {
    en: "Yantras are traditional instruments of faith; outcomes depend on the individual and their circumstances.",
    hi: "यंत्र पारंपरिक आस्था के साधन हैं; परिणाम व्यक्ति और परिस्थिति पर निर्भर करते हैं।"
  }
};
function Starfield({ count = 80, seed = 7 }) {
  const stars = reactExports.useMemo(() => {
    let s = seed;
    const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    return Array.from({ length: count }, () => {
      const size = rnd() < 0.85 ? 1.5 : 2.5;
      return { left: `${rnd() * 100}%`, top: `${rnd() * 100}%`, width: size, height: size, animationDelay: `${rnd() * 4}s`, animationDuration: `${3 + rnd() * 4}s` };
    });
  }, [count, seed]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "stars", "aria-hidden": "true", children: stars.map((st, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "star", style: st }, i)) });
}
function TopBar() {
  const { currency, setCurrency } = useApp();
  const t = useT();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "topbar", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap-wide", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Jaipur office · Online consultations worldwide", "जयपुर ऑफिस · दुनिया भर में ऑनलाइन परामर्श") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row center", style: { "--gap": "16px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(LanguageSwitcher, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "toggle", role: "group", "aria-label": t("Currency", "मुद्रा"), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: currency === "INR" ? "on" : "", "aria-pressed": currency === "INR", onClick: () => setCurrency("INR"), children: "₹ INR" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: currency === "USD" ? "on" : "", "aria-pressed": currency === "USD", onClick: () => setCurrency("USD"), children: "$ USD" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: waLink(), style: { textDecoration: "none" }, children: [
        "WhatsApp ",
        show(`+${SITE.whatsappNumber}`, "[NUMBER]")
      ] })
    ] })
  ] }) });
}
function Navbar({ cta }) {
  const [open, setOpen] = reactExports.useState(false);
  const { cartCount } = useApp();
  const t = useT();
  const { pathname } = useLocation();
  reactExports.useEffect(() => setOpen(false), [pathname]);
  const bare = stripLang(pathname);
  const isShop = bare.startsWith("/yantra-shop") || bare === "/cart";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: `nav${open ? " open" : ""}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap-wide", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "brand", "aria-label": t("Pt. Rajneesh Sharma — Home", "पं. रजनीश शर्मा — होम"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(LogoMark, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "brand-name notranslate", translate: "no", style: { display: "block" }, children: t(SITE.name, "पं. रजनीश शर्मा") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "brand-sub", style: { display: "block" }, children: t(SITE.tagline, "वैदिक · केपी · नाड़ी · वास्तु · जयपुर") })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "nav-links", "aria-label": t("Main", "मुख्य"), children: NAV.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(NavLink, { to: n.to, className: ({ isActive }) => `nav-link${isActive ? " active" : ""}`, children: t(n.label) }, n.to)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row center", style: { "--gap": "12px", flexWrap: "nowrap" }, children: [
      isShop ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/cart", className: "btn nav-cta", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CartIcon, {}),
        t("Cart", "कार्ट"),
        " (",
        cartCount,
        ")"
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: (cta == null ? void 0 : cta.to) || "/book", className: "btn nav-cta", children: (cta == null ? void 0 : cta.label) ? t(cta.label) : t("Book Consultation", "परामर्श बुक करें") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "round-btn burger", "aria-label": open ? t("Close menu", "मेन्यू बंद करें") : t("Open menu", "मेन्यू खोलें"), "aria-expanded": open, onClick: () => setOpen((o) => !o), children: /* @__PURE__ */ jsxRuntimeExports.jsx(BurgerIcon, { open }) })
    ] })
  ] }) });
}
function Footer({ disclaimer = DISCLAIMER.default }) {
  const t = useT();
  const countries = useCountries();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "footer", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap footer-grid", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "footer-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 28 }, children: t(SITE.name, "पं. रजनीश शर्मा") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", children: t("Vedic, KP, Nadi & Vastu · Jaipur", "वैदिक, केपी, नाड़ी और वास्तु · जयपुर") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "muted", children: [
          "WhatsApp: ",
          show(`+${SITE.whatsappNumber}`, "[NUMBER]"),
          " · ",
          show(SITE.email, "[EMAIL]")
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "footer-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", children: t("Services", "सेवाएँ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/nadi-astrology", children: t("Nadi Astrology", "नाड़ी ज्योतिष") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vedic-astrology", children: t("Vedic Astrology", "वैदिक ज्योतिष") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/kp-prashna", children: t("KP Astrology", "केपी ज्योतिष") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/kundli-milan", children: t("Kundli Matching", "कुंडली मिलान") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vastu-consultant-jaipur", children: t("Vastu", "वास्तु") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/online-vastu-consultation", children: t("Online Vastu", "ऑनलाइन वास्तु") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/yantra-shop", children: t("Yantra Shop", "यंत्र शॉप") })
      ] }),
      countries.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "footer-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", children: t("Worldwide", "दुनिया भर में") }),
        countries.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/nadi-astrology/${c.slug}`, children: t(`Nadi in ${c.name === "United Arab Emirates" ? "UAE" : c.name}`, `${c.nameHi || c.name} में नाड़ी`) }, c.slug))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "footer-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", children: t("Help", "सहायता") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/faq", children: t("FAQ", "सामान्य प्रश्न") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", children: t("Contact Us", "संपर्क करें") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shipping-policy", children: t("Shipping Policy", "शिपिंग नीति") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/refund-policy", children: t("Refund & Cancellation", "रिफंड और कैंसलेशन") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/privacy-policy", children: t("Privacy Policy", "गोपनीयता नीति") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/terms", children: t("Terms", "नियम और शर्तें") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "footer-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", children: t("Explore", "और देखें") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book", children: t("Book Consultation", "परामर्श बुक करें") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/gallery", children: t("Photo Gallery", "फोटो गैलरी") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog", children: t("Blog", "ब्लॉग") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/aaj-ka-panchang", children: t("Aaj Ka Panchang", "आज का पंचांग") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/ekadashi-2027", children: t("Ekadashi 2027", "एकादशी 2027") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/pradosh-vrat-2027", children: t("Pradosh Vrat 2027", "प्रदोष व्रत 2027") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/masik-shivratri-2027", children: t("Masik Shivratri 2027", "मासिक शिवरात्रि 2027") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/hindu-calendar-2027", children: t("Hindu Calendar 2027", "हिंदू कैलेंडर 2027") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rahu-kaal-jaipur", children: t("Rahu Kaal Today", "आज का राहु काल") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/nakshatra", children: t("27 Nakshatras", "27 नक्षत्र") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rashifal-2027", children: t("Rashifal 2027", "राशिफल 2027") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/festivals-2027", children: t("Festivals 2027", "त्योहार 2027") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/free-kundli", children: t("Free Kundli", "फ्री कुंडली") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vivah-muhurat-2027", children: t("Vivah Muhurat 2027", "विवाह मुहूर्त 2027") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/griha-pravesh-muhurat-2027", children: t("Griha Pravesh Muhurat 2027", "गृह प्रवेश मुहूर्त 2027") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vahan-kharid-muhurat-2027", children: t("Vehicle Purchase Muhurat 2027", "वाहन खरीद मुहूर्त 2027") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shani-gochar-2027", children: t("Shani Gochar 2027", "शनि गोचर 2027") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/guru-gochar-2027", children: t("Guru Gochar 2027", "गुरु गोचर 2027") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rahu-ketu-gochar-2027", children: t("Rahu Ketu Gochar 2027", "राहु केतु गोचर 2027") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shubh-muhurat-2027", children: t("Shubh Muhurat 2027", "शुभ मुहूर्त 2027") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/mundan-muhurat-2027", children: t("Mundan Muhurat 2027", "मुंडन मुहूर्त 2027") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/annaprashan-muhurat-2027", children: t("Annaprashan Muhurat 2027", "अन्नप्राशन मुहूर्त 2027") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/numerology-calculator", children: t("Numerology Calculator", "अंक ज्योतिष कैलकुलेटर") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/sade-sati-calculator", children: t("Sade Sati Calculator", "साढ़ेसाती कैलकुलेटर") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/manglik-dosha-calculator", children: t("Manglik Dosha Calculator", "मांगलिक दोष कैलकुलेटर") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/guna-milan-calculator", children: t("Guna Milan Calculator", "गुण मिलान कैलकुलेटर") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rashi-nakshatra-calculator", children: t("Rashi & Nakshatra Calculator", "राशि और नक्षत्र कैलकुलेटर") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: SITE.youtube, children: "YouTube" }),
        SITE.instagram !== "#",
        SITE.facebook !== "#"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap footer-bottom", children: [
      t(disclaimer),
      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
      t("Grievance contact (DPDP)", "शिकायत संपर्क (DPDP)"),
      ": ",
      "",
      SITE.email,
      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
      "© ",
      t(SITE.name, "पं. रजनीश शर्मा"),
      " · ",
      t("Jaipur", "जयपुर")
    ] })
  ] });
}
function useReveal(dep) {
  reactExports.useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("in"));
      return void 0;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [dep]);
}
function PageShell({ title, description, image, schema, cta, mobileCta, disclaimer, seed, children, revealKey }) {
  const { toast, lang } = useApp();
  const t = useT();
  const { pathname, hash } = useLocation();
  const titleText = title ? t(title) : "";
  const descText = description ? t(description) : "";
  reactExports.useEffect(() => {
    applySeo({ title: titleText, description: descText, path: pathname, image, lang });
    trackPage(pathname);
  }, [titleText, descText, pathname, image, lang]);
  collectJsonLd("base", BASE_SCHEMA());
  collectJsonLd("page", schema || null);
  reactExports.useEffect(() => {
    setJsonLd("base", BASE_SCHEMA());
    setJsonLd("page", schema || null);
    return () => setJsonLd("page", null);
  }, [schema]);
  reactExports.useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 50);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  useReveal(`${pathname}|${revealKey ?? ""}|${lang}`);
  const mc = mobileCta || cta && { ...cta, label: { en: "Book Now", hi: "अभी बुक करें" } } || { to: "/book", label: { en: "Book Now", hi: "अभी बुक करें" } };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Starfield, { seed }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TopBar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, { cta }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { children }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, { disclaimer }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: waLink(t("Namaste Pandit ji, I would like to know about a consultation.", "नमस्ते पंडित जी, मुझे परामर्श के बारे में जानना है।")), className: "btn wa-float", "aria-label": t("Chat on WhatsApp", "WhatsApp पर बात करें"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChatIcon, {}),
      "WhatsApp"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mbar", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: waLink(t("Namaste Pandit ji, I would like to know about a consultation.", "नमस्ते पंडित जी, मुझे परामर्श के बारे में जानना है।")), className: "btn-ghost mbar-wa", "aria-label": t("Chat on WhatsApp", "WhatsApp पर बात करें"), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChatIcon, {}),
        "WhatsApp"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: mc.to, className: "btn mbar-cta", children: t(mc.label) })
    ] }),
    toast && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "toast", role: "status", children: toast })
  ] });
}
export {
  DISCLAIMER as D,
  PageShell as P,
  getPosts as a,
  getYantra as b,
  createOrder as c,
  createBooking as d,
  createLead as e,
  getCountry as f,
  getYantras as g,
  getPost as h,
  useCountries as u
};
