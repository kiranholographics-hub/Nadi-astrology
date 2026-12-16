import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from '../components/LangLink.jsx';
import { DISCLAIMER, PageShell } from '../components/Layout.jsx';
import { Breadcrumb, Faq } from '../components/ui.jsx';
import { useApp, useT } from '../context/AppContext.jsx';
import { CITIES, WEEKDAYS, fmt, isoDate, weekday } from '../data/panchang.js';
import { istParts, monthCalendar, sankrantis, yearTithis } from '../data/dailyPanchang.js';
import NotFound from './NotFound.jsx';

const L = (en, hi) => ({ en, hi });
const cell = { padding: '9px 10px' };
export const CAL_YEAR = 2027;
export const MONTH_SLUGS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const MONTH = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  hi: ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'],
};
const base = `/hindu-calendar-${CAL_YEAR}`;

export default function HinduCalendar() {
  const { month: slug } = useParams();
  const idx = slug ? MONTH_SLUGS.indexOf(slug) : -1;
  if (slug && idx < 0) return <NotFound />;
  return idx >= 0 ? <MonthPage m={idx + 1} /> : <YearPage />;
}

function useFmt() {
  const t = useT();
  const { lang } = useApp();
  // minutes after midnight of `date` → "1:11 PM" or "4:34 AM, 9 Jan" when it runs into a later day
  const till = (date, min) => {
    const days = Math.floor(min / 1440);
    if (days <= 0) return fmt(min, lang);
    const dd = new Date(Date.UTC(date.y, date.m - 1, date.d + days));
    return `${fmt(min, lang)}, ${dd.getUTCDate()} ${MONTH[lang][dd.getUTCMonth()].slice(0, lang === 'hi' ? 6 : 3)}`;
  };
  const at = (jd) => {
    const { date, minutes } = istParts(jd);
    return `${date.d} ${MONTH[lang][date.m - 1]}, ${fmt(minutes, lang)}`;
  };
  return { t, lang, till, at };
}

function MonthPage({ m }) {
  const { t, lang, till, at } = useFmt();
  const city = CITIES[0];
  const cal = useMemo(() => monthCalendar(CAL_YEAR, m, city), [m]); // eslint-disable-line react-hooks/exhaustive-deps
  const mName = L(MONTH.en[m - 1], MONTH.hi[m - 1]);
  const lunar = [...new Set(cal.days.map((d) => `${d.purnimanta.en}|${d.purnimanta.hi}`))].map((s) => s.split('|'));
  const ekadashis = cal.named.filter((x) => x.kind === 'ekadashi');
  const purnima = cal.named.find((x) => x.kind === 'purnima');
  const amavasya = cal.named.find((x) => x.kind === 'amavasya');
  const sank = cal.sankrantis[0];
  const fest = cal.named.filter((x) => x.festival);
  const dLabel = (d) => `${d.d} ${MONTH[lang][d.m - 1]}`;

  const summaryEn = [
    `${MONTH.en[m - 1]} ${CAL_YEAR} covers the lunar months of ${lunar.map(([en]) => en).join(' and ')} (purnimanta, as followed in Rajasthan and North India).`,
    ekadashis.length ? `It has ${ekadashis.length === 1 ? 'one Ekadashi' : `${ekadashis.length} Ekadashis`} — ${ekadashis.map((x) => `${x.name.en} on ${dLabel(x.day)}`).join(' and ')}.` : '',
    purnima ? `Purnima falls on ${dLabel(purnima.day)}${amavasya ? ` and Amavasya on ${dLabel(amavasya.day)}` : ''}.` : amavasya ? `Amavasya falls on ${dLabel(amavasya.day)}.` : '',
    sank ? `The Sun enters ${sank.name.en.replace(' Sankranti', '')} on ${at(sank.jd).replace(/^(\d+ \w+),/, '$1 at')} IST (${sank.name.en}).` : '',
    fest.length ? `Festivals on these days include ${fest.map((x) => x.festival.en).join(', ')}.` : '',
  ].filter(Boolean).join(' ');
  const summaryHi = [
    `${MONTH.hi[m - 1]} ${CAL_YEAR} में ${lunar.map(([, hi]) => hi).join(' और ')} मास आते हैं (पूर्णिमांत, जैसा राजस्थान और उत्तर भारत में माना जाता है)।`,
    ekadashis.length ? `इसमें ${ekadashis.length} एकादशी हैं — ${ekadashis.map((x) => `${x.name.hi} ${x.day.d} ${MONTH.hi[m - 1]} को`).join(' और ')}।` : '',
    purnima ? `पूर्णिमा ${purnima.day.d} ${MONTH.hi[m - 1]} को${amavasya ? ` और अमावस्या ${amavasya.day.d} ${MONTH.hi[amavasya.day.m - 1]} को` : ''} है।` : amavasya ? `अमावस्या ${amavasya.day.d} ${MONTH.hi[amavasya.day.m - 1]} को है।` : '',
    sank ? `सूर्य ${at(sank.jd)} (IST) पर ${sank.name.hi.replace(' संक्रांति', '')} राशि में प्रवेश करता है (${sank.name.hi})।` : '',
    fest.length ? `इन दिनों के त्योहारों में ${fest.map((x) => x.festival.hi).join(', ')} शामिल हैं।` : '',
  ].filter(Boolean).join(' ');

  const prev = m > 1 ? m - 1 : null;
  const next = m < 12 ? m + 1 : null;

  return (
    <PageShell
      title={L(`Hindu Calendar ${MONTH.en[m - 1]} ${CAL_YEAR} — Panchang, Tithi & Festivals`, `हिंदू कैलेंडर ${MONTH.hi[m - 1]} ${CAL_YEAR} — पंचांग, तिथि और त्योहार`)}
      description={L(`${MONTH.en[m - 1]} ${CAL_YEAR} Hindu calendar for Jaipur: tithi and nakshatra at sunrise for every day with end times, Ekadashi, Purnima, Amavasya, Sankranti and festivals.`, `${MONTH.hi[m - 1]} ${CAL_YEAR} का हिंदू कैलेंडर (जयपुर): हर दिन सूर्योदय पर तिथि और नक्षत्र समाप्ति समय के साथ, एकादशी, पूर्णिमा, अमावस्या, संक्रांति और त्योहार।`)}
      disclaimer={DISCLAIMER.jyotish}
      seed={180 + m}
    >
      <section className="hero">
        <div className="wrap stack" style={{ '--gap': '22px' }}>
          <Breadcrumb items={[{ label: L(`Hindu Calendar ${CAL_YEAR}`, `हिंदू कैलेंडर ${CAL_YEAR}`), to: base }, { label: mName }]} />
          <h1 className="h1 rise">{t('Hindu Calendar', 'हिंदू कैलेंडर')} <em>{t(mName)} {CAL_YEAR}</em></h1>
          <p className="lead" style={{ maxWidth: 780 }}>{t(summaryEn, summaryHi)}</p>
          <div className="row" style={{ '--gap': '10px' }}>
            {prev && <Link to={`${base}/${MONTH_SLUGS[prev - 1]}`} className="btn-ghost btn-sm">‹ {MONTH[lang][prev - 1]}</Link>}
            <Link to={base} className="btn-ghost btn-sm">{t(`All of ${CAL_YEAR}`, `पूरा ${CAL_YEAR}`)}</Link>
            {next && <Link to={`${base}/${MONTH_SLUGS[next - 1]}`} className="btn-ghost btn-sm">{MONTH[lang][next - 1]} ›</Link>}
          </div>
        </div>
      </section>

      {(cal.named.length > 0 || sank) && (
        <section className="section-tight">
          <div className="wrap stack" style={{ '--gap': '18px' }}>
            <h2 className="h2" style={{ fontSize: 'clamp(28px,3.2vw,40px)' }}>{t('Important dates', 'महत्वपूर्ण तारीखें')} <em>{t(mName)}</em></h2>
            <div className="grid" style={{ '--min': '240px', '--gap': '12px' }}>
              {[...cal.named.map((x) => ({ d: x.day, title: t(x.name), sub: x.festival ? t(x.festival) : `${t('Tithi', 'तिथि')}: ${at(x.start)} – ${at(x.end)}` })),
                ...cal.sankrantis.map((x) => ({ d: istParts(x.jd).date, title: t(x.name), sub: `${t('Sun enters at', 'सूर्य प्रवेश')} ${at(x.jd)}` }))]
                .sort((a, b) => a.d.d - b.d.d)
                .map((x) => (
                  <div key={x.title + x.d.d} className="card" style={{ padding: '14px 18px', gap: 4 }}>
                    <span className="muted" style={{ fontSize: 13 }}>{x.d.d} {MONTH[lang][x.d.m - 1]}, {t(WEEKDAYS[weekday(x.d)])}</span>
                    <span style={{ fontWeight: 600, color: 'var(--gold-2)' }}>{x.title}</span>
                    <span className="muted" style={{ fontSize: 13 }}>{x.sub}</span>
                  </div>
                ))}
            </div>
          </div>
        </section>
      )}

      <section className="band">
        <div className="wrap section stack" style={{ '--gap': '20px' }}>
          <h2 className="h2">{t('Day-by-day panchang', 'दिन-प्रतिदिन पंचांग')} <em>{t(mName)} {CAL_YEAR}</em></h2>
          <p className="muted" style={{ fontSize: 14 }}>{t('Tithi and nakshatra at sunrise in Jaipur, with the time each ends (IST). Click a date for the full panchang of that day.', 'जयपुर में सूर्योदय के समय की तिथि और नक्षत्र, और उनके समाप्त होने का समय (IST)। उस दिन का पूरा पंचांग देखने के लिए तारीख पर क्लिक करें।')}</p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr style={{ textAlign: 'left' }}>
                  <th style={cell}>{t('Date', 'तारीख')}</th>
                  <th style={cell}>{t('Tithi', 'तिथि')}</th>
                  <th style={cell}>{t('Nakshatra', 'नक्षत्र')}</th>
                  <th style={cell}>{t('Sunrise', 'सूर्योदय')}</th>
                  <th style={cell}>{t('Notes', 'विशेष')}</th>
                </tr>
              </thead>
              <tbody>
                {cal.days.map((d) => {
                  const notes = [...d.events.map((e) => t(e.name)), ...d.sankranti.map((s) => t(s.name))];
                  return (
                    <tr key={d.date.d} style={{ borderTop: '1px solid var(--line)', background: notes.length ? 'var(--bg-hover)' : undefined }}>
                      <td style={{ ...cell, whiteSpace: 'nowrap' }}><Link to={`/aaj-ka-panchang?date=${isoDate(d.date)}`}>{d.date.d} {MONTH[lang][m - 1].slice(0, lang === 'hi' ? 6 : 3)}</Link> <span className="muted">{t(WEEKDAYS[weekday(d.date)]).slice(0, lang === 'hi' ? 4 : 3)}</span></td>
                      <td style={cell}>{t(d.paksha).split(' ')[0]} {t(d.tithi.name)} <span className="muted" style={{ fontSize: 12, whiteSpace: 'nowrap' }}>{t('till', 'तक')} {till(d.date, d.tithi.end)}</span></td>
                      <td style={cell}>{t(d.nakshatra.name)} <span className="muted" style={{ fontSize: 12, whiteSpace: 'nowrap' }}>{t('till', 'तक')} {till(d.date, d.nakshatra.end)}</span></td>
                      <td className="muted" style={{ ...cell, whiteSpace: 'nowrap' }}>{fmt(d.sunrise, lang)}</td>
                      <td style={{ ...cell, color: 'var(--gold-2)' }}>{notes.join(' · ')}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="muted" style={{ fontSize: 14 }}>{t('Festival and vrat dates can follow other rules (moonrise, evening or the tithi at midday), so a few may be kept a day earlier or later than the tithi date — check with your family priest for ceremonies.', 'त्योहार और व्रत की तारीखें दूसरे नियमों (चंद्रोदय, शाम या दोपहर की तिथि) से भी चलती हैं, इसलिए कुछ तिथि की तारीख से एक दिन पहले या बाद मनाए जा सकते हैं — संस्कारों के लिए परिवार के पुरोहित से पूछें।')}</p>
        </div>
      </section>

      <section className="section-tight">
        <div className="wrap row center" style={{ '--gap': '12px', justifyContent: 'center' }}>
          {prev && <Link to={`${base}/${MONTH_SLUGS[prev - 1]}`} className="btn-ghost">‹ {t(`Hindu Calendar ${MONTH.en[prev - 1]} ${CAL_YEAR}`, `${MONTH.hi[prev - 1]} ${CAL_YEAR}`)}</Link>}
          {next && <Link to={`${base}/${MONTH_SLUGS[next - 1]}`} className="btn-ghost">{t(`Hindu Calendar ${MONTH.en[next - 1]} ${CAL_YEAR}`, `${MONTH.hi[next - 1]} ${CAL_YEAR}`)} ›</Link>}
          <Link to={`/ekadashi-${CAL_YEAR}`} className="btn-ghost">{t(`Ekadashi ${CAL_YEAR}`, `एकादशी ${CAL_YEAR}`)}</Link>
          <Link to={`/pradosh-vrat-${CAL_YEAR}`} className="btn-ghost">{t(`Pradosh Vrat ${CAL_YEAR}`, `प्रदोष व्रत ${CAL_YEAR}`)}</Link>
          <Link to="/vedic-astrology" className="btn">{t('Ask for a muhurat', 'मुहूर्त पूछें')}</Link>
        </div>
      </section>
    </PageShell>
  );
}

function YearPage() {
  const { t, lang, at } = useFmt();
  const city = CITIES[0];
  // year-level data only (the full day-by-day months are computed on the month pages)
  const sank = useMemo(() => sankrantis(CAL_YEAR), []);
  const months = useMemo(() => {
    const named = yearTithis(CAL_YEAR, city);
    return MONTH_SLUGS.map((_, i) => ({
      named: named.filter((x) => x.day.m === i + 1 && x.day.y === CAL_YEAR),
      sankrantis: sank.filter((x) => istParts(x.jd).date.m === i + 1),
    }));
  }, [sank]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <PageShell
      title={L(`Hindu Calendar ${CAL_YEAR} — Month-wise Panchang, Festivals & Sankranti`, `हिंदू कैलेंडर ${CAL_YEAR} — मासिक पंचांग, त्योहार और संक्रांति`)}
      description={L(`Hindu calendar ${CAL_YEAR} for Jaipur, month by month: daily tithi and nakshatra, Ekadashi, Purnima, Amavasya, all 12 Sankrantis with exact times, and major festivals.`, `जयपुर के लिए हिंदू कैलेंडर ${CAL_YEAR}, महीने-दर-महीने: रोज़ की तिथि और नक्षत्र, एकादशी, पूर्णिमा, अमावस्या, सभी 12 संक्रांतियाँ सटीक समय के साथ, और मुख्य त्योहार।`)}
      disclaimer={DISCLAIMER.jyotish}
      seed={180}
    >
      <section className="hero">
        <div className="wrap stack" style={{ '--gap': '22px' }}>
          <Breadcrumb items={[{ label: L(`Hindu Calendar ${CAL_YEAR}`, `हिंदू कैलेंडर ${CAL_YEAR}`) }]} />
          <h1 className="h1 rise">{t('Hindu Calendar', 'हिंदू कैलेंडर')} <em>{CAL_YEAR}</em></h1>
          <p className="lead" style={{ maxWidth: 780 }}>{t(`The panchang for every day of ${CAL_YEAR}, month by month, worked out for Jaipur: tithi and nakshatra at sunrise with their end times, the Ekadashis, Purnimas and Amavasyas, the twelve Sankrantis and the main festivals. ${CAL_YEAR} has no Adhik Maas, and runs from Vikram Samvat 2083 into 2084 at Chaitra Shukla Pratipada.`, `${CAL_YEAR} के हर दिन का पंचांग, महीने-दर-महीने, जयपुर के लिए: सूर्योदय पर तिथि और नक्षत्र समाप्ति समय के साथ, एकादशी, पूर्णिमा और अमावस्या, बारह संक्रांतियाँ और मुख्य त्योहार। ${CAL_YEAR} में अधिक मास नहीं है, और चैत्र शुक्ल प्रतिपदा पर विक्रम संवत 2083 से 2084 शुरू होता है।`)}</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap section stack" style={{ '--gap': '22px' }}>
          <h2 className="h2">{t('Choose a', 'महीना')} <em>{t('month', 'चुनें')}</em></h2>
          <div className="grid" style={{ '--min': '250px', '--gap': '12px' }}>
            {months.map((c, i) => {
              const fest = c.named.filter((x) => x.festival).map((x) => t(x.festival));
              const ek = c.named.filter((x) => x.kind === 'ekadashi').length;
              return (
                <Link key={i} to={`${base}/${MONTH_SLUGS[i]}`} className="card" style={{ padding: '18px 20px', gap: 6 }}>
                  <span className="serif" style={{ fontSize: 24 }}>{MONTH[lang][i]} {CAL_YEAR}</span>
                  <span className="muted" style={{ fontSize: 14 }}>{t(`${ek} Ekadashi`, `${ek} एकादशी`)}{c.sankrantis[0] ? ` · ${t(c.sankrantis[0].name)}` : ''}</span>
                  {fest.length > 0 && <span style={{ fontSize: 14, color: 'var(--gold-2)' }}>{fest.join(' · ')}</span>}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap stack" style={{ '--gap': '20px' }}>
          <h2 className="h2">{t('Sankranti dates', 'संक्रांति तिथियाँ')} <em>{CAL_YEAR}</em></h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 15 }}>
              <thead><tr style={{ textAlign: 'left' }}><th style={cell}>{t('Sankranti', 'संक्रांति')}</th><th style={cell}>{t('Sun enters (IST)', 'सूर्य प्रवेश (IST)')}</th></tr></thead>
              <tbody>
                {sank.map((s) => (
                  <tr key={s.sign} style={{ borderTop: '1px solid var(--line)' }}>
                    <td style={{ ...cell, whiteSpace: 'nowrap' }}>{t(s.name)}</td>
                    <td className="muted" style={{ ...cell, whiteSpace: 'nowrap' }}>{at(s.jd)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted" style={{ fontSize: 14 }}>{t('When a Sankranti falls after sunset, its punya kaal for bathing and charity is usually kept the next morning — as with Makar Sankranti, kept on 15 January.', 'जब संक्रांति सूर्यास्त के बाद हो, तो स्नान और दान का पुण्य काल आमतौर पर अगली सुबह माना जाता है — जैसे मकर संक्रांति, जो 15 जनवरी को मनाई जाएगी।')}</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap section stack" style={{ '--gap': '22px', maxWidth: 900 }}>
          <h2 className="h2">{t('How the Hindu calendar', 'हिंदू पंचांग')} <em>{t('works', 'कैसे चलता है')}</em></h2>
          <div className="prose">
            <p>{t('The Hindu calendar is lunisolar. Months follow the Moon — each runs from one new Moon to the next (amanta) or one full Moon to the next (purnimanta, used in Rajasthan and North India) — and are named after the solar sign the Sun is in when the month begins. Days are counted from sunrise to sunrise, and each day takes the tithi current at sunrise.', 'हिंदू पंचांग चंद्र-सौर है। महीने चंद्रमा के साथ चलते हैं — हर महीना एक अमावस्या से अगली तक (अमांत) या एक पूर्णिमा से अगली तक (पूर्णिमांत, जो राजस्थान और उत्तर भारत में चलता है) — और उनका नाम उस राशि से तय होता है जिसमें महीने की शुरुआत पर सूर्य हो। दिन सूर्योदय से सूर्योदय तक गिना जाता है, और हर दिन सूर्योदय के समय की तिथि लेता है।')}</p>
            <p>{t('Because twelve lunar months are about eleven days shorter than the solar year, an extra month (Adhik Maas) is added roughly every three years — 2026 had Adhik Jyeshtha, and 2027 has none. The Sankrantis, when the Sun changes sign, keep the calendar tied to the seasons; Makar and Mesha Sankranti are the best known.', 'बारह चंद्र महीने सौर वर्ष से लगभग ग्यारह दिन छोटे होते हैं, इसलिए लगभग हर तीन साल में एक अतिरिक्त महीना (अधिक मास) जुड़ता है — 2026 में अधिक ज्येष्ठ था, 2027 में कोई नहीं। संक्रांतियाँ, जब सूर्य राशि बदलता है, पंचांग को ऋतुओं से जोड़े रखती हैं; मकर और मेष संक्रांति सबसे प्रसिद्ध हैं।')}</p>
          </div>
        </div>
      </section>

      <Faq title={L(`Hindu calendar ${CAL_YEAR} — questions`, `हिंदू कैलेंडर ${CAL_YEAR} — प्रश्न-उत्तर`)} items={[
        [L(`Is there an Adhik Maas in ${CAL_YEAR}?`, `क्या ${CAL_YEAR} में अधिक मास है?`), L(`No. Every lunar month of ${CAL_YEAR} contains a Sankranti, so there is no extra month. The last Adhik Maas was Jyeshtha in 2026.`, `नहीं। ${CAL_YEAR} के हर चंद्र मास में एक संक्रांति पड़ती है, इसलिए कोई अतिरिक्त मास नहीं है। पिछला अधिक मास 2026 में ज्येष्ठ था।`)],
        [L('When does the Hindu new year (Vikram Samvat 2084) begin?', 'हिंदू नव वर्ष (विक्रम संवत 2084) कब शुरू होता है?'), L('On Chaitra Shukla Pratipada, the day after the Chaitra Amavasya — in 2027 the Amavasya tithi ends on the morning of 7 April, and the new samvat begins with Navratri.', 'चैत्र शुक्ल प्रतिपदा को, चैत्र अमावस्या के बाद — 2027 में अमावस्या तिथि 7 अप्रैल की सुबह समाप्त होती है, और नवरात्र के साथ नया संवत शुरू होता है।')],
        [L('Why is this calendar for Jaipur?', 'यह कैलेंडर जयपुर के लिए क्यों है?'), L('The tithi of a day is the one current at local sunrise, so it can change between cities on a few days a year. Within India the difference is rare; the Aaj Ka Panchang page lets you pick other cities.', 'दिन की तिथि वह है जो स्थानीय सूर्योदय पर हो, इसलिए साल में कुछ दिन यह शहरों में बदल सकती है। भारत के भीतर यह अंतर कम होता है; आज का पंचांग पेज पर दूसरे शहर चुन सकते हैं।')],
      ]} />

      <section className="section-tight">
        <div className="wrap row center" style={{ '--gap': '12px', justifyContent: 'center' }}>
          <Link to={`/ekadashi-${CAL_YEAR}`} className="btn-ghost">{t(`Ekadashi ${CAL_YEAR}`, `एकादशी ${CAL_YEAR}`)}</Link>
          <Link to={`/pradosh-vrat-${CAL_YEAR}`} className="btn-ghost">{t(`Pradosh Vrat ${CAL_YEAR}`, `प्रदोष व्रत ${CAL_YEAR}`)}</Link>
          <Link to={`/purnima-amavasya-${CAL_YEAR}`} className="btn-ghost">{t(`Purnima & Amavasya ${CAL_YEAR}`, `पूर्णिमा और अमावस्या ${CAL_YEAR}`)}</Link>
          <Link to="/aaj-ka-panchang" className="btn-ghost">{t('Aaj Ka Panchang', 'आज का पंचांग')}</Link>
        </div>
      </section>
    </PageShell>
  );
}
