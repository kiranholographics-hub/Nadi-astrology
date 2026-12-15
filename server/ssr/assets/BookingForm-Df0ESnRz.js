import { u as useApp, b as useT, r as reactExports, j as jsxRuntimeExports } from "../entry-server.js";
import { L as Link, T as ThumbIcon, U as UploadIcon } from "./Icons-DGrjQuJw.js";
import { d as createBooking } from "./Layout-B4aE42um.js";
function BookingForm({ title, services, fields, submitLabel, extra }) {
  const { currency } = useApp();
  const t = useT();
  const [state, setState] = reactExports.useState({ status: "idle", msg: "" });
  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    fd.set("currency", currency);
    try {
      fd.set("timezone", Intl.DateTimeFormat().resolvedOptions().timeZone);
    } catch {
    }
    if (!fd.get("consent")) {
      setState({ status: "err", msg: t("Please tick the consent checkbox.", "कृपया सहमति वाला चेकबॉक्स चुनें।") });
      return;
    }
    setState({ status: "loading", msg: "" });
    try {
      const r = await createBooking(fd);
      const ref = String(r.id).slice(-6).toUpperCase();
      const gw = r.next === "paypal" ? "PayPal" : "Razorpay";
      setState({ status: "ok", msg: t(`Thank you! We have received your details (ref: ${ref}). Next step: ${gw} payment — we will send you the link on WhatsApp.`, `धन्यवाद! आपकी जानकारी मिल गई (रेफ़: ${ref})। अगला चरण: ${gw} भुगतान — हम WhatsApp पर लिंक भेजेंगे।`) });
      form.reset();
    } catch (err) {
      setState({ status: "err", msg: err.message || t("Something went wrong. Please try again.", "कुछ गलत हो गया, कृपया दोबारा कोशिश करें।") });
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "form", onSubmit, style: { flex: "1.3 1 480px" }, noValidate: true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", style: { fontSize: "clamp(32px,3.6vw,48px)" }, children: t(title) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "220px", "--gap": "18px" }, children: [
      services.length > 1 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
        t("Service", "सेवा"),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { name: "service", className: "input", defaultValue: services[0].value, children: services.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s.value, children: t(s.label) }, s.value)) })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "hidden", name: "service", value: services[0].value }),
      fields.filter((f) => !f.full).map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { f, t }, f.name))
    ] }),
    fields.filter((f) => f.full).map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { f, t }, f.name)),
    extra,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "consent", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", name: "consent", value: "true" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        t("I consent to sharing my details for this consultation", "मैं अपनी जानकारी परामर्श के लिए देने की अनुमति देता/देती हूँ"),
        " (",
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/privacy-policy", children: t("Privacy Policy", "गोपनीयता नीति") }),
        ")."
      ] })
    ] }),
    state.msg && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `form-msg ${state.status === "ok" ? "ok" : "err"}`, role: "status", children: state.msg }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn", style: { alignSelf: "flex-start" }, disabled: state.status === "loading", children: state.status === "loading" ? t("Sending…", "भेज रहे हैं…") : submitLabel ? t(submitLabel) : t("Continue to payment", "आगे बढ़ें: भुगतान") })
  ] });
}
function Field({ f, t }) {
  const label = t(f.label);
  if (f.type === "select") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
      label,
      /* @__PURE__ */ jsxRuntimeExports.jsx("select", { name: f.name, className: "input", required: f.required, children: f.options.map((o) => {
        const value = typeof o === "string" ? o : o.value;
        const text = typeof o === "string" ? o : t(o.label);
        return /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value, children: text }, value);
      }) })
    ] });
  }
  if (f.type === "textarea") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
      label,
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { name: f.name, className: "input", rows: f.rows || 4, required: f.required })
    ] });
  }
  if (f.type === "file") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
      label,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "drop", children: [
        f.icon === "thumb" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ThumbIcon, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(UploadIcon, {}),
        f.hint && t(f.hint),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", name: f.name, accept: f.accept || "image/*,application/pdf", style: { fontSize: 13, color: "var(--muted)" } })
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
    label,
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: f.name, type: f.type || "text", className: "input", required: f.required, min: f.min, max: f.max, defaultValue: f.defaultValue, onChange: f.onChange, value: f.value })
  ] });
}
export {
  BookingForm as B
};
