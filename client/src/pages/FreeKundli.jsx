import { useMemo, useState } from 'react';
import { Link } from '../components/LangLink.jsx';
import { DISCLAIMER, PageShell } from '../components/Layout.jsx';
import { Breadcrumb, Faq } from '../components/ui.jsx';
import KundliChart from '../components/KundliChart.jsx';
import { useT } from '../context/AppContext.jsx';
import { CITIES } from '../data/panchang.js';
import { NAKSHATRAS, RASHIS } from '../data/jyotish.js';
import { DIGNITY, kundli } from '../data/kundli.js';
import { NAK_SLUGS } from '../data/nakshatraInfo.js';

const L = (en, hi) => ({ en, hi });
const cell = { padding: '9px 10px' };
const short = (r) => L(RASHIS[r].name.en.split(' ')[0], RASHIS[r].name.hi);
const degMin = (x) => {
  const d = Math.floor(x);
  const m = Math.floor((x - d) * 60);
  return `${d}°${String(m).padStart(2, '0')}′`;
};
const fmtDate = (ms) => {
  const d = new Date(ms + 5.5 * 3600000);
  return `${String(d.getUTCDate()).padStart(2, '0')}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${d.getUTCFullYear()}`;
};
const ord = (n) => `${n}${['th', 'st', 'nd', 'rd'][n % 10 > 3 || [11, 12, 13].includes(n) ? 0 : n % 10]}`;

const HOUSES = [
  L('Self, body, health, personality', 'स्वयं, शरीर, स्वास्थ्य, व्यक्तित्व'),
  L('Wealth, family, speech, food', 'धन, कुटुंब, वाणी, भोजन'),
  L('Courage, siblings, short travel, effort', 'पराक्रम, भाई-बहन, छोटी यात्रा, प्रयास'),
  L('Mother, home, vehicles, inner peace', 'माता, घर, वाहन, मानसिक सुख'),
  L('Children, education, intelligence, past merit', 'संतान, शिक्षा, बुद्धि, पूर्व पुण्य'),
  L('Enemies, disease, debt, service', 'शत्रु, रोग, ऋण, सेवा'),
  L('Marriage, spouse, partnerships, business', 'विवाह, जीवनसाथी, साझेदारी, व्यापार'),
  L('Longevity, sudden events, hidden matters, in-laws', 'आयु, अचानक घटनाएँ, गुप्त बातें, ससुराल'),
  L('Luck, father, guru, dharma, long journeys', 'भाग्य, पिता, गुरु, धर्म, लंबी यात्रा'),
  L('Career, status, karma, authority', 'करियर, प्रतिष्ठा, कर्म, अधिकार'),
  L('Gains, income, elder siblings, wishes', 'लाभ, आय, बड़े भाई-बहन, इच्छापूर्ति'),
  L('Expenses, foreign lands, sleep, moksha', 'व्यय, विदेश, नींद, मोक्ष'),
];

export default function FreeKundli() {
  const t = useT();
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [city, setCity] = useState('jaipur');
  const [custom, setCustom] = useState({ lat: '', lon: '', off: '5.5' });
  const [input, setInput] = useState(null);
  const [err, setErr] = useState(false);
  const [open, setOpen] = useState(null);

  const onSubmit = (e) => {
    e.preventDefault();
    const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
    const tm = /^(\d{1,2}):(\d{2})/.exec(time);
    let place;
    let placeName;
    if (city === 'other') {
      const lat = parseFloat(custom.lat); const lon = parseFloat(custom.lon); const off = parseFloat(custom.off);
      if ([lat, lon, off].every(Number.isFinite) && Math.abs(lat) < 67 && Math.abs(lon) <= 180) place = { lat, lon, utcOffset: off };
      placeName = L(`${lat}°, ${lon}°`, `${lat}°, ${lon}°`);
    } else {
      const c = CITIES.find((x) => x.id === city) || CITIES[0];
      place = { lat: c.lat, lon: c.lon, utcOffset: 5.5 };
      placeName = L(c.name, c.nameHi);
    }
    if (!d || +d[1] < 1900 || +d[1] > 2100 || !tm || !place) { setErr(true); return; }
    setErr(false);
    setOpen(null);
    setInput({ name: name.trim(), date: { y: +d[1], m: +d[2], d: +d[3] }, time: { h: +tm[1], min: +tm[2] }, place, placeName, dateText: `${d[3]}-${d[2]}-${d[1]}`, timeText: `${tm[1].padStart(2, '0')}:${tm[2]}` });
    setTimeout(() => document.getElementById('result')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };

  const k = useMemo(() => (input ? kundli(input.date, input.time, input.place) : null), [input]);
  const now = Date.now();
  const md = k ? k.mahadashas.find((m) => m.start <= now && now < m.end) : null;
  const ad = md ? md.antar.find((a) => a.start <= now && now < a.end) : null;

  const chartItems = (from, signOf) => {
    const items = Array.from({ length: 12 }, () => []);
    items[(from.asc - from.sign + 12) % 12].push({ label: t('Asc', 'लग्न'), hl: true });
    k.planets.forEach((p) => {
      const h = (signOf(p) - from.sign + 12) % 12;
      items[h].push({ label: `${t(p.short)}${p.retro && p.id !== 'rahu' && p.id !== 'ketu' ? '*' : ''}`, hl: p.id === 'moon' && from.moon });
    });
    return items;
  };
  const signsFrom = (s) => Array.from({ length: 12 }, (_, h) => (s + h) % 12);

  const notes = [];
  if (k) {
    k.planets.forEach((p) => {
      if (p.dignity === 'exalted') notes.push(L(`${p.name.en} is exalted in ${short(p.sign).en} (${ord(p.house)} house) — a strong planet that gives good results for that house.`, `${p.name.hi} ${short(p.sign).hi} में उच्च का है (${p.house}वाँ भाव) — यह बलवान ग्रह उस भाव के शुभ फल देता है।`));
      if (p.dignity === 'debilitated') notes.push(L(`${p.name.en} is debilitated in ${short(p.sign).en} (${ord(p.house)} house). Check for neecha-bhanga (cancellation) before judging it weak.`, `${p.name.hi} ${short(p.sign).hi} में नीच का है (${p.house}वाँ भाव)। कमज़ोर मानने से पहले नीचभंग योग देखें।`));
      if (p.combust) notes.push(L(`${p.name.en} is combust (too close to the Sun), which weakens its independent results.`, `${p.name.hi} अस्त है (सूर्य के बहुत पास), जिससे इसके स्वतंत्र फल कमज़ोर होते हैं।`));
    });
    const mars = k.planets.find((p) => p.id === 'mars');
    if ([1, 4, 7, 8, 12].includes(mars.house)) notes.push(L(`Mars is in the ${ord(mars.house)} house from the Lagna — Manglik by the usual rule. See the Manglik calculator for softening factors.`, `मंगल लग्न से ${mars.house}वें भाव में है — सामान्य नियम से मांगलिक। परिहार के लिए मांगलिक कैलकुलेटर देखें।`));
  }

  return (
    <PageShell
      title={L('Free Kundli Online — Janam Kundli with Lagna Chart, Navamsa & Dasha', 'फ्री कुंडली ऑनलाइन — लग्न चार्ट, नवांश और दशा सहित जन्म कुंडली')}
      description={L('Free janam kundli by date, time and place of birth: North Indian Lagna, Moon and Navamsa charts, all nine planets with sign, degree, nakshatra and house, and the Vimshottari dasha with antardashas.', 'जन्म तिथि, समय और स्थान से मुफ़्त जन्म कुंडली: उत्तर भारतीय लग्न, चंद्र और नवांश चार्ट, नौ ग्रहों की राशि, अंश, नक्षत्र और भाव, और अंतर्दशा सहित विंशोत्तरी दशा।')}
      disclaimer={DISCLAIMER.jyotish}
      seed={262}
    >
      <section className="hero">
        <div className="wrap stack" style={{ '--gap': '24px' }}>
          <Breadcrumb items={[{ label: L('Vedic', 'वैदिक'), to: '/vedic-astrology' }, { label: L('Free Kundli', 'फ्री कुंडली') }]} />
          <h1 className="h1 rise">{t('Free', 'फ्री')} <em>{t('Janam Kundli', 'जन्म कुंडली')}</em></h1>
          <p className="lead" style={{ maxWidth: 760 }}>{t('Enter the date, exact time and place of birth to make your Vedic birth chart: Lagna chart, Moon chart and Navamsa in the North Indian style, the position of all nine planets, and your Vimshottari mahadasha and antardasha dates. Calculated in your browser with the Lahiri ayanamsa — nothing is stored.', 'जन्म तिथि, सही समय और स्थान डालकर अपनी वैदिक जन्म कुंडली बनाएँ: उत्तर भारतीय शैली में लग्न चार्ट, चंद्र चार्ट और नवांश, नौ ग्रहों की स्थिति, और विंशोत्तरी महादशा व अंतर्दशा की तारीखें। गणना लाहिड़ी अयनांश से आपके ब्राउज़र में होती है — कुछ भी सेव नहीं होता।')}</p>
          <form onSubmit={onSubmit} className="card" style={{ padding: 'clamp(18px,3vw,26px)', gap: 14 }} noValidate>
            <div className="grid" style={{ '--min': '190px', '--gap': '12px' }}>
              <label className="field">{t('Name (optional)', 'नाम (वैकल्पिक)')}<input className="input" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} /></label>
              <label className="field">{t('Date of birth', 'जन्म तिथि')}<input type="date" className="input" min="1900-01-01" max="2100-12-31" value={date} onChange={(e) => setDate(e.target.value)} /></label>
              <label className="field">{t('Time of birth', 'जन्म समय')}<input type="time" className="input" value={time} onChange={(e) => setTime(e.target.value)} /></label>
              <label className="field">{t('Place of birth', 'जन्म स्थान')}
                <select className="input" value={city} onChange={(e) => setCity(e.target.value)}>
                  {CITIES.map((c) => <option key={c.id} value={c.id}>{t(c.name, c.nameHi)}</option>)}
                  <option value="other">{t('Other place (enter coordinates)', 'दूसरी जगह (निर्देशांक डालें)')}</option>
                </select>
              </label>
            </div>
            {city === 'other' && (
              <div className="grid" style={{ '--min': '140px', '--gap': '12px' }}>
                <label className="field">{t('Latitude (north +)', 'अक्षांश (उत्तर +)')}<input className="input" inputMode="decimal" placeholder="26.91" value={custom.lat} onChange={(e) => setCustom({ ...custom, lat: e.target.value })} /></label>
                <label className="field">{t('Longitude (east +)', 'देशांतर (पूर्व +)')}<input className="input" inputMode="decimal" placeholder="75.79" value={custom.lon} onChange={(e) => setCustom({ ...custom, lon: e.target.value })} /></label>
                <label className="field">{t('UTC offset (hours)', 'UTC अंतर (घंटे)')}<input className="input" inputMode="decimal" placeholder="5.5" value={custom.off} onChange={(e) => setCustom({ ...custom, off: e.target.value })} /></label>
              </div>
            )}
            {err && <p role="alert" style={{ color: 'var(--gold-2)', margin: 0 }}>{t('Please enter the date, time and a valid place of birth.', 'कृपया जन्म तिथि, समय और सही स्थान डालें।')}</p>}
            <div><button type="submit" className="btn">{t('Make my kundli', 'कुंडली बनाएँ')}</button></div>
          </form>
        </div>
      </section>

      {k && (
        <section id="result" className="band">
          <div className="wrap section stack" style={{ '--gap': '24px' }}>
            <div className="row between" style={{ '--gap': '12px', alignItems: 'baseline' }}>
              <h2 className="h2" style={{ margin: 0 }}>{input.name ? t(`Kundli of ${input.name}`, `${input.name} की कुंडली`) : t('Your kundli', 'आपकी कुंडली')}</h2>
              <span className="muted" style={{ fontSize: 14 }}>{input.dateText} · {input.timeText} · {t(input.placeName)}</span>
            </div>
            <div className="grid" style={{ '--min': '180px', '--gap': '10px' }}>
              {[
                [t('Lagna (Ascendant)', 'लग्न'), `${t(short(k.lagnaSign))} ${degMin(k.lagnaDeg)}`],
                [t('Rashi (Moon sign)', 'राशि (चंद्र राशि)'), t(RASHIS[k.rashi].name)],
                [t('Nakshatra', 'नक्षत्र'), <><Link key="n" to={`/nakshatra/${NAK_SLUGS[k.nakshatra]}`}>{t(NAKSHATRAS[k.nakshatra].name)}</Link> · {t(`pada ${k.pada}`, `चरण ${k.pada}`)}</>],
                [t('Sun sign (sidereal)', 'सूर्य राशि (निरयन)'), t(RASHIS[k.sunRashi].name)],
                [t('Name letter', 'नाम अक्षर'), t(k.syllable).split(', ')[k.pada - 1]],
                [t('Running dasha', 'चल रही दशा'), md ? `${t(md.lord)}${ad ? ` / ${t(ad.lord)}` : ''}` : '—'],
              ].map(([a, b]) => (
                <div key={a} className="card" style={{ padding: '14px 18px', gap: 4 }}>
                  <span className="eyebrow" style={{ letterSpacing: '.18em', fontSize: 11 }}>{a}</span>
                  <span style={{ fontSize: 17 }}>{b}</span>
                </div>
              ))}
            </div>

            <div className="grid" style={{ '--min': '260px', '--gap': '24px' }}>
              <KundliChart title={t('Lagna chart (D-1)', 'लग्न कुंडली (D-1)')} signs={signsFrom(k.lagnaSign)} items={chartItems({ sign: k.lagnaSign, asc: k.lagnaSign }, (p) => p.sign)} />
              <KundliChart title={t('Moon chart (Chandra kundli)', 'चंद्र कुंडली')} signs={signsFrom(k.rashi)} items={chartItems({ sign: k.rashi, asc: k.lagnaSign, moon: true }, (p) => p.sign)} />
              <KundliChart title={t('Navamsa (D-9)', 'नवांश कुंडली (D-9)')} signs={signsFrom(k.lagnaNav)} items={chartItems({ sign: k.lagnaNav, asc: k.lagnaNav }, (p) => p.nav)} />
            </div>
            <p className="muted" style={{ fontSize: 13, margin: 0 }}>{t('Numbers are signs (1 = Aries … 12 = Pisces); the top diamond is the 1st house and houses run anticlockwise. * = retrograde.', 'अंक राशियाँ हैं (1 = मेष … 12 = मीन); ऊपर का बीच वाला खाना पहला भाव है और भाव उलटी दिशा (वामावर्त) में चलते हैं। * = वक्री।')}</p>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(13px,3.6vw,15px)' }}>
                <thead><tr style={{ textAlign: 'left' }}><th style={cell}>{t('Planet', 'ग्रह')}</th><th style={cell}>{t('Sign', 'राशि')}</th><th style={cell}>{t('Degree', 'अंश')}</th><th style={cell}>{t('Nakshatra', 'नक्षत्र')}</th><th style={cell}>{t('House', 'भाव')}</th><th style={cell}>{t('Status', 'स्थिति')}</th></tr></thead>
                <tbody>
                  <tr style={{ borderTop: '1px solid var(--line)' }}>
                    <td style={{ ...cell, color: 'var(--gold-2)' }}>{t('Lagna', 'लग्न')}</td><td style={cell}>{t(short(k.lagnaSign))}</td><td style={cell}>{degMin(k.lagnaDeg)}</td><td className="muted" style={cell}>{t(NAKSHATRAS[Math.floor(k.lagna / (40 / 3))].name)}</td><td style={cell}>1</td><td style={cell} />
                  </tr>
                  {k.planets.map((p) => (
                    <tr key={p.id} style={{ borderTop: '1px solid var(--line)' }}>
                      <td style={cell}>{t(p.name)}</td>
                      <td style={cell}>{t(short(p.sign))}</td>
                      <td style={cell}>{degMin(p.deg)}</td>
                      <td className="muted" style={cell}>{t(NAKSHATRAS[p.nak].name)} {p.pada}</td>
                      <td style={cell}>{p.house}</td>
                      <td className="muted" style={{ ...cell, fontSize: 13 }}>{[p.dignity && t(DIGNITY[p.dignity]), p.retro && p.id !== 'rahu' && p.id !== 'ketu' && t('Retrograde', 'वक्री'), p.combust && t('Combust', 'अस्त')].filter(Boolean).join(', ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {notes.length > 0 && (
              <div className="stack" style={{ '--gap': '8px' }}>
                <h3 className="serif" style={{ fontSize: 22, margin: 0, fontWeight: 500 }}>{t('Points to note in this chart', 'इस कुंडली की ध्यान देने योग्य बातें')}</h3>
                {notes.map((x) => <p key={x.en} className="body" style={{ margin: 0 }}>• {t(x)}</p>)}
              </div>
            )}

            <div className="stack" style={{ '--gap': '10px' }}>
              <h3 className="serif" style={{ fontSize: 22, margin: 0, fontWeight: 500 }}>{t('Vimshottari dasha', 'विंशोत्तरी दशा')}</h3>
              <p className="muted" style={{ fontSize: 14, margin: 0 }}>{t(`Birth in ${NAKSHATRAS[k.nakshatra].name.en} starts life in the ${k.dashaLord.en} mahadasha, with ${k.balanceYears.toFixed(1)} years left at birth. Tap a mahadasha for its antardashas.`, `${NAKSHATRAS[k.nakshatra].name.hi} में जन्म से जीवन ${k.dashaLord.hi} महादशा से शुरू होता है, जिसके जन्म के समय ${k.balanceYears.toFixed(1)} वर्ष बचे थे। अंतर्दशा देखने के लिए किसी महादशा पर टैप करें।`)}</p>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(13px,3.6vw,15px)' }}>
                  <thead><tr style={{ textAlign: 'left' }}><th style={cell}>{t('Mahadasha', 'महादशा')}</th><th style={cell}>{t('From', 'से')}</th><th style={cell}>{t('To', 'तक')}</th></tr></thead>
                  <tbody>
                    {k.mahadashas.map((m, i) => (
                      [
                        <tr key={`m${i}`} style={{ borderTop: '1px solid var(--line)', background: m === md ? 'var(--bg-hover)' : undefined }}>
                          <td style={cell}>
                            <button type="button" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} style={{ background: 'none', border: 0, padding: 0, color: m === md ? 'var(--gold-2)' : 'inherit', font: 'inherit', cursor: 'pointer', textAlign: 'left' }}>
                              {open === i ? '▾' : '▸'} {t(m.lord)}{m === md ? t(' (now)', ' (अभी)') : ''}
                            </button>
                          </td>
                          <td className="muted" style={cell}>{fmtDate(m.start)}</td>
                          <td className="muted" style={cell}>{fmtDate(m.end)}</td>
                        </tr>,
                        open === i && m.antar.map((a, j) => (
                          <tr key={`a${i}-${j}`} style={{ fontSize: 13, color: a === ad ? 'var(--gold-2)' : undefined }}>
                            <td style={{ ...cell, paddingLeft: 30 }}>{t(m.lord)} / {t(a.lord)}</td>
                            <td className="muted" style={cell}>{fmtDate(a.start)}</td>
                            <td className="muted" style={cell}>{fmtDate(a.end)}</td>
                          </tr>
                        )),
                      ]
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {k.nearBoundary && <p className="muted" style={{ fontSize: 14, margin: 0 }}>{t('The Moon is close to the edge of a sign or nakshatra, so a few minutes’ difference in birth time can change the rashi, nakshatra or dasha. Double-check the time.', 'चंद्रमा राशि या नक्षत्र की सीमा के पास है, इसलिए जन्म समय में कुछ मिनट का अंतर राशि, नक्षत्र या दशा बदल सकता है। समय दोबारा जाँच लें।')}</p>}
            <div className="row" style={{ '--gap': '12px' }}>
              <button type="button" className="btn-ghost btn-sm" onClick={() => window.print()}>{t('Print / save as PDF', 'प्रिंट / PDF सेव करें')}</button>
              <Link to="/manglik-dosha-calculator" className="btn-ghost btn-sm">{t('Manglik check', 'मांगलिक जाँच')}</Link>
              <Link to="/sade-sati-calculator" className="btn-ghost btn-sm">{t('Sade Sati check', 'साढ़ेसाती जाँच')}</Link>
              <Link to="/book" className="btn btn-sm">{t('Get this kundli read by Pt. Rajneesh Sharma', 'पं. रजनीश शर्मा से कुंडली पढ़वाएँ')}</Link>
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap stack prose" style={{ '--gap': '14px', maxWidth: 900 }}>
          <h2 className="h2">{t('What a janam kundli', 'जन्म कुंडली')} <em>{t('shows', 'क्या दिखाती है')}</em></h2>
          <p>{t('A janam kundli is a map of the sky at the moment and place of birth. The Lagna — the sign rising on the eastern horizon — becomes the 1st house, and the other eleven signs follow as the remaining houses. Each of the nine grahas sits in one of these houses, and the house, the sign and the planets it meets decide which area of life that planet works through.', 'जन्म कुंडली जन्म के समय और स्थान पर आकाश का नक्शा है। लग्न — पूर्वी क्षितिज पर उदित राशि — पहला भाव बनता है, और बाकी ग्यारह राशियाँ क्रम से बाकी भाव बनती हैं। नौ ग्रहों में से हर एक किसी भाव में बैठता है, और वह भाव, राशि और साथ के ग्रह तय करते हैं कि वह ग्रह जीवन के किस क्षेत्र में फल देगा।')}</p>
          <p>{t('The Lagna changes roughly every two hours, which is why the exact birth time matters so much: a difference of a few minutes near a sign boundary gives a different Lagna and a different set of houses. The Moon chart (Chandra kundli) uses the Moon’s sign as the 1st house and is read alongside the Lagna chart, especially for transits like Sade Sati. The Navamsa (D-9) divides each sign into nine parts; it is the main chart for marriage and shows the real strength of each planet.', 'लग्न लगभग हर दो घंटे में बदलता है, इसीलिए सही जन्म समय इतना ज़रूरी है: राशि की सीमा के पास कुछ मिनट का अंतर अलग लग्न और अलग भाव देता है। चंद्र कुंडली में चंद्र राशि को पहला भाव माना जाता है और इसे लग्न कुंडली के साथ पढ़ा जाता है, खासकर साढ़ेसाती जैसे गोचर के लिए। नवांश (D-9) हर राशि को नौ भागों में बाँटता है; यह विवाह की मुख्य कुंडली है और हर ग्रह का असली बल दिखाती है।')}</p>
          <p>{t('The Vimshottari dasha is the timeline of the chart. It starts from the lord of the birth nakshatra and runs through all nine planets over 120 years. The running mahadasha and antardasha show which planets are “switched on” now, so a reading always combines the chart with the dasha and the current transits.', 'विंशोत्तरी दशा कुंडली की समय-रेखा है। यह जन्म नक्षत्र के स्वामी से शुरू होकर 120 वर्षों में नौ ग्रहों से गुज़रती है। चल रही महादशा और अंतर्दशा बताती हैं कि अभी कौन-से ग्रह सक्रिय हैं, इसलिए फलादेश हमेशा कुंडली, दशा और वर्तमान गोचर को मिलाकर होता है।')}</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap section stack" style={{ '--gap': '18px', maxWidth: 900 }}>
          <h2 className="h2">{t('The 12 houses', '12 भाव')} <em>{t('of the kundli', 'कुंडली के')}</em></h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(13px,3.6vw,15px)' }}>
              <tbody>
                {HOUSES.map((h, i) => (
                  <tr key={h.en} style={{ borderTop: '1px solid var(--line)' }}>
                    <td style={{ ...cell, whiteSpace: 'nowrap', color: 'var(--gold-2)' }}>{t(`${ord(i + 1)} house`, `${i + 1}वाँ भाव`)}</td>
                    <td style={cell}>{t(h)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Faq title={L('Free kundli — questions', 'फ्री कुंडली — प्रश्न-उत्तर')} items={[
        [L('How accurate is this free kundli?', 'यह फ्री कुंडली कितनी सटीक है?'), L('The Moon and Lagna are calculated to within a few arc-minutes and the other planets to a fraction of a degree, using the Lahiri (Chitrapaksha) ayanamsa adopted by the Government of India. That is enough for signs, houses, nakshatras and dashas; for the exact degree of a planet very close to a sign boundary, confirm with a professional ephemeris.', 'चंद्रमा और लग्न की गणना कुछ कला तक और बाकी ग्रहों की एक अंश के छोटे हिस्से तक सटीक है, भारत सरकार द्वारा अपनाए लाहिड़ी (चित्रपक्ष) अयनांश से। राशि, भाव, नक्षत्र और दशा के लिए यह पर्याप्त है; राशि की सीमा के बहुत पास किसी ग्रह के सटीक अंश के लिए व्यावसायिक पंचांग से पुष्टि करें।')],
        [L('What if I do not know my exact birth time?', 'अगर सही जन्म समय पता न हो तो?'), L('The planets’ signs and the Moon sign usually stay the same through the day, but the Lagna and houses change every two hours or so. Use the closest time you know and read the Moon chart; an astrologer can also rectify the birth time from life events.', 'ग्रहों की राशि और चंद्र राशि आमतौर पर पूरे दिन वही रहती है, पर लग्न और भाव लगभग हर दो घंटे में बदलते हैं। जो सबसे नज़दीकी समय पता हो वह डालें और चंद्र कुंडली पढ़ें; ज्योतिषी जीवन की घटनाओं से जन्म समय का शोधन भी कर सकते हैं।')],
        [L('Is my birth data saved?', 'क्या मेरा जन्म विवरण सेव होता है?'), L('No. The kundli is calculated entirely in your browser; the date, time and place are not sent to our server.', 'नहीं। कुंडली पूरी तरह आपके ब्राउज़र में बनती है; तिथि, समय और स्थान हमारे सर्वर पर नहीं भेजे जाते।')],
        [L('What is the difference between Lagna and Rashi?', 'लग्न और राशि में क्या अंतर है?'), L('Lagna is the sign rising in the east at birth and sets up the houses. Rashi is the sign the Moon was in — the sign used for daily horoscopes, Sade Sati and name letters.', 'लग्न जन्म के समय पूर्व में उदित राशि है और भाव तय करता है। राशि वह है जिसमें चंद्रमा था — इसी से दैनिक राशिफल, साढ़ेसाती और नाम अक्षर देखे जाते हैं।')],
      ]} />

      <section className="section-tight">
        <div className="wrap row" style={{ '--gap': '12px' }}>
          <Link to="/guna-milan-calculator" className="btn-ghost btn-sm">{t('Guna Milan Calculator', 'गुण मिलान कैलकुलेटर')}</Link>
          <Link to="/rashi-nakshatra-calculator" className="btn-ghost btn-sm">{t('Rashi & Nakshatra Calculator', 'राशि और नक्षत्र कैलकुलेटर')}</Link>
          <Link to="/numerology-calculator" className="btn-ghost btn-sm">{t('Numerology Calculator', 'अंक ज्योतिष कैलकुलेटर')}</Link>
          <Link to="/rashifal-2027" className="btn-ghost btn-sm">{t('Rashifal 2027', 'राशिफल 2027')}</Link>
        </div>
      </section>
    </PageShell>
  );
}
