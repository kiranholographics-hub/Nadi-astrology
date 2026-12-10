import { useMemo, useState } from 'react';
import { Link } from '../components/LangLink.jsx';
import { DISCLAIMER, PageShell } from '../components/Layout.jsx';
import { Breadcrumb, Faq } from '../components/ui.jsx';
import { useApp, useT } from '../context/AppContext.jsx';
import { CITIES } from '../data/panchang.js';
import { NAK_SLUGS } from '../data/nakshatraInfo.js';
import { DASHA, NAKSHATRAS, RASHIS, birthChart, dms } from '../data/jyotish.js';

const L = (en, hi) => ({ en, hi });
const cell = { padding: '10px 12px' };

function parseInput(dateStr, timeStr) {
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr || '');
  const t = /^(\d{1,2}):(\d{2})/.exec(timeStr || '');
  if (!d) return null;
  return { date: { y: +d[1], m: +d[2], d: +d[3] }, time: t ? { h: +t[1], min: +t[2] } : null };
}

export default function RashiCalculator() {
  const t = useT();
  const { lang } = useApp();
  const [dateStr, setDateStr] = useState('');
  const [timeStr, setTimeStr] = useState('');
  const [noTime, setNoTime] = useState(false);
  const [placeId, setPlaceId] = useState('jaipur');
  const [custom, setCustom] = useState({ lat: '', lon: '', utcOffset: '5.5' });
  const [submitted, setSubmitted] = useState(null);

  const place = useMemo(() => {
    if (placeId !== 'other') {
      const c = CITIES.find((x) => x.id === placeId) || CITIES[0];
      return { lat: c.lat, lon: c.lon, utcOffset: 5.5, label: t(c.name, c.nameHi) };
    }
    const lat = parseFloat(custom.lat);
    const lon = parseFloat(custom.lon);
    const off = parseFloat(custom.utcOffset);
    return Number.isFinite(lat) && Number.isFinite(lon) && Number.isFinite(off) && Math.abs(lat) < 67 ? { lat, lon, utcOffset: off, label: `${lat}, ${lon}` } : null;
  }, [placeId, custom, t]);

  const result = useMemo(() => {
    if (!submitted) return null;
    const { date, time, place: p, noTime: nt } = submitted;
    if (nt) {
      const a = birthChart(date, { h: 0, min: 0 }, p);
      const b = birthChart(date, { h: 23, min: 59 }, p);
      const mid = birthChart(date, { h: 12, min: 0 }, p);
      return { ...mid, noTime: true, start: a, end: b };
    }
    return birthChart(date, time, p);
  }, [submitted]);

  const onSubmit = (e) => {
    e.preventDefault();
    const parsed = parseInput(dateStr, timeStr);
    if (!parsed || !place || (!noTime && !parsed.time) || parsed.date.y < 1900 || parsed.date.y > 2100) return;
    setSubmitted({ date: parsed.date, time: parsed.time, place, noTime });
    setTimeout(() => document.getElementById('result')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };

  const fmtDate = (ms) => new Date(ms).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const years = (y) => {
    const whole = Math.floor(y);
    const months = Math.floor((y - whole) * 12);
    const days = Math.round(((y - whole) * 12 - months) * 30.44);
    return t(`${whole} y ${months} m ${days} d`, `${whole} वर्ष ${months} माह ${days} दिन`);
  };

  const box = (label, value, sub) => (
    <div className="card" style={{ padding: 22, gap: 6 }}>
      <span className="eyebrow" style={{ letterSpacing: '.2em', fontSize: 12 }}>{label}</span>
      <span className="serif" style={{ fontSize: 28, color: 'var(--gold-2)' }}>{value}</span>
      {sub && <span className="muted" style={{ fontSize: 14 }}>{sub}</span>}
    </div>
  );

  const r = result;
  const sameDay = r?.noTime && r.start.rashi === r.end.rashi && r.start.nakshatra === r.end.nakshatra;

  return (
    <PageShell
      title={L('Rashi & Nakshatra Calculator — Moon Sign, Nakshatra, Lagna by Date of Birth', 'राशि और नक्षत्र कैलकुलेटर — जन्म तिथि से चंद्र राशि, नक्षत्र, लग्न')}
      description={L('Free Vedic calculator: find your Moon sign (rashi), nakshatra and pada, name letters, Lagna and the Vimshottari dasha running at birth from your date, time and place of birth.', 'मुफ़्त वैदिक कैलकुलेटर: जन्म तिथि, समय और स्थान से अपनी चंद्र राशि, नक्षत्र और चरण, नाम अक्षर, लग्न और जन्म के समय की विंशोत्तरी दशा जानें।')}
      disclaimer={DISCLAIMER.jyotish}
      seed={163}
    >
      <section className="hero">
        <div className="wrap stack" style={{ '--gap': '26px' }}>
          <Breadcrumb items={[{ label: L('Rashi & Nakshatra Calculator', 'राशि और नक्षत्र कैलकुलेटर') }]} />
          <h1 className="h1 rise">{t('Find your', 'अपनी')} <em>{t('Rashi & Nakshatra', 'राशि और नक्षत्र')}</em> {t('', 'जानें')}</h1>
          <p className="lead" style={{ maxWidth: 720 }}>{t('Enter the date, time and place of birth. You get the Moon sign (rashi) used in Vedic astrology, the nakshatra and its pada, the traditional first letters for a name, the Lagna (ascendant) and the dasha you were born in — worked out with the Lahiri ayanamsa, as in Indian panchangs.', 'जन्म की तारीख, समय और स्थान डालें। आपको वैदिक ज्योतिष वाली चंद्र राशि, नक्षत्र और उसका चरण, नाम के पारंपरिक पहले अक्षर, लग्न और जन्म के समय चल रही दशा मिलेगी — लाहिड़ी अयनांश से, जैसे भारतीय पंचांगों में।')}</p>

          <form onSubmit={onSubmit} className="card" style={{ padding: 'clamp(18px,3vw,28px)', gap: 16 }}>
            <div className="grid" style={{ '--min': '200px', '--gap': '14px' }}>
              <label className="field">{t('Date of birth', 'जन्म तिथि')}
                <input type="date" className="input" required min="1900-01-01" max="2100-12-31" value={dateStr} onChange={(e) => setDateStr(e.target.value)} />
              </label>
              <label className="field">{t('Time of birth', 'जन्म समय')}
                <input type="time" className="input" required={!noTime} disabled={noTime} value={timeStr} onChange={(e) => setTimeStr(e.target.value)} />
              </label>
              <label className="field">{t('Place of birth', 'जन्म स्थान')}
                <select className="input" value={placeId} onChange={(e) => setPlaceId(e.target.value)}>
                  {CITIES.map((c) => <option key={c.id} value={c.id}>{t(c.name, c.nameHi)}</option>)}
                  <option value="other">{t('Other place (enter coordinates)', 'दूसरी जगह (निर्देशांक डालें)')}</option>
                </select>
              </label>
            </div>
            {placeId === 'other' && (
              <div className="grid" style={{ '--min': '160px', '--gap': '14px' }}>
                <label className="field">{t('Latitude (north +)', 'अक्षांश (उत्तर +)')}<input className="input" inputMode="decimal" placeholder="26.91" value={custom.lat} onChange={(e) => setCustom({ ...custom, lat: e.target.value })} required /></label>
                <label className="field">{t('Longitude (east +)', 'देशांतर (पूर्व +)')}<input className="input" inputMode="decimal" placeholder="75.79" value={custom.lon} onChange={(e) => setCustom({ ...custom, lon: e.target.value })} required /></label>
                <label className="field">{t('UTC offset at birth (hours)', 'जन्म के समय UTC अंतर (घंटे)')}<input className="input" inputMode="decimal" placeholder="5.5" value={custom.utcOffset} onChange={(e) => setCustom({ ...custom, utcOffset: e.target.value })} required /></label>
              </div>
            )}
            <label style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 14, color: 'var(--muted)' }}>
              <input type="checkbox" checked={noTime} onChange={(e) => setNoTime(e.target.checked)} />
              {t('I don’t know the birth time', 'मुझे जन्म समय नहीं पता')}
            </label>
            <div><button type="submit" className="btn">{t('Calculate', 'गणना करें')}</button></div>
          </form>
        </div>
      </section>

      {r && (
        <section id="result" className="band">
          <div className="wrap section stack" style={{ '--gap': '26px' }}>
            <h2 className="h2">{t('Your', 'आपकी')} <em>{t('result', 'गणना')}</em></h2>
            {r.noTime && (
              <p className="body" style={{ color: 'var(--gold-2)' }}>{sameDay
                ? t('Without a birth time: the Moon stayed in the same rashi and nakshatra all day, so these are reliable. The pada, Lagna and dasha balance need the time and are not shown.', 'जन्म समय के बिना: चंद्रमा पूरे दिन एक ही राशि और नक्षत्र में रहा, इसलिए ये भरोसेमंद हैं। चरण, लग्न और दशा शेष के लिए समय चाहिए, इसलिए वे नहीं दिखाए गए।')
                : t(`Without a birth time: the Moon moved during this day — from ${RASHIS[r.start.rashi].name.en}, ${NAKSHATRAS[r.start.nakshatra].name.en} at midnight to ${RASHIS[r.end.rashi].name.en}, ${NAKSHATRAS[r.end.nakshatra].name.en} by the end of the day. The noon position is shown; the birth time decides which one is yours.`, `जन्म समय के बिना: इस दिन चंद्रमा बदला — आधी रात को ${RASHIS[r.start.rashi].name.hi}, ${NAKSHATRAS[r.start.nakshatra].name.hi} से दिन के अंत तक ${RASHIS[r.end.rashi].name.hi}, ${NAKSHATRAS[r.end.nakshatra].name.hi}। दोपहर की स्थिति दिखाई गई है; आपकी कौन-सी है, यह जन्म समय तय करेगा।`)}</p>
            )}
            <div className="grid" style={{ '--min': '220px', '--gap': '14px' }}>
              {box(t('Moon sign (Rashi)', 'चंद्र राशि'), t(RASHIS[r.rashi].name), `${t('Lord', 'स्वामी')}: ${t(RASHIS[r.rashi].lord)} · ${t('Moon at', 'चंद्रमा')} ${dms(r.moon)}`)}
              {box(t('Nakshatra', 'नक्षत्र'), `${t(NAKSHATRAS[r.nakshatra].name)}${r.noTime ? '' : ` · ${t('pada', 'चरण')} ${r.pada}`}`, `${t('Lord', 'स्वामी')}: ${t(NAKSHATRAS[r.nakshatra].lord)}`)}
              {box(t('Name letters', 'नाम अक्षर'), r.noTime ? t(NAKSHATRAS[r.nakshatra].syllables) : t(NAKSHATRAS[r.nakshatra].syllables).split(', ')[r.pada - 1], r.noTime ? t('One per pada', 'हर चरण का एक') : `${t('All four for this nakshatra', 'इस नक्षत्र के चारों')}: ${t(NAKSHATRAS[r.nakshatra].syllables)}`)}
              {box(t('Sun sign (Vedic)', 'सूर्य राशि (वैदिक)'), t(RASHIS[r.sunRashi].name), t('Sidereal — often one sign behind the western sun sign', 'निरयन — अक्सर पश्चिमी सूर्य राशि से एक पीछे'))}
              {!r.noTime && box(t('Lagna (Ascendant)', 'लग्न'), t(RASHIS[r.lagnaRashi].name), `${dms(r.lagna)} · ${t('changes about every 2 hours', 'लगभग हर 2 घंटे में बदलता है')}`)}
              {!r.noTime && box(t('Dasha at birth', 'जन्म के समय दशा'), t(r.dashaLord), `${t('Balance', 'शेष')}: ${years(r.balanceYears)}`)}
            </div>
            {r.nearBoundary && !r.noTime && (
              <p className="muted" style={{ fontSize: 14 }}>{t('The Moon was close to the edge of a sign or nakshatra at this time. A few minutes’ difference in the birth time can change the result — check the exact time from the birth certificate.', 'इस समय चंद्रमा किसी राशि या नक्षत्र की सीमा के पास था। जन्म समय में कुछ मिनट के अंतर से परिणाम बदल सकता है — जन्म प्रमाण-पत्र से सही समय देखें।')}</p>
            )}
            {!r.noTime && (
              <div className="stack" style={{ '--gap': '10px' }}>
                <h3 className="serif" style={{ fontSize: 24, margin: 0, fontWeight: 500 }}>{t('Vimshottari Mahadasha periods', 'विंशोत्तरी महादशा')}</h3>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 15 }}>
                    <thead><tr style={{ textAlign: 'left' }}><th style={cell}>{t('Mahadasha', 'महादशा')}</th><th style={cell}>{t('From', 'से')}</th><th style={cell}>{t('To', 'तक')}</th></tr></thead>
                    <tbody>
                      {r.dashas.map((d) => {
                        const on = Date.now() >= d.start && Date.now() < d.end;
                        return (
                          <tr key={d.start} style={{ borderTop: '1px solid var(--line)', background: on ? 'var(--bg-hover)' : undefined }}>
                            <td style={cell}>{t(d.lord)}{on && <span className="chip" style={{ marginLeft: 8, padding: '2px 8px', fontSize: 11 }}>{t('Running now', 'अभी चल रही')}</span>}</td>
                            <td className="muted" style={{ ...cell, whiteSpace: 'nowrap' }}>{fmtDate(d.start)}</td>
                            <td className="muted" style={{ ...cell, whiteSpace: 'nowrap' }}>{fmtDate(d.end)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            <div className="card" style={{ padding: 24, gap: 12 }}>
              <p className="body" style={{ margin: 0 }}>{t('This is the starting point of a horoscope. What the rashi, nakshatra and running dasha mean for career, marriage or health depends on the whole chart — the houses, the other planets and the current transits.', 'यह कुंडली की शुरुआत है। राशि, नक्षत्र और चल रही दशा का करियर, विवाह या स्वास्थ्य पर क्या असर है, यह पूरी कुंडली पर निर्भर करता है — भाव, बाकी ग्रह और अभी का गोचर।')}</p>
              <div className="row" style={{ '--gap': '12px' }}>
                <Link to="/vedic-astrology" className="btn btn-sm">{t('Get your full chart read', 'पूरी कुंडली दिखाएँ')}</Link>
                <Link to="/kundli-milan" className="btn-ghost btn-sm">{t('Kundli matching for marriage', 'विवाह के लिए कुंडली मिलान')}</Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap stack" style={{ '--gap': '22px', maxWidth: 900 }}>
          <h2 className="h2">{t('Rashi, nakshatra and Lagna —', 'राशि, नक्षत्र और लग्न —')} <em>{t('what is the difference?', 'क्या फ़र्क है?')}</em></h2>
          <div className="prose">
            <p>{t('In Vedic astrology your rashi is the sign the Moon was in at birth, not the Sun. The Moon stands for the mind, and it is the rashi that panchangs, daily horoscopes, Sade Sati and kundli matching go by. The Moon changes sign about every two and a quarter days, so the date alone usually gives it — but near a change, the time decides.', 'वैदिक ज्योतिष में आपकी राशि वह है जिसमें जन्म के समय चंद्रमा था, सूर्य नहीं। चंद्रमा मन का कारक है, और पंचांग, दैनिक राशिफल, साढ़ेसाती और कुंडली मिलान सब इसी राशि से चलते हैं। चंद्रमा लगभग सवा दो दिन में राशि बदलता है, इसलिए अक्सर तारीख से ही राशि मिल जाती है — पर बदलाव के पास, समय तय करता है।')}</p>
            <p>{t('The sky is also divided into 27 nakshatras of 13°20′ each, and every nakshatra into four padas of 3°20′. The pada gives the traditional first syllable for a child’s name, and the nakshatra’s lord decides the first Vimshottari mahadasha of life. Nakshatras are used in guna milan (Nadi, Gana and Yoni all come from them) and for choosing muhurats.', 'आकाश 27 नक्षत्रों में बँटा है, हर एक 13°20′ का, और हर नक्षत्र चार चरणों में, हर चरण 3°20′ का। चरण से बच्चे के नाम का पारंपरिक पहला अक्षर निकलता है, और नक्षत्र का स्वामी जीवन की पहली विंशोत्तरी महादशा तय करता है। गुण मिलान में नक्षत्र का उपयोग होता है (नाड़ी, गण और योनि इन्हीं से आते हैं) और मुहूर्त चुनने में भी।')}</p>
            <p>{t('The Lagna is the sign rising on the eastern horizon at the moment of birth. It changes about every two hours, so it needs an accurate time; it fixes the twelve houses of the chart. The Sun sign here is the Vedic (sidereal) one — about 24° behind the western zodiac today, which is why it is often one sign behind the sun sign in magazines.', 'लग्न वह राशि है जो जन्म के समय पूर्वी क्षितिज पर उदय हो रही थी। यह लगभग हर दो घंटे में बदलता है, इसलिए सही समय चाहिए; इसी से कुंडली के बारह भाव तय होते हैं। यहाँ सूर्य राशि वैदिक (निरयन) है — आज पश्चिमी राशिचक्र से लगभग 24° पीछे, इसलिए अक्सर पत्रिकाओं वाली सूर्य राशि से एक राशि पीछे होती है।')}</p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap section stack" style={{ '--gap': '24px' }}>
          <h2 className="h2">{t('The 27 nakshatras,', '27 नक्षत्र,')} <em>{t('their lords and name letters', 'स्वामी और नाम अक्षर')}</em></h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 15 }}>
              <thead><tr style={{ textAlign: 'left' }}><th style={cell}>#</th><th style={cell}>{t('Nakshatra', 'नक्षत्र')}</th><th style={cell}>{t('Rashi', 'राशि')}</th><th style={cell}>{t('Lord', 'स्वामी')}</th><th style={cell}>{t('Name letters (pada 1–4)', 'नाम अक्षर (चरण 1–4)')}</th></tr></thead>
              <tbody>
                {NAKSHATRAS.map((n, i) => {
                  const a = Math.floor((i * 40) / 3 / 30);
                  const b = Math.floor(((i + 1) * 40) / 3 / 30 - 1e-9);
                  return (
                    <tr key={n.name.en} style={{ borderTop: '1px solid var(--line)' }}>
                      <td className="muted" style={cell}>{i + 1}</td>
                      <td style={{ ...cell, whiteSpace: 'nowrap' }}><Link to={`/nakshatra/${NAK_SLUGS[i]}`}>{t(n.name)}</Link></td>
                      <td className="muted" style={cell}>{a === b ? t(RASHIS[a].name) : `${t(RASHIS[a].name)} / ${t(RASHIS[b].name)}`}</td>
                      <td style={cell}>{t(n.lord)}</td>
                      <td style={cell}>{t(n.syllables)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap stack" style={{ '--gap': '24px' }}>
          <h2 className="h2">{t('The 12 rashis', '12 राशियाँ')} <em>{t('and their lords', 'और उनके स्वामी')}</em></h2>
          <div className="grid" style={{ '--min': '200px', '--gap': '10px' }}>
            {RASHIS.map((x, i) => (
              <div key={x.name.en} className="card" style={{ padding: '14px 18px', gap: 4 }}>
                <span style={{ fontWeight: 600 }}>{i + 1}. {t(x.name)}</span>
                <span className="muted">{t('Lord', 'स्वामी')}: {t(x.lord)} · {i * 30}°–{i * 30 + 30}°</span>
              </div>
            ))}
          </div>
          <p className="muted" style={{ fontSize: 14 }}>{t(`Vimshottari dasha years: ${DASHA.map(([l, y]) => `${l.en} ${y}`).join(', ')} — 120 years in all.`, `विंशोत्तरी दशा वर्ष: ${DASHA.map(([l, y]) => `${l.hi} ${y}`).join(', ')} — कुल 120 वर्ष।`)}</p>
        </div>
      </section>

      <Faq title={L('Rashi & nakshatra — questions', 'राशि और नक्षत्र — प्रश्न-उत्तर')} items={[
        [L('Why is my rashi different from my sun sign?', 'मेरी राशि सूर्य राशि से अलग क्यों है?'), L('The rashi is the Moon’s sign, while magazine horoscopes use the Sun’s sign in the western (tropical) zodiac. Vedic astrology uses the sidereal zodiac and the Moon, so the two are usually different.', 'राशि चंद्रमा की राशि है, जबकि पत्रिकाओं के राशिफल पश्चिमी (सायन) राशिचक्र में सूर्य की राशि लेते हैं। वैदिक ज्योतिष निरयन राशिचक्र और चंद्रमा लेता है, इसलिए दोनों अक्सर अलग होते हैं।')],
        [L('I don’t know my birth time. Can I still find my rashi?', 'जन्म समय नहीं पता। क्या राशि फिर भी पता चलेगी?'), L('Usually yes — tick “I don’t know the birth time” and the calculator checks the whole day. If the Moon changed sign or nakshatra that day, it tells you both, and the time decides. Lagna and dasha need the time; KP Prashna can answer questions without it.', 'अक्सर हाँ — “मुझे जन्म समय नहीं पता” चुनें, कैलकुलेटर पूरा दिन जाँचेगा। अगर उस दिन चंद्रमा ने राशि या नक्षत्र बदला, तो दोनों बताएगा, और समय से तय होगा। लग्न और दशा के लिए समय चाहिए; केपी प्रश्न बिना समय के भी सवालों का उत्तर दे सकता है।')],
        [L('Which ayanamsa does this use?', 'इसमें कौन-सा अयनांश है?'), L('Lahiri (Chitrapaksha), the one adopted by the Government of India’s calendar committee and used by most Indian panchangs. Results can differ by a few minutes from software using another ayanamsa.', 'लाहिड़ी (चित्रपक्ष), जिसे भारत सरकार की पंचांग समिति ने अपनाया और ज़्यादातर भारतीय पंचांग उपयोग करते हैं। दूसरे अयनांश वाले सॉफ़्टवेयर से कुछ मिनट का अंतर हो सकता है।')],
        [L('I was born outside India. What do I enter?', 'मेरा जन्म भारत के बाहर हुआ। क्या डालूँ?'), L('Choose “Other place”, enter the latitude and longitude of the birth town and the UTC offset in force at birth — including daylight saving if it applied (for example London in summer is +1, New York in winter is −5).', '“दूसरी जगह” चुनें, जन्म स्थान का अक्षांश और देशांतर और जन्म के समय का UTC अंतर डालें — अगर डेलाइट सेविंग थी तो उसे जोड़कर (जैसे लंदन में गर्मियों में +1, न्यूयॉर्क में सर्दियों में −5)।')],
        [L('Is the name letter compulsory?', 'क्या नाम अक्षर ज़रूरी है?'), L('It is a tradition, not a rule. Many families choose a name from the nakshatra syllable; others use the rashi’s letters or simply a name they like.', 'यह परंपरा है, नियम नहीं। कई परिवार नक्षत्र के अक्षर से नाम रखते हैं; कुछ राशि के अक्षर लेते हैं या जो नाम पसंद हो।')],
      ]} />

      <section className="section-tight">
        <div className="wrap row center" style={{ '--gap': '14px', justifyContent: 'center' }}>
          <Link to="/aaj-ka-panchang" className="btn-ghost">{t('Aaj Ka Panchang', 'आज का पंचांग')}</Link>
          <Link to="/rahu-kaal-jaipur" className="btn-ghost">{t('Rahu Kaal & Choghadiya today', 'आज का राहु काल और चौघड़िया')}</Link>
          <Link to="/sade-sati-calculator" className="btn-ghost">{t('Sade Sati Calculator', 'साढ़ेसाती कैलकुलेटर')}</Link>
          <Link to="/guna-milan-calculator" className="btn-ghost">{t('Guna Milan Calculator', 'गुण मिलान कैलकुलेटर')}</Link>
        </div>
      </section>
    </PageShell>
  );
}
