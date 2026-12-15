import { b as useT, r as reactExports, j as jsxRuntimeExports } from "../entry-server.js";
import { a as ChevronLeft, b as ChevronRight } from "./Icons-DGrjQuJw.js";
import { i as imgUrl, a as GALLERY_CATEGORIES, G as GALLERY } from "./gallery-DOiyTTq_.js";
function Lightbox({ items, index, onClose, onIndex }) {
  const t = useT();
  const item = items[index];
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % items.length);
      if (e.key === "ArrowLeft") onIndex((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [index, items.length, onClose, onIndex]);
  if (!item) return null;
  const alt = t(item.alt, item.altHi);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "dialog", "aria-modal": "true", "aria-label": alt, onClick: onClose, style: { position: "fixed", inset: 0, zIndex: 80, background: "rgba(6,7,13,.94)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px 16px", gap: 16 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { className: "fade-in", src: imgUrl(item), alt, onClick: (e) => e.stopPropagation(), style: { maxWidth: "min(1200px, 100%)", maxHeight: "calc(100vh - 140px)", objectFit: "contain", borderRadius: 4, border: "1px solid var(--line-2)" } }, item.src),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { onClick: (e) => e.stopPropagation(), className: "row center", style: { "--gap": "16px", alignItems: "center", justifyContent: "center", maxWidth: 900, textAlign: "center" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "round-btn", "aria-label": t("Previous photo", "पिछली फोटो"), onClick: () => onIndex((index - 1 + items.length) % items.length), children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontSize: 14, color: "var(--text-2)", flex: "1 1 240px" }, children: [
        alt,
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "small", children: [
          "· ",
          index + 1,
          " / ",
          items.length
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "round-btn", "aria-label": t("Next photo", "अगली फोटो"), onClick: () => onIndex((index + 1) % items.length), children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, {}) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "round-btn", "aria-label": t("Close", "बंद करें"), onClick: onClose, style: { position: "absolute", top: 18, right: 18 }, children: "✕" })
  ] });
}
const useIsoLayoutEffect = typeof window !== "undefined" ? reactExports.useLayoutEffect : reactExports.useEffect;
const MOTIONS = ["rtl", "ltr", "swing"];
const SECONDS_PER_PHOTO = 3.2;
function Row({ label, items, motion, onOpen, limit }) {
  const t = useT();
  const rowRef = reactExports.useRef(null);
  const trackRef = reactExports.useRef(null);
  const [dist, setDist] = reactExports.useState(0);
  const loop = motion !== "swing";
  const shown = limit ? items.slice(0, limit) : items;
  const list = loop ? [...shown, ...shown] : shown;
  useIsoLayoutEffect(() => {
    if (loop) return void 0;
    const measure = () => {
      var _a, _b;
      return setDist(Math.max(0, (((_a = trackRef.current) == null ? void 0 : _a.scrollWidth) || 0) - (((_b = rowRef.current) == null ? void 0 : _b.clientWidth) || 0)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (rowRef.current) ro.observe(rowRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [loop, shown.length]);
  const dur = loop ? shown.length * SECONDS_PER_PHOTO : Math.max(20, shown.length * SECONDS_PER_PHOTO * 0.6);
  const style = {
    "--dur": `${dur}s`,
    "--dist": `${dist}px`,
    // swing starts from the middle: jump half-way into the cycle
    animationDelay: motion === "swing" ? `-${dur / 2}s` : void 0
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "prow", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "prow-head", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 26 }, children: t(label) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "small", children: [
        items.length,
        " ",
        t("photos", "फोटो")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "link-arrow", onClick: () => onOpen(0), style: { fontSize: 14, marginLeft: "auto", background: "none", border: 0, padding: 0, color: "var(--gold)", cursor: "pointer" }, children: [
        t("View all", "सभी देखें"),
        " →"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "prow-view", ref: rowRef, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: trackRef, className: `prow-track m-${motion}`, style, children: list.map((g, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "prow-tile", onClick: () => onOpen(i % shown.length), "aria-label": `${t("View photo", "फोटो देखें")}: ${t(g.alt, g.altHi)}`, tabIndex: i >= shown.length ? -1 : 0, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: imgUrl(g), alt: i >= shown.length ? "" : t(g.alt, g.altHi), loading: "lazy", decoding: "async", style: { objectFit: g.fit || "cover" } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gtile-cap", children: t(g.alt, g.altHi) })
    ] }, `${g.src}-${i}`)) }) })
  ] });
}
function PhotoRows({ categories, limit }) {
  const [open, setOpen] = reactExports.useState(null);
  const cats = GALLERY_CATEGORIES.filter((c) => c.id !== "all" && (!categories || categories.includes(c.id)));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "34px" }, children: [
    cats.map((c, k) => {
      const items = GALLERY.filter((g) => g.cat === c.id);
      if (!items.length) return null;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: c.label, items, limit, motion: MOTIONS[k % MOTIONS.length], onOpen: (index) => setOpen({ items, index }) }, c.id);
    }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsx(Lightbox, { items: open.items, index: open.index, onClose: () => setOpen(null), onIndex: (index) => setOpen((o) => ({ ...o, index })) })
  ] });
}
export {
  PhotoRows as P
};
