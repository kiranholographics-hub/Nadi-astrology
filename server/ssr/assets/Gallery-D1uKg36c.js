import { b as useT, r as reactExports, j as jsxRuntimeExports } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell } from "./Layout-D0AJ_jQV.js";
import { B as Breadcrumb } from "./ui-CRQ2bBGu.js";
import { P as PhotoRows } from "./PhotoRows-CxbD5Ovo.js";
import { G as GALLERY, i as imgUrl } from "./gallery-DOiyTTq_.js";
import "stream";
import "util";
function Gallery() {
  const t = useT();
  const schema = reactExports.useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Pt. Rajneesh Sharma — Photo Gallery",
    image: GALLERY.slice(0, 30).map((g) => ({ "@type": "ImageObject", contentUrl: imgUrl(g), caption: t(g.alt, g.altHi) }))
  }), [t]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    PageShell,
    {
      title: { en: "Photo Gallery — Consultations, Nadi Leaves, Vastu, Pooja", hi: "फोटो गैलरी — परामर्श, नाड़ी पट्टे, वास्तु, पूजा" },
      description: { en: "Photos of Pt. Rajneesh Sharma’s work: consultations at the Jaipur office, clients from abroad, Nadi palm leaves, Vastu site visits, pooja-havan and pilgrimages.", hi: "पं. रजनीश शर्मा के काम की तस्वीरें: जयपुर ऑफिस में परामर्श, विदेशी क्लाइंट, नाड़ी ताड़-पत्र, वास्तु साइट विज़िट, पूजा-हवन और तीर्थ यात्रा।" },
      schema,
      seed: 151,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap-wide stack", style: { "--gap": "30px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: { en: "Gallery", hi: "गैलरी" } }] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row between rise", style: { "--gap": "24px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1", children: [
            t("Photo", "फोटो"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("Gallery", "गैलरी") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 480 }, children: t("12 years of work — consultations at the Jaipur office, clients from around the world, Nadi leaves, Vastu site visits, pooja and pilgrimages.", "12 साल का काम — जयपुर ऑफिस में परामर्श, दुनिया भर के क्लाइंट, नाड़ी पट्टे, वास्तु साइट विज़िट, पूजा और तीर्थ यात्रा।") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(PhotoRows, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row center", style: { "--gap": "12px", justifyContent: "center", paddingTop: 20 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book", className: "btn", children: t("Book Consultation", "परामर्श बुक करें") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/about", className: "btn-ghost", children: t("About Pandit ji", "पंडित जी के बारे में") })
        ] })
      ] }) })
    }
  );
}
export {
  Gallery as default
};
