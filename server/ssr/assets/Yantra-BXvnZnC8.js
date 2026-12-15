import { j as jsxRuntimeExports, u as useApp, b as useT, a as usePrice } from "../entry-server.js";
import { L as Link, P as PlayIcon } from "./Icons-DGrjQuJw.js";
import { y as yName, c as catLabel, N as NAME_HI } from "./yantraI18n-BARfoG7D.js";
const PETALS = [0, 45, 90, 135, 180, 225, 270, 315];
function YantraArt({ variant = "A", style }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 200 200", style: { width: "100%", height: "100%", ...style }, fill: "none", stroke: "#D9B26F", strokeWidth: "1.1", "aria-hidden": "true", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20 20 H80 V8 H120 V20 H180 V80 H192 V120 H180 V180 H120 V192 H80 V180 H20 V120 H8 V80 H20 Z", strokeOpacity: ".6" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "100", cy: "100", r: "72", strokeOpacity: ".5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("g", { className: "spin", children: PETALS.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "100", cy: "40", rx: "8", ry: "16", transform: `rotate(${r} 100 100)` }, r)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "100", cy: "100", r: "56" }),
    variant === "A" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "100,52 142,124 58,124" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "100,148 58,76 142,76" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "100,70 126,114 74,114" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "100,130 74,86 126,86" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "100", cy: "100", r: "3", fill: "#F0D49B", stroke: "none" })
    ] }),
    variant === "B" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "66", y: "66", width: "68", height: "68", transform: "rotate(45 100 100)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "100,60 135,120 65,120" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "100,140 65,80 135,80" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "100", cy: "100", r: "16" })
    ] }),
    variant === "C" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "62", y: "62", width: "76", height: "76" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M87.3 62 V138 M112.7 62 V138 M62 87.3 H138 M62 112.7 H138" })
    ] })
  ] });
}
function YantraCard({ y }) {
  var _a, _b, _c;
  const { addToCart } = useApp();
  const t = useT();
  const price = usePrice();
  const img = (_b = (_a = y.images) == null ? void 0 : _a[0]) == null ? void 0 : _b.url;
  const name = t(yName(y));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "ycard", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: `/yantra-shop/${y.slug}`, className: "ycard-art", "aria-label": name, children: [
      img ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: img, alt: name, style: { width: "100%", height: "100%", objectFit: "cover" }, loading: "lazy" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(YantraArt, { variant: y.art }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ycard-badge", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(PlayIcon, { size: 10 }),
        t("Photo + 30-sec video", "फोटो + 30 सेकंड वीडियो")
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ycard-body", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "eyebrow", style: { letterSpacing: ".25em" }, children: t(catLabel(y.category)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/yantra-shop/${y.slug}`, className: "ycard-name", children: name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "muted", style: { fontSize: 13 }, children: [((_c = y.sizes) == null ? void 0 : _c[1]) && t(y.sizes[1], y.sizes[1].replace("inch", "इंच")), y.material, t("Energized", "प्राण-प्रतिष्ठित")].filter(Boolean).join(" · ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 15, flex: 1 }, children: price(y.priceINR, y.priceUSD) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn btn-sm", style: { marginTop: 8 }, onClick: () => {
        var _a2;
        return addToCart({ slug: y.slug, name: y.name, nameHi: NAME_HI[y.slug], size: ((_a2 = y.sizes) == null ? void 0 : _a2[1]) || "", sankalp: false, priceINR: y.priceINR, priceUSD: y.priceUSD });
      }, children: t("Add to cart", "कार्ट में जोड़ें") })
    ] })
  ] });
}
export {
  YantraCard as Y,
  YantraArt as a
};
