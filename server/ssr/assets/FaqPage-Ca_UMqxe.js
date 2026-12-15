import { b as useT, r as reactExports, f as faqSchema, j as jsxRuntimeExports } from "../entry-server.js";
import { d as PlusIcon, L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell } from "./Layout-B4aE42um.js";
import { B as Breadcrumb } from "./ui-CRQ2bBGu.js";
import { F as FAQ_GROUPS } from "./faqs-BgTx_8dC.js";
import "stream";
import "util";
function FaqPage() {
  const t = useT();
  const schema = reactExports.useMemo(() => faqSchema(FAQ_GROUPS.flatMap((g) => g.items).map(([q, a]) => [t(q), t(a)])), [t]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PageShell, { title: { en: "FAQ — Nadi Reading, Astrology Consultation, Vastu & Yantra", hi: "प्रश्न-उत्तर — नाड़ी रीडिंग, ज्योतिष परामर्श, वास्तु और यंत्र" }, description: { en: "Answers to common questions: how a Nadi palm leaf reading works, online astrology consultation, birth time, Vastu without demolition, yantra shipping and payment.", hi: "आम सवालों के जवाब: नाड़ी ताड़-पत्र रीडिंग कैसे होती है, ऑनलाइन ज्योतिष परामर्श, जन्म समय, बिना तोड़-फोड़ वास्तु, यंत्र शिपिंग और भुगतान।" }, schema, seed: 131, children: /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { maxWidth: 900, "--gap": "36px" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: { en: "FAQ", hi: "प्रश्न-उत्तर" } }] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
      t("Frequently Asked", "अक्सर पूछे जाने वाले"),
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("Questions", "प्रश्न") })
    ] }),
    FAQ_GROUPS.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack reveal", style: { "--gap": "6px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow", children: [
        "— ",
        t(g.title)
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "faq", children: g.items.map(([q, a]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { children: [
          t(q),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PlusIcon, {})
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t(a) })
      ] }, q.en)) })
    ] }, g.title.en)),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row reveal", style: { "--gap": "12px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "btn", children: t("Ask your question", "अपना प्रश्न पूछें") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book", className: "btn-ghost", children: t("Book Consultation", "परामर्श बुक करें") })
    ] })
  ] }) }) });
}
export {
  FaqPage as default
};
