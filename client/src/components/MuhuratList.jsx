import { useApp, useT } from '../context/AppContext.jsx';
import { CITIES, MONTH_NAMES, WEEKDAYS, fmt, weekday } from '../data/panchang.js';
import { istParts } from '../data/dailyPanchang.js';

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

export const byMonth = (days) => {
  const out = Array.from({ length: 12 }, () => []);
  for (const d of days) out[d.date.m - 1].push(d);
  return out;
};

export function CitySelect({ city, setCity }) {
  const t = useT();
  return (
    <label className="field" style={{ maxWidth: 280 }}>{t('Timings for', 'समय — शहर')}
      <select className="input" value={city.id} onChange={(e) => setCity(e.target.value)}>
        {CITIES.map((c) => <option key={c.id} value={c.id}>{t(c.name, c.nameHi)}</option>)}
      </select>
    </label>
  );
}

// Month grid plus one table per month. `heading(i)` gives the { en, hi } title of month i.
export function MuhuratList({ days, heading }) {
  const t = useT();
  const { lang } = useApp();
  const months = byMonth(days);
  const time = (jd, day) => {
    const p = istParts(jd);
    return `${fmt(p.minutes, lang)}${sameDay(p.date, day) ? '' : t(' (next day)', ' (अगले दिन)')}`;
  };
  return (
    <>
      <section className="band">
        <div className="wrap section stack" style={{ '--gap': '18px' }}>
          <h2 className="h2">{t('Muhurat days', 'मुहूर्त के दिन')} <em>{t('at a glance', 'एक नज़र में')}</em></h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 10 }}>
            {months.map((xs, i) => (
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
          {months.map((xs, i) => xs.length > 0 && (
            <div key={i} id={`m${i + 1}`} className="stack" style={{ '--gap': '10px', scrollMarginTop: 90 }}>
              <h2 className="h3">{t(heading(i))} <span className="muted" style={{ fontSize: 15 }}>({xs.length})</span></h2>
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
    </>
  );
}
