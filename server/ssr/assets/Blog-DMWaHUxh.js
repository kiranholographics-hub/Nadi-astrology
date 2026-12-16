import { b as useT, u as useApp, j as jsxRuntimeExports, c as useInitialData, r as reactExports, d as useParams, l as localizeHtml } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { a as getPosts, P as PageShell, h as getPost } from "./Layout-D0AJ_jQV.js";
import { B as Breadcrumb } from "./ui-CRQ2bBGu.js";
import NotFound from "./NotFound-ralOWFNB.js";
import "stream";
import "util";
const BLOG_CATEGORY = {
  Nadi: { en: "Nadi", hi: "नाड़ी" },
  Vedic: { en: "Vedic", hi: "वैदिक" },
  KP: { en: "KP", hi: "केपी" },
  "Kundli Matching": { en: "Kundli Matching", hi: "कुंडली मिलान" },
  Vastu: { en: "Vastu", hi: "वास्तु" },
  Yantra: { en: "Yantra", hi: "यंत्र" },
  General: { en: "General", hi: "सामान्य" }
};
const CATEGORY_PAGE = {
  Nadi: "/nadi-astrology",
  Vedic: "/vedic-astrology",
  KP: "/kp-prashna",
  "Kundli Matching": "/kundli-milan",
  Vastu: "/vastu-consultant-jaipur",
  Yantra: "/yantra-shop",
  General: "/book"
};
const postDate = (d, lang) => d ? new Date(d).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }) : "";
const ALL = "all";
function PostCard({ p }) {
  const t = useT();
  const { lang } = useApp();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: `/blog/${p.slug}`, className: "card reveal", style: { padding: 0, overflow: "hidden", gap: 0 }, children: [
    p.cover ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: p.cover, alt: "", loading: "lazy", decoding: "async", style: { width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderBottom: "1px solid var(--line)" } }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ph", style: { aspectRatio: "16 / 9", border: 0, borderBottom: "1px solid var(--line)", borderRadius: 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif gold", style: { fontSize: 30 }, children: t(BLOG_CATEGORY[p.category] || { en: p.category }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { padding: 26, "--gap": "10px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "eyebrow", style: { letterSpacing: ".25em" }, children: [
        t(BLOG_CATEGORY[p.category] || { en: p.category }),
        " · ",
        postDate(p.publishAt, lang)
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 26, lineHeight: 1.2 }, children: t(p.title, p.titleHi || null) }),
      (p.excerpt || p.excerptHi) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", style: { fontSize: 14, lineHeight: 1.6 }, children: t(p.excerpt, p.excerptHi || null) })
    ] })
  ] });
}
function BlogList() {
  const t = useT();
  const initial = useInitialData("posts");
  const [posts, setPosts] = reactExports.useState(initial ?? null);
  const [cat, setCat] = reactExports.useState(ALL);
  reactExports.useEffect(() => {
    if (!initial) getPosts().then(setPosts);
  }, []);
  const cats = reactExports.useMemo(() => [ALL, ...new Set((posts || []).map((p) => p.category))], [posts]);
  const list = (posts || []).filter((p) => cat === ALL || p.category === cat);
  const catText = (c) => c === ALL ? t("All", "सभी") : t(BLOG_CATEGORY[c] || { en: c });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PageShell, { title: { en: "Blog — Nadi, Vedic, KP & Vastu", hi: "ब्लॉग — नाड़ी, वैदिक, केपी और वास्तु" }, description: { en: "Articles and updates by Pt. Rajneesh Sharma on Nadi, Vedic, KP astrology and Vastu.", hi: "नाड़ी, वैदिक, केपी और वास्तु पर पं. रजनीश शर्मा के लेख और अपडेट।" }, seed: 137, revealKey: `${cat}-${posts == null ? void 0 : posts.length}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "32px" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: { en: "Blog", hi: "ब्लॉग" } }] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
      t("Articles on astrology", "ज्योतिष और वास्तु"),
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("and Vastu", "पर लेख") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 680 }, children: t("Plain-language articles by Pt. Rajneesh Sharma, Jaipur: how a Nadi leaf is found, Manglik dosha and guna milan, Shani Sade Sati and dashas, KP Prashna, Vastu for the main door, kitchen and bedroom, and how to choose and install a yantra. New articles are added every week.", "पं. रजनीश शर्मा, जयपुर के सरल भाषा में लेख: नाड़ी पट्टा कैसे मिलता है, मांगलिक दोष और गुण मिलान, शनि साढ़ेसाती और दशा, केपी प्रश्न, मुख्य द्वार, रसोई और शयनकक्ष का वास्तु, और यंत्र कैसे चुनें व स्थापित करें। हर हफ़्ते नए लेख जुड़ते हैं।") }),
    cats.length > 2 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "row", style: { "--gap": "10px" }, role: "group", "aria-label": t("Category", "श्रेणी"), children: cats.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: `chip${cat === c ? " on" : ""}`, style: { minHeight: 44 }, "aria-pressed": cat === c, onClick: () => setCat(c), children: catText(c) }, c)) }),
    posts === null ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", children: t("Loading…", "लोड हो रहा है…") }) : list.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", children: t("New articles are on the way. Meanwhile, see our services or ask a question on WhatsApp.", "नए लेख जल्द आ रहे हैं। तब तक हमारी सेवाएँ देखें या WhatsApp पर प्रश्न पूछें।") }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid", style: { "--min": "300px" }, children: list.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(PostCard, { p }, p.slug)) })
  ] }) }) });
}
function BlogPost() {
  var _a;
  const t = useT();
  const { lang } = useApp();
  const { slug } = useParams();
  const initial = useInitialData(`post:${slug}`);
  const [data, setData] = reactExports.useState(initial);
  reactExports.useEffect(() => {
    if (initial !== void 0) {
      setData(initial);
      return;
    }
    setData(void 0);
    getPost(slug).then(setData).catch(() => setData(null));
  }, [slug]);
  if (data === null) return /* @__PURE__ */ jsxRuntimeExports.jsx(NotFound, {});
  const p = data == null ? void 0 : data.item;
  const html = p ? localizeHtml(t(p.content, p.contentHi || null), lang) : "";
  const schema = p ? {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.excerpt || void 0,
    image: p.cover && typeof window !== "undefined" ? new URL(p.cover, window.location.origin).href : void 0,
    author: { "@type": "Person", name: "Pt. Rajneesh Sharma" },
    publisher: { "@type": "Person", name: "Pt. Rajneesh Sharma" },
    datePublished: p.publishAt,
    dateModified: p.updatedAt,
    mainEntityOfPage: typeof window !== "undefined" ? window.location.href : void 0
  } : null;
  const cat = p ? t(BLOG_CATEGORY[p.category] || { en: p.category }) : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    PageShell,
    {
      title: p ? { en: p.seoTitle || p.title, hi: p.titleHi || null } : { en: "Blog", hi: "ब्लॉग" },
      description: p ? { en: p.metaDescription || p.excerpt, hi: p.excerptHi || null } : void 0,
      image: (p == null ? void 0 : p.cover) || void 0,
      schema,
      seed: 139,
      revealKey: p == null ? void 0 : p.slug,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "wrap stack", style: { maxWidth: 780, "--gap": "28px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: { en: "Blog", hi: "ब्लॉग" }, to: "/blog" }, { label: p ? { en: p.title, hi: p.titleHi || null } : "…" }] }),
        !p ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", children: t("Loading…", "लोड हो रहा है…") }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "eyebrow", children: [
            "— ",
            cat
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "h1 rise", style: { fontSize: "clamp(36px,4.4vw,58px)" }, children: t(p.title, p.titleHi || null) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "small", children: [
            t("Pt. Rajneesh Sharma", "पं. रजनीश शर्मा"),
            " · ",
            postDate(p.publishAt, lang)
          ] }),
          p.cover && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: p.cover, alt: p.title, style: { width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: 4, border: "1px solid var(--line)" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "prose", dangerouslySetInnerHTML: { __html: html } }),
          p.youtubeId && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { position: "relative", aspectRatio: "16 / 9", border: "1px solid var(--line-2)", borderRadius: 4, overflow: "hidden" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { title: p.title, src: `https://www.youtube-nocookie.com/embed/${p.youtubeId}`, loading: "lazy", allowFullScreen: true, style: { position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 } }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card featured", style: { padding: 32 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 26 }, children: t("Want to know what this means for you?", "अपने बारे में जानना चाहते हैं?") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "12px" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: CATEGORY_PAGE[p.category] || "/book", className: "btn btn-sm", children: t("View service", "सेवा देखें") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book", className: "btn-ghost btn-sm", children: t("Book Consultation", "परामर्श बुक करें") })
            ] })
          ] }),
          ((_a = data.related) == null ? void 0 : _a.length) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "18px", paddingTop: 20 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h3", style: { fontSize: 30 }, children: [
              t("More on", "और पढ़ें:"),
              " ",
              cat
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid", style: { "--min": "220px" }, children: data.related.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(PostCard, { p: r }, r.slug)) })
          ] })
        ] })
      ] }) })
    }
  );
}
export {
  BlogList,
  BlogPost,
  PostCard
};
