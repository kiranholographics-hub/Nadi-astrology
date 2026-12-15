import { b as useT, j as jsxRuntimeExports, e as collectJsonLd, f as faqSchema, r as reactExports, g as setJsonLd, u as useApp, k as useLocation, A as withLang, G as breadcrumbSchema } from "../entry-server.js";
import { d as PlusIcon, L as Link, P as PlayIcon } from "./Icons-DGrjQuJw.js";
function Breadcrumb({ items }) {
  const t = useT();
  const { lang } = useApp();
  const { pathname } = useLocation();
  const crumbs = [{ name: t("Home", "होम"), path: withLang("/", lang) }, ...items.map((it, i) => ({ name: t(it.label), path: it.to ? withLang(it.to, lang) : i === items.length - 1 ? pathname : null }))].filter((c) => c.path);
  const ld = breadcrumbSchema(crumbs);
  collectJsonLd("breadcrumb", ld);
  const key = crumbs.map((c) => c.path + c.name).join("|");
  reactExports.useEffect(() => {
    setJsonLd("breadcrumb", ld);
    return () => setJsonLd("breadcrumb", null);
  }, [key]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "breadcrumb", "aria-label": "Breadcrumb", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: t("Home", "होम") }),
    items.map((it, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      " › ",
      it.to ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: it.to, children: t(it.label) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t(it.label) })
    ] }, i))
  ] });
}
function SectionHead({ eyebrow, title, right }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row between reveal", style: { "--gap": "20px" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "14px" }, children: [
      eyebrow && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow", children: [
        "— ",
        eyebrow
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", style: { maxWidth: 820 }, children: title })
    ] }),
    right
  ] });
}
function Faq({ title, items, id }) {
  const t = useT();
  const resolved = items.map(([q, a]) => [t(q), typeof a === "object" && a && !a.$$typeof ? t(a) : a]);
  const key = resolved.map(([q]) => q).join("|");
  collectJsonLd("faq", faqSchema(resolved));
  reactExports.useEffect(() => {
    setJsonLd("faq", faqSchema(resolved));
    return () => setJsonLd("faq", null);
  }, [key]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id, className: "section-tight", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { maxWidth: 860, "--gap": "24px" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2 reveal", style: { textAlign: "center", fontSize: "clamp(34px,4vw,52px)" }, children: t(title) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "faq reveal", children: resolved.map(([q, a]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { children: [
        q,
        /* @__PURE__ */ jsxRuntimeExports.jsx(PlusIcon, {})
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: a })
    ] }, q)) })
  ] }) });
}
function PlayBox({ label, ratio = "16 / 9", src, poster, style }) {
  const t = useT();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ph card-like", style: { aspectRatio: ratio, ...style }, children: src ? /* @__PURE__ */ jsxRuntimeExports.jsx("video", { src, poster, controls: true, playsInline: true, preload: "metadata" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "play", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PlayIcon, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t(label) })
  ] }) });
}
function Stats({ items }) {
  const t = useT();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hairline stats reveal", children: items.map(([n, l], i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "big-num", children: n }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "muted", style: { fontSize: 15 }, children: t(l) })
  ] }, i)) });
}
function Steps({ items, min = 240 }) {
  const t = useT();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hairline reveal", style: { "--min": `${min}px` }, children: items.map(([title, d], i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "big-num step-num", children: String(i + 1).padStart(2, "0") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: { margin: 0, fontSize: 19, fontWeight: 600 }, children: t(title) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", children: t(d) })
  ] }, i)) });
}
function Marquee({ words }) {
  const t = useT();
  const seq = [...words, ...words];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "marquee", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "marquee-track", children: seq.map((w, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "flex", gap: 56 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t(w) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold", children: "✦" })
  ] }, i)) }) });
}
function PriceCard({ title, kicker, price, sub, points, cta, to = "#form", featured, badge }) {
  const t = useT();
  const label = cta ? t(cta) : t("Book", "बुक करें");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `card${featured ? " featured" : ""}`, style: { padding: 36 }, children: [
    badge && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge", children: t(badge) }),
    kicker && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", style: { letterSpacing: ".25em", fontSize: 12 }, children: t(kicker) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "h3", style: { fontSize: 30 }, children: t(title) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-price", children: price }),
    sub && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "small", children: t(sub) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-list", children: points.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tick", children: t(p) }, i)) }),
    to.startsWith("/") ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to, className: featured ? "btn btn-sm" : "btn-ghost btn-sm", children: label }) : /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: to, className: featured ? "btn btn-sm" : "btn-ghost btn-sm", children: label })
  ] });
}
function ClientQuote({ label = { en: "Client video testimonial", hi: "क्लाइंट वीडियो प्रशंसापत्र" }, city, quote, src }) {
  const t = useT();
  if (!quote) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { flex: "1 1 340px", "--gap": "20px" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow", children: [
      "— ",
      t("Client experiences", "क्लाइंट्स के अनुभव")
    ] }),
    src && /* @__PURE__ */ jsxRuntimeExports.jsx(PlayBox, { label, ratio: "4 / 5", src }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "serif", style: { margin: 0, fontStyle: "italic", fontSize: 24, lineHeight: 1.35 }, children: [
      "“",
      t(quote),
      "”"
    ] }),
    city && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "muted", style: { fontSize: 14 }, children: t(city) })
  ] });
}
export {
  Breadcrumb as B,
  ClientQuote as C,
  Faq as F,
  Marquee as M,
  PriceCard as P,
  Stats as S,
  SectionHead as a,
  Steps as b,
  PlayBox as c
};
