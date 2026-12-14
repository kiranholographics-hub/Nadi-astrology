import { useMemo, useState } from 'react';
import { Link } from '../components/LangLink.jsx';
import { DISCLAIMER, PageShell } from '../components/Layout.jsx';
import { Breadcrumb, Faq } from '../components/ui.jsx';
import { useApp, useT } from '../context/AppContext.jsx';
import { CITIES, MONTH_NAMES, WEEKDAYS, fmt, fmtDate, weekday } from '../data/panchang.js';
import { istParts } from '../data/dailyPanchang.js';
import { NAKSHATRAS } from '../data/jyotish.js';
import { VIVAH_NAKSHATRAS, vivahMuhurats } from '../data/muhurat.js';

const L = (en, hi) => ({ en, hi });
const YEAR = 2027;
const cell = { padding: '9px 10px', verticalAlign: 'top' };

const sameDay = (a, b) => a.y === b.y && a.m === b.m && a.d === b.d;
const uniq = (xs) => [...new Map(xs.map((x) => [x.en, x])).values()];

// Merge the windows of one day into continuous spans
function spans(windows) {
  const out = [];
  for (const w of windows) {
    const last = out[out.length - 1];
    if (last && w.start - last.end < 1 / 1440) { last.end = w.end; last.nak.push(w.nakshatra); last.tithi.push(w.tithi); }
    else out.push({ start: w.start, end: w.end, nak: [w.nakshatra], tithi: [w.tithi] });
  }
  return out;
}

function useData(city) {
  return useMemo(() => {
    const r = vivahMuhurats(YEAR, city);
    const byMonth = Array.from({ length: 12 }, () => []);
    for (const d of r.days) byMonth[d.date.m - 1].push(d);
    return { ...r, byMonth };
  }, [city]);
}

export default function VivahMuhurat() {
  const t = useT();
  const { lang } = useApp();
  const [cityId, setCityId] = useState('jaipur');
  const city = CITIES.find((c) => c.id === cityId) || CITIES[0];
  const data = useData(city);
  const en = useData(CITIES[0]); // text for the title, description and FAQ stays the same for every city

  const time = (jd, day) => {
    const p = istParts(jd);
    return `${fmt(p.minutes, lang)}${sameDay(p.date, day) ? '' : t(' (next day)', ' (अगले दिन)')}`;
  };
  const dShort = (d, lg = lang) => `${d.d} ${MONTH_NAMES[lg][d.m - 1]}`;
  const jdShort = (jd, lg = lang) => dShort(istParts(jd).date, lg);
  const months = en.byMonth.map((xs, i) => ({ i, n: xs.length })).filter((x) => x.n);
  const busiest = [...months].sort((a, b) => b.n - a.n).slice(0, 2).sort((a, b) => a.i - b.i);
  const empty = en.byMonth.map((xs, i) => (xs.length ? null : i)).filter((x) => x !== null);
  const monthList = (ids, lg) => {
    const names = ids.map((i) => MONTH_NAMES[lg][i]);
    return names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} ${lg === 'hi' ? 'और' : 'and'} ${names[names.length - 1]}`;
  };
  const total = en.days.length;
  const ch = en.chaturmas;
  const ab = Object.fromEntries(en.abujh.map((a) => [a.id, a]));
  const abText = (lg) => en.abujh.map((a) => `${a.name[lg]} (${dShort(a.date, lg)})`).join(', ');
  const nakText = (lg) => VIVAH_NAKSHATRAS.map((i) => NAKSHATRAS[i].name[lg]).join(', ');

  return (
    <PageShell
      title={L(`Vivah Muhurat ${YEAR} — Shubh Marriage Dates Month by Month`, `विवाह मुहूर्त ${YEAR} — शादी की शुभ तारीखें, महीने के हिसाब से`)}
      description={L(`All ${total} Hindu marriage muhurat dates of ${YEAR} with nakshatra, tithi and timings, plus Kharmas, Chaturmas and Guru–Shukra asta periods when weddings are not held.`, `${YEAR} की सभी ${total} विवाह मुहूर्त तारीखें — नक्षत्र, तिथि और समय के साथ, और खरमास, चातुर्मास व गुरु–शुक्र अस्त की अवधि जब विवाह नहीं होते।`)}
      disclaimer={DISCLAIMER.jyotish}
      seed={283}
    >
      <section className="hero">
        <div className="wrap stack" style={{ '--gap': '22px' }}>
          <Breadcrumb items={[{ label: L('Kundli Matching', 'कुंडली मिलान'), to: '/kundli-milan' }, { label: L(`Vivah Muhurat ${YEAR}`, `विवाह मुहूर्त ${YEAR}`) }]} />
          <h1 className="h1 rise">{t('Vivah Muhurat', 'विवाह मुहूर्त')} <em>{YEAR}</em></h1>
          <p className="lead" style={{ maxWidth: 780 }}>{t(
            `${YEAR} has ${total} days with a marriage muhurat. They are worked out from the panchang: the Moon in a marriage nakshatra on a suitable tithi, outside Bhadra, with the Sun out of Kharmas, Jupiter and Venus not combust and Chaturmas over. The busiest months are ${monthList(busiest.map((x) => x.i), 'en')}; there are no muhurats in ${monthList(empty, 'en')}.`,
            `${YEAR} में ${total} दिन विवाह मुहूर्त हैं। ये पंचांग से निकाले गए हैं: चंद्रमा विवाह के नक्षत्र में, उचित तिथि, भद्रा नहीं, सूर्य खरमास से बाहर, गुरु और शुक्र अस्त नहीं और चातुर्मास समाप्त। सबसे ज़्यादा मुहूर्त ${monthList(busiest.map((x) => x.i), 'hi')} में हैं; ${monthList(empty, 'hi')} में कोई मुहूर्त नहीं है।`,
          )}</p>
          <label className="field" style={{ maxWidth: 280 }}>{t('Timings for', 'समय — शहर')}
            <select className="input" value={city.id} onChange={(e) => setCityId(e.target.value)}>
              {CITIES.map((c) => <option key={c.id} value={c.id}>{t(c.name, c.nameHi)}</option>)}
            </select>
          </label>
        </div>
      </section>

      <section className="band">
        <div className="wrap section stack" style={{ '--gap': '18px' }}>
          <h2 className="h2">{t('Muhurat days', 'मुहूर्त के दिन')} <em>{t('at a glance', 'एक नज़र में')}</em></h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 10 }}>
            {data.byMonth.map((xs, i) => (
              <a key={i} href={xs.length ? `#m${i + 1}` : undefined} className="card" style={{ padding: '12px 14px', gap: 2, textDecoration: 'none', opacity: xs.length ? 1 : 0.6 }}>
                <span className="eyebrow" style={{ letterSpacing: '.14em', fontSize: 11 }}>{MONTH_NAMES[lang][i]}</span>
                <span style={{ fontSize: 15 }}>{xs.length ? xs.map((d) => d.date.d).join(', ') : t('No muhurat', 'कोई मुहूर्त नहीं')}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap stack" style={{ '--gap': '28px' }}>
          {data.byMonth.map((xs, i) => xs.length > 0 && (
            <div key={i} id={`m${i + 1}`} className="stack" style={{ '--gap': '10px', scrollMarginTop: 90 }}>
              <h2 className="h3">{t(`Vivah muhurat — ${MONTH_NAMES.en[i]} ${YEAR}`, `विवाह मुहूर्त — ${MONTH_NAMES.hi[i]} ${YEAR}`)} <span className="muted" style={{ fontSize: 15 }}>({xs.length})</span></h2>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(13px,3.6vw,15px)' }}>
                  <thead><tr style={{ textAlign: 'left' }}><th style={cell}>{t('Date', 'तारीख')}</th><th style={cell}>{t('Muhurat time', 'मुहूर्त का समय')}</th><th style={cell}>{t('Nakshatra · Tithi', 'नक्षत्र · तिथि')}</th></tr></thead>
                  <tbody>
                    {xs.map((d) => (
                      <tr key={d.date.d} style={{ borderTop: '1px solid var(--line)' }}>
                        <td style={{ ...cell, whiteSpace: 'nowrap' }}><strong>{d.date.d} {MONTH_NAMES[lang][i]}</strong><br /><span className="muted" style={{ fontSize: 13 }}>{WEEKDAYS[weekday(d.date)][lang]}</span></td>
                        <td style={cell}>{spans(d.windows).map((s, k) => <div key={k}>{time(s.start, d.date)} – {time(s.end, d.date)}</div>)}</td>
                        <td className="muted" style={{ ...cell, fontSize: 13 }}>{spans(d.windows).map((s, k) => <div key={k}>{uniq(s.nak).map((x) => t(x)).join(', ')} · {uniq(s.tithi).map((x) => t(x)).join(', ')}</div>)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="wrap section stack prose" style={{ '--gap': '14px', maxWidth: 900 }}>
          <h2 className="h2">{t('When weddings', 'कब नहीं होते')} <em>{t('are not held', 'विवाह')}</em></h2>
          <ul>
            {en.kharmas.map((k, idx) => (
              <li key={idx}>{k.sign === 8
                ? (k.to
                  ? t(`Kharmas (Sun in Dhanu): until ${jdShort(k.to, 'en')} — Makar Sankranti reopens the season.`, `खरमास (सूर्य धनु में): ${jdShort(k.to, 'hi')} तक — मकर संक्रांति से विवाह फिर शुरू।`)
                  : t(`Kharmas (Sun in Dhanu): from ${jdShort(k.from, 'en')} to mid-January ${YEAR + 1}.`, `खरमास (सूर्य धनु में): ${jdShort(k.from, 'hi')} से जनवरी ${YEAR + 1} के मध्य तक।`))
                : t(`Malmas / Kharmas (Sun in Meena): ${jdShort(k.from, 'en')} to ${jdShort(k.to, 'en')}.`, `मलमास / खरमास (सूर्य मीन में): ${jdShort(k.from, 'hi')} से ${jdShort(k.to, 'hi')} तक।`)}</li>
            ))}
            {ch && <li>{t(`Chaturmas: from Devshayani Ekadashi (${dShort(ch.from, 'en')}) to Devuthani Ekadashi (${dShort(ch.to, 'en')}), when Lord Vishnu is in yoga-nidra.`, `चातुर्मास: देवशयनी एकादशी (${dShort(ch.from, 'hi')}) से देवउठनी एकादशी (${dShort(ch.to, 'hi')}) तक, जब भगवान विष्णु योगनिद्रा में होते हैं।`)}</li>}
            {en.asta.jupiter.map(([a, b], idx) => <li key={`j${idx}`}>{t(`Guru asta (Jupiter combust): about ${jdShort(a, 'en')} to ${jdShort(b, 'en')}.`, `गुरु अस्त: लगभग ${jdShort(a, 'hi')} से ${jdShort(b, 'hi')} तक।`)}</li>)}
            {en.asta.venus.map(([a, b], idx) => <li key={`v${idx}`}>{t(`Shukra asta (Venus combust): about ${jdShort(a, 'en')} to ${jdShort(b, 'en')}.`, `शुक्र अस्त: लगभग ${jdShort(a, 'hi')} से ${jdShort(b, 'hi')} तक।`)}</li>)}
          </ul>
          <p>{t('Jupiter is the karaka of marriage for the bride and Venus for the groom, so a wedding is not held while either is combust — too close to the Sun to be seen. Kharmas is avoided because the Sun is in a sign of Jupiter and its strength is said to be low; Chaturmas because the gods are “asleep”. Bhadra (Vishti karana) hours are removed from every day in the list.', 'वधू के लिए गुरु और वर के लिए शुक्र विवाह के कारक हैं, इसलिए जब इनमें से कोई अस्त हो — सूर्य के इतना पास कि दिखाई न दे — तब विवाह नहीं होता। खरमास में सूर्य गुरु की राशि में होता है और उसका बल कम माना जाता है; चातुर्मास में देव “शयन” में होते हैं। सूची के हर दिन से भद्रा (विष्टि करण) के घंटे हटा दिए गए हैं।')}</p>

          <h2 className="h2">{t('Abujh muhurat', 'अबूझ मुहूर्त')} <em>{YEAR}</em></h2>
          <p>{t(`A few days are considered auspicious in themselves, and many families hold weddings on them without looking for a separate muhurat: ${abText('en')}.`, `कुछ दिन अपने आप में शुभ माने जाते हैं और कई परिवार इन पर अलग मुहूर्त देखे बिना विवाह करते हैं: ${abText('hi')}।`)}</p>

          <h2 className="h2">{t('How a marriage muhurat', 'विवाह मुहूर्त')} <em>{t('is chosen', 'कैसे चुना जाता है')}</em></h2>
          <p>{t(`The classical texts allow marriage when the Moon is in one of eleven nakshatras — ${nakText('en')}. Amavasya and the tithis next to it are avoided, as are Bhadra hours. The dates on this page meet these general conditions and are the same for the bride and groom of any rashi.`, `शास्त्रों में विवाह उन ग्यारह नक्षत्रों में बताया गया है जब चंद्रमा ${nakText('hi')} में हो। अमावस्या और उसके पास की तिथियाँ तथा भद्रा के घंटे टाले जाते हैं। इस पेज की तारीखें ये सामान्य शर्तें पूरी करती हैं और हर राशि के वर-वधू के लिए एक जैसी हैं।`)}</p>
          <p>{t('The final muhurat for a couple goes one step further: the day’s Moon should not be in the 4th, 8th or 12th from either partner’s Moon sign (Chandra bala), the Tara bala should be good, and the wedding lagna — the sign rising at the time of the pheras — should be strong and free of malefics in the 7th and 8th. That is why two families with the same date list can still be given different hours.', 'किसी जोड़े का अंतिम मुहूर्त इससे आगे देखा जाता है: उस दिन का चंद्रमा वर या वधू की चंद्र राशि से 4, 8 या 12वें न हो (चंद्र बल), तारा बल अच्छा हो, और विवाह लग्न — फेरों के समय उदित राशि — बलवान हो और 7वें व 8वें भाव में पाप ग्रह न हों। इसीलिए एक ही तारीख सूची होने पर भी दो परिवारों को अलग-अलग समय दिया जा सकता है।')}</p>
          <p>{t('Before fixing the date, match the kundlis: try the free ', 'तारीख तय करने से पहले कुंडली मिलाएँ: मुफ़्त ')}<Link to="/guna-milan-calculator">{t('Guna Milan calculator', 'गुण मिलान कैलकुलेटर')}</Link>{t(' and the ', ' और ')}<Link to="/manglik-dosha-calculator">{t('Manglik dosha check', 'मांगलिक दोष जाँच')}</Link>{t(', or ask Pt. Rajneesh Sharma for a full ', ' आज़माएँ, या पं. रजनीश शर्मा से पूरा ')}<Link to="/kundli-milan">{t('kundli matching with a personal wedding muhurat', 'कुंडली मिलान और व्यक्तिगत विवाह मुहूर्त')}</Link>{t('. For the day’s full panchang see ', ' लें। दिन के पूरे पंचांग के लिए ')}<Link to={`/hindu-calendar-${YEAR}`}>{t(`Hindu Calendar ${YEAR}`, `हिंदू कैलेंडर ${YEAR}`)}</Link>{t('.', ' देखें।')}</p>
        </div>
      </section>

      <Faq title={L(`Vivah muhurat ${YEAR} — questions`, `विवाह मुहूर्त ${YEAR} — प्रश्न-उत्तर`)} items={[
        [L(`How many marriage muhurats are there in ${YEAR}?`, `${YEAR} में कितने विवाह मुहूर्त हैं?`), L(`There are ${total} days with a vivah muhurat in ${YEAR}. The most are in ${monthList(busiest.map((x) => x.i), 'en')}.`, `${YEAR} में ${total} दिन विवाह मुहूर्त हैं। सबसे ज़्यादा ${monthList(busiest.map((x) => x.i), 'hi')} में हैं।`)],
        [L(`Why are there no wedding dates from July to November ${YEAR}?`, `${YEAR} में जुलाई से नवंबर तक शादी की तारीखें क्यों नहीं हैं?`), L(ch ? `Chaturmas runs from Devshayani Ekadashi on ${fmtDate(ch.from, 'en')} to Devuthani Ekadashi on ${fmtDate(ch.to, 'en')}. Weddings resume after Devuthani Ekadashi.` : 'Chaturmas is not observed for weddings.', ch ? `चातुर्मास देवशयनी एकादशी (${fmtDate(ch.from, 'hi')}) से देवउठनी एकादशी (${fmtDate(ch.to, 'hi')}) तक है। देवउठनी एकादशी के बाद विवाह फिर शुरू होते हैं।` : 'चातुर्मास में विवाह नहीं होते।')],
        [L(`Is Akshaya Tritiya ${YEAR} good for marriage?`, `क्या ${YEAR} की अक्षय तृतीया विवाह के लिए शुभ है?`), L(ab['akshaya-tritiya'] ? `Akshaya Tritiya falls on ${fmtDate(ab['akshaya-tritiya'].date, 'en')}. It is an abujh muhurat, and in Rajasthan especially (as Akha Teej) many weddings are held on it without a separate muhurat.` : 'Akshaya Tritiya is an abujh muhurat.', ab['akshaya-tritiya'] ? `अक्षय तृतीया ${fmtDate(ab['akshaya-tritiya'].date, 'hi')} को है। यह अबूझ मुहूर्त है, और खासकर राजस्थान में (आखा तीज के रूप में) इस दिन बिना अलग मुहूर्त के बहुत विवाह होते हैं।` : 'अक्षय तृतीया अबूझ मुहूर्त है।')],
        [L('Is a date from this list enough, or do we need a personal muhurat?', 'क्या इस सूची की तारीख काफ़ी है, या व्यक्तिगत मुहूर्त चाहिए?'), L('The list gives days that pass the general rules. For the couple, the day is then checked against both Moon signs (Chandra and Tara bala) and the exact time of the pheras is fixed by a strong wedding lagna. A short consultation is enough for this.', 'सूची में वे दिन हैं जो सामान्य नियम पूरे करते हैं। जोड़े के लिए उस दिन को दोनों की चंद्र राशि से (चंद्र और तारा बल) जाँचा जाता है और फेरों का सही समय बलवान विवाह लग्न से तय होता है। इसके लिए छोटा परामर्श काफ़ी है।')],
      ]} />
    </PageShell>
  );
}
