import { b as useT, j as jsxRuntimeExports } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell } from "./Layout-D0AJ_jQV.js";
import "stream";
import "util";
function NotFound() {
  const t = useT();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PageShell, { title: { en: "Page not found", hi: "पेज नहीं मिला" }, seed: 97, children: /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", style: { padding: "140px 0" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "24px", alignItems: "flex-start" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "eyebrow-lg", children: "— 404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1", children: [
      t("This page", "यह पेज"),
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("was not found.", "नहीं मिला।") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", children: t("The link may be out of date. Please go back to the home page and try again.", "लिंक पुराना हो सकता है। होम पेज पर जाकर दोबारा देखें।") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "btn", children: t("Go to Home", "होम पर जाएँ") })
  ] }) }) });
}
export {
  NotFound as default
};
