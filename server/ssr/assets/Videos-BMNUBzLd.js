import { b as useT, r as reactExports, j as jsxRuntimeExports, S as SITE } from "../entry-server.js";
import { P as PlayIcon, L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell } from "./Layout-DEtBv-8T.js";
import { B as Breadcrumb } from "./ui-CRQ2bBGu.js";
import { y as ytEmbed, a as ytThumb, Y as YT_VIDEOS } from "./videos-DbiRR2hv.js";
import "stream";
import "util";
const L = (en, hi) => ({ en, hi });
const KIND = {
  "Pandit ji": L("Pandit ji", "पंडित जी"),
  Client: L("Client testimonial", "क्लाइंट का अनुभव"),
  Yantra: L("Yantra", "यंत्र"),
  Vastu: L("Vastu", "वास्तु")
};
const YT = L("YouTube", "YouTube");
const VIDEOS = YT_VIDEOS.map((v, id) => ({ id, src: "", sub: YT, len: "", kind: KIND[v.cat], ...v }));
const TABS = [["all", L("All", "सभी")], ["Client", L("Client testimonials", "क्लाइंट के अनुभव")], ["Pandit ji", L("Pandit ji’s videos", "पंडित जी के वीडियो")], ["Yantra", L("Yantra videos", "यंत्र वीडियो")], ["Vastu", L("Vastu", "वास्तु")]].filter(([k]) => k === "all" || VIDEOS.some((v) => v.cat === k));
function Videos() {
  const t = useT();
  const [tab, setTab] = reactExports.useState("all");
  const [feat, setFeat] = reactExports.useState(0);
  const f = VIDEOS[feat];
  const list = VIDEOS.filter((v) => tab === "all" || v.cat === tab);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageShell, { title: { en: "Astrology & Vastu Videos", hi: "ज्योतिष और वास्तु वीडियो" }, description: { en: "Client testimonials and videos by Pt. Rajneesh Sharma on Nadi, Vedic, KP, Vastu and yantra installation.", hi: "क्लाइंट के अनुभव और पं. रजनीश शर्मा के नाड़ी, वैदिक, केपी, वास्तु और यंत्र स्थापना पर वीडियो।" }, seed: 71, revealKey: tab, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", style: { paddingBottom: 72 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap-wide stack", style: { "--gap": "32px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: { en: "Videos", hi: "वीडियो" } }] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row between rise", style: { "--gap": "24px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1", children: [
          t("Astrology & Vastu", "ज्योतिष और वास्तु"),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("Videos", "वीडियो") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 560 }, children: t("Short talks by Pt. Rajneesh Sharma on what the planets are doing now and what it means for you — Jupiter and Saturn transits, Shani Sade Sati, relationships and marriage — along with Nadi readings, Vastu tips and how to install a yantra. New videos come to the YouTube channel first.", "पं. रजनीश शर्मा के छोटे वीडियो — ग्रह अभी क्या कर रहे हैं और आपके लिए इसका क्या अर्थ है: गुरु और शनि का गोचर, शनि की साढ़ेसाती, रिश्ते और विवाह — साथ में नाड़ी रीडिंग, वास्तु टिप्स और यंत्र स्थापना। नए वीडियो सबसे पहले YouTube चैनल पर आते हैं।") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { position: "relative", aspectRatio: "16 / 9", border: "1px solid var(--line-2)", borderRadius: 4, background: "var(--bg-2)", overflow: "hidden" }, children: f.youtubeId ? /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { title: t(f.title), src: ytEmbed(f.youtubeId), loading: "lazy", allowFullScreen: true, style: { position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 } }) : f.src ? /* @__PURE__ */ jsxRuntimeExports.jsx("video", { src: f.src, controls: true, playsInline: true, style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" } }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 1600 900", preserveAspectRatio: "xMidYMid slice", style: { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.2 }, fill: "none", stroke: "#D9B26F", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { className: "spin", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "800", cy: "450", r: "420" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "800", cy: "450", r: "360", strokeDasharray: "3 12" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "800,90 1112,630 488,630" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "800,810 488,270 1112,270" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fade-in", style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18, padding: 24, textAlign: "center" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { position: "relative", width: 96, height: 96 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { position: "absolute", inset: 0, borderRadius: "50%", border: "1px solid var(--gold)", animation: "ring 2.4s ease-out infinite" } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { position: "absolute", inset: 0, borderRadius: "50%", background: "var(--gold)", display: "flex", alignItems: "center", justifyContent: "center" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(PlayIcon, { size: 30, color: "#06070D" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", style: { letterSpacing: ".3em" }, children: t(f.kind) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: "clamp(26px,3vw,40px)" }, children: t(f.title) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", style: { fontSize: 14 }, children: t(f.sub) })
        ] }, feat)
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-tight", style: { paddingBottom: "var(--sp-section)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap-wide stack", style: { "--gap": "28px" }, children: [
      TABS.length > 2 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "row", style: { "--gap": "10px" }, role: "group", "aria-label": t("Video category", "वीडियो श्रेणी"), children: TABS.map(([k, l]) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "aria-pressed": tab === k, className: `chip${tab === k ? " on" : ""}`, style: { minHeight: 44 }, onClick: () => setTab(k), children: t(l) }, k)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid-fill", style: { "--min": "280px" }, children: list.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "ycard reveal", onClick: () => {
        setFeat(v.id);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, style: { padding: 0, textAlign: "left", cursor: "pointer", borderColor: v.id === feat ? "var(--gold)" : void 0 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { position: "relative", display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "16 / 9", background: "var(--bg-3)", borderBottom: "1px solid var(--line)", overflow: "hidden" }, children: [
          v.youtubeId && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: ytThumb(v.youtubeId), alt: "", loading: "lazy", style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "play", style: { position: "relative", width: 52, height: 52 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(PlayIcon, { size: 16 }) }),
          v.len && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { position: "absolute", right: 12, bottom: 10, padding: "3px 8px", borderRadius: 4, background: "rgba(6,7,13,.85)", fontSize: 11, color: "var(--text-2)" }, children: v.len })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "stack", style: { "--gap": "6px", padding: "16px 18px 20px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", style: { letterSpacing: ".25em" }, children: t(v.kind) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 22, color: "var(--text)", lineHeight: 1.2 }, children: t(v.title) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", style: { fontSize: 13 }, children: t(v.sub) })
        ] })
      ] }, v.id)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-tight", style: { paddingBottom: 80 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row between center reveal", style: { border: "1px solid var(--line-2)", borderRadius: 4, padding: "clamp(36px,5vw,72px)", background: "var(--bg-2)", "--gap": "28px", alignItems: "center" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", style: { fontSize: "clamp(30px,3.6vw,48px)", maxWidth: 620 }, children: [
        t("Watch new videos first —", "नए वीडियो सबसे पहले देखें —"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("on YouTube", "YouTube पर") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: SITE.youtube, className: "btn", children: t("Subscribe on YouTube", "YouTube चैनल सब्सक्राइब करें") })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap row z", style: { "--gap": "10px 20px", fontSize: 14, color: "var(--muted)", paddingBottom: "var(--sp-section)", maxWidth: 860 }, children: [
      t("Related:", "संबंधित:"),
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog/shani-sade-sati-meaning-remedies", children: t("Shani Sade Sati — meaning and remedies", "शनि साढ़ेसाती — अर्थ और उपाय") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vedic-astrology", children: t("Vedic birth chart consultation", "वैदिक कुंडली परामर्श") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/nadi-astrology", children: t("Nadi palm leaf reading", "नाड़ी ताड़-पत्र रीडिंग") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/yantra-shop", children: t("Energized yantras", "प्राण-प्रतिष्ठित यंत्र") })
    ] })
  ] });
}
export {
  Videos as default
};
