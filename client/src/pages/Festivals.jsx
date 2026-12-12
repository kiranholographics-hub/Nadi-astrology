import { useMemo, useState } from 'react';
import { Link } from '../components/LangLink.jsx';
import { DISCLAIMER, PageShell } from '../components/Layout.jsx';
import { Breadcrumb, Faq } from '../components/ui.jsx';
import { useApp, useT } from '../context/AppContext.jsx';
import { CITIES, MONTH_NAMES, addDays, fmt, fmtDate, sunTimes } from '../data/panchang.js';
import { istParts, jdAtIst, tithiName } from '../data/dailyPanchang.js';
import { FESTIVALS, RULE_LABEL, bhadraEnd, festivalDates, moonrise, navratriDays, vrishabhaWindow } from '../data/festivals.js';
import { FESTIVAL_PAGES, NAVDURGA } from '../data/festivalContent.js';

const L = (en, hi) => ({ en, hi });
const YEAR = 2027;
const cell = { padding: '9px 10px' };
const PAGE_OF = Object.fromEntries(FESTIVAL_PAGES.map((p) => [p.id, p]));
const RULE_WINDOW_NAME = {
  sunrise: L('Sunrise', 'सूर्योदय'),
  madhyahna: L('Madhyahna (midday)', 'मध्याह्न'),
  aparahna: L('Aparahna (afternoon)', 'अपराह्न'),
  pradosh: L('Pradosh kaal', 'प्रदोष काल'),
  moonrise: L('Evening puja (before moonrise)', 'शाम की पूजा (चंद्रोदय से पहले)'),
  nishita: L('Nishita kaal (midnight)', 'निशीथ काल (मध्यरात्रि)'),
};

function useCity() {
  const [id, setId] = useState('jaipur');
  const city = CITIES.find((c) => c.id === id) || CITIES[0];
  return [city, setId];
}

function CityPicker({ city, setCity }) {
  const t = useT();
  return (
    <label className="field" style={{ maxWidth: 280 }}>{t('Timings for', 'समय — शहर')}
      <select className="input" value={city.id} onChange={(e) => setCity(e.target.value)}>
        {CITIES.map((c) => <option key={c.id} value={c.id}>{t(c.name, c.nameHi)}</option>)}
      </select>
    </label>
  );
}

const useFmt = () => {
  const { lang } = useApp();
  const at = (jd) => {
    const p = istParts(jd);
    return `${p.date.d} ${MONTH_NAMES[lang][p.date.m - 1]}, ${fmt(p.minutes, lang)}`;
  };
  const time = (m) => fmt(m, lang);
  const range = (a, b) => `${fmt(a, lang)} – ${fmt(b, lang)}`;
  const day = (d) => fmtDate(d, lang);
  const short = (d) => `${d.d} ${MONTH_NAMES[lang][d.m - 1]}`;
  return { at, time, range, day, short, lang };
};

function Card({ k, v, sub }) {
  return (
    <div className="card" style={{ padding: '14px 18px', gap: 4 }}>
      <span className="eyebrow" style={{ letterSpacing: '.18em', fontSize: 11 }}>{k}</span>
      <span style={{ fontSize: 17 }}>{v}</span>
      {sub && <span className="muted" style={{ fontSize: 13 }}>{sub}</span>}
    </div>
  );
}

// Key timings for one festival as [label, value, sub?]
function timings(f0, city, F, t, all) {
  const rows = [];
  const f = f0.after ? all[f0.after] : f0;
  if (f0.after) rows.push([t(f.name), F.day(f.date)]);
  const { sunrise, sunset } = sunTimes(f.date, city.lat, city.lon);
  if (f.solar !== undefined) {
    const ing = istParts(f.ingress);
    rows.push([t('Sun enters Makara', 'सूर्य का मकर प्रवेश'), F.at(f.ingress)]);
    const from = ing.date.d === f.date.d && ing.date.m === f.date.m ? ing.minutes : sunrise;
    rows.push([t('Punya kaal', 'पुण्य काल'), F.range(from, sunset), t('for snan and daan', 'स्नान और दान के लिए')]);
    rows.push([t('Sunrise / sunset', 'सूर्योदय / सूर्यास्त'), `${F.time(sunrise)} / ${F.time(sunset)}`]);
    return rows;
  }
  if (f.tithi) {
    rows.push([t(`${tithiName(f.tithi.idx).en} begins`, `${tithiName(f.tithi.idx).hi} आरंभ`), F.at(f.tithi.start)]);
    rows.push([t(`${tithiName(f.tithi.idx).en} ends`, `${tithiName(f.tithi.idx).hi} समाप्त`), F.at(f.tithi.end)]);
  }
  // Muhurat windows are cut to the part of the day the tithi is actually running.
  const ts = f.tithi ? (f.tithi.start - jdAtIst(f.date, 0)) * 1440 : -Infinity;
  const te = f.tithi ? (f.tithi.end - jdAtIst(f.date, 0)) * 1440 : Infinity;
  const clip = (a, b) => [Math.max(a, ts), Math.min(b, te)];
  const [wf, wt] = f.window ? clip(f.window.from, f.window.to) : [0, 0];
  const w = { from: wf, to: wt };
  const cut = f.window && (wf > f.window.from + 0.5 || wt < f.window.to - 0.5);
  const nightSub = f.rule === 'nishita' ? t(`night of ${F.short(f.date)}–${F.short(addDays(f.date, 1))}`, `${F.short(f.date)}–${F.short(addDays(f.date, 1))} की रात`) : undefined;
  if (f.rule && f.rule !== 'sunrise' && f.rule !== 'moonrise' && wt > wf) rows.push([t(RULE_WINDOW_NAME[f.rule]), F.range(wf, wt), nightSub || (cut ? t(`while ${tithiName(f.tithi.idx).en} lasts`, `${tithiName(f.tithi.idx).hi} रहते`) : undefined)]);
  if (f.id === 'diwali' || f.id === 'dhanteras') {
    const v = vrishabhaWindow(f.date, city);
    if (v) {
      rows.push([t('Vrishabha (sthir) lagna', 'वृषभ (स्थिर) लग्न'), F.range(v.from, v.to)]);
      const a = Math.max(v.from, w.from);
      const b = Math.min(v.to, w.to);
      if (b > a) rows.unshift([t(f.id === 'diwali' ? 'Lakshmi Puja muhurat' : 'Dhanteras puja muhurat', f.id === 'diwali' ? 'लक्ष्मी पूजा मुहूर्त' : 'धनतेरस पूजा मुहूर्त'), F.range(a, b), t('Pradosh + Vrishabha lagna', 'प्रदोष + वृषभ लग्न')]);
    }
  }
  if (f.id === 'holika-dahan' || f.id === 'raksha-bandhan') {
    const be = bhadraEnd(f.tithi);
    rows.push([t('Bhadra ends', 'भद्रा समाप्त'), F.at(be)]);
    if (f.id === 'raksha-bandhan') {
      const p = istParts(be);
      const sameDay = p.date.d === f.date.d && p.date.m === f.date.m;
      const from = sameDay ? Math.max(sunrise, p.minutes) : sunrise;
      const e = istParts(f.tithi.end);
      const to = e.date.d === f.date.d ? Math.min(e.minutes, sunset) : sunset;
      if (to > from) rows.unshift([t('Rakhi muhurat', 'राखी बाँधने का मुहूर्त'), F.range(from, to), t('Purnima, outside Bhadra', 'पूर्णिमा, भद्रा के बाहर')]);
    }
  }
  if (f.id === 'dussehra') {
    const day = sunset - sunrise;
    const [a, b] = clip(sunrise + (10 * day) / 15, sunrise + (11 * day) / 15);
    if (b > a) rows.unshift([t('Vijay muhurat', 'विजय मुहूर्त'), F.range(a, b)]);
  }
  if (f.id === 'karva-chauth') {
    const mr = moonrise(f.date, city, sunset - 120);
    if (mr !== null) rows.unshift([t('Moonrise (chandrodaya)', 'चंद्रोदय'), F.time(mr), t(`in ${city.name} — arghya and breaking the fast`, `${city.nameHi} में — अर्घ्य और व्रत पारण`)]);
    rows.push([t('Fast', 'व्रत'), t(`from sunrise (${F.time(sunrise)}) until moonrise`, `सूर्योदय (${F.time(sunrise)}) से चंद्रोदय तक`)]);
  }
  if (f.id === 'sharad-navratri' || f.id === 'chaitra-navratri') {
    const day = sunset - sunrise;
    const [g1, g2] = clip(sunrise, sunrise + day / 3);
    const [a1, a2] = clip(sunrise + (7 * day) / 15, sunrise + (8 * day) / 15);
    if (g2 > g1) rows.push([t('Ghatasthapana (morning)', 'घटस्थापना (प्रातः)'), F.range(g1, g2)]);
    if (a2 > a1) rows.push([t('Abhijit muhurat', 'अभिजित मुहूर्त'), F.range(a1, a2)]);
  }
  rows.push([t('Sunrise / sunset', 'सूर्योदय / सूर्यास्त'), `${F.time(sunrise)} / ${F.time(sunset)}`]);
  return rows;
}

export function FestivalPage({ slug }) {
  const t = useT();
  const F = useFmt();
  const [city, setCity] = useCity();
  const page = FESTIVAL_PAGES.find((p) => p.slug === slug);
  const all = useMemo(() => festivalDates(YEAR, city), [city]);
  const f = all[page.id];
  const rows = timings(f, city, F, t, all);
  const nav = useMemo(() => (page.navratri !== undefined ? navratriDays(YEAR, page.navratri, city) : null), [page.navratri, city]);
  const name = f.name;
  const dateEn = fmtDate(f.date, 'en');
  const dateHi = fmtDate(f.date, 'hi');
  const tn = f.tithi ? tithiName(f.tithi.idx) : null;
  const ruleText = f.rule ? RULE_LABEL[f.rule] : null;
  const mr = f.id === 'karva-chauth' ? moonrise(f.date, city, sunTimes(f.date, city.lat, city.lon).sunset - 120) : null;

  return (
    <PageShell
      title={L(`${page.title.en} (${f.date.d} ${MONTH_NAMES.en[f.date.m - 1]})`, `${page.title.hi} (${f.date.d} ${MONTH_NAMES.hi[f.date.m - 1]})`)}
      description={L(`${name.en} ${YEAR} falls on ${dateEn}. Exact tithi timings, puja muhurat and the rule behind the date, for Jaipur, Delhi, Mumbai and other cities, with how the festival is celebrated.`, `${name.hi} ${YEAR} ${dateHi} को है। तिथि का सटीक समय, पूजा मुहूर्त और तारीख का नियम — जयपुर, दिल्ली, मुंबई और दूसरे शहरों के लिए — और पर्व कैसे मनाएँ।`)}
      disclaimer={DISCLAIMER.jyotish}
      seed={page.seed}
    >
      <section className="hero">
        <div className="wrap stack" style={{ '--gap': '22px' }}>
          <Breadcrumb items={[{ label: L(`Festivals ${YEAR}`, `त्योहार ${YEAR}`), to: `/festivals-${YEAR}` }, { label: L(`${name.en.split(' (')[0]} ${YEAR}`, `${name.hi.split(' (')[0]} ${YEAR}`) }]} />
          <h1 className="h1 rise">{t(page.title)}</h1>
          <p className="lead" style={{ maxWidth: 780 }}>{f.tithi
            ? t(`In ${YEAR}, ${name.en} falls on ${dateEn}. ${tn.en} tithi begins at ${F.at(f.tithi.start)} and ends at ${F.at(f.tithi.end)} (IST, ${city.name}); the festival follows the ${ruleText.en}.`,
              `${YEAR} में ${name.hi} ${dateHi} को है। ${tn.hi} तिथि ${F.at(f.tithi.start)} से ${F.at(f.tithi.end)} तक है (IST, ${city.nameHi}); पर्व ${ruleText.hi} के नियम से मनाया जाता है।`)
            : f.solar !== undefined
              ? t(`In ${YEAR}, Makar Sankranti falls on ${dateEn}. The Sun enters sidereal Capricorn at ${F.at(f.ingress)} IST${f.date.d !== istParts(f.ingress).date.d ? ', after sunset, so the festival and its punya kaal move to the next day' : ''}.`,
                `${YEAR} में मकर संक्रांति ${dateHi} को है। सूर्य ${F.at(f.ingress)} IST पर निरयन मकर राशि में प्रवेश करता है${f.date.d !== istParts(f.ingress).date.d ? ' — सूर्यास्त के बाद, इसलिए पर्व और पुण्य काल अगले दिन है' : ''}।`)
              : f.after
                ? t(`In ${YEAR}, Holika Dahan is on ${fmtDate(all[f.after].date, 'en')} and Holi with colours on ${dateEn}. Phalguna Purnima runs from ${F.at(all[f.after].tithi.start)} to ${F.at(all[f.after].tithi.end)} IST, and Bhadra lasts until ${F.at(bhadraEnd(all[f.after].tithi))}.`,
                  `${YEAR} में होलिका दहन ${fmtDate(all[f.after].date, 'hi')} को और रंगों की होली ${dateHi} को है। फाल्गुन पूर्णिमा ${F.at(all[f.after].tithi.start)} से ${F.at(all[f.after].tithi.end)} IST तक है, और भद्रा ${F.at(bhadraEnd(all[f.after].tithi))} तक रहेगी।`)
                : t(`In ${YEAR}, ${name.en} falls on ${dateEn}.`, `${YEAR} में ${name.hi} ${dateHi} को है।`)}</p>
          {f.id === 'karva-chauth' && mr !== null && <p className="body" style={{ margin: 0, maxWidth: 780 }}>{t(`Moonrise on Karva Chauth is expected at ${F.time(mr)} in ${city.name}; in hilly or hazy places the Moon becomes visible a few minutes later.`, `करवा चौथ पर ${city.nameHi} में चंद्रोदय लगभग ${F.time(mr)} पर होगा; पहाड़ी या धुंध वाली जगहों पर चाँद कुछ मिनट बाद दिखता है।`)}</p>}
          <CityPicker city={city} setCity={setCity} />
          <div className="grid" style={{ '--min': '220px', '--gap': '10px' }}>
            <Card k={t('Date', 'तारीख')} v={F.day(f.date)} />
            {rows.map(([k, v, sub]) => <Card key={k} k={k} v={v} sub={sub} />)}
          </div>
        </div>
      </section>

      {page.related && (
        <section className="band">
          <div className="wrap section stack" style={{ '--gap': '16px', maxWidth: 920 }}>
            <h2 className="h2">{t('Related dates in', 'संबंधित तारीखें')} <em>{YEAR}</em></h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(13px,3.6vw,15px)' }}>
              <tbody>
                {page.related.map((id) => all[id] && (
                  <tr key={id} style={{ borderTop: '1px solid var(--line)', background: id === page.id ? 'var(--bg-hover)' : undefined }}>
                    <td style={cell}>{PAGE_OF[id] && id !== page.id ? <Link to={`/${PAGE_OF[id].slug}`}>{t(all[id].name)}</Link> : t(all[id].name)}</td>
                    <td style={{ ...cell, whiteSpace: 'nowrap' }}>{F.day(all[id].date)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {nav && (
        <section className={page.related ? 'section' : 'band'}>
          <div className="wrap section stack" style={{ '--gap': '16px', maxWidth: 920 }}>
            <h2 className="h2">{t('Nine days of', 'नवरात्रि के')} <em>{t('Navratri', 'नौ दिन')}</em></h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(13px,3.6vw,15px)' }}>
                <thead><tr style={{ textAlign: 'left' }}><th style={cell}>{t('Tithi', 'तिथि')}</th><th style={cell}>{t('Date', 'तारीख')}</th><th style={cell}>{t('Devi form', 'देवी स्वरूप')}</th></tr></thead>
                <tbody>
                  {nav.map((x) => (
                    <tr key={x.i} style={{ borderTop: '1px solid var(--line)' }}>
                      <td style={cell}>{t(tithiName(x.i))}</td>
                      <td style={{ ...cell, whiteSpace: 'nowrap' }}>{F.day(x.date)}</td>
                      <td style={cell}>{t(NAVDURGA[x.i])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="muted" style={{ fontSize: 14, margin: 0 }}>{t('Each tithi is shown on the day it is current at sunrise. When a tithi begins and ends between two sunrises (kshaya), it is kept on the day it begins, so two tithis can share a date.', 'हर तिथि उस दिन दिखाई गई है जब सूर्योदय पर वह हो। जब कोई तिथि दो सूर्योदयों के बीच शुरू होकर खत्म हो जाए (क्षय), तो वह शुरू होने वाले दिन मानी जाती है, इसलिए दो तिथियाँ एक ही तारीख पर हो सकती हैं।')}</p>
          </div>
        </section>
      )}

      <section className={page.related || nav ? 'band' : 'section'}>
        <div className="wrap section stack prose" style={{ '--gap': '14px', maxWidth: 900 }}>
          <h2 className="h2">{t('About', '')} <em>{t(name.en.split(' (')[0], name.hi.split(' (')[0])}</em> {t('', 'के बारे में')}</h2>
          {page.about.map((p) => <p key={p.en.slice(0, 20)}>{t(p)}</p>)}
        </div>
      </section>

      <section className={page.related || nav ? 'section' : 'band'}>
        <div className="wrap section stack" style={{ '--gap': '14px', maxWidth: 900 }}>
          <h2 className="h2">{t('How to', '')} <em>{t('celebrate', 'कैसे मनाएँ')}</em></h2>
          <ol style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 8 }}>
            {page.rituals.map((r) => <li key={r.en.slice(0, 20)} className="body">{t(r)}</li>)}
          </ol>
          <p className="muted" style={{ fontSize: 14, margin: 0 }}>{t('Customs vary between regions and families; follow your family tradition and priest for the exact vidhi.', 'रीति-रिवाज क्षेत्र और परिवार के अनुसार बदलते हैं; सटीक विधि के लिए अपनी पारिवारिक परंपरा और पुरोहित का पालन करें।')}</p>
        </div>
      </section>

      <Faq title={L(`${name.en.split(' (')[0]} ${YEAR} — questions`, `${name.hi.split(' (')[0]} ${YEAR} — प्रश्न-उत्तर`)} items={[
        [L(`When is ${name.en.split(' (')[0]} in ${YEAR}?`, `${YEAR} में ${name.hi.split(' (')[0]} कब है?`), L(`${name.en} is on ${dateEn}${f.tithi ? `, with ${tn.en} tithi from ${F.at(f.tithi.start)} to ${F.at(f.tithi.end)} IST` : ''}.`, `${name.hi} ${dateHi} को है${f.tithi ? `; ${tn.hi} तिथि ${F.at(f.tithi.start)} से ${F.at(f.tithi.end)} IST तक` : ''}।`)],
        [L('Why do some calendars show a different date?', 'कुछ पंचांगों में अलग तारीख क्यों दिखती है?'), L(`Festival dates depend on when the tithi begins and ends at your location and on which rule a tradition follows${ruleText ? ` — here, the ${ruleText.en}` : ''}. When a tithi is cut close to the deciding moment, calendars made for other cities or other traditions can differ by a day.`, `त्योहार की तारीख इस पर निर्भर है कि आपके स्थान पर तिथि कब शुरू और खत्म होती है, और परंपरा कौन-सा नियम मानती है${ruleText ? ` — यहाँ ${ruleText.hi}` : ''}। जब तिथि निर्णायक समय के बहुत पास कटती है, तो दूसरे शहरों या परंपराओं के पंचांग में एक दिन का अंतर हो सकता है।`)],
        [L('Are these timings for my city?', 'क्या ये समय मेरे शहर के लिए हैं?'), L('Choose your city above — sunrise, sunset and the muhurat windows are recalculated for it. Tithi start and end times are the same moment everywhere, shown in IST.', 'ऊपर अपना शहर चुनें — सूर्योदय, सूर्यास्त और मुहूर्त उसके लिए दोबारा गणना होते हैं। तिथि का आरंभ और समाप्ति हर जगह एक ही क्षण है, जो IST में दिखाया गया है।')],
      ]} />

      <section className="section-tight">
        <div className="wrap stack" style={{ '--gap': '12px' }}>
          <h2 className="serif" style={{ fontSize: 22, margin: 0, fontWeight: 500 }}>{t(`More festivals in ${YEAR}`, `${YEAR} के और त्योहार`)}</h2>
          <div className="row" style={{ '--gap': '8px' }}>
            {FESTIVAL_PAGES.filter((p) => p.slug !== slug).map((p) => <Link key={p.slug} to={`/${p.slug}`} className="chip">{t(all[p.id].name).split(' (')[0]}</Link>)}
            <Link to={`/festivals-${YEAR}`} className="chip">{t(`All festivals ${YEAR}`, `सभी त्योहार ${YEAR}`)}</Link>
            <Link to={`/hindu-calendar-${YEAR}`} className="chip">{t(`Hindu Calendar ${YEAR}`, `हिंदू कैलेंडर ${YEAR}`)}</Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

export function FestivalHub() {
  const t = useT();
  const F = useFmt();
  const [city, setCity] = useCity();
  const all = useMemo(() => festivalDates(YEAR, city), [city]);
  const list = FESTIVALS.map((f) => all[f.id]).filter(Boolean).sort((a, b) => (a.date.m - b.date.m) || (a.date.d - b.date.d));
  const d = (id) => fmtDate(all[id].date, 'en').replace(/ \d{4}$/, '');
  const dh = (id) => fmtDate(all[id].date, 'hi').replace(/ \d{4}$/, '');
  return (
    <PageShell
      title={L(`Hindu Festivals ${YEAR} — Dates of Diwali, Holi, Navratri, Raksha Bandhan & More`, `हिंदू त्योहार ${YEAR} — दिवाली, होली, नवरात्रि, रक्षा बंधन और सभी त्योहारों की तारीखें`)}
      description={L(`Full list of Hindu festivals in ${YEAR} with dates worked out from the tithi rules: Makar Sankranti, Maha Shivratri, Holi, Navratri, Raksha Bandhan, Janmashtami, Ganesh Chaturthi, Dussehra, Karva Chauth, Diwali and more.`, `${YEAR} के सभी हिंदू त्योहारों की सूची, तिथि के नियमों से निकाली तारीखों के साथ: मकर संक्रांति, महाशिवरात्रि, होली, नवरात्रि, रक्षा बंधन, जन्माष्टमी, गणेश चतुर्थी, दशहरा, करवा चौथ, दिवाली और अन्य।`)}
      disclaimer={DISCLAIMER.jyotish}
      seed={269}
    >
      <section className="hero">
        <div className="wrap stack" style={{ '--gap': '22px' }}>
          <Breadcrumb items={[{ label: L(`Hindu Calendar ${YEAR}`, `हिंदू कैलेंडर ${YEAR}`), to: `/hindu-calendar-${YEAR}` }, { label: L(`Festivals ${YEAR}`, `त्योहार ${YEAR}`) }]} />
          <h1 className="h1 rise">{t('Hindu Festivals', 'हिंदू त्योहार')} <em>{YEAR}</em></h1>
          <p className="lead" style={{ maxWidth: 780 }}>{t(
            `Every major Hindu festival of ${YEAR}, with the date worked out from the tithi and the classical rule for that festival. Highlights: Holi on ${d('holi')}, Raksha Bandhan on ${d('raksha-bandhan')}, Janmashtami on ${d('janmashtami')}, Navratri from ${d('sharad-navratri')}, Dussehra on ${d('dussehra')} and Diwali on ${d('diwali')}.`,
            `${YEAR} के हर बड़े हिंदू त्योहार की तारीख, तिथि और उस पर्व के शास्त्रीय नियम से निकाली गई। मुख्य तारीखें: होली ${dh('holi')}, रक्षा बंधन ${dh('raksha-bandhan')}, जन्माष्टमी ${dh('janmashtami')}, नवरात्रि ${dh('sharad-navratri')} से, दशहरा ${dh('dussehra')} और दिवाली ${dh('diwali')}।`,
          )}</p>
          <CityPicker city={city} setCity={setCity} />
        </div>
      </section>
      <section className="band">
        <div className="wrap section">
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(13px,3.6vw,15px)' }}>
              <thead><tr style={{ textAlign: 'left' }}><th style={cell}>{t('Festival', 'त्योहार')}</th><th style={cell}>{t('Date', 'तारीख')}</th><th style={cell}>{t('Tithi / rule', 'तिथि / नियम')}</th></tr></thead>
              <tbody>
                {list.map((f) => (
                  <tr key={f.id} style={{ borderTop: '1px solid var(--line)' }}>
                    <td style={cell}>{PAGE_OF[f.id] ? <Link to={`/${PAGE_OF[f.id].slug}`}>{t(f.name)}</Link> : t(f.name)}</td>
                    <td style={{ ...cell, whiteSpace: 'nowrap' }}>{F.day(f.date)}</td>
                    <td className="muted" style={{ ...cell, fontSize: 13 }}>{f.tithi ? `${t(tithiName(f.tithi.idx))} — ${t(RULE_LABEL[f.rule])}` : f.solar !== undefined ? t('Sun enters Makara', 'सूर्य का मकर प्रवेश') : t('day after Holika Dahan', 'होलिका दहन का अगला दिन')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap stack prose" style={{ '--gap': '14px', maxWidth: 900 }}>
          <h2 className="h2">{t('How festival dates', 'त्योहारों की तारीखें')} <em>{t('are decided', 'कैसे तय होती हैं')}</em></h2>
          <p>{t('Most Hindu festivals are tied to a tithi — a lunar day — in a given lunar month, not to a calendar date, which is why they move by up to three weeks from year to year. A tithi can begin at any hour, so each festival has a rule for which civil day it belongs to: the tithi at sunrise (udaya tithi) for most vrats, at midday for Ram Navami and Ganesh Chaturthi, in the afternoon for Dussehra and Bhai Dooj, at dusk (pradosh) for Diwali, Dhanteras and Holika Dahan, at moonrise for Karva Chauth, and at midnight for Janmashtami and Maha Shivratri.', 'ज़्यादातर हिंदू त्योहार किसी चंद्र मास की तिथि से जुड़े हैं, कैलेंडर की तारीख से नहीं, इसलिए वे हर साल तीन हफ्ते तक आगे-पीछे होते हैं। तिथि किसी भी समय शुरू हो सकती है, इसलिए हर पर्व का नियम है कि वह किस दिन माना जाए: ज़्यादातर व्रतों के लिए सूर्योदय की (उदया) तिथि, राम नवमी और गणेश चतुर्थी के लिए मध्याह्न, दशहरा और भाई दूज के लिए अपराह्न, दिवाली, धनतेरस और होलिका दहन के लिए प्रदोष, करवा चौथ के लिए चंद्रोदय, और जन्माष्टमी व महाशिवरात्रि के लिए मध्यरात्रि (निशीथ)।')}</p>
          <p>{t(`${YEAR} has no Adhik Maas, so every festival falls in its usual month. Dates on this page are worked out for the city you choose; for a few festivals regional traditions differ (for example Vaishnava Janmashtami or Bengali Durga Puja days), and those are noted on the festival’s own page.`, `${YEAR} में अधिक मास नहीं है, इसलिए हर त्योहार अपने सामान्य महीने में है। इस पेज की तारीखें आपके चुने शहर के लिए निकाली गई हैं; कुछ त्योहारों में क्षेत्रीय परंपराएँ अलग हैं (जैसे वैष्णव जन्माष्टमी या बंगाली दुर्गा पूजा के दिन), जिनका उल्लेख उस पर्व के पेज पर है।`)}</p>
          <p>{t('For the daily tithi and nakshatra see the ', 'रोज़ की तिथि और नक्षत्र के लिए ')}<Link to={`/hindu-calendar-${YEAR}`}>{t(`Hindu Calendar ${YEAR}`, `हिंदू कैलेंडर ${YEAR}`)}</Link>{t(', and for fasts the ', ' देखें, और व्रतों के लिए ')}<Link to={`/ekadashi-${YEAR}`}>{t(`Ekadashi ${YEAR}`, `एकादशी ${YEAR}`)}</Link>{t(' list.', ' सूची।')}</p>
        </div>
      </section>
      <Faq title={L(`Festivals ${YEAR} — questions`, `त्योहार ${YEAR} — प्रश्न-उत्तर`)} items={[
        [L(`When is Diwali in ${YEAR}?`, `${YEAR} में दिवाली कब है?`), L(`Diwali (Lakshmi Puja) is on ${fmtDate(all.diwali.date, 'en')}, with Dhanteras on ${d('dhanteras')} and Bhai Dooj on ${d('bhai-dooj')}.`, `दिवाली (लक्ष्मी पूजा) ${fmtDate(all.diwali.date, 'hi')} को है; धनतेरस ${dh('dhanteras')} और भाई दूज ${dh('bhai-dooj')} को।`)],
        [L(`When is Holi in ${YEAR}?`, `${YEAR} में होली कब है?`), L(`Holika Dahan is on ${d('holika-dahan')} and Holi with colours on ${d('holi')}.`, `होलिका दहन ${dh('holika-dahan')} और रंगों की होली ${dh('holi')} को है।`)],
        [L(`When does Navratri start in ${YEAR}?`, `${YEAR} में नवरात्रि कब शुरू है?`), L(`Chaitra Navratri begins on ${d('chaitra-navratri')} and Sharad Navratri on ${d('sharad-navratri')}.`, `चैत्र नवरात्रि ${dh('chaitra-navratri')} और शारदीय नवरात्रि ${dh('sharad-navratri')} से शुरू है।`)],
      ]} />
    </PageShell>
  );
}
