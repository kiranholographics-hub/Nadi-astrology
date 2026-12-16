import { b as useT, u as useApp, d as useParams, r as reactExports, j as jsxRuntimeExports } from "../entry-server.js";
import { u as useSearchParams, c as useNavigate, L as Link } from "./Icons-DGrjQuJw.js";
import NotFound from "./NotFound-CYjfMvZZ.js";
import { P as PageShell, D as DISCLAIMER } from "./Layout-DEtBv-8T.js";
import { B as Breadcrumb, F as Faq } from "./ui-CRQ2bBGu.js";
import { C as CITIES, t as todayIST, p as parseIso, s as sameDate, n as nowMinutesIST, d as dayTimings, y as yearFacts, a as addDays, f as fmt, b as fmtDate, i as isoDate, W as WEEKDAYS, c as fmtLen, e as cityPath, g as CHOGHADIYA_INFO, M as MONTH_NAMES } from "./panchang-BfKxhOL3.js";
import "stream";
import "util";
const L = (en, hi) => ({ en, hi });
const CLASSIC = [
  [L("Sunday", "रविवार"), "4:30 – 6:00 PM"],
  [L("Monday", "सोमवार"), "7:30 – 9:00 AM"],
  [L("Tuesday", "मंगलवार"), "3:00 – 4:30 PM"],
  [L("Wednesday", "बुधवार"), "12:00 – 1:30 PM"],
  [L("Thursday", "गुरुवार"), "1:30 – 3:00 PM"],
  [L("Friday", "शुक्रवार"), "10:30 AM – 12:00 PM"],
  [L("Saturday", "शनिवार"), "9:00 – 10:30 AM"]
];
function RahuKaal() {
  const t = useT();
  const { lang } = useApp();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const { city: cityParam } = useParams();
  const found = CITIES.find((c) => c.id === (cityParam || params.get("city")));
  const missing = Boolean(cityParam) && (!found || found.id === "jaipur");
  const city = found || CITIES[0];
  const isJaipur = city.id === "jaipur";
  const today = todayIST();
  const date = parseIso(params.get("date")) || today;
  const isToday = sameDate(date, today);
  const cityName = t(city.name, city.nameHi);
  const [now, setNow] = reactExports.useState(() => nowMinutesIST());
  reactExports.useEffect(() => {
    const id = setInterval(() => setNow(nowMinutesIST()), 6e4);
    return () => clearInterval(id);
  }, []);
  const day = reactExports.useMemo(() => dayTimings(date, city), [date.y, date.m, date.d, city.id]);
  const year = reactExports.useMemo(() => yearFacts(today.y, city), [today.y, city.id]);
  const others = reactExports.useMemo(() => CITIES.filter((c) => c.id !== city.id).map((c) => ({ c, d: dayTimings(today, c) })), [today.y, today.m, today.d, city.id]);
  const jaipurToday = reactExports.useMemo(() => dayTimings(today, CITIES[0]), [today.y, today.m, today.d]);
  const week = reactExports.useMemo(() => Array.from({ length: 7 }, (_, i) => dayTimings(addDays(today, i), city)), [today.y, today.m, today.d, city.id]);
  const set = (next) => {
    const c = next.city ?? city.id;
    const d = next.date ?? date;
    const q = sameDate(d, today) ? "" : `?date=${isoDate(d)}`;
    if (c !== city.id || params.get("city")) navigate(cityPath(c) + q);
    else setParams(q ? { date: isoDate(d) } : {}, { replace: true });
  };
  const range = (p) => `${fmt(p.start, lang)} – ${fmt(p.end, lang)}`;
  const isNow = (p) => isToday && now >= p.start && now < p.end;
  const isNowNight = (p) => isToday && now + 1440 >= p.start && now + 1440 < p.end || isToday && now >= p.start && now < p.end;
  let status = null;
  if (isToday) {
    if (now < day.rahu.start) status = t(`Rahu Kaal starts at ${fmt(day.rahu.start, "en")} today`, `आज राहु काल ${fmt(day.rahu.start, "hi")} से शुरू होगा`);
    else if (now < day.rahu.end) status = t(`Rahu Kaal is on now — until ${fmt(day.rahu.end, "en")}`, `अभी राहु काल चल रहा है — ${fmt(day.rahu.end, "hi")} तक`);
    else status = t("Rahu Kaal is over for today", "आज का राहु काल समाप्त हो चुका है");
  }
  const choghadiyaTable = (rows, night) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "slots", style: { width: "100%", borderCollapse: "collapse", fontSize: 15 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { padding: "10px 12px" }, children: t("Time", "समय") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { padding: "10px 12px" }, children: t("Choghadiya", "चौघड़िया") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { padding: "10px 12px" }, children: t("Good for", "किसके लिए") })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map((r) => {
      const info = CHOGHADIYA_INFO[r.name];
      const on = night ? isNowNight(r) : isNow(r);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)", background: on ? "var(--bg-hover)" : void 0 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { style: { padding: "10px 12px", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }, children: [
          range(r),
          on && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chip", style: { marginLeft: 8, padding: "2px 8px", fontSize: 11 }, children: t("Now", "अभी") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { style: { padding: "10px 12px", whiteSpace: "nowrap" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { display: "inline-block", width: 8, height: 8, borderRadius: 999, marginRight: 8, background: info.good ? "#6FC08F" : "#E07B6A" }, "aria-hidden": "true" }),
          t(info),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "muted", style: { fontSize: 12 }, children: [
            "· ",
            info.good ? t("good", "शुभ") : t("avoid", "टालें")
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", style: { padding: "10px 12px" }, children: t(info.use) })
      ] }, r.start);
    }) })
  ] }) });
  const card = (label, value, sub, strong) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: 22, gap: 6, borderColor: strong ? "var(--gold)" : void 0 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", style: { letterSpacing: ".2em", fontSize: 12 }, children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: strong ? 32 : 26, color: strong ? "var(--gold-2)" : void 0, fontVariantNumeric: "tabular-nums" }, children: value }),
    sub && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", style: { fontSize: 13 }, children: sub })
  ] });
  if (missing) return /* @__PURE__ */ jsxRuntimeExports.jsx(NotFound, {});
  const fmtD = (x) => `${x.date.d} ${MONTH_NAMES[lang][x.date.m - 1]}`;
  const diff = Math.round(day.sunrise - jaipurToday.sunrise);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageShell,
    {
      title: isJaipur ? L("Rahu Kaal Today Jaipur: Rahu Kaal & Choghadiya Timings", "आज का राहु काल जयपुर — राहु काल और चौघड़िया समय") : L(`Rahu Kaal Today ${city.name}: Rahu Kaal & Choghadiya Timings`, `आज का राहु काल ${city.nameHi} — राहु काल और चौघड़िया समय`),
      description: isJaipur ? L("Rahu Kaal today in Jaipur with Yamaganda, Gulika Kaal, sunrise, sunset and the day and night Choghadiya — also for Delhi, Mumbai and other cities. Updated daily.", "जयपुर में आज का राहु काल, यमगंड, गुलिक काल, सूर्योदय, सूर्यास्त और दिन-रात का चौघड़िया — दिल्ली, मुंबई और दूसरे शहरों के लिए भी। रोज़ अपडेट।") : L(`Rahu Kaal today in ${city.name} with Yamaganda, Gulika Kaal, sunrise, sunset, the day and night Choghadiya and a 7-day table — worked out for ${city.name}'s own sunrise. Updated daily.`, `${city.nameHi} में आज का राहु काल, यमगंड, गुलिक काल, सूर्योदय, सूर्यास्त, दिन-रात का चौघड़िया और 7 दिन की तालिका — ${city.nameHi} के अपने सूर्योदय से। रोज़ अपडेट।`),
      disclaimer: DISCLAIMER.jyotish,
      seed: 157,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "26px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: isJaipur ? [{ label: L("Rahu Kaal Today", "आज का राहु काल") }] : [{ label: L("Rahu Kaal Today", "आज का राहु काल"), to: "/rahu-kaal-jaipur" }, { label: L(city.name, city.nameHi) }] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
            t("Rahu Kaal Today in", "आज का राहु काल —"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: cityName })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 700 }, children: t(`Rahu Kaal, Yamaganda and Gulika Kaal for ${city.name}, worked out from the actual sunrise and sunset of the day, with the day and night Choghadiya.`, `${city.nameHi} के लिए राहु काल, यमगंड और गुलिक काल — उस दिन के असली सूर्योदय और सूर्यास्त से निकाले गए, साथ में दिन और रात का चौघड़िया।`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "6px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "serif", style: { fontSize: 24 }, children: [
              fmtDate(date, lang),
              isToday ? ` · ${t("today", "आज")}` : ""
            ] }),
            status && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--gold-2)", fontSize: 16 }, children: status })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "200px", "--gap": "14px" }, children: [
            card(t("Rahu Kaal", "राहु काल"), range(day.rahu), t("Avoid starting new work", "नया काम शुरू करने से बचें"), true),
            card(t("Yamaganda", "यमगंड"), range(day.yamaganda), t("Inauspicious", "अशुभ")),
            card(t("Gulika Kaal", "गुलिक काल"), range(day.gulika), t("Avoid new beginnings", "नई शुरुआत से बचें")),
            card(t("Sunrise · Sunset", "सूर्योदय · सूर्यास्त"), `${fmt(day.sunrise, lang)} · ${fmt(day.sunset, lang)}`, cityName)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "10px 14px", alignItems: "center" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", style: { flexDirection: "row", alignItems: "center", gap: 10 }, htmlFor: "rk-city", children: [
              t("City", "शहर"),
              /* @__PURE__ */ jsxRuntimeExports.jsx("select", { id: "rk-city", className: "input", style: { width: "auto", padding: "10px 14px" }, value: city.id, onChange: (e) => set({ city: e.target.value }), children: CITIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id, children: t(c.name, c.nameHi) }, c.id)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "8px", alignItems: "center" }, role: "group", "aria-label": t("Date", "तारीख"), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn-ghost btn-sm", onClick: () => set({ date: addDays(date, -1) }), "aria-label": t("Previous day", "पिछला दिन"), children: "‹" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "rk-date", type: "date", className: "input", style: { width: "auto", padding: "9px 12px" }, value: isoDate(date), onChange: (e) => {
                const d = parseIso(e.target.value);
                if (d) set({ date: d });
              }, "aria-label": t("Date", "तारीख") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn-ghost btn-sm", onClick: () => set({ date: addDays(date, 1) }), "aria-label": t("Next day", "अगला दिन"), children: "›" }),
              !isToday && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn-ghost btn-sm", onClick: () => set({ date: today }), children: t("Today", "आज") })
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "28px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Choghadiya", "चौघड़िया"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t(`for ${city.name}`, `— ${city.nameHi}`) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "10px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "serif", style: { fontSize: 24, margin: 0, fontWeight: 500 }, children: [
              t("Day Choghadiya", "दिन का चौघड़िया"),
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "muted", style: { fontSize: 15 }, children: [
                "(",
                fmt(day.sunrise, lang),
                " – ",
                fmt(day.sunset, lang),
                ")"
              ] })
            ] }),
            choghadiyaTable(day.dayChoghadiya, false)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "10px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "serif", style: { fontSize: 24, margin: 0, fontWeight: 500 }, children: [
              t("Night Choghadiya", "रात का चौघड़िया"),
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "muted", style: { fontSize: 15 }, children: [
                "(",
                fmt(day.sunset, lang),
                " – ",
                fmt(day.nextSunrise, lang),
                ")"
              ] })
            ] }),
            choghadiyaTable(day.nightChoghadiya, true)
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "24px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Rahu Kaal this week", "इस हफ़्ते का राहु काल"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t(`in ${city.name}`, `— ${city.nameHi}`) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: 15 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { padding: "10px 12px" }, children: t("Day", "दिन") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { padding: "10px 12px" }, children: t("Rahu Kaal", "राहु काल") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { padding: "10px 12px" }, children: t("Yamaganda", "यमगंड") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { padding: "10px 12px" }, children: t("Gulika", "गुलिक") })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: week.map((w) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { style: { padding: "10px 12px", whiteSpace: "nowrap" }, children: [
                t(WEEKDAYS[w.weekday]),
                ", ",
                w.date.d,
                "/",
                w.date.m
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "10px 12px", whiteSpace: "nowrap", color: "var(--gold-2)", fontVariantNumeric: "tabular-nums" }, children: range(w.rahu) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", style: { padding: "10px 12px", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }, children: range(w.yamaganda) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", style: { padding: "10px 12px", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }, children: range(w.gulika) })
            ] }, isoDate(w.date))) })
          ] }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "24px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Sunrise, sunset and Rahu Kaal", "सूर्योदय, सूर्यास्त और राहु काल"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t(`through ${today.y} in ${city.name}`, `— ${city.nameHi} में ${today.y} भर`) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "prose", style: { maxWidth: 860 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t(
              `In ${city.name} the earliest sunrise of ${today.y} is at ${fmt(year.earliestSunrise.sunrise, "en")} (${fmtD(year.earliestSunrise)}) and the latest at ${fmt(year.latestSunrise.sunrise, "en")} (${fmtD(year.latestSunrise)}). The longest day, ${fmtD(year.longest)}, has ${fmtLen(year.longest.len, "en")} of daylight; the shortest, ${fmtD(year.shortest)}, has ${fmtLen(year.shortest.len, "en")}. Because each part of the day is one-eighth of the daylight, Rahu Kaal here lasts about ${Math.round(year.shortest.len / 8)} minutes in winter and ${Math.round(year.longest.len / 8)} minutes in summer.`,
              `${city.nameHi} में ${today.y} का सबसे जल्दी सूर्योदय ${fmt(year.earliestSunrise.sunrise, "hi")} (${fmtD(year.earliestSunrise)}) और सबसे देर से ${fmt(year.latestSunrise.sunrise, "hi")} (${fmtD(year.latestSunrise)}) पर है। सबसे लंबे दिन, ${fmtD(year.longest)} को ${fmtLen(year.longest.len, "hi")} की रोशनी है; सबसे छोटे दिन, ${fmtD(year.shortest)} को ${fmtLen(year.shortest.len, "hi")}। दिन का हर भाग रोशनी का आठवाँ हिस्सा होता है, इसलिए यहाँ राहु काल सर्दी में लगभग ${Math.round(year.shortest.len / 8)} मिनट और गर्मी में ${Math.round(year.longest.len / 8)} मिनट का होता है।`
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              t(
                `Sunday’s Rahu Kaal, the last part of the day, starts as early as ${fmt(year.sundayRahu.earliest.start, "en")} (${fmtD(year.sundayRahu.earliest)}) and as late as ${fmt(year.sundayRahu.latest.start, "en")} (${fmtD(year.sundayRahu.latest)}) — a swing of ${Math.round(year.sundayRahu.latest.start - year.sundayRahu.earliest.start)} minutes that a fixed “4:30 to 6:00” table cannot show.`,
                `रविवार का राहु काल, जो दिन का आखिरी भाग है, सबसे जल्दी ${fmt(year.sundayRahu.earliest.start, "hi")} (${fmtD(year.sundayRahu.earliest)}) और सबसे देर से ${fmt(year.sundayRahu.latest.start, "hi")} (${fmtD(year.sundayRahu.latest)}) पर शुरू होता है — ${Math.round(year.sundayRahu.latest.start - year.sundayRahu.earliest.start)} मिनट का अंतर, जो “4:30 से 6:00” वाली तय तालिका में नहीं दिखता।`
              ),
              !isJaipur && " " + (diff === 0 ? t(`Today the sun rises in ${city.name} at the same minute as in Jaipur.`, `आज ${city.nameHi} में सूर्योदय जयपुर के ही मिनट पर है।`) : t(`Today the sun rises in ${city.name} ${Math.abs(diff)} minutes ${diff < 0 ? "earlier" : "later"} than in Jaipur, so all the timings on this page differ from Jaipur’s.`, `आज ${city.nameHi} में सूर्योदय जयपुर से ${Math.abs(diff)} मिनट ${diff < 0 ? "पहले" : "बाद"} है, इसलिए इस पेज के सभी समय जयपुर से अलग हैं।`))
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: 15 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { padding: "10px 12px" }, children: t("Date", "तारीख") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { padding: "10px 12px" }, children: t("Sunrise", "सूर्योदय") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { padding: "10px 12px" }, children: t("Sunset", "सूर्यास्त") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { padding: "10px 12px" }, children: t("Daylight", "दिन की लंबाई") })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: year.months.map((x) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "8px 12px", whiteSpace: "nowrap" }, children: fmtD(x) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "8px 12px", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }, children: fmt(x.sunrise, lang) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "8px 12px", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }, children: fmt(x.sunset, lang) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", style: { padding: "8px 12px", whiteSpace: "nowrap" }, children: fmtLen(x.len, lang) })
            ] }, x.date.m)) })
          ] }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "24px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Rahu Kaal today", "आज का राहु काल"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("in other cities", "दूसरे शहरों में") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid", style: { "--min": "220px", "--gap": "10px" }, children: others.map(({ c, d }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: cityPath(c.id), className: "card", style: { padding: "14px 18px", gap: 4 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontWeight: 600 }, children: t(`Rahu Kaal ${c.name}`, `राहु काल ${c.nameHi}`) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", style: { fontVariantNumeric: "tabular-nums" }, children: range(d.rahu) })
          ] }, c.id)) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "22px", maxWidth: 900 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("What is", "राहु काल"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("Rahu Kaal?", "क्या है?") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "prose", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Rahu Kaal (Rahu Kalam) is a period of about one and a half hours every day that is ruled by Rahu, the shadow planet. In Vedic tradition it is considered unfavourable for starting anything new — a business, a journey, a purchase, an important meeting or a ceremony. Work that is already under way can continue as usual.", "राहु काल (राहु कालम) हर दिन लगभग डेढ़ घंटे की वह अवधि है जिसका स्वामी छाया ग्रह राहु है। वैदिक परंपरा में इसे कोई भी नया काम शुरू करने के लिए अशुभ माना जाता है — व्यापार, यात्रा, ख़रीदारी, ज़रूरी मीटिंग या कोई संस्कार। जो काम पहले से चल रहा है, वह सामान्य रूप से जारी रह सकता है।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("It is worked out from the actual sunrise and sunset of the place. The daytime is divided into eight equal parts, and Rahu Kaal falls in a fixed part for each weekday: the 8th on Sunday, 2nd on Monday, 7th on Tuesday, 5th on Wednesday, 6th on Thursday, 4th on Friday and 3rd on Saturday. Because the length of the day changes with the season and the city, the clock times change every day — which is why a fixed table is only an approximation.", "इसे उस जगह के असली सूर्योदय और सूर्यास्त से निकाला जाता है। दिन के समय को आठ बराबर भागों में बाँटा जाता है, और हर वार के लिए राहु काल एक तय भाग में आता है: रविवार को 8वाँ, सोमवार को 2रा, मंगलवार को 7वाँ, बुधवार को 5वाँ, गुरुवार को 6ठा, शुक्रवार को 4था और शनिवार को 3रा। मौसम और शहर के साथ दिन की लंबाई बदलती है, इसलिए घड़ी का समय रोज़ बदलता है — इसीलिए कोई तय तालिका सिर्फ़ अनुमान होती है।") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Yamaganda and Gulika Kaal (in tradition, the time of Gulika, Saturn’s son) are worked out the same way and are also avoided for new beginnings. Choghadiya divides the day and the night into eight periods each, named Amrit, Shubh, Labh, Char, Udveg, Kaal and Rog — the first four are favourable, the last three are avoided.", "यमगंड और गुलिक काल (परंपरा में शनि के पुत्र गुलिक का समय) भी इसी तरह निकाले जाते हैं और नई शुरुआत के लिए टाले जाते हैं। चौघड़िया दिन और रात — दोनों को आठ-आठ भागों में बाँटता है, जिनके नाम अमृत, शुभ, लाभ, चर, उद्वेग, काल और रोग हैं — पहले चार शुभ हैं, बाकी तीन टाले जाते हैं।") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "serif", style: { fontSize: 24, margin: 0, fontWeight: 500 }, children: t("Approximate Rahu Kaal by weekday (for a 6 am – 6 pm day)", "वार के अनुसार अनुमानित राहु काल (सुबह 6 से शाम 6 के दिन के लिए)") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid", style: { "--min": "200px", "--gap": "10px" }, children: CLASSIC.map(([d, time]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: "14px 18px", gap: 4 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontWeight: 600 }, children: t(d) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", style: { fontVariantNumeric: "tabular-nums" }, children: time })
          ] }, d.en)) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L("Rahu Kaal — questions", "राहु काल — प्रश्न-उत्तर"), items: [
          [L("Is Rahu Kaal at the same time every day?", "क्या राहु काल रोज़ एक ही समय पर होता है?"), L("No. It depends on the weekday and on that day’s sunrise and sunset in your city, so it shifts a little every day and differs between cities.", "नहीं। यह वार और आपके शहर में उस दिन के सूर्योदय-सूर्यास्त पर निर्भर करता है, इसलिए रोज़ थोड़ा बदलता है और शहरों में अलग होता है।")],
          [L("Can I travel during Rahu Kaal?", "क्या राहु काल में यात्रा कर सकते हैं?"), L("Traditionally, starting a journey in Rahu Kaal is avoided. If the timing cannot be changed, many families leave a little before it begins or after it ends, or begin with a short prayer.", "परंपरा से राहु काल में यात्रा शुरू करना टाला जाता है। समय बदल न सके, तो कई परिवार इसके शुरू होने से पहले या ख़त्म होने के बाद निकलते हैं, या एक छोटी प्रार्थना से शुरुआत करते हैं।")],
          [L("What if something important must start in Rahu Kaal?", "अगर कोई ज़रूरी काम राहु काल में ही शुरू करना हो तो?"), L("Rahu Kaal is a guide, not a ban. Work already in progress continues normally. For an important new start, a muhurat can be chosen from your own chart — or a KP Prashna can answer a specific “when” question.", "राहु काल मार्गदर्शन है, रोक नहीं। जो काम चल रहा है वह सामान्य रूप से जारी रहता है। किसी ज़रूरी नई शुरुआत के लिए आपकी कुंडली से मुहूर्त चुना जा सकता है — या केपी प्रश्न किसी ख़ास “कब” वाले सवाल का उत्तर दे सकता है।")],
          [L("Which Choghadiya is best?", "कौन-सा चौघड़िया सबसे अच्छा है?"), L("Amrit is considered best for all work, Shubh for ceremonies and marriage, Labh for business and study, and Char for travel. Udveg, Kaal and Rog are avoided for new beginnings.", "अमृत हर काम के लिए सबसे अच्छा माना जाता है, शुभ संस्कार और विवाह के लिए, लाभ व्यापार और पढ़ाई के लिए, और चर यात्रा के लिए। उद्वेग, काल और रोग नई शुरुआत के लिए टाले जाते हैं।")],
          [L("Why do other panchangs show a slightly different time?", "दूसरे पंचांग में समय थोड़ा अलग क्यों दिखता है?"), L("Panchangs define sunrise slightly differently (the top edge or the centre of the sun) and use exact or rounded city coordinates, so times can differ by a minute or two.", "पंचांग सूर्योदय को थोड़ा अलग तरह से मानते हैं (सूर्य का ऊपरी किनारा या केंद्र) और शहर के सटीक या गोल निर्देशांक लेते हैं, इसलिए समय में एक-दो मिनट का अंतर हो सकता है।")]
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-tight", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap row center", style: { "--gap": "14px", justifyContent: "center" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/kp-prashna", className: "btn", children: t("Ask one question with KP Prashna", "केपी प्रश्न से एक सवाल पूछें") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vedic-astrology", className: "btn-ghost", children: t("Muhurat from your birth chart", "कुंडली से मुहूर्त") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/aaj-ka-panchang", className: "btn-ghost", children: t("Today’s full panchang", "आज का पूरा पंचांग") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rashi-nakshatra-calculator", className: "btn-ghost", children: t("Find your rashi & nakshatra", "अपनी राशि और नक्षत्र जानें") })
        ] }) })
      ]
    }
  );
}
export {
  RahuKaal as default
};
