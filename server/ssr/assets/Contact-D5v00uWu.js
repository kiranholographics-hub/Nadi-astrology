import { b as useT, r as reactExports, j as jsxRuntimeExports, S as SITE, s as show, w as waLink } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, e as createLead } from "./Layout-D0AJ_jQV.js";
import { B as Breadcrumb } from "./ui-CRQ2bBGu.js";
import "stream";
import "util";
const L = (en, hi) => ({ en, hi });
function Contact() {
  const t = useT();
  const [state, setState] = reactExports.useState({ status: "idle", msg: "" });
  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form));
    if (!f.consent) return setState({ status: "err", msg: t("Please tick the consent checkbox.", "कृपया सहमति वाला बॉक्स टिक करें।") });
    setState({ status: "loading", msg: "" });
    try {
      await createLead({ ...f, consent: true });
      setState({ status: "ok", msg: t("Thank you — your message has been received. We will get back to you on WhatsApp or email shortly.", "धन्यवाद — आपका संदेश मिल गया है। हम जल्द ही WhatsApp या ईमेल पर संपर्क करेंगे।") });
      form.reset();
    } catch (err) {
      setState({ status: "err", msg: err.message });
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageShell, { title: { en: "Contact Astrologer in Jaipur — Office, WhatsApp & Email", hi: "जयपुर में ज्योतिषी से संपर्क — ऑफिस, WhatsApp और ईमेल" }, description: { en: "Contact Pt. Rajneesh Sharma, astrologer and Vastu consultant in Jaipur: office address, map, WhatsApp, email and timings. Online consultations worldwide.", hi: "जयपुर के ज्योतिषी और वास्तु सलाहकार पं. रजनीश शर्मा से संपर्क: ऑफिस पता, मैप, WhatsApp, ईमेल और समय। दुनिया भर में ऑनलाइन परामर्श।" }, seed: 127, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "36px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: { en: "Contact", hi: "संपर्क" } }] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
        t("Contact", "पं. रजनीश शर्मा"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("Pt. Rajneesh Sharma", "से संपर्क") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead rise", style: { maxWidth: 760 }, children: t("Vedic, KP & Nadi astrologer and Vastu consultant in Jaipur. Visit the office near Shyam Nagar metro station, or consult from anywhere by video call — in English or Hindi.", "जयपुर के वैदिक, केपी और नाड़ी ज्योतिषी तथा वास्तु सलाहकार। श्याम नगर मेट्रो स्टेशन के पास ऑफिस आएँ, या कहीं से भी वीडियो कॉल पर परामर्श लें — हिंदी या अंग्रेज़ी में।") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "48px", alignItems: "flex-start" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { flex: "1 1 360px", "--gap": "22px" }, children: [
          [
            [t("Jaipur office", "जयपुर ऑफिस"), SITE.address],
            [t("Timings", "समय"), show(SITE.timings, t("[Timings]", "[समय]"))],
            ["WhatsApp", show(`+${SITE.whatsappNumber}`, "[NUMBER]")],
            [t("Email", "ईमेल"), show(SITE.email, "[EMAIL]")]
          ].map(([k, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "6px", paddingBottom: 18, borderBottom: "1px solid var(--line)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", style: { letterSpacing: ".25em" }, children: k }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 17, lineHeight: 1.6 }, children: v })
          ] }, k)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "12px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: waLink(t("Hello Pandit ji", "नमस्ते पंडित जी")), className: "btn", children: t("Message on WhatsApp", "WhatsApp करें") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: SITE.mapsLink, className: "btn-ghost", children: t("Directions", "रास्ता देखें") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book", className: "btn-ghost", children: t("Book Consultation", "परामर्श बुक करें") }),
            SITE.googleReviewUrl
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { title: t("Office map", "ऑफिस का नक्शा"), src: SITE.mapEmbedUrl, loading: "lazy", style: { width: "100%", aspectRatio: "16/10", border: 0, borderRadius: 4 } })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "form", onSubmit, style: { flex: "1.2 1 420px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h3", style: { fontSize: 34 }, children: t("Send a message", "संदेश भेजें") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "200px", "--gap": "16px" }, children: [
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
              t("Country", "देश"),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name: "country", className: "input" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
            t("Subject", "विषय"),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { name: "type", className: "input", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "contact", children: t("About a consultation", "परामर्श के बारे में") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "yantra-salaah", children: t("Which yantra is right for me? (free 10-min advice)", "कौन-सा यंत्र सही है? (10 मिनट मुफ़्त सलाह)") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "office-visit", children: t("Office visit", "ऑफिस विज़िट") })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
            t("Message", "संदेश"),
            /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { name: "message", className: "input", rows: "5" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "consent", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", name: "consent", value: "true" }),
            t("I consent to sharing my details so that I can be contacted", "मैं संपर्क के लिए अपनी जानकारी देने की अनुमति देता/देती हूँ"),
            " (",
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/privacy-policy", children: t("Privacy Policy", "गोपनीयता नीति") }),
            ")."
          ] }),
          state.msg && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `form-msg ${state.status === "ok" ? "ok" : "err"}`, role: "status", children: state.msg }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn", style: { alignSelf: "flex-start" }, disabled: state.status === "loading", children: state.status === "loading" ? t("Sending…", "भेज रहे हैं…") : t("Send", "भेजें") })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "32px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2 reveal", children: [
        t("How to reach", "ऑफिस"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("the office", "कैसे पहुँचें") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid reveal", style: { "--min": "240px", "--gap": "16px" }, children: [
        [L("By metro", "मेट्रो से"), L("Get off at Shyam Nagar station on the Jaipur Metro Pink Line. The office is opposite pillar no. 118 on New Sanganer Road.", "जयपुर मेट्रो पिंक लाइन के श्याम नगर स्टेशन पर उतरें। ऑफिस न्यू सांगानेर रोड पर पिलर नंबर 118 के सामने है।")],
        [L("By road", "सड़क से"), L("On New Sanganer Road in Sodala, between Sodala and Shyam Nagar — use the Directions button for Google Maps.", "सोडाला में न्यू सांगानेर रोड पर, सोडाला और श्याम नगर के बीच — Google Maps के लिए “रास्ता देखें” बटन दबाएँ।")],
        [L("From outside Jaipur", "जयपुर के बाहर से"), L("Jaipur Junction railway station and Jaipur Airport are both a short drive away. Book your slot before you travel.", "जयपुर जंक्शन रेलवे स्टेशन और जयपुर एयरपोर्ट दोनों थोड़ी दूरी पर हैं। यात्रा से पहले अपना स्लॉट बुक करें।")],
        [L("Online", "ऑनलाइन"), L("Every service is also available on Zoom or WhatsApp video, with slots in your own time zone.", "हर सेवा Zoom या WhatsApp वीडियो पर भी उपलब्ध है, स्लॉट आपके टाइम ज़ोन में।")]
      ].map(([h, d]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: 24, gap: 8 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "serif", style: { fontSize: 22, margin: 0, fontWeight: 500 }, children: t(h) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", children: t(d) })
      ] }, h.en)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 80 } })
  ] });
}
export {
  Contact as default
};
