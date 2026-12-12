import { useMemo, useState } from 'react';
import { Link } from '../components/LangLink.jsx';
import { DISCLAIMER, PageShell } from '../components/Layout.jsx';
import { Breadcrumb, Faq } from '../components/ui.jsx';
import { useApp, useT } from '../context/AppContext.jsx';
import { CITIES } from '../data/panchang.js';
import { RASHIS, birthChart } from '../data/jyotish.js';
import { jdFromDate } from '../data/planets.js';
import { dhaiyaPeriods, sadeSatiPeriods, statusAt } from '../data/sadeSati.js';

const L = (en, hi) => ({ en, hi });
const cell = { padding: '9px 10px' };
const YEAR = 2027;

const STATUS = {
  ss1: L('Sade Sati — first phase (rising)', 'साढ़ेसाती — पहला चरण (उदय)'),
  ss2: L('Sade Sati — second phase (peak)', 'साढ़ेसाती — दूसरा चरण (शिखर)'),
  ss3: L('Sade Sati — third phase (setting)', 'साढ़ेसाती — तीसरा चरण (अस्त)'),
  kantak: L('Shani Dhaiya — Kantak (Saturn 4th from Moon)', 'शनि ढैया — कंटक (चंद्र से चौथा शनि)'),
  ashtama: L('Shani Dhaiya — Ashtama (Saturn 8th from Moon)', 'शनि ढैया — अष्टम (चंद्र से आठवाँ शनि)'),
  free: L('No Sade Sati or Dhaiya', 'न साढ़ेसाती, न ढैया'),
};
const nowJd = () => Date.now() / 86400000 + 2440587.5;

export default function SadeSati() {
  const t = useT();
  const { lang } = useApp();
  const [mode, setMode] = useState('rashi');
  const [rashi, setRashi] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [city, setCity] = useState('jaipur');
  const [moon, setMoon] = useState(null);
  const [err, setErr] = useState(false);

  const fmt = (jd) => (jd ? new Date((jd - 2440587.5) * 86400000 + 5.5 * 3600000).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : '—');
  const rname = (r) => t(RASHIS[r].name);

  const onSubmit = (e) => {
    e.preventDefault();
    if (mode === 'rashi') {
      if (rashi === '') { setErr(true); return; }
      setMoon(+rashi);
    } else {
      const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
      if (!d || +d[1] < 1900 || +d[1] > 2100) { setErr(true); return; }
      const tm = /^(\d{1,2}):(\d{2})/.exec(time);
      const c = CITIES.find((x) => x.id === city) || CITIES[0];
      const chart = birthChart({ y: +d[1], m: +d[2], d: +d[3] }, tm ? { h: +tm[1], min: +tm[2] } : { h: 12, min: 0 }, { lat: c.lat, lon: c.lon, utcOffset: 5.5 });
      setMoon(chart.rashi);
    }
    setErr(false);
    setTimeout(() => document.getElementById('result')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };

  const res = useMemo(() => {
    if (moon === null) return null;
    const now = nowJd();
    const ss = sadeSatiPeriods(moon).filter((p) => p.end > jdFromDate(1950, 1, 1) && p.start < jdFromDate(2066, 1, 1));
    const dh = dhaiyaPeriods(moon).filter((p) => p.end > jdFromDate(1990, 1, 1) && p.start < jdFromDate(2060, 1, 1));
    const st = statusAt(moon, now);
    const current = ss.find((p) => now >= p.start && now < p.end) || dh.find((p) => now >= p.start && now < p.end);
    const nextSs = ss.find((p) => p.start > now);
    return { ss, dh, st, current, nextSs, now };
  }, [moon]);

  // Status of every rashi at the start and end of the year
  const yearTable = useMemo(() => {
    const a = jdFromDate(YEAR, 1, 1);
    const b = jdFromDate(YEAR, 12, 31);
    const m = jdFromDate(YEAR, 7, 1);
    return RASHIS.map((_, r) => ({ r, a: statusAt(r, a), m: statusAt(r, m), b: statusAt(r, b) }));
  }, []);

  return (
    <PageShell
      title={L('Shani Sade Sati Calculator — Sade Sati & Dhaiya Dates by Rashi', 'शनि साढ़ेसाती कैलकुलेटर — राशि अनुसार साढ़ेसाती और ढैया की तारीखें')}
      description={L('Free Sade Sati calculator: choose your Moon sign or enter birth details to see if Shani Sade Sati or Dhaiya is running, its three phases with dates, and all past and future periods.', 'मुफ़्त साढ़ेसाती कैलकुलेटर: अपनी चंद्र राशि चुनें या जन्म विवरण डालें और जानें कि शनि की साढ़ेसाती या ढैया चल रही है या नहीं, तीनों चरणों की तारीखें और पिछली व आगे की सभी अवधियाँ।')}
      disclaimer={DISCLAIMER.jyotish}
      seed={181}
    >
      <section className="hero">
        <div className="wrap stack" style={{ '--gap': '24px' }}>
          <Breadcrumb items={[{ label: L('Vedic', 'वैदिक'), to: '/vedic-astrology' }, { label: L('Sade Sati Calculator', 'साढ़ेसाती कैलकुलेटर') }]} />
          <h1 className="h1 rise">{t('Shani', 'शनि')} <em>{t('Sade Sati', 'साढ़ेसाती')}</em> {t('calculator', 'कैलकुलेटर')}</h1>
          <p className="lead" style={{ maxWidth: 740 }}>{t('Sade Sati is the roughly seven and a half years when Saturn moves through the sign before your Moon sign, your Moon sign and the sign after it. Choose your rashi — or enter your birth details — to see whether Sade Sati or Shani Dhaiya is running now, the dates of each phase, and every period in your life.', 'साढ़ेसाती लगभग साढ़े सात साल का वह समय है जब शनि आपकी चंद्र राशि से पिछली राशि, आपकी राशि और अगली राशि से गुज़रता है। अपनी राशि चुनें — या जन्म विवरण डालें — और देखें कि अभी साढ़ेसाती या शनि ढैया चल रही है या नहीं, हर चरण की तारीखें और जीवन की सभी अवधियाँ।')}</p>
          <form onSubmit={onSubmit} className="card" style={{ padding: 'clamp(18px,3vw,26px)', gap: 14 }} noValidate>
            <div className="row" style={{ '--gap': '8px' }}>
              <button type="button" className={mode === 'rashi' ? 'btn btn-sm' : 'btn-ghost btn-sm'} aria-pressed={mode === 'rashi'} onClick={() => setMode('rashi')}>{t('I know my rashi', 'मुझे राशि पता है')}</button>
              <button type="button" className={mode === 'birth' ? 'btn btn-sm' : 'btn-ghost btn-sm'} aria-pressed={mode === 'birth'} onClick={() => setMode('birth')}>{t('Use birth details', 'जन्म विवरण से')}</button>
            </div>
            {mode === 'rashi' ? (
              <label className="field" style={{ maxWidth: 340 }}>{t('Moon sign (rashi)', 'चंद्र राशि')}
                <select className="input" value={rashi} onChange={(e) => setRashi(e.target.value)}>
                  <option value="">{t('Choose…', 'चुनें…')}</option>
                  {RASHIS.map((x, i) => <option key={x.name.en} value={i}>{t(x.name)}</option>)}
                </select>
              </label>
            ) : (
              <div className="grid" style={{ '--min': '180px', '--gap': '12px' }}>
                <label className="field">{t('Date of birth', 'जन्म तिथि')}<input type="date" className="input" min="1900-01-01" max="2100-12-31" value={date} onChange={(e) => setDate(e.target.value)} /></label>
                <label className="field">{t('Time of birth (if known)', 'जन्म समय (पता हो तो)')}<input type="time" className="input" value={time} onChange={(e) => setTime(e.target.value)} /></label>
                <label className="field">{t('Place of birth', 'जन्म स्थान')}
                  <select className="input" value={city} onChange={(e) => setCity(e.target.value)}>{CITIES.map((c) => <option key={c.id} value={c.id}>{t(c.name, c.nameHi)}</option>)}</select>
                </label>
              </div>
            )}
            <p className="muted" style={{ fontSize: 13, margin: 0 }}>{t('Sade Sati goes by the Moon sign (rashi), not the sun sign. ', 'साढ़ेसाती चंद्र राशि से देखी जाती है, सूर्य राशि से नहीं। ')}<Link to="/rashi-nakshatra-calculator">{t('Find your rashi', 'अपनी राशि जानें')}</Link></p>
            {err && <p role="alert" style={{ color: 'var(--gold-2)', margin: 0 }}>{t('Please choose a rashi or enter the date of birth.', 'कृपया राशि चुनें या जन्म तिथि डालें।')}</p>}
            <div><button type="submit" className="btn">{t('Check Sade Sati', 'साढ़ेसाती देखें')}</button></div>
          </form>
        </div>
      </section>

      {res && (
        <section id="result" className="band">
          <div className="wrap section stack" style={{ '--gap': '22px' }}>
            <div className="stack" style={{ '--gap': '6px' }}>
              <span className="eyebrow">{t('Moon sign', 'चंद्र राशि')}: {rname(moon)}</span>
              <h2 className="h2" style={{ margin: 0 }}>{t(STATUS[res.st.kind])}</h2>
              <p className="body" style={{ margin: 0 }}>{res.st.house === 1
                  ? t(`Saturn is now in ${RASHIS[res.st.saturnSign].name.en}, your own Moon sign.`, `शनि अभी ${RASHIS[res.st.saturnSign].name.hi} में, आपकी अपनी चंद्र राशि में है।`)
                  : t(`Saturn is now in ${RASHIS[res.st.saturnSign].name.en}, the ${res.st.house}${['th', 'st', 'nd', 'rd'][res.st.house % 10 > 3 || [11, 12, 13].includes(res.st.house) ? 0 : res.st.house % 10]} sign from your Moon sign.`, `शनि अभी ${RASHIS[res.st.saturnSign].name.hi} में है, आपकी चंद्र राशि से ${res.st.house}वीं राशि में।`)}
                {res.current && ` ${t('This period', 'यह अवधि')}: ${fmt(res.current.start)} – ${fmt(res.current.end)}.`}
                {!res.current && res.nextSs && ` ${t('Next Sade Sati starts', 'अगली साढ़ेसाती शुरू')}: ${fmt(res.nextSs.start)}.`}</p>
            </div>
            <div className="stack" style={{ '--gap': '8px' }}>
              <h3 className="serif" style={{ fontSize: 24, margin: 0, fontWeight: 500 }}>{t('Sade Sati periods for', '')} {rname(moon)} {t('', 'राशि की साढ़ेसाती')}</h3>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(13px,3.5vw,15px)' }}>
                  <thead><tr style={{ textAlign: 'left' }}><th style={cell}>{t('Starts', 'शुरू')}</th><th style={cell}>{t('Peak (2nd phase)', 'शिखर (दूसरा चरण)')}</th><th style={cell}>{t('3rd phase', 'तीसरा चरण')}</th><th style={cell}>{t('Ends', 'समाप्त')}</th></tr></thead>
                  <tbody>
                    {res.ss.map((p) => {
                      const on = res.now >= p.start && res.now < p.end;
                      return (
                        <tr key={p.start} style={{ borderTop: '1px solid var(--line)', background: on ? 'var(--bg-hover)' : undefined }}>
                          <td style={cell}>{fmt(p.start)}{on && <span className="chip" style={{ marginLeft: 6, padding: '2px 8px', fontSize: 11 }}>{t('Now', 'अभी')}</span>}</td>
                          <td style={cell}>{fmt(p.phases[1])}</td><td style={cell}>{fmt(p.phases[2])}</td><td style={cell}>{fmt(p.end)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="stack" style={{ '--gap': '8px' }}>
              <h3 className="serif" style={{ fontSize: 24, margin: 0, fontWeight: 500 }}>{t('Shani Dhaiya (small panoti), 1990–2060', 'शनि ढैया (लघु पनौती), 1990–2060')}</h3>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(13px,3.5vw,15px)' }}>
                  <thead><tr style={{ textAlign: 'left' }}><th style={cell}>{t('Type', 'प्रकार')}</th><th style={cell}>{t('From', 'से')}</th><th style={cell}>{t('To', 'तक')}</th></tr></thead>
                  <tbody>
                    {res.dh.map((p) => (
                      <tr key={p.start} style={{ borderTop: '1px solid var(--line)', background: res.now >= p.start && res.now < p.end ? 'var(--bg-hover)' : undefined }}>
                        <td style={cell}>{p.kind === 'kantak' ? t('Kantak (4th)', 'कंटक (चौथा)') : t('Ashtama (8th)', 'अष्टम (आठवाँ)')}</td><td style={cell}>{fmt(p.start)}</td><td style={cell}>{fmt(p.end)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="muted" style={{ fontSize: 13, margin: 0 }}>{t('When Saturn turns retrograde near a sign boundary it can leave a sign and come back; the start and end dates above include those back-and-forth months. Dates are computed for the Lahiri ayanamsa and can differ by a day or two from printed panchangs.', 'राशि की सीमा के पास वक्री होने पर शनि राशि छोड़कर वापस आ सकता है; ऊपर की शुरू और समाप्ति तिथियों में ये आने-जाने के महीने शामिल हैं। तारीखें लाहिड़ी अयनांश से गणित हैं और छपे पंचांगों से एक-दो दिन अलग हो सकती हैं।')}</p>
            <div className="card" style={{ padding: 24, gap: 12 }}>
              <p className="body" style={{ margin: 0 }}>{t('Sade Sati is not the same for everyone. Its effect depends on where Saturn sits in your birth chart, its strength, your Lagna and the dasha running at the time — for some people these are years of steady progress. Pt. Rajneesh Sharma reads the full chart before suggesting any remedy.', 'साढ़ेसाती सबके लिए एक जैसी नहीं होती। इसका असर जन्म कुंडली में शनि की स्थिति, उसके बल, आपके लग्न और उस समय की दशा पर निर्भर है — कुछ लोगों के लिए ये साल लगातार उन्नति के होते हैं। पं. रजनीश शर्मा कोई भी उपाय बताने से पहले पूरी कुंडली देखते हैं।')}</p>
              <div className="row" style={{ '--gap': '12px' }}>
                <Link to="/vedic-astrology" className="btn btn-sm">{t('Get your chart read', 'कुंडली दिखाएँ')}</Link>
                <Link to="/yantra-shop" className="btn-ghost btn-sm">{t('Yantras', 'यंत्र')}</Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap stack" style={{ '--gap': '18px', maxWidth: 940 }}>
          <h2 className="h2">{t(`Sade Sati and Dhaiya in ${YEAR}`, `${YEAR} में साढ़ेसाती और ढैया`)} <em>{t('— all 12 rashis', '— सभी 12 राशियाँ')}</em></h2>
          <p className="body" style={{ margin: 0 }}>{t(`Saturn begins ${YEAR} in Pisces, moves into Aries in early June, turns retrograde and slips back into Pisces in October, and re-enters Aries for good in February ${YEAR + 1}. So in mid-${YEAR} the Sade Sati of Aquarius pauses and Taurus begins its own, and the Dhaiya moves from Leo and Sagittarius to Virgo and Capricorn — and back again for the last months of the year.`, `${YEAR} की शुरुआत में शनि मीन राशि में है, जून की शुरुआत में मेष में जाता है, अक्टूबर में वक्री होकर मीन में लौटता है और फरवरी ${YEAR + 1} में स्थायी रूप से मेष में आता है। इसलिए ${YEAR} के मध्य में कुंभ की साढ़ेसाती थमती है और वृषभ की शुरू होती है, और ढैया सिंह व धनु से हटकर कन्या व मकर पर आती है — और साल के अंतिम महीनों में फिर लौटती है।`)}</p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(13px,3.5vw,15px)' }}>
              <thead><tr style={{ textAlign: 'left' }}><th style={cell}>{t('Rashi', 'राशि')}</th><th style={cell}>{t(`1 Jan ${YEAR}`, `1 जनवरी ${YEAR}`)}</th><th style={cell}>{t(`1 Jul ${YEAR}`, `1 जुलाई ${YEAR}`)}</th><th style={cell}>{t(`31 Dec ${YEAR}`, `31 दिसंबर ${YEAR}`)}</th></tr></thead>
              <tbody>
                {yearTable.map((x) => (
                  <tr key={x.r} style={{ borderTop: '1px solid var(--line)' }}>
                    <td style={{ ...cell, whiteSpace: 'nowrap' }}>{rname(x.r)}</td>
                    <td className={x.a.kind === 'free' ? 'muted' : undefined} style={cell}>{t(STATUS[x.a.kind])}</td>
                    <td className={x.m.kind === 'free' ? 'muted' : undefined} style={cell}>{t(STATUS[x.m.kind])}</td>
                    <td className={x.b.kind === 'free' ? 'muted' : undefined} style={cell}>{t(STATUS[x.b.kind])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="prose">
            <h3>{t('The three phases', 'तीन चरण')}</h3>
            <p>{t('Each phase lasts about two and a half years — the time Saturn takes to cross one sign. The first phase (Saturn in the 12th from the Moon) is traditionally linked with expenses and travel, the second (over the Moon itself) is the most intense and affects the mind and health, and the third (2nd from the Moon) touches family and finances as things settle.', 'हर चरण लगभग ढाई साल का होता है — जितना समय शनि एक राशि पार करने में लेता है। पहला चरण (चंद्र से बारहवाँ शनि) परंपरा से खर्च और यात्रा से जुड़ा है, दूसरा (चंद्रमा के ऊपर) सबसे तीव्र और मन व स्वास्थ्य पर असर डालता है, और तीसरा (चंद्र से दूसरा) परिवार और धन को छूता है जब हालात सँभलने लगते हैं।')}</p>
            <h3>{t('Shani Dhaiya', 'शनि ढैया')}</h3>
            <p>{t('Dhaiya (two and a half years) is the shorter Saturn period when Saturn is 4th from the Moon (Kantak Shani — home, mother, peace of mind) or 8th from the Moon (Ashtama Shani — health, obstacles, sudden changes).', 'ढैया (ढाई साल) शनि की छोटी अवधि है जब शनि चंद्र से चौथा (कंटक शनि — घर, माता, मानसिक शांति) या आठवाँ (अष्टम शनि — स्वास्थ्य, बाधाएँ, अचानक बदलाव) होता है।')}</p>
            <h3>{t('Traditional remedies', 'परंपरागत उपाय')}</h3>
            <p>{t('Commonly followed: reciting the Hanuman Chalisa or the Shani mantra “Om Sham Shanaishcharaya Namah” on Saturdays, offering mustard oil and black sesame, feeding the poor and workers, and honest, disciplined work — Saturn rewards effort. Gemstones such as blue sapphire should never be worn without a full chart check.', 'आमतौर पर किए जाने वाले उपाय: शनिवार को हनुमान चालीसा या शनि मंत्र “ॐ शं शनैश्चराय नमः” का जाप, सरसों का तेल और काले तिल अर्पण, ग़रीबों और मज़दूरों को भोजन, और ईमानदार, अनुशासित परिश्रम — शनि मेहनत का फल देते हैं। नीलम जैसे रत्न पूरी कुंडली दिखाए बिना कभी न पहनें।')}</p>
          </div>
        </div>
      </section>

      <Faq title={L('Sade Sati — questions', 'साढ़ेसाती — प्रश्न-उत्तर')} items={[
        [L('How is Sade Sati calculated?', 'साढ़ेसाती की गणना कैसे होती है?'), L('From the Moon sign. It starts when Saturn enters the sign just before your Moon sign and ends when it leaves the sign just after — three signs of about two and a half years each.', 'चंद्र राशि से। यह तब शुरू होती है जब शनि आपकी राशि से ठीक पिछली राशि में आता है और तब खत्म होती है जब अगली राशि से निकलता है — लगभग ढाई-ढाई साल की तीन राशियाँ।')],
        [L('How many times does Sade Sati come in life?', 'जीवन में साढ़ेसाती कितनी बार आती है?'), L('Saturn goes round the zodiac in about 29.5 years, so Sade Sati comes about every 30 years — two or three times in a lifetime.', 'शनि लगभग 29.5 साल में राशिचक्र का चक्कर लगाता है, इसलिए साढ़ेसाती लगभग हर 30 साल में आती है — जीवन में दो या तीन बार।')],
        [L('Is Sade Sati always bad?', 'क्या साढ़ेसाती हमेशा बुरी होती है?'), L('No. If Saturn is a benefic for your Lagna, well placed or exalted in the birth chart, Sade Sati can bring promotion, property and maturity. It mainly asks for patience and hard work.', 'नहीं। अगर शनि आपके लग्न के लिए शुभ है, जन्म कुंडली में अच्छी स्थिति में या उच्च का है, तो साढ़ेसाती पदोन्नति, संपत्ति और परिपक्वता भी दे सकती है। यह मुख्यतः धैर्य और मेहनत माँगती है।')],
        [L('Which rashis have Sade Sati in 2027?', '2027 में किन राशियों पर साढ़ेसाती है?'), L('Aquarius (last phase), Pisces and Aries until early June; then Pisces, Aries and Taurus. From late October 2027 to February 2028 Saturn is back in Pisces, so Aquarius, Pisces and Aries are under it again, and Taurus waits until Saturn re-enters Aries.', 'जून की शुरुआत तक कुंभ (अंतिम चरण), मीन और मेष; फिर मीन, मेष और वृषभ। अक्टूबर 2027 के अंत से फरवरी 2028 तक शनि फिर मीन में रहता है, इसलिए कुंभ, मीन और मेष पर फिर साढ़ेसाती रहती है, और वृषभ की शनि के दोबारा मेष में आने पर।')],
      ]} />

      <section className="section-tight">
        <div className="wrap row center" style={{ '--gap': '14px', justifyContent: 'center' }}>
          <Link to="/rashifal-2027" className="btn-ghost">{t('Rashifal 2027', 'राशिफल 2027')}</Link>
          <Link to="/rashi-nakshatra-calculator" className="btn-ghost">{t('Rashi & Nakshatra Calculator', 'राशि और नक्षत्र कैलकुलेटर')}</Link>
          <Link to="/guna-milan-calculator" className="btn-ghost">{t('Guna Milan Calculator', 'गुण मिलान कैलकुलेटर')}</Link>
          <Link to="/blog/shani-sade-sati-meaning-remedies" className="btn-ghost">{t('Sade Sati meaning & remedies', 'साढ़ेसाती का अर्थ और उपाय')}</Link>
        </div>
      </section>
    </PageShell>
  );
}
