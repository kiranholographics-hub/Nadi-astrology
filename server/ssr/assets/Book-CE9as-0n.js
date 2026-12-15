import { u as useApp, a as usePrice, b as useT, r as reactExports, j as jsxRuntimeExports } from "../entry-server.js";
import { u as useSearchParams, L as Link, T as ThumbIcon, U as UploadIcon } from "./Icons-DGrjQuJw.js";
import { P as PageShell, d as createBooking } from "./Layout-k6VqlAQO.js";
import { B as Breadcrumb } from "./ui-CRQ2bBGu.js";
import { S as SERVICES, G as GROUP_LABEL, M as MODE_LABEL, a as SLOTS_IST } from "./services-BBr_FL3p.js";
import "stream";
import "util";
const L = (en, hi) => ({ en, hi });
const STEPS = [L("Service", "सेवा"), L("Slot", "स्लॉट"), L("Details", "जानकारी"), L("Payment", "भुगतान")];
const userTz = (() => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Kolkata";
  } catch {
    return "Asia/Kolkata";
  }
})();
const fv = (ref, k) => {
  var _a, _b;
  return ((_b = (_a = ref.current) == null ? void 0 : _a.elements.namedItem(k)) == null ? void 0 : _b.value) || "";
};
const today = () => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
function localTime(date, hhmm, lang = "en") {
  try {
    const d = /* @__PURE__ */ new Date(`${date}T${hhmm}:00+05:30`);
    return d.toLocaleString(lang === "hi" ? "hi-IN" : "en-US", { timeZone: userTz, weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
  } catch {
    return `${date} ${hhmm} IST`;
  }
}
function Book() {
  const [params] = useSearchParams();
  const { currency, lang } = useApp();
  const price = usePrice();
  const t = useT();
  const lt = (d, h) => localTime(d, h, lang);
  const initial = SERVICES.find((s) => s.value === params.get("service"));
  const [step, setStep] = reactExports.useState(initial ? 1 : 0);
  const [service, setService] = reactExports.useState(initial || null);
  const [mode, setMode] = reactExports.useState((initial == null ? void 0 : initial.modes[0]) || "video");
  const [date, setDate] = reactExports.useState("");
  const [slot, setSlot] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  const [done, setDone] = reactExports.useState(null);
  const [sending, setSending] = reactExports.useState(false);
  const formRef = reactExports.useRef(null);
  const needsSlot = service && !["report"].includes(mode);
  const groups = reactExports.useMemo(() => SERVICES.reduce((g, s) => ({ ...g, [s.group]: [...g[s.group] || [], s] }), {}), []);
  function pickService(s) {
    setService(s);
    setMode(s.modes[0]);
    setError("");
    setStep(1);
  }
  function next() {
    setError("");
    if (step === 1 && needsSlot && (!date || !slot)) return setError(t("Please choose a date and a slot.", "कृपया तारीख और स्लॉट चुनें।"));
    if (step === 2) {
      const el = formRef.current.elements;
      if (!el.namedItem("name").value.trim() || !el.namedItem("phone").value.trim()) return setError(t("Name and phone/WhatsApp are required.", "नाम और फ़ोन/WhatsApp ज़रूरी है।"));
      if (!el.namedItem("consent").checked) return setError(t("Please tick the consent checkbox.", "कृपया सहमति वाला बॉक्स टिक करें।"));
      if (service.kind === "kp") {
        const n = Number(el.namedItem("kpNumber").value);
        if (!Number.isInteger(n) || n < 1 || n > 249) return setError(t("Please choose a KP number between 1 and 249.", "केपी नंबर 1 से 249 के बीच चुनें।"));
      }
    }
    setStep((x) => x + 1);
  }
  async function submit() {
    setSending(true);
    setError("");
    const fd = new FormData(formRef.current);
    fd.set("service", service.value);
    fd.set("mode", mode);
    fd.set("currency", currency);
    fd.set("timezone", userTz);
    if (needsSlot) fd.set("preferredSlot", `${date} ${slot} IST (${localTime(date, slot)} ${userTz})`);
    try {
      const r = await createBooking(fd);
      setDone(r);
    } catch (e) {
      setError(e.message);
    } finally {
      setSending(false);
    }
  }
  const priceText = service ? `${price(service.priceINR, service.priceUSD)}${service.perSqft && (currency === "USD" ? service.priceUSD : service.priceINR) != null ? " / sq.ft" : ""}${service.inrOnly && service.priceINR != null ? t(" + travel", " + यात्रा") : ""}` : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PageShell, { title: L("Book Consultation", "परामर्श बुक करें"), description: L("Book a Vedic, KP, Nadi or Vastu consultation — choose a service, pick a slot in your time zone, add your details and pay.", "वैदिक, केपी, नाड़ी या वास्तु परामर्श बुक करें — सेवा चुनें, अपने टाइम ज़ोन में स्लॉट, जानकारी और भुगतान।"), cta: { to: "/book", label: L("Book Consultation", "परामर्श बुक करें") }, mobileCta: { to: "/contact", label: L("Questions? Contact us", "प्रश्न है? संपर्क करें") }, seed: 101, children: /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "32px" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L("Book Consultation", "परामर्श बुक करें") }] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
      t("Book a", "परामर्श"),
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("Consultation", "बुक करें") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "row", style: { "--gap": "8px", listStyle: "none", padding: 0, margin: 0 }, "aria-label": t("Booking steps", "बुकिंग के चरण"), children: STEPS.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { "aria-current": i === step ? "step" : void 0, style: { flex: "1 1 140px", display: "flex", flexDirection: "column", gap: 10 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { height: 2, background: i <= step ? "var(--gold)" : "var(--line-2)", transition: "background .4s" } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontSize: 13, color: i === step ? "var(--gold-2)" : "var(--muted)" }, children: [
        String(i + 1).padStart(2, "0"),
        " · ",
        t(s)
      ] })
    ] }, s.en)) }),
    done ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card featured fade-in", style: { padding: "var(--sp-box)", maxWidth: 760 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "eyebrow", children: [
        "— ",
        t("Booking received", "बुकिंग मिल गई")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
        t("Thank you!", "धन्यवाद!"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("em", { children: [
          t("Ref", "रेफ़"),
          " ",
          String(done.id).slice(-6).toUpperCase()
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "lead", children: [
        t(service.label),
        needsSlot ? ` · ${lt(date, slot)}` : "",
        ". ",
        t(`You will receive the payment link (${done.next === "paypal" ? "PayPal" : "Razorpay"}) and the Zoom/Meet link by email and WhatsApp.`, `भुगतान लिंक (${done.next === "paypal" ? "PayPal" : "Razorpay"}) और Zoom/Meet लिंक आपको ईमेल और WhatsApp पर मिलेगा।`)
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "12px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "btn", children: t("Go to Home", "होम पर जाएँ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/yantra-shop", className: "btn-ghost", children: t("Yantra Shop", "यंत्र शॉप") })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "40px", alignItems: "flex-start" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { flex: "2 1 560px", minWidth: 0, "--gap": "28px" }, children: [
        step === 0 && Object.entries(groups).map(([g, list]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack fade-in", style: { "--gap": "14px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow", children: [
            "— ",
            t(GROUP_LABEL[g] || g)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid", style: { "--min": "240px", "--gap": "14px" }, children: list.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "card", onClick: () => pickService(s), style: { padding: 24, textAlign: "left", cursor: "pointer", gap: 10, borderColor: (service == null ? void 0 : service.value) === s.value ? "var(--gold)" : void 0 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 24 }, children: t(s.label) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", style: { fontSize: 13 }, children: t(s.duration) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 14, color: "var(--text-2)" }, children: t(s.forWhom) })
          ] }, s.value)) })
        ] }, g)),
        step === 1 && service && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack fade-in", style: { "--gap": "26px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "12px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", style: { fontSize: 13 }, children: t("How would you like to meet?", "कैसे मिलना है") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "row", style: { "--gap": "10px" }, children: service.modes.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: `chip${mode === m ? " on" : ""}`, style: { minHeight: 44 }, "aria-pressed": mode === m, onClick: () => setMode(m), children: t(MODE_LABEL[m]) }, m)) })
          ] }),
          needsSlot ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", style: { maxWidth: 280 }, children: [
              t("Date", "तारीख"),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", className: "input", min: today(), value: date, onChange: (e) => {
                setDate(e.target.value);
                setSlot("");
              } })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "12px" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "muted", style: { fontSize: 13 }, children: [
                t("Slot — shown in your time zone", "स्लॉट — आपके टाइम ज़ोन में"),
                " (",
                userTz,
                ")"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid", style: { "--min": "170px", "--gap": "10px" }, children: SLOTS_IST.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", disabled: !date, "aria-pressed": slot === h, onClick: () => setSlot(h), className: `chip${slot === h ? " on" : ""}`, style: { minHeight: 56, justifyContent: "center", flexDirection: "column", opacity: date ? 1 : 0.5, cursor: date ? "pointer" : "not-allowed" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: date ? lt(date, h) : h }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontSize: 11, opacity: 0.7 }, children: [
                  h,
                  " IST"
                ] })
              ] }, h)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "small", children: t("A live calendar (Cal.com) will be connected in the next phase — for now your chosen slot is sent as a request and confirmed on WhatsApp.", "लाइव कैलेंडर (Cal.com) अगले चरण में जुड़ेगा — अभी चुना हुआ स्लॉट अनुरोध के रूप में जाता है, पुष्टि WhatsApp पर।") })
            ] })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", children: t("No slot is needed for an online report — the report is prepared once we receive your floor plan, followed by a follow-up call.", "ऑनलाइन रिपोर्ट के लिए स्लॉट की ज़रूरत नहीं — फ्लोर प्लान मिलने के बाद रिपोर्ट बनती है, फिर फॉलो-अप कॉल।") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { ref: formRef, className: "form", onSubmit: (e) => e.preventDefault(), style: { display: step === 2 ? "flex" : "none" }, noValidate: true, children: [
          service && /* @__PURE__ */ jsxRuntimeExports.jsx(DetailFields, { kind: service.kind }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "consent", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", name: "consent", value: "true" }),
            t("I consent to sharing my details for this consultation", "मैं अपनी जानकारी परामर्श के लिए देने की अनुमति देता/देती हूँ"),
            " (",
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/privacy-policy", children: t("Privacy Policy", "गोपनीयता नीति") }),
            ")."
          ] })
        ] }),
        step === 3 && service && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack fade-in", style: { "--gap": "18px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h3", style: { fontSize: 32 }, children: t("Review and pay", "समीक्षा और भुगतान") }),
          [[t("Service", "सेवा"), t(service.label)], [t("Format", "माध्यम"), t(MODE_LABEL[mode])], ...needsSlot ? [[t("Slot", "स्लॉट"), `${lt(date, slot)} (${slot} IST)`]] : [], [t("Name", "नाम"), fv(formRef, "name")], [t("Phone", "फ़ोन"), fv(formRef, "phone")], [t("Fee", "फ़ीस"), priceText]].map(([k, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 20, padding: "14px 0", borderBottom: "1px solid var(--line)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", style: { flex: "0 0 120px" }, children: k }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: v })
          ] }, k)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "small", children: [
            currency === "USD" ? t("International: PayPal (USD)", "विदेश: PayPal (USD)") : t("India: Razorpay (UPI, card, netbanking)", "भारत: Razorpay (UPI, कार्ड, नेटबैंकिंग)"),
            " · ",
            t("Automatic confirmation by email and WhatsApp, with the Zoom/Meet link.", "Zoom/Meet लिंक के साथ ईमेल और WhatsApp पर अपने-आप पुष्टि।")
          ] })
        ] }),
        error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "form-msg err", role: "alert", children: error }),
        step > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "12px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "btn-ghost", onClick: () => {
            setError("");
            setStep((x) => x - 1);
          }, children: [
            "← ",
            t("Back", "पीछे")
          ] }),
          step < 3 ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", onClick: next, children: t("Continue", "आगे बढ़ें") }) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn", onClick: submit, disabled: sending, children: sending ? t("Sending…", "भेज रहे हैं…") : t(`Pay with ${currency === "USD" ? "PayPal" : "Razorpay"}`, `${currency === "USD" ? "PayPal" : "Razorpay"} से भुगतान करें`) })
        ] })
      ] }),
      service && /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "card featured", style: { flex: "1 1 300px", padding: 32, position: "sticky", top: 120 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", style: { letterSpacing: ".25em", fontSize: 12 }, children: t(GROUP_LABEL[service.group] || service.group) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "h3", children: t(service.label) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-price", style: { fontSize: 34 }, children: priceText }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-list", style: { fontSize: 14 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tick", children: t(service.duration) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tick", children: t(service.gets) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tick", children: [
            t("For:", "किसके लिए:"),
            " ",
            t(service.forWhom)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: service.page, className: "link-arrow", style: { fontSize: 14 }, children: [
          t("Full service details", "सेवा की पूरी जानकारी"),
          " →"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "link-arrow", style: { background: "none", border: 0, padding: 0, textAlign: "left", color: "var(--gold)", cursor: "pointer", fontSize: 14 }, onClick: () => setStep(0), children: t("Change service", "सेवा बदलें") })
      ] })
    ] })
  ] }) }) });
}
function Input({ name, label, type = "text", ...rest }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
    label,
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name, type, className: "input", ...rest })
  ] });
}
function DetailFields({ kind }) {
  const t = useT();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "220px", "--gap": "18px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { name: "name", label: t("Full name", "पूरा नाम"), required: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { name: "phone", label: t("Phone / WhatsApp", "फ़ोन / WhatsApp"), type: "tel", required: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { name: "email", label: t("Email", "ईमेल"), type: "email" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { name: "country", label: t("Country", "देश") }),
      kind === "vedic" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { name: "dob", label: t("Date of birth", "जन्म तिथि"), type: "date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { name: "tob", label: t("Time of birth", "जन्म समय"), type: "time" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { name: "pob", label: t("Place of birth", "जन्म स्थान") })
      ] }),
      kind === "milan" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { name: "dob", label: t("Groom’s date of birth", "लड़के की जन्म तिथि"), type: "date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { name: "tob", label: t("Groom’s time of birth", "लड़के का जन्म समय"), type: "time" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { name: "pob", label: t("Groom’s place of birth", "लड़के का जन्म स्थान") })
      ] }),
      kind === "kp" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { name: "kpNumber", label: t("Your number (1–249)", "आपका नंबर (1–249)"), type: "number", min: "1", max: "249" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { name: "city", label: t("Which city are you in right now?", "अभी आप किस शहर में हैं") })
      ] }),
      kind === "nadi" && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
        t("Gender", "लिंग"),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { name: "gender", className: "input", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "purush", children: t("Male", "पुरुष") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "mahila", children: t("Female", "महिला") })
        ] })
      ] }),
      kind === "vastu" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
          t("Property type", "प्रॉपर्टी का प्रकार"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("select", { name: "propertyType", className: "input", children: [["Home", "घर"], ["Flat / Apartment", "फ्लैट / अपार्टमेंट"], ["Plot", "प्लॉट"], ["Office", "ऑफिस"], ["Shop", "दुकान"], ["Factory", "फैक्ट्री"]].map(([en, hi]) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: en, children: t(en, hi) }, en)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { name: "areaSqft", label: t("Area (sq.ft)", "क्षेत्रफल (वर्ग फ़ुट)"), type: "number", min: "1" })
      ] })
    ] }),
    kind === "milan" && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
      t("Bride’s date, time and place of birth", "लड़की की जन्म तिथि, समय, स्थान"),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { name: "membersText", className: "input", rows: "2" })
    ] }),
    kind === "nadi" && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
      t("Thumb impression photo", "अंगूठे के निशान की फोटो"),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "drop", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ThumbIcon, {}),
        t("Men: right thumb · Women: left thumb", "पुरुष: दायाँ अंगूठा · महिला: बायाँ"),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", name: "thumbImpression", accept: "image/*" })
      ] })
    ] }),
    kind === "vastu" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
        t("Floor plan (PDF / photo — please mark North)", "फ्लोर प्लान (PDF / फोटो, उत्तर दिशा मार्क करें)"),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "drop", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UploadIcon, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", name: "floorPlan", accept: "image/*,application/pdf" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
        t("Date, time and place of birth of family members (up to 5)", "घर वालों की जन्म तिथि, समय, स्थान (5 तक)"),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { name: "membersText", className: "input", rows: "3" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
        t("Main concern", "मुख्य समस्या"),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { name: "mainProblem", className: "input", rows: "3" })
      ] })
    ] }),
    kind !== "vastu" && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
      kind === "kp" ? t("Your one question", "आपका एक प्रश्न") : t("Your question", "आपका प्रश्न"),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { name: "question", className: "input", rows: "3" })
    ] })
  ] });
}
export {
  Book as default
};
