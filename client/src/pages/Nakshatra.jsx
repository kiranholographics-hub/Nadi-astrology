import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from '../components/LangLink.jsx';
import { DISCLAIMER, PageShell } from '../components/Layout.jsx';
import { Breadcrumb, Faq } from '../components/ui.jsx';
import { useT } from '../context/AppContext.jsx';
import { NAKSHATRAS, RASHIS } from '../data/jyotish.js';
import { gunaMilan, nakAttributes, nakRashis, personFromNak } from '../data/gunaMilan.js';
import { GANDMOOL, NAK_INFO, NAK_SLUGS, NATURE_USE } from '../data/nakshatraInfo.js';
import NotFound from './NotFound.jsx';

const L = (en, hi) => ({ en, hi });
const cell = { padding: '9px 10px' };
const SPAN = 40 / 3;

// 13.333° → 13°20′
const degMin = (x) => {
  const d = Math.floor(x + 1e-9);
  const m = Math.round((x - d) * 60);
  return m === 60 ? `${d + 1}°00′` : `${d}°${String(m).padStart(2, '0')}′`;
};
const shortRashi = (r) => L(RASHIS[r].name.en.split(' ')[0], RASHIS[r].name.hi);

// Every (nakshatra, rashi) combination — 36 of them
const COMBOS = NAKSHATRAS.flatMap((_, n) => nakRashis(n).map((r) => ({ n, r })));

export default function NakshatraRoute() {
  const { slug } = useParams();
  if (!slug) return <NakshatraIndex />;
  const i = NAK_SLUGS.indexOf(slug);
  if (i < 0) return <NotFound />;
  return <NakshatraPage key={i} i={i} />;
}

function NakshatraPage({ i }) {
  const t = useT();
  const nak = NAKSHATRAS[i];
  const info = NAK_INFO[i];
  const attr = nakAttributes(i);
  const rashis = nakRashis(i);
  const [myRashi, setMyRashi] = useState(rashis[0]);
  const start = i * SPAN;
  const end = start + SPAN;
  const posText = (a, b) => {
    const ra = Math.floor(a / 30);
    const rb = Math.floor((b - 1e-9) / 30);
    return ra === rb
      ? `${degMin(a - ra * 30)} – ${degMin(b - ra * 30)} ${t(shortRashi(ra))}`
      : `${degMin(a - ra * 30)} ${t(shortRashi(ra))} – ${degMin(b - rb * 30)} ${t(shortRashi(rb))}`;
  };
  const syl = t(nak.syllables).split(', ');
  const padas = [0, 1, 2, 3].map((p) => {
    const a = start + p * (SPAN / 4);
    return { p: p + 1, pos: posText(a, a + SPAN / 4), rashi: Math.floor(a / 30), navamsa: (i * 4 + p) % 12, syl: syl[p] };
  });
  const gandmool = GANDMOOL.includes(i);

  const rows = useMemo(() => {
    const me = personFromNak(i, myRashi);
    return COMBOS.map(({ n, r }) => {
      const other = personFromNak(n, r);
      const asGirl = gunaMilan(other, me);
      const asBoy = gunaMilan(me, other);
      return { n, r, girl: asGirl.total, boy: asBoy.total, nadi: asGirl.kootas.nadi.score === 0, bhakoot: asGirl.kootas.bhakoot.score === 0 };
    });
  }, [i, myRashi]);
  const best = [...rows].filter((x) => !x.nadi && !x.bhakoot).sort((a, b) => (b.girl + b.boy) - (a.girl + a.boy)).slice(0, 6);

  const name = t(nak.name);
  const prev = (i + 26) % 27;
  const next = (i + 1) % 27;
  const fact = (k, v) => (
    <div className="card" style={{ padding: '14px 18px', gap: 4 }}>
      <span className="eyebrow" style={{ letterSpacing: '.18em', fontSize: 11 }}>{k}</span>
      <span style={{ fontSize: 17 }}>{v}</span>
    </div>
  );
  const rashiLabel = rashis.map((r) => t(RASHIS[r].name)).join(' / ');

  return (
    <PageShell
      title={L(`${nak.name.en} Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility`, `${nak.name.hi} नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान`)}
      description={L(`${nak.name.en} nakshatra: lord ${nak.lord.en}, deity, symbol, gana, yoni, nadi, name letters ${nak.syllables.en}, the four padas and guna milan scores with all 27 nakshatras.`, `${nak.name.hi} नक्षत्र: स्वामी ${nak.lord.hi}, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर ${nak.syllables.hi}, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।`)}
      disclaimer={DISCLAIMER.jyotish}
      seed={200 + i}
    >
      <section className="hero">
        <div className="wrap stack" style={{ '--gap': '24px' }}>
          <Breadcrumb items={[{ label: L('Nakshatras', 'नक्षत्र'), to: '/nakshatra' }, { label: nak.name }]} />
          <h1 className="h1 rise">{name} <em>{t('Nakshatra', 'नक्षत्र')}</em></h1>
          <p className="lead" style={{ maxWidth: 760 }}>{t(
            `${nak.name.en} is nakshatra ${i + 1} of 27, spanning ${posText(start, end)} in the sidereal zodiac. Its lord is ${nak.lord.en}, its deity ${info.deity.en} and its symbol ${info.symbol.en.toLowerCase()}. Children born in it traditionally get a name starting with ${nak.syllables.en}.`,
            `${nak.name.hi} 27 में से ${i + 1}वाँ नक्षत्र है, जो निरयन राशिचक्र में ${posText(start, end)} तक फैला है। इसके स्वामी ${nak.lord.hi}, देवता ${info.deity.hi} और प्रतीक ${info.symbol.hi} है। इसमें जन्मे बच्चों का नाम परंपरा से ${nak.syllables.hi} से शुरू होता है।`,
          )}</p>
          <div className="grid" style={{ '--min': '190px', '--gap': '10px' }}>
            {fact(t('Rashi', 'राशि'), rashiLabel)}
            {fact(t('Lord (dasha)', 'स्वामी (दशा)'), t(nak.lord))}
            {fact(t('Deity', 'देवता'), t(info.deity))}
            {fact(t('Symbol', 'प्रतीक'), t(info.symbol))}
            {fact(t('Gana', 'गण'), t(attr.gana))}
            {fact(t('Yoni', 'योनि'), t(attr.yoni))}
            {fact(t('Nadi', 'नाड़ी'), t(attr.nadi))}
            {fact(t('Nature', 'प्रकृति'), t(info.natureName))}
            {fact(t('Name letters', 'नाम अक्षर'), t(nak.syllables))}
            {fact(t('Gandmool', 'गंडमूल'), gandmool ? t('Yes — shanti puja is traditional', 'हाँ — शांति पूजा की परंपरा') : t('No', 'नहीं'))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap section stack" style={{ '--gap': '20px', maxWidth: 920 }}>
          <h2 className="h2">{t('Nature and traits of', '')} <em>{name}</em> {t('', 'के जातक')}</h2>
          <div className="prose">
            <p>{t(info.traits)}</p>
            <p>{t(
              `By the classical grouping, ${nak.name.en} is a ${info.natureName.en.toLowerCase()} nakshatra, so the days the Moon passes through it are chosen for ${NATURE_USE[info.nature].en}. Its ${nak.lord.en} rulership means a person born here begins life in the ${nak.lord.en} mahadasha.`,
              `शास्त्रीय वर्गीकरण में ${nak.name.hi} ${info.natureName.hi} नक्षत्र है, इसलिए जिन दिनों चंद्रमा इसमें होता है, वे ${NATURE_USE[info.nature].hi} के लिए चुने जाते हैं। स्वामी ${nak.lord.hi} होने से इसमें जन्मे व्यक्ति का जीवन ${nak.lord.hi} की महादशा से शुरू होता है।`,
            )}</p>
            <p className="muted" style={{ fontSize: 14 }}>{t('These are the traditional descriptions. The rashi, Lagna, the planets and the running dasha change how a nakshatra shows up in a real chart.', 'ये परंपरागत विवरण हैं। राशि, लग्न, ग्रह और चल रही दशा से असली कुंडली में नक्षत्र का प्रभाव बदल जाता है।')}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap stack" style={{ '--gap': '18px', maxWidth: 920 }}>
          <h2 className="h2">{t('The four padas of', '')} <em>{name}</em> {t('', 'के चार चरण')}</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(13px,3.6vw,15px)' }}>
              <thead><tr style={{ textAlign: 'left' }}><th style={cell}>{t('Pada', 'चरण')}</th><th style={cell}>{t('Position', 'स्थिति')}</th><th style={cell}>{t('Name letter', 'नाम अक्षर')}</th><th style={cell}>{t('Navamsa', 'नवांश')}</th></tr></thead>
              <tbody>
                {padas.map((p) => (
                  <tr key={p.p} style={{ borderTop: '1px solid var(--line)' }}>
                    <td style={cell}>{p.p}</td><td className="muted" style={cell}>{p.pos}</td><td style={{ ...cell, fontWeight: 600, color: 'var(--gold-2)' }}>{p.syl}</td><td style={cell}>{t(shortRashi(p.navamsa))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted" style={{ fontSize: 14, margin: 0 }}>{t('Each pada is 3°20′. The navamsa sign of the pada matters in the D-9 chart used for marriage. To find your own pada, use the ', 'हर चरण 3°20′ का है। चरण की नवांश राशि विवाह के लिए देखी जाने वाली नवांश (D-9) कुंडली में अहम है। अपना चरण जानने के लिए ')}<Link to="/rashi-nakshatra-calculator">{t('Rashi & Nakshatra Calculator', 'राशि और नक्षत्र कैलकुलेटर')}</Link>{t('.', ' देखें।')}</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap section stack" style={{ '--gap': '18px' }}>
          <h2 className="h2">{name} <em>{t('marriage compatibility', 'विवाह मिलान')}</em></h2>
          <p className="body" style={{ margin: 0, maxWidth: 820 }}>{t(`Guna milan scores (out of 36) between ${nak.name.en} and every nakshatra, by the Ashtakoot method. The score changes slightly depending on who is the boy and who is the girl, so both are shown.`, `${nak.name.hi} और हर नक्षत्र के बीच अष्टकूट पद्धति से गुण मिलान (36 में से)। लड़का और लड़की बदलने पर गुण थोड़े बदलते हैं, इसलिए दोनों दिखाए गए हैं।`)}</p>
          {rashis.length > 1 && (
            <div className="row" style={{ '--gap': '8px', alignItems: 'center', fontSize: 14 }}>
              <span className="muted">{t(`${nak.name.en} falls in two rashis — yours:`, `${nak.name.hi} दो राशियों में है — आपकी:`)}</span>
              {rashis.map((r) => <button key={r} type="button" className={r === myRashi ? 'btn btn-sm' : 'btn-ghost btn-sm'} aria-pressed={r === myRashi} onClick={() => setMyRashi(r)}>{t(shortRashi(r))}</button>)}
            </div>
          )}
          <div className="stack" style={{ '--gap': '8px' }}>
            <h3 className="serif" style={{ fontSize: 22, margin: 0, fontWeight: 500 }}>{t('Best matches (no Nadi or Bhakoot dosha)', 'सबसे अच्छे मिलान (नाड़ी या भकूट दोष नहीं)')}</h3>
            <div className="row" style={{ '--gap': '8px' }}>
              {best.map((x) => <Link key={`${x.n}-${x.r}`} to={`/nakshatra/${NAK_SLUGS[x.n]}`} className="chip">{t(NAKSHATRAS[x.n].name)} ({t(shortRashi(x.r))}) · {Math.max(x.girl, x.boy)}</Link>)}
            </div>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(13px,3.6vw,15px)' }}>
              <thead><tr style={{ textAlign: 'left' }}><th style={cell}>{t('Partner’s nakshatra', 'साथी का नक्षत्र')}</th><th style={{ ...cell, textAlign: 'right' }}>{t(`${nak.name.en} girl`, `${nak.name.hi} लड़की`)}</th><th style={{ ...cell, textAlign: 'right' }}>{t(`${nak.name.en} boy`, `${nak.name.hi} लड़का`)}</th><th style={cell}>{t('Dosha', 'दोष')}</th></tr></thead>
              <tbody>
                {rows.map((x) => (
                  <tr key={`${x.n}-${x.r}`} style={{ borderTop: '1px solid var(--line)', background: x.n === i ? 'var(--bg-hover)' : undefined }}>
                    <td style={cell}><Link to={`/nakshatra/${NAK_SLUGS[x.n]}`}>{t(NAKSHATRAS[x.n].name)}</Link> <span className="muted">({t(shortRashi(x.r))})</span></td>
                    <td style={{ ...cell, textAlign: 'right', color: x.girl >= 25 ? 'var(--gold-2)' : x.girl < 18 ? 'var(--muted)' : undefined }}>{x.girl}</td>
                    <td style={{ ...cell, textAlign: 'right', color: x.boy >= 25 ? 'var(--gold-2)' : x.boy < 18 ? 'var(--muted)' : undefined }}>{x.boy}</td>
                    <td className="muted" style={{ ...cell, fontSize: 13 }}>{[x.nadi && t('Nadi', 'नाड़ी'), x.bhakoot && t('Bhakoot', 'भकूट')].filter(Boolean).join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted" style={{ fontSize: 14, margin: 0 }}>{t('Nakshatra-level scores are a first look. For your exact score enter both birth details in the ', 'नक्षत्र स्तर के गुण पहली झलक हैं। सटीक गुण के लिए दोनों का जन्म विवरण ')}<Link to="/guna-milan-calculator">{t('Guna Milan Calculator', 'गुण मिलान कैलकुलेटर')}</Link>{t(', and for a marriage decision get the full charts matched.', ' में डालें, और विवाह के निर्णय के लिए पूरी कुंडली मिलवाएँ।')}</p>
        </div>
      </section>

      <Faq title={L(`${nak.name.en} nakshatra — questions`, `${nak.name.hi} नक्षत्र — प्रश्न-उत्तर`)} items={[
        [L(`Who is the lord of ${nak.name.en} nakshatra?`, `${nak.name.hi} नक्षत्र का स्वामी कौन है?`), L(`${nak.lord.en}. The deity is ${info.deity.en}. Because of the lord, a person born in ${nak.name.en} starts life in the ${nak.lord.en} mahadasha of the Vimshottari system.`, `${nak.lord.hi}। देवता ${info.deity.hi} हैं। स्वामी के कारण ${nak.name.hi} में जन्मे व्यक्ति का जीवन विंशोत्तरी पद्धति में ${nak.lord.hi} की महादशा से शुरू होता है।`)],
        [L(`What are the name letters for ${nak.name.en} nakshatra?`, `${nak.name.hi} नक्षत्र के नाम अक्षर क्या हैं?`), L(`${nak.syllables.en} — one for each of the four padas (in order). A baby born in pada 1 traditionally gets a name starting with ${nak.syllables.en.split(', ')[0]}.`, `${nak.syllables.hi} — चारों चरणों के लिए क्रम से एक-एक। पहले चरण में जन्मे बच्चे का नाम परंपरा से ${nak.syllables.hi.split(', ')[0]} से शुरू होता है।`)],
        [L(`What is the gana, yoni and nadi of ${nak.name.en}?`, `${nak.name.hi} का गण, योनि और नाड़ी क्या है?`), L(`Gana: ${attr.gana.en}. Yoni: ${attr.yoni.en}. Nadi: ${attr.nadi.en}. These three decide 18 of the 36 points in guna milan.`, `गण: ${attr.gana.hi}। योनि: ${attr.yoni.hi}। नाड़ी: ${attr.nadi.hi}। ये तीनों गुण मिलान के 36 में से 18 गुण तय करते हैं।`)],
        [L(`Is ${nak.name.en} a Gandmool nakshatra?`, `क्या ${nak.name.hi} गंडमूल नक्षत्र है?`), gandmool ? L(`Yes. ${nak.name.en} is one of the six Gandmool nakshatras (Ashwini, Ashlesha, Magha, Jyeshtha, Mula, Revati). A Gandmool shanti puja is traditionally done, usually on the 27th day after birth when the Moon returns to the same nakshatra.`, `हाँ। ${nak.name.hi} छह गंडमूल नक्षत्रों (अश्विनी, आश्लेषा, मघा, ज्येष्ठा, मूल, रेवती) में से है। परंपरा से गंडमूल शांति पूजा होती है, आमतौर पर जन्म के 27वें दिन जब चंद्रमा उसी नक्षत्र में लौटता है।`) : L(`No. The six Gandmool nakshatras are Ashwini, Ashlesha, Magha, Jyeshtha, Mula and Revati.`, `नहीं। छह गंडमूल नक्षत्र हैं — अश्विनी, आश्लेषा, मघा, ज्येष्ठा, मूल और रेवती।`)],
      ]} />

      <section className="section-tight">
        <div className="wrap row between" style={{ '--gap': '14px' }}>
          <Link to={`/nakshatra/${NAK_SLUGS[prev]}`} className="btn-ghost">← {t(NAKSHATRAS[prev].name)}</Link>
          <Link to="/nakshatra" className="btn-ghost">{t('All 27 nakshatras', 'सभी 27 नक्षत्र')}</Link>
          <Link to={`/nakshatra/${NAK_SLUGS[next]}`} className="btn-ghost">{t(NAKSHATRAS[next].name)} →</Link>
        </div>
      </section>
    </PageShell>
  );
}

function NakshatraIndex() {
  const t = useT();
  return (
    <PageShell
      title={L('27 Nakshatras — List with Lord, Deity, Rashi, Gana and Name Letters', '27 नक्षत्र — स्वामी, देवता, राशि, गण और नाम अक्षर सहित सूची')}
      description={L('All 27 nakshatras of Vedic astrology with their position, rashi, lord, deity, symbol, gana, nadi and name letters, and a page on each with padas and marriage compatibility.', 'वैदिक ज्योतिष के सभी 27 नक्षत्र — स्थिति, राशि, स्वामी, देवता, प्रतीक, गण, नाड़ी और नाम अक्षर, और हर नक्षत्र का अलग पेज चरण व विवाह मिलान के साथ।')}
      disclaimer={DISCLAIMER.jyotish}
      seed={199}
    >
      <section className="hero">
        <div className="wrap stack" style={{ '--gap': '24px' }}>
          <Breadcrumb items={[{ label: L('Nakshatras', 'नक्षत्र') }]} />
          <h1 className="h1 rise">{t('The 27', '27')} <em>{t('Nakshatras', 'नक्षत्र')}</em></h1>
          <p className="lead" style={{ maxWidth: 760 }}>{t('The Moon passes through 27 nakshatras (lunar mansions) of 13°20′ each in about 27 days. The nakshatra the Moon was in at birth — the janma nakshatra — decides the first dasha, the name letter and most of the points in kundli matching. Choose a nakshatra to see its traits, padas and compatibility with all the others.', 'चंद्रमा लगभग 27 दिनों में 13°20′ के 27 नक्षत्रों से गुज़रता है। जन्म के समय चंद्रमा जिस नक्षत्र में था — जन्म नक्षत्र — उसी से पहली दशा, नाम अक्षर और कुंडली मिलान के ज़्यादातर गुण तय होते हैं। किसी नक्षत्र को चुनकर उसका स्वभाव, चरण और बाकी सबसे मिलान देखें।')}</p>
          <div className="row" style={{ '--gap': '12px' }}>
            <Link to="/rashi-nakshatra-calculator" className="btn btn-sm">{t('Find my nakshatra', 'मेरा नक्षत्र जानें')}</Link>
            <Link to="/guna-milan-calculator" className="btn-ghost btn-sm">{t('Guna Milan Calculator', 'गुण मिलान कैलकुलेटर')}</Link>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap section">
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(13px,3.6vw,15px)' }}>
              <thead><tr style={{ textAlign: 'left' }}><th style={cell}>#</th><th style={cell}>{t('Nakshatra', 'नक्षत्र')}</th><th style={cell}>{t('Rashi', 'राशि')}</th><th style={cell}>{t('Lord', 'स्वामी')}</th><th style={cell}>{t('Deity', 'देवता')}</th><th style={cell}>{t('Gana', 'गण')}</th><th style={cell}>{t('Letters', 'अक्षर')}</th></tr></thead>
              <tbody>
                {NAKSHATRAS.map((n, i) => (
                  <tr key={n.name.en} style={{ borderTop: '1px solid var(--line)' }}>
                    <td className="muted" style={cell}>{i + 1}</td>
                    <td style={{ ...cell, whiteSpace: 'nowrap' }}><Link to={`/nakshatra/${NAK_SLUGS[i]}`}>{t(n.name)}</Link></td>
                    <td className="muted" style={cell}>{nakRashis(i).map((r) => t(shortRashi(r))).join(' / ')}</td>
                    <td style={cell}>{t(n.lord)}</td>
                    <td className="muted" style={cell}>{t(NAK_INFO[i].deity).split(/[,(]/)[0].trim()}</td>
                    <td style={cell}>{t(nakAttributes(i).gana)}</td>
                    <td className="muted" style={cell}>{t(n.syllables)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap stack prose" style={{ '--gap': '14px', maxWidth: 900 }}>
          <h2 className="h2">{t('How nakshatras are', 'नक्षत्रों का')} <em>{t('used', 'उपयोग')}</em></h2>
          <p>{t('Each nakshatra has a ruling planet in the order Ketu, Venus, Sun, Moon, Mars, Rahu, Jupiter, Saturn, Mercury, repeated three times. The lord of the birth nakshatra starts the Vimshottari dasha, which is why two people with the same rashi can have very different timelines.', 'हर नक्षत्र का एक स्वामी ग्रह है — केतु, शुक्र, सूर्य, चंद्र, मंगल, राहु, गुरु, शनि, बुध — यह क्रम तीन बार दोहराया जाता है। जन्म नक्षत्र का स्वामी विंशोत्तरी दशा शुरू करता है, इसीलिए एक ही राशि वाले दो लोगों का जीवन-क्रम बहुत अलग हो सकता है।')}</p>
          <p>{t('Nakshatras also decide muhurat: fixed (Dhruva) stars such as Rohini and the Uttaras for foundations and house-warming, soft (Mridu) stars such as Mrigashira, Chitra, Anuradha and Revati for marriage, and swift (Laghu) stars such as Ashwini, Pushya and Hasta for travel and new studies. The six Gandmool nakshatras — Ashwini, Ashlesha, Magha, Jyeshtha, Mula and Revati — call for a shanti puja after birth.', 'मुहूर्त भी नक्षत्र से तय होते हैं: ध्रुव (स्थिर) नक्षत्र जैसे रोहिणी और तीनों उत्तरा नींव और गृह प्रवेश के लिए, मृदु नक्षत्र जैसे मृगशिरा, चित्रा, अनुराधा और रेवती विवाह के लिए, और लघु नक्षत्र जैसे अश्विनी, पुष्य और हस्त यात्रा और विद्यारंभ के लिए। छह गंडमूल नक्षत्रों — अश्विनी, आश्लेषा, मघा, ज्येष्ठा, मूल और रेवती — में जन्म पर शांति पूजा की जाती है।')}</p>
          <p>{t('Today’s nakshatra and its end time are on the ', 'आज का नक्षत्र और उसका समाप्ति समय ')}<Link to="/aaj-ka-panchang">{t('Aaj Ka Panchang', 'आज का पंचांग')}</Link>{t(' page.', ' पेज पर है।')}</p>
        </div>
      </section>
    </PageShell>
  );
}
