import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from '../components/LangLink.jsx';
import { DISCLAIMER, PageShell } from '../components/Layout.jsx';
import { Breadcrumb, Faq } from '../components/ui.jsx';
import { useT } from '../context/AppContext.jsx';
import {
  CHALDEAN, LOSHU_LAYOUT, MISSING_MEANING, MULANK_DATES, NUMBERS, PLANES, RELATION_LABEL,
  bhagyank, groupsFor, loShu, mulank, nameNumber, personalYear, relation,
} from '../data/numerology.js';
import NotFound from './NotFound.jsx';

const L = (en, hi) => ({ en, hi });
const cell = { padding: '9px 10px' };
const YEAR = 2027;
const ordinal = (d) => `${d}${d % 10 === 1 && d !== 11 ? 'st' : d % 10 === 2 && d !== 12 ? 'nd' : d % 10 === 3 && d !== 13 ? 'rd' : 'th'}`;
const relColour = { friend: 'var(--gold-2)', neutral: undefined, enemy: 'var(--muted)' };

export function NumerologyRoute() {
  const { slug } = useParams();
  const m = /^mulank-([1-9])$/.exec(slug || '');
  if (!m) return <NotFound />;
  const n = Number(m[1]);
  return <MulankPage key={n} n={n} />;
}

function Fact({ k, v }) {
  return (
    <div className="card" style={{ padding: '14px 18px', gap: 4 }}>
      <span className="eyebrow" style={{ letterSpacing: '.18em', fontSize: 11 }}>{k}</span>
      <span style={{ fontSize: 17 }}>{v}</span>
    </div>
  );
}

function NumLinks({ nums }) {
  const t = useT();
  if (!nums.length) return <span className="muted">—</span>;
  return (
    <span className="row" style={{ '--gap': '6px', display: 'inline-flex' }}>
      {nums.map((k) => <Link key={k} to={`/numerology/mulank-${k}`} className="chip">{k} · {t(NUMBERS[k].planet)}</Link>)}
    </span>
  );
}

function LoShuGrid({ count }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 76px))', gap: 6 }} aria-label="Lo Shu grid">
      {LOSHU_LAYOUT.flat().map((d) => (
        <div key={d} style={{ aspectRatio: '1', border: '1px solid var(--line)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: count[d] > 2 ? 16 : 22, background: count[d] ? 'var(--bg-hover)' : undefined, color: count[d] ? 'var(--gold-2)' : 'var(--muted)' }}>
          {count[d] ? String(d).repeat(count[d]) : '·'}
        </div>
      ))}
    </div>
  );
}

export default function NumerologyCalculator() {
  const t = useT();
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [res, setRes] = useState(null);
  const [err, setErr] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dob);
    if (!m) { setErr(t('Please enter your date of birth.', 'कृपया जन्म तिथि डालें।')); setRes(null); return; }
    const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
    setErr('');
    const mu = mulank(d);
    const bh = bhagyank(d, mo, y);
    setRes({ d, mo, y, mu, bh, py: personalYear(d, mo, YEAR), nm: nameNumber(name), name: name.trim(), grid: loShu(d, mo, y) });
  };

  const relText = (a, b) => t(RELATION_LABEL[relation(a, b)]);

  return (
    <PageShell
      title={L('Numerology Calculator — Mulank, Bhagyank, Name Number & Lo Shu Grid', 'अंक ज्योतिष कैलकुलेटर — मूलांक, भाग्यांक, नामांक और लो शू ग्रिड')}
      description={L('Free numerology calculator: find your Mulank (psychic number), Bhagyank (destiny number), Chaldean name number, personal year 2027 and Lo Shu grid with missing numbers from your date of birth.', 'मुफ़्त अंक ज्योतिष कैलकुलेटर: जन्म तिथि से अपना मूलांक, भाग्यांक, कैल्डियन नामांक, 2027 का व्यक्तिगत वर्ष और लो शू ग्रिड व छूटे अंक जानें।')}
      disclaimer={DISCLAIMER.jyotish}
      seed={250}
    >
      <section className="hero">
        <div className="wrap stack" style={{ '--gap': '24px' }}>
          <Breadcrumb items={[{ label: L('Vedic', 'वैदिक'), to: '/vedic-astrology' }, { label: L('Numerology Calculator', 'अंक ज्योतिष कैलकुलेटर') }]} />
          <h1 className="h1 rise">{t('Numerology', 'अंक ज्योतिष')} <em>{t('Calculator', 'कैलकुलेटर')}</em></h1>
          <p className="lead" style={{ maxWidth: 760 }}>{t('Enter your date of birth (and your name, if you want the name number) to get your Mulank, Bhagyank, Chaldean name number, personal year for 2027 and your Lo Shu grid — with the planet behind each number and how well they get along.', 'अपनी जन्म तिथि (और नामांक के लिए नाम) डालें और पाएँ अपना मूलांक, भाग्यांक, कैल्डियन नामांक, 2027 का व्यक्तिगत वर्ष और लो शू ग्रिड — हर अंक का ग्रह और आपस में उनका मेल भी।')}</p>
          <form onSubmit={onSubmit} className="card" style={{ padding: 'clamp(18px,3vw,26px)', gap: 14, maxWidth: 720 }} noValidate>
            <div className="grid" style={{ '--min': '220px', '--gap': '14px' }}>
              <label className="field">{t('Date of birth', 'जन्म तिथि')}<input type="date" className="input" min="1900-01-01" max="2100-12-31" value={dob} onChange={(e) => setDob(e.target.value)} /></label>
              <label className="field">{t('Name (optional, in English letters)', 'नाम (वैकल्पिक, अंग्रेज़ी अक्षरों में)')}<input type="text" className="input" maxLength={80} placeholder={t('e.g. Rahul Sharma', 'जैसे Rahul Sharma')} value={name} onChange={(e) => setName(e.target.value)} /></label>
            </div>
            {err && <p role="alert" style={{ margin: 0, color: 'var(--danger, #b3261e)' }}>{err}</p>}
            <div><button type="submit" className="btn">{t('Calculate', 'गणना करें')}</button></div>
          </form>
        </div>
      </section>

      {res && (
        <section className="band" aria-live="polite">
          <div className="wrap section stack" style={{ '--gap': '22px' }}>
            <h2 className="h2">{t('Your', 'आपके')} <em>{t('numbers', 'अंक')}</em></h2>
            <div className="grid" style={{ '--min': '200px', '--gap': '10px' }}>
              <Fact k={t('Mulank (psychic number)', 'मूलांक')} v={<><Link to={`/numerology/mulank-${res.mu}`}>{res.mu}</Link> · {t(NUMBERS[res.mu].planet)}</>} />
              <Fact k={t('Bhagyank (destiny number)', 'भाग्यांक')} v={<>{res.bh} · {t(NUMBERS[res.bh].planet)}</>} />
              {res.nm && <Fact k={t('Name number (Chaldean)', 'नामांक (कैल्डियन)')} v={<>{res.nm.compound} → {res.nm.number} · {t(NUMBERS[res.nm.number].planet)}</>} />}
              <Fact k={t(`Personal year ${YEAR}`, `व्यक्तिगत वर्ष ${YEAR}`)} v={<>{res.py} · {t(NUMBERS[res.py].planet)}</>} />
            </div>
            <div className="prose" style={{ maxWidth: 860 }}>
              <p>{t(
                `Mulank ${res.mu} (${NUMBERS[res.mu].planet.en}) shows your nature and how you act day to day — “${NUMBERS[res.mu].keyword.en.toLowerCase()}”. Bhagyank ${res.bh} (${NUMBERS[res.bh].planet.en}) shows the direction life pushes you in. ${res.mu === res.bh ? 'Both are the same number, so what you want and where life takes you point the same way.' : `${NUMBERS[res.mu].planet.en} regards ${NUMBERS[res.bh].planet.en} as ${RELATION_LABEL[relation(res.mu, res.bh)].en.toLowerCase()}, so the pair is ${relation(res.mu, res.bh) === 'friend' ? 'supportive' : relation(res.mu, res.bh) === 'neutral' ? 'workable' : 'one that needs conscious balance'}.`}`,
                `मूलांक ${res.mu} (${NUMBERS[res.mu].planet.hi}) आपका स्वभाव और रोज़ का व्यवहार दिखाता है — “${NUMBERS[res.mu].keyword.hi}”। भाग्यांक ${res.bh} (${NUMBERS[res.bh].planet.hi}) बताता है कि जीवन आपको किस दिशा में ले जाता है। ${res.mu === res.bh ? 'दोनों अंक एक ही हैं, इसलिए आपकी चाह और जीवन की दिशा एक ओर हैं।' : `${NUMBERS[res.mu].planet.hi} के लिए ${NUMBERS[res.bh].planet.hi} ${RELATION_LABEL[relation(res.mu, res.bh)].hi} है, इसलिए यह जोड़ी ${relation(res.mu, res.bh) === 'friend' ? 'सहयोगी' : relation(res.mu, res.bh) === 'neutral' ? 'ठीक-ठाक' : 'सचेत संतुलन माँगने वाली'} है।`}`,
              )}</p>
              {res.nm && (
                <p>{t(
                  `The name “${res.name}” adds up to ${res.nm.compound}, which reduces to ${res.nm.number} (${NUMBERS[res.nm.number].planet.en}). Against your Mulank it is ${relText(res.mu, res.nm.number).toLowerCase()}, and against your Bhagyank ${relText(res.bh, res.nm.number).toLowerCase()}. Indian numerologists prefer a name number that is friendly to both.`,
                  `नाम “${res.name}” का योग ${res.nm.compound} है, जो घटकर ${res.nm.number} (${NUMBERS[res.nm.number].planet.hi}) बनता है। आपके मूलांक के लिए यह ${relText(res.mu, res.nm.number)} और भाग्यांक के लिए ${relText(res.bh, res.nm.number)} है। भारतीय अंक ज्योतिष में ऐसा नामांक अच्छा माना जाता है जो दोनों का मित्र हो।`,
                )}</p>
              )}
              <p>{t(
                `${YEAR} is personal year ${res.py} for you, a ${NUMBERS[res.py].planet.en} year. Your personal year changes on each birthday’s calendar year and runs in a nine-year cycle — 1 for beginnings, 5 for change and travel, 9 for completion.`,
                `${YEAR} आपके लिए व्यक्तिगत वर्ष ${res.py} है — ${NUMBERS[res.py].planet.hi} का वर्ष। व्यक्तिगत वर्ष हर कैलेंडर वर्ष में बदलता है और नौ साल के चक्र में चलता है — 1 शुरुआत का, 5 बदलाव और यात्रा का, 9 पूर्णता का।`,
              )}</p>
            </div>

            <div className="grid" style={{ '--min': '280px', '--gap': '24px', alignItems: 'start' }}>
              <div className="stack" style={{ '--gap': '10px' }}>
                <h3 className="serif" style={{ fontSize: 22, margin: 0, fontWeight: 500 }}>{t('Your Lo Shu grid', 'आपका लो शू ग्रिड')}</h3>
                <LoShuGrid count={res.grid.count} />
                <p className="muted" style={{ fontSize: 13, margin: 0 }}>{t(`Digits used: ${res.grid.digits.join(', ')}`, `इस्तेमाल अंक: ${res.grid.digits.join(', ')}`)}</p>
              </div>
              <div className="stack" style={{ '--gap': '10px' }}>
                <h3 className="serif" style={{ fontSize: 22, margin: 0, fontWeight: 500 }}>{t('Complete planes', 'पूर्ण तल (प्लेन)')}</h3>
                {PLANES.filter((p) => p.nums.every((d) => res.grid.count[d])).length ? (
                  <ul style={{ margin: 0, paddingLeft: 18 }}>
                    {PLANES.filter((p) => p.nums.every((d) => res.grid.count[d])).map((p) => <li key={p.nums.join('')}><strong>{t(p.name)}</strong> ({p.nums.join('-')}) — {t(p.mean)}</li>)}
                  </ul>
                ) : <p className="muted" style={{ margin: 0 }}>{t('No complete plane — common, and not a bad sign by itself.', 'कोई पूर्ण तल नहीं — यह आम है और अपने आप में बुरा संकेत नहीं।')}</p>}
                <h3 className="serif" style={{ fontSize: 22, margin: '8px 0 0', fontWeight: 500 }}>{t('Missing numbers', 'छूटे हुए अंक')}</h3>
                {res.grid.missing.length ? (
                  <ul style={{ margin: 0, paddingLeft: 18 }}>
                    {res.grid.missing.map((d) => <li key={d}><strong>{d}</strong> ({t(NUMBERS[d].planet)}) — {t(MISSING_MEANING[d])}</li>)}
                  </ul>
                ) : <p className="muted" style={{ margin: 0 }}>{t('None — every number is present.', 'कोई नहीं — सभी अंक मौजूद हैं।')}</p>}
              </div>
            </div>
            <div className="row" style={{ '--gap': '12px' }}>
              <Link to={`/numerology/mulank-${res.mu}`} className="btn btn-sm">{t(`Read about Mulank ${res.mu}`, `मूलांक ${res.mu} के बारे में पढ़ें`)}</Link>
              <Link to="/book" className="btn-ghost btn-sm">{t('Ask for a name correction', 'नाम सुधार के लिए परामर्श')}</Link>
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap stack prose" style={{ '--gap': '14px', maxWidth: 900 }}>
          <h2 className="h2">{t('How the numbers are', 'अंकों की')} <em>{t('worked out', 'गणना')}</em></h2>
          <p><strong>{t('Mulank', 'मूलांक')}</strong> — {t('add the digits of the day of birth until one digit is left. Someone born on the 28th has Mulank 2 + 8 = 10 → 1.', 'जन्म की तारीख के अंकों को तब तक जोड़ें जब तक एक अंक न बचे। 28 तारीख को जन्मे व्यक्ति का मूलांक 2 + 8 = 10 → 1।')}</p>
          <p><strong>{t('Bhagyank', 'भाग्यांक')}</strong> — {t('add every digit of the full date of birth. For 14-08-1990: 1+4+0+8+1+9+9+0 = 32 → 5.', 'पूरी जन्म तिथि के सभी अंक जोड़ें। 14-08-1990 के लिए: 1+4+0+8+1+9+9+0 = 32 → 5।')}</p>
          <p><strong>{t('Name number', 'नामांक')}</strong> — {t('each English letter gets a value from the Chaldean table below (no letter has 9, which is treated as sacred). Add the values of the whole name and reduce. Use the name you actually sign and are called by.', 'हर अंग्रेज़ी अक्षर को नीचे दी कैल्डियन तालिका से अंक मिलता है (किसी अक्षर का मान 9 नहीं, क्योंकि 9 को पवित्र माना जाता है)। पूरे नाम का योग निकालकर एक अंक तक घटाएँ। वही नाम लें जिससे आप हस्ताक्षर करते हैं और पुकारे जाते हैं।')}</p>
          <p><strong>{t('Lo Shu grid', 'लो शू ग्रिड')}</strong> — {t('place each non-zero digit of the date of birth in the 3×3 magic square (4-9-2 / 3-5-7 / 8-1-6), then add the Bhagyank, and the Mulank when the birth date is 10 or more. Full rows, columns and diagonals are “planes”; empty boxes are the missing numbers.', 'जन्म तिथि के हर गैर-शून्य अंक को 3×3 जादुई वर्ग (4-9-2 / 3-5-7 / 8-1-6) में रखें, फिर भाग्यांक जोड़ें, और तारीख 10 या उससे अधिक हो तो मूलांक भी। पूरी पंक्ति, स्तंभ या विकर्ण “तल” कहलाते हैं; खाली खाने छूटे हुए अंक हैं।')}</p>
          <p><strong>{t('Friendly numbers', 'मित्र अंक')}</strong> — {t('each number is ruled by a planet (1 Sun, 2 Moon, 3 Jupiter, 4 Rahu, 5 Mercury, 6 Venus, 7 Ketu, 8 Saturn, 9 Mars). Friendship follows the classical planetary friendships of Jyotish, with Rahu read like Saturn and Ketu like Mars.', 'हर अंक का एक ग्रह है (1 सूर्य, 2 चंद्र, 3 गुरु, 4 राहु, 5 बुध, 6 शुक्र, 7 केतु, 8 शनि, 9 मंगल)। मित्रता ज्योतिष की नैसर्गिक ग्रह मैत्री से ली गई है — राहु को शनि जैसा और केतु को मंगल जैसा माना गया है।')}</p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ borderCollapse: 'collapse', fontSize: 15 }}>
              <caption className="muted" style={{ textAlign: 'left', fontSize: 13, paddingBottom: 6 }}>{t('Chaldean letter values', 'कैल्डियन अक्षर मान')}</caption>
              <tbody>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((v) => (
                  <tr key={v} style={{ borderTop: '1px solid var(--line)' }}>
                    <td style={{ ...cell, fontWeight: 600, color: 'var(--gold-2)' }}>{v}</td>
                    <td style={{ ...cell, letterSpacing: '.12em' }}>{Object.keys(CHALDEAN).filter((c) => CHALDEAN[c] === v).join(' ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap section stack" style={{ '--gap': '18px' }}>
          <h2 className="h2">{t('Mulank 1 to 9', 'मूलांक 1 से 9')} <em>{t('at a glance', 'एक नज़र में')}</em></h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(13px,3.6vw,15px)' }}>
              <thead><tr style={{ textAlign: 'left' }}><th style={cell}>{t('Mulank', 'मूलांक')}</th><th style={cell}>{t('Born on', 'जन्म तारीख')}</th><th style={cell}>{t('Planet', 'ग्रह')}</th><th style={cell}>{t('Friendly numbers', 'मित्र अंक')}</th></tr></thead>
              <tbody>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                  <tr key={n} style={{ borderTop: '1px solid var(--line)' }}>
                    <td style={{ ...cell, whiteSpace: 'nowrap' }}><Link to={`/numerology/mulank-${n}`}>{t(`Mulank ${n}`, `मूलांक ${n}`)}</Link></td>
                    <td className="muted" style={cell}>{MULANK_DATES(n).join(', ')}</td>
                    <td style={cell}>{t(NUMBERS[n].planet)}</td>
                    <td className="muted" style={cell}>{groupsFor(n).friend.join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Faq title={L('Numerology — questions', 'अंक ज्योतिष — प्रश्न-उत्तर')} items={[
        [L('What is the difference between Mulank and Bhagyank?', 'मूलांक और भाग्यांक में क्या अंतर है?'), L('Mulank comes from the day of birth alone and describes your temperament. Bhagyank comes from the whole date and describes the course of life and the results you get. Most numerologists read both together.', 'मूलांक केवल जन्म की तारीख से निकलता है और स्वभाव बताता है। भाग्यांक पूरी जन्म तिथि से निकलता है और जीवन की दिशा व मिलने वाले फल बताता है। ज़्यादातर अंक ज्योतिषी दोनों को साथ पढ़ते हैं।')],
        [L('Should I change the spelling of my name?', 'क्या मुझे अपने नाम की स्पेलिंग बदलनी चाहिए?'), L('A name number that is unfriendly to your Mulank or Bhagyank is often corrected by adding or changing a letter. It is best done after looking at the birth chart as well, because the planets there decide how much a number can help. Change it only in the name you will actually use and sign.', 'जो नामांक मूलांक या भाग्यांक का शत्रु हो, उसे अक्सर एक अक्षर जोड़कर या बदलकर ठीक किया जाता है। यह जन्म कुंडली देखकर करना सबसे अच्छा है, क्योंकि वहाँ के ग्रह तय करते हैं कि कोई अंक कितनी मदद कर सकता है। बदलाव उसी नाम में करें जिसे आप सच में इस्तेमाल करेंगे और जिससे हस्ताक्षर करेंगे।')],
        [L('Which is used in India — Chaldean or Pythagorean?', 'भारत में कौन-सी पद्धति चलती है — कैल्डियन या पाइथागोरियन?'), L('Most Indian numerologists use the Chaldean system for names because it is based on the sound of letters and links naturally to the nine planets. This calculator uses Chaldean values.', 'भारत में ज़्यादातर अंक ज्योतिषी नाम के लिए कैल्डियन पद्धति का उपयोग करते हैं, क्योंकि यह अक्षरों की ध्वनि पर आधारित है और नौ ग्रहों से स्वाभाविक रूप से जुड़ती है। यह कैलकुलेटर कैल्डियन मान इस्तेमाल करता है।')],
        [L('Is numerology enough without a kundli?', 'क्या कुंडली के बिना अंक ज्योतिष काफ़ी है?'), L('Numerology gives a quick, useful picture from the date alone, but it cannot show house positions, dashas or transits. For decisions such as marriage, career changes or gemstones, read it together with the birth chart.', 'अंक ज्योतिष केवल तारीख से जल्दी और उपयोगी झलक देता है, पर भाव, दशा या गोचर नहीं दिखा सकता। विवाह, करियर बदलाव या रत्न जैसे निर्णयों के लिए इसे जन्म कुंडली के साथ पढ़ें।')],
      ]} />
    </PageShell>
  );
}

function MulankPage({ n }) {
  const t = useT();
  const N = NUMBERS[n];
  const g = groupsFor(n);
  const dates = MULANK_DATES(n);
  const datesEn = dates.map(ordinal).join(', ').replace(/, ([^,]*)$/, ' or $1');
  const datesHi = dates.join(', ').replace(/, ([^,]*)$/, ' या $1');
  const prev = n === 1 ? 9 : n - 1;
  const next = n === 9 ? 1 : n + 1;

  return (
    <PageShell
      title={L(`Mulank ${n} — ${N.planet.en} Number: Nature, Career, Lucky Colour & Friendly Numbers`, `मूलांक ${n} — ${N.planet.hi} का अंक: स्वभाव, करियर, शुभ रंग और मित्र अंक`)}
      description={L(`Mulank ${n} (born on the ${datesEn}) is ruled by ${N.planet.en}: personality, strengths, career, lucky day, colour and gemstone, friendly and challenging numbers, and simple remedies.`, `मूलांक ${n} (${datesHi} तारीख को जन्म) का स्वामी ${N.planet.hi} है: स्वभाव, खूबियाँ, करियर, शुभ वार, रंग और रत्न, मित्र व शत्रु अंक, और सरल उपाय।`)}
      disclaimer={DISCLAIMER.jyotish}
      seed={250 + n}
    >
      <section className="hero">
        <div className="wrap stack" style={{ '--gap': '24px' }}>
          <Breadcrumb items={[{ label: L('Numerology', 'अंक ज्योतिष'), to: '/numerology-calculator' }, { label: L(`Mulank ${n}`, `मूलांक ${n}`) }]} />
          <h1 className="h1 rise">{t('Mulank', 'मूलांक')} {n} <em>— {t(N.keyword)}</em></h1>
          <p className="lead" style={{ maxWidth: 760 }}>{t(
            `Anyone born on the ${datesEn} of any month has Mulank ${n}. Its planet is ${N.planet.en}, which colours temperament, the kind of work that suits, and the numbers, days and colours that support you.`,
            `किसी भी महीने की ${datesHi} तारीख को जन्मे हर व्यक्ति का मूलांक ${n} होता है। इसका ग्रह ${N.planet.hi} है, जो स्वभाव, अनुकूल काम और सहायक अंक, वार व रंग तय करता है।`,
          )}</p>
          <div className="grid" style={{ '--min': '190px', '--gap': '10px' }}>
            <Fact k={t('Birth dates', 'जन्म तारीखें')} v={dates.join(', ')} />
            <Fact k={t('Ruling planet', 'स्वामी ग्रह')} v={t(N.planet)} />
            <Fact k={t('Day', 'वार')} v={t(N.day)} />
            <Fact k={t('Colours', 'शुभ रंग')} v={t(N.colour)} />
            <Fact k={t('Gemstone', 'रत्न')} v={t(N.gem)} />
            <Fact k={t('Deity', 'देवता')} v={t(N.deity)} />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap section stack" style={{ '--gap': '18px', maxWidth: 920 }}>
          <h2 className="h2">{t(`Nature of Mulank ${n}`, `मूलांक ${n} का`)} <em>{t('people', 'स्वभाव')}</em></h2>
          <div className="prose">
            <p>{t(N.traits)}</p>
            <p><strong>{t('Strengths:', 'खूबियाँ:')}</strong> {t(N.strengths)}.</p>
            <p><strong>{t('Watch out for:', 'सावधानी:')}</strong> {t(N.challenges)}.</p>
            <p><strong>{t('Careers that suit:', 'अनुकूल करियर:')}</strong> {t(N.career)}.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap stack" style={{ '--gap': '16px', maxWidth: 920 }}>
          <h2 className="h2">{t('Friendly and challenging', 'मित्र और शत्रु')} <em>{t('numbers', 'अंक')}</em></h2>
          <p className="body" style={{ margin: 0 }}>{t(
            `These follow ${N.planet.en}’s natural friendships in Jyotish. A partner, business associate or name number from the friendly group tends to support a Mulank ${n} person; the challenging group needs more give and take.`,
            `ये ज्योतिष में ${N.planet.hi} की नैसर्गिक मैत्री पर आधारित हैं। मित्र समूह का जीवनसाथी, व्यापारिक साझेदार या नामांक मूलांक ${n} वाले व्यक्ति का साथ देता है; शत्रु समूह के साथ ज़्यादा तालमेल चाहिए।`,
          )}</p>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 15 }}>
            <tbody>
              {['friend', 'neutral', 'enemy'].map((k) => (
                <tr key={k} style={{ borderTop: '1px solid var(--line)' }}>
                  <th style={{ ...cell, textAlign: 'left', whiteSpace: 'nowrap', color: relColour[k] }}>{t(RELATION_LABEL[k])}</th>
                  <td style={cell}><NumLinks nums={g[k]} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="band">
        <div className="wrap section stack prose" style={{ '--gap': '14px', maxWidth: 920 }}>
          <h2 className="h2">{t('Remedies for', '')} <em>{t(`Mulank ${n}`, `मूलांक ${n}`)}</em> {t('', 'के उपाय')}</h2>
          <p>{t(N.remedy)}</p>
          <p>{t(
            `${N.gem.en.split(' —')[0]} is the traditional gemstone of ${N.planet.en}, but a gemstone strengthens a planet for better or worse — wear one only after the birth chart confirms ${N.planet.en} is a helpful planet for you. Wearing the number’s colours and doing the remedies above carries no such risk.`,
            `${N.gem.hi.split(' —')[0]} ${N.planet.hi} का परंपरागत रत्न है, पर रत्न ग्रह को अच्छे या बुरे दोनों तरह से बलवान करता है — इसे तभी पहनें जब कुंडली से पुष्टि हो कि ${N.planet.hi} आपके लिए शुभ ग्रह है। अंक के रंग पहनने और ऊपर दिए उपाय करने में ऐसा कोई जोखिम नहीं है।`,
          )}</p>
          <p>{t('A related yantra: ', 'संबंधित यंत्र: ')}<Link to={`/yantra-shop/${N.yantra}`}>{t(N.yantra.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' '))}</Link>{t('. To see all your numbers together — Bhagyank, name number and Lo Shu grid — use the ', '। अपने सभी अंक एक साथ — भाग्यांक, नामांक और लो शू ग्रिड — देखने के लिए ')}<Link to="/numerology-calculator">{t('Numerology Calculator', 'अंक ज्योतिष कैलकुलेटर')}</Link>{t('.', ' का उपयोग करें।')}</p>
        </div>
      </section>

      <Faq title={L(`Mulank ${n} — questions`, `मूलांक ${n} — प्रश्न-उत्तर`)} items={[
        [L(`Which dates have Mulank ${n}?`, `किन तारीखों का मूलांक ${n} होता है?`), L(`The ${datesEn} of every month. The month and year do not change the Mulank — they go into the Bhagyank.`, `हर महीने की ${datesHi} तारीख। महीना और वर्ष मूलांक नहीं बदलते — वे भाग्यांक में जुड़ते हैं।`)],
        [L(`Which numbers are lucky for Mulank ${n}?`, `मूलांक ${n} के लिए कौन-से अंक शुभ हैं?`), L(`${[n, ...g.friend].join(', ')} are considered supportive. ${g.enemy.length ? `${g.enemy.join(' and ')} ${g.enemy.length > 1 ? 'are' : 'is'} considered challenging.` : 'No number is treated as an enemy of this one.'}`, `${[n, ...g.friend].join(', ')} सहायक माने जाते हैं। ${g.enemy.length ? `${g.enemy.join(' और ')} शत्रु अंक माने जाते हैं।` : 'इस अंक का कोई शत्रु अंक नहीं माना जाता।'}`)],
        [L(`What is the lucky colour and day for Mulank ${n}?`, `मूलांक ${n} का शुभ रंग और वार क्या है?`), L(`${N.colour.en}, and ${N.day.en} — the day of ${N.planet.en}. Important work and remedies are often started on this day.`, `${N.colour.hi}, और ${N.day.hi} — ${N.planet.hi} का दिन। महत्वपूर्ण काम और उपाय अक्सर इसी दिन शुरू किए जाते हैं।`)],
        [L(`Can Mulank ${n} marry Mulank ${g.enemy[0] || g.neutral[0]}?`, `क्या मूलांक ${n} का विवाह मूलांक ${g.enemy[0] || g.neutral[0]} से हो सकता है?`), L('Yes. Number compatibility is only a small part of the picture; marriage matching is decided by the two birth charts — guna milan, Manglik status and the 7th house. Use the Guna Milan Calculator for a first check.', 'हाँ। अंकों का मेल तस्वीर का छोटा हिस्सा है; विवाह मिलान दोनों कुंडलियों से तय होता है — गुण मिलान, मांगलिक स्थिति और सप्तम भाव। पहली जाँच के लिए गुण मिलान कैलकुलेटर देखें।')],
      ]} />

      <section className="section-tight">
        <div className="wrap row between" style={{ '--gap': '14px' }}>
          <Link to={`/numerology/mulank-${prev}`} className="btn-ghost">← {t(`Mulank ${prev}`, `मूलांक ${prev}`)}</Link>
          <Link to="/numerology-calculator" className="btn-ghost">{t('Numerology Calculator', 'अंक ज्योतिष कैलकुलेटर')}</Link>
          <Link to={`/numerology/mulank-${next}`} className="btn-ghost">{t(`Mulank ${next}`, `मूलांक ${next}`)} →</Link>
        </div>
      </section>
    </PageShell>
  );
}
