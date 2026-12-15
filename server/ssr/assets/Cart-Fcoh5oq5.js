import { u as useApp, a as usePrice, b as useT, r as reactExports, j as jsxRuntimeExports } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, D as DISCLAIMER, c as createOrder } from "./Layout-k6VqlAQO.js";
import { B as Breadcrumb } from "./ui-CRQ2bBGu.js";
import { S as SIZE_HI } from "./yantraI18n-BARfoG7D.js";
import "stream";
import "util";
const L = (en, hi) => ({ en, hi });
function Cart() {
  const { cart, updateQty, removeFromCart, clearCart, currency } = useApp();
  const price = usePrice();
  const t = useT();
  const [state, setState] = reactExports.useState({ status: "idle", msg: "" });
  const usd = currency === "USD";
  const unit = (x) => {
    const base = usd ? x.priceUSD : x.priceINR;
    const extra = x.sankalp ? usd ? x.sankalpPriceUSD : x.sankalpPriceINR : 0;
    return base == null || x.sankalp && extra == null ? null : base + (extra || 0);
  };
  const allPriced = cart.every((x) => unit(x) != null);
  const total = cart.reduce((n, x) => n + (unit(x) || 0) * x.qty, 0);
  async function onSubmit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    if (!f.consent) return setState({ status: "err", msg: t("Please tick the consent checkbox.", "कृपया सहमति वाला बॉक्स टिक करें।") });
    setState({ status: "loading", msg: "" });
    try {
      const r = await createOrder({
        currency,
        consent: true,
        items: cart.map((x) => ({ slug: x.slug, size: x.size, qty: x.qty, sankalp: x.sankalp, sankalpName: f.sankalpName, gotra: f.gotra })),
        customer: { name: f.name, phone: f.phone, email: f.email, address: f.address, city: f.city, pincode: f.pincode, country: f.country || "India" }
      });
      clearCart();
      setState({ status: "ok", msg: (() => {
        const ref = String(r.id).slice(-6).toUpperCase();
        const gw = r.next === "paypal" ? "PayPal" : "Razorpay";
        return t(`Order received (ref: ${ref}). Next step: ${gw} payment.`, `ऑर्डर मिल गया (रेफ़: ${ref})। अगला चरण: ${gw} भुगतान।`);
      })() });
    } catch (err) {
      setState({ status: "err", msg: err.message });
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PageShell, { title: L("Cart", "कार्ट"), disclaimer: DISCLAIMER.yantra, seed: 67, mobileCta: { to: "/yantra-shop", label: L("Browse more yantras", "और यंत्र देखें") }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "32px" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L("Yantra Shop", "यंत्र शॉप"), to: "/yantra-shop" }, { label: L("Cart", "कार्ट") }] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1", children: [
      t("Your", "आपका"),
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("cart", "कार्ट") })
    ] }),
    state.status === "ok" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "form-msg ok", role: "status", children: state.msg }),
    cart.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "20px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", children: t("Your cart is empty.", "कार्ट अभी खाली है।") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/yantra-shop", className: "btn", style: { alignSelf: "flex-start" }, children: t("Browse the Yantra Shop", "यंत्र शॉप देखें") })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "48px", alignItems: "flex-start" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { flex: "1.4 1 480px", "--gap": "0px" }, children: [
        cart.map((x) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row center", style: { "--gap": "16px", padding: "20px 0", borderBottom: "1px solid var(--line)", alignItems: "center" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { flex: "1 1 220px", "--gap": "4px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/yantra-shop/${x.slug}`, className: "serif", style: { fontSize: 24, color: "var(--text)", textDecoration: "none" }, children: t(x.name, x.nameHi) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "muted", style: { fontSize: 13 }, children: [
              t(x.size, SIZE_HI(x.size)),
              x.sankalp ? ` · ${t("Personal sankalp", "व्यक्तिगत संकल्प")}` : ""
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row center", style: { "--gap": "8px", alignItems: "center" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "round-btn", "aria-label": t("Decrease quantity", "कम करें"), onClick: () => updateQty(x.key, x.qty - 1), children: "−" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { minWidth: 24, textAlign: "center" }, children: x.qty }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "round-btn", "aria-label": t("Increase quantity", "बढ़ाएँ"), onClick: () => updateQty(x.key, x.qty + 1), children: "+" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { minWidth: 110, textAlign: "right" }, children: unit(x) == null ? price(null, null) : price(usd ? null : unit(x) * x.qty, usd ? unit(x) * x.qty : null) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn-ghost btn-sm", onClick: () => removeFromCart(x.key), children: t("Remove", "हटाएँ") })
        ] }, x.key)),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row between", style: { padding: "24px 0", fontSize: 18 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Subtotal", "उप-योग") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif gold", style: { fontSize: 32 }, children: allPriced ? price(usd ? null : total, usd ? total : null) : price(null, null) })
        ] }),
        !allPriced && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "small", children: t("Prices for some yantras are not set yet — checkout will work once prices are added in the admin.", "कुछ यंत्रों की कीमत अभी तय नहीं है — एडमिन में कीमत डालने के बाद चेकआउट चलेगा।") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "form", onSubmit, style: { flex: "1 1 380px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h3", style: { fontSize: 32 }, children: t("Delivery details", "डिलीवरी विवरण") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
          t("Full name", "पूरा नाम"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "name", className: "input", required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
          t("Phone / WhatsApp", "फ़ोन / WhatsApp"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "phone", type: "tel", className: "input", required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
          t("Email", "ईमेल"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "email", type: "email", className: "input" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
          t("Address", "पता"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { name: "address", className: "input", rows: "3", required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "140px", "--gap": "14px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
            t("City", "शहर"),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "city", className: "input" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
            t("PIN / ZIP code", "पिनकोड"),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "pincode", className: "input" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
            t("Country", "देश"),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "country", className: "input", defaultValue: usd ? "" : "India" })
          ] })
        ] }),
        cart.some((x) => x.sankalp) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "160px", "--gap": "14px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
            t("Name for the sankalp", "संकल्प के लिए नाम"),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "sankalpName", className: "input" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
            t("Gotra", "गोत्र"),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "gotra", className: "input" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "consent", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", name: "consent", value: "true" }),
          t("I consent to sharing my details for this order", "मैं ऑर्डर के लिए अपनी जानकारी देने की अनुमति देता/देती हूँ"),
          " (",
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/privacy-policy", children: t("Privacy Policy", "गोपनीयता नीति") }),
          ")."
        ] }),
        state.status === "err" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "form-msg err", role: "alert", children: state.msg }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn", disabled: state.status === "loading", children: state.status === "loading" ? t("Sending…", "भेज रहे हैं…") : t(`Pay with ${usd ? "PayPal" : "Razorpay"}`, `${usd ? "PayPal" : "Razorpay"} से भुगतान करें`) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small", children: t("India: Razorpay (UPI, card, netbanking) · International: PayPal", "भारत: Razorpay (UPI, कार्ड, नेटबैंकिंग) · विदेश: PayPal") })
      ] })
    ] })
  ] }) }) });
}
export {
  Cart as default
};
