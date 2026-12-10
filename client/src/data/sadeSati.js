import { ingresses, jdFromDate } from './planets.js';

const START = jdFromDate(1940, 1, 1);
const END = jdFromDate(2071, 1, 1);
let timeline = null;

// Saturn's sidereal sign segments 1940–2070: [{ sign, start, end }] (JD)
export function saturnTimeline() {
  if (timeline) return timeline;
  const ing = ingresses('saturn', START, END, 3);
  const segs = [];
  let start = START;
  let sign = ing.length ? ing[0].from : 0;
  for (const x of ing) {
    segs.push({ sign, start, end: x.jd });
    sign = x.to;
    start = x.jd;
  }
  segs.push({ sign, start, end: END });
  timeline = segs;
  return segs;
}

const rel = (sign, moon) => ((sign - moon + 12) % 12) + 1; // 1 = same sign, 12 = sign before

// Runs of consecutive segments matching a test, merged across retrograde re-entries
function runs(moon, test) {
  const out = [];
  let cur = null;
  for (const s of saturnTimeline()) {
    if (test(rel(s.sign, moon))) {
      if (!cur) cur = { start: s.start, end: s.end, segs: [] };
      cur.end = s.end;
      cur.segs.push(s);
    } else if (cur) {
      out.push(cur);
      cur = null;
    }
  }
  if (cur) out.push(cur);
  // A short retrograde exit and re-entry (gap under 18 months) is the same period
  const merged = [];
  for (const r of out) {
    const last = merged[merged.length - 1];
    if (last && r.start - last.end < 550) {
      last.gaps.push([last.end, r.start]);
      last.end = r.end;
      last.segs.push(...r.segs);
    } else merged.push({ ...r, gaps: [] });
  }
  return merged;
}

// Sade Sati periods for a Moon sign, each with the first entry date of each phase
export function sadeSatiPeriods(moon) {
  return runs(moon, (h) => h === 12 || h === 1 || h === 2)
    .filter((r) => r.start > START && r.end < END)
    .map((r) => {
      const phase = (h) => r.segs.find((s) => rel(s.sign, moon) === h)?.start ?? null;
      return { start: r.start, end: r.end, phases: [phase(12), phase(1), phase(2)], gaps: r.gaps };
    });
}

// Dhaiya (Saturn 4th = Kantak, 8th = Ashtama) periods
export function dhaiyaPeriods(moon) {
  const k = runs(moon, (h) => h === 4).map((r) => ({ ...r, kind: 'kantak' }));
  const a = runs(moon, (h) => h === 8).map((r) => ({ ...r, kind: 'ashtama' }));
  return [...k, ...a].filter((r) => r.start > START && r.end < END).sort((x, y) => x.start - y.start);
}

// Status of a Moon sign at a JD
export function statusAt(moon, jd) {
  const seg = saturnTimeline().find((s) => jd >= s.start && jd < s.end);
  if (!seg) return null;
  const h = rel(seg.sign, moon);
  const kind = h === 12 ? 'ss1' : h === 1 ? 'ss2' : h === 2 ? 'ss3' : h === 4 ? 'kantak' : h === 8 ? 'ashtama' : 'free';
  return { kind, saturnSign: seg.sign, house: h };
}
