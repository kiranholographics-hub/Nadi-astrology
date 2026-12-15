const L = (en, hi) => ({ en, hi });
const VARNA_NAMES = [L("Shudra", "शूद्र"), L("Vaishya", "वैश्य"), L("Kshatriya", "क्षत्रिय"), L("Brahmin", "ब्राह्मण")];
const RASHI_VARNA = [2, 1, 0, 3, 2, 1, 0, 3, 2, 1, 0, 3];
const VASHYA_NAMES = [L("Chatushpada (quadruped)", "चतुष्पद"), L("Manava (human)", "मानव (द्विपद)"), L("Jalachara (water)", "जलचर"), L("Vanachara (wild)", "वनचर"), L("Keeta (insect)", "कीट")];
function vashyaOf(rashi, degInSign) {
  if (rashi === 8) return degInSign < 15 ? 1 : 0;
  if (rashi === 9) return degInSign < 15 ? 0 : 2;
  return [0, 0, 1, 2, 3, 1, 1, 4, 1, 0, 1, 2][rashi];
}
const VASHYA_TABLE = [
  [2, 1, 1, 0.5, 1],
  [0, 2, 0.5, 0, 1],
  [1, 0.5, 2, 1, 1],
  [0.5, 0, 1, 2, 0],
  [1, 1, 1, 0, 2]
];
const YONI_NAMES = [
  L("Horse", "अश्व"),
  L("Elephant", "गज"),
  L("Sheep", "मेष (भेड़)"),
  L("Serpent", "सर्प"),
  L("Dog", "श्वान"),
  L("Cat", "मार्जार"),
  L("Rat", "मूषक"),
  L("Cow", "गौ"),
  L("Buffalo", "महिष"),
  L("Tiger", "व्याघ्र"),
  L("Deer", "मृग"),
  L("Monkey", "वानर"),
  L("Mongoose", "नकुल"),
  L("Lion", "सिंह")
];
const NAK_YONI = [0, 1, 2, 3, 3, 4, 5, 2, 5, 6, 6, 7, 8, 9, 8, 9, 10, 10, 4, 11, 12, 11, 13, 0, 13, 7, 1];
const YONI_TABLE = [
  [4, 2, 2, 3, 2, 2, 2, 1, 0, 1, 3, 3, 2, 1],
  [2, 4, 3, 3, 2, 2, 2, 2, 3, 1, 2, 3, 2, 0],
  [2, 3, 4, 2, 1, 2, 1, 3, 3, 1, 2, 0, 3, 1],
  [3, 3, 2, 4, 2, 1, 1, 1, 1, 2, 2, 2, 0, 2],
  [2, 2, 1, 2, 4, 2, 1, 2, 2, 1, 0, 2, 1, 1],
  [2, 2, 2, 1, 2, 4, 0, 2, 2, 1, 3, 3, 2, 1],
  [2, 2, 1, 1, 1, 0, 4, 2, 2, 2, 2, 2, 1, 2],
  [1, 2, 3, 1, 2, 2, 2, 4, 3, 0, 3, 2, 2, 1],
  [0, 3, 3, 1, 2, 2, 2, 3, 4, 1, 2, 2, 2, 1],
  [1, 1, 1, 2, 1, 1, 2, 0, 1, 4, 1, 1, 2, 1],
  [3, 2, 2, 2, 0, 3, 2, 3, 2, 1, 4, 2, 2, 1],
  [3, 3, 0, 2, 2, 3, 2, 2, 2, 1, 2, 4, 3, 2],
  [2, 2, 3, 0, 1, 2, 1, 2, 2, 2, 2, 3, 4, 2],
  [1, 0, 1, 2, 1, 1, 2, 1, 1, 1, 1, 2, 2, 4]
];
const PLANETS = [L("Sun", "सूर्य"), L("Moon", "चंद्र"), L("Mars", "मंगल"), L("Mercury", "बुध"), L("Jupiter", "गुरु"), L("Venus", "शुक्र"), L("Saturn", "शनि")];
const RASHI_LORD = [2, 5, 3, 1, 0, 3, 5, 2, 4, 6, 6, 4];
const REL = [
  [9, 1, 1, 0, 1, -1, -1],
  [1, 9, 0, 1, 0, 0, 0],
  [1, 1, 9, -1, 1, 0, 0],
  [1, -1, 0, 9, 0, 1, 0],
  [1, 1, 1, -1, 9, -1, 0],
  [-1, -1, 0, 1, 0, 9, 1],
  [-1, -1, -1, 1, 0, 1, 9]
];
function maitriScore(a, b) {
  if (a === b) return 5;
  const x = REL[a][b];
  const y = REL[b][a];
  const s = x + y;
  if (x === 1 && y === 1) return 5;
  if (s === 1) return 4;
  if (x === 0 && y === 0) return 3;
  if (x === -1 && y === -1) return 0;
  if (s === 0) return 1;
  return 0.5;
}
const GANA_NAMES = [L("Deva", "देव"), L("Manushya", "मनुष्य"), L("Rakshasa", "राक्षस")];
const NAK_GANA = [0, 1, 2, 1, 0, 1, 0, 0, 2, 2, 1, 1, 0, 2, 0, 2, 0, 2, 2, 1, 1, 0, 2, 2, 1, 1, 0];
const GANA_TABLE = [
  // boy rows, girl cols
  [6, 6, 1],
  [5, 6, 0],
  [1, 0, 6]
];
const NADI_NAMES = [L("Adi (Vata)", "आदि"), L("Madhya (Pitta)", "मध्य"), L("Antya (Kapha)", "अंत्य")];
const nadiOf = (nak) => [0, 1, 2, 2, 1, 0][nak % 6];
const TARA_NAMES = [L("Janma", "जन्म"), L("Sampat", "संपत"), L("Vipat", "विपत"), L("Kshema", "क्षेम"), L("Pratyari", "प्रत्यरि"), L("Sadhaka", "साधक"), L("Vadha", "वध"), L("Mitra", "मित्र"), L("Ati-mitra", "अति मित्र")];
const taraIdx = (from, to) => (to - from + 27) % 27 % 9;
const taraGood = (i) => ![2, 4, 6].includes(i);
const KOOTAS = [
  { key: "varna", max: 1, name: L("Varna", "वर्ण"), about: L("Temperament and the way each approaches work and duty.", "स्वभाव और काम व कर्तव्य के प्रति दृष्टिकोण।") },
  { key: "vashya", max: 2, name: L("Vashya", "वश्य"), about: L("Mutual attraction and who influences whom.", "आपसी आकर्षण और कौन किसे प्रभावित करता है।") },
  { key: "tara", max: 3, name: L("Tara", "तारा"), about: L("Birth-star harmony — health and well-being after marriage.", "जन्म नक्षत्रों का तालमेल — विवाह के बाद स्वास्थ्य और कुशलता।") },
  { key: "yoni", max: 4, name: L("Yoni", "योनि"), about: L("Physical and intimate compatibility.", "शारीरिक और दांपत्य अनुकूलता।") },
  { key: "maitri", max: 5, name: L("Graha Maitri", "ग्रह मैत्री"), about: L("Friendship between the Moon-sign lords — mental wavelength.", "राशि स्वामियों की मित्रता — मानसिक तालमेल।") },
  { key: "gana", max: 6, name: L("Gana", "गण"), about: L("Nature: Deva (gentle), Manushya (balanced) or Rakshasa (intense).", "प्रकृति: देव (सौम्य), मनुष्य (संतुलित) या राक्षस (तीव्र)।") },
  { key: "bhakoot", max: 7, name: L("Bhakoot", "भकूट"), about: L("Moon-sign distance — family welfare, finances and children.", "राशियों की दूरी — परिवार, धन और संतान।") },
  { key: "nadi", max: 8, name: L("Nadi", "नाड़ी"), about: L("Constitution (Vata, Pitta, Kapha) — health and progeny; carries the most weight.", "प्रकृति (वात, पित्त, कफ) — स्वास्थ्य और संतान; सबसे अधिक महत्त्व।") }
];
function personFromNak(nak, rashi) {
  const nakStart = nak * 40 / 3;
  const lo = Math.max(nakStart, rashi * 30);
  const hi = Math.min(nakStart + 40 / 3, rashi * 30 + 30);
  return personFromMoon(hi > lo ? (lo + hi) / 2 : nakStart + 20 / 3);
}
function personFromMoon(moon) {
  const rashi = Math.floor(moon / 30);
  return { moon, rashi, nak: Math.floor(moon / (40 / 3)), deg: moon - rashi * 30 };
}
function nakRashis(nak) {
  const a = Math.floor(nak * 40 / 3 / 30);
  const b = Math.floor((nak + 1) * 40 / 3 / 30 - 1e-9);
  return a === b ? [a] : [a, b];
}
function gunaMilan(boy, girl) {
  const out = {};
  const vb = RASHI_VARNA[boy.rashi];
  const vg = RASHI_VARNA[girl.rashi];
  out.varna = { score: vb >= vg ? 1 : 0, boy: VARNA_NAMES[vb], girl: VARNA_NAMES[vg] };
  const wb = vashyaOf(boy.rashi, boy.deg);
  const wg = vashyaOf(girl.rashi, girl.deg);
  out.vashya = { score: VASHYA_TABLE[wb][wg], boy: VASHYA_NAMES[wb], girl: VASHYA_NAMES[wg] };
  const tg = taraIdx(girl.nak, boy.nak);
  const tb = taraIdx(boy.nak, girl.nak);
  const good = (taraGood(tg) ? 1 : 0) + (taraGood(tb) ? 1 : 0);
  out.tara = { score: good * 1.5, boy: TARA_NAMES[tb], girl: TARA_NAMES[tg] };
  const yb = NAK_YONI[boy.nak];
  const yg = NAK_YONI[girl.nak];
  out.yoni = { score: YONI_TABLE[yb][yg], boy: YONI_NAMES[yb], girl: YONI_NAMES[yg] };
  const lb = RASHI_LORD[boy.rashi];
  const lg = RASHI_LORD[girl.rashi];
  out.maitri = { score: maitriScore(lb, lg), boy: PLANETS[lb], girl: PLANETS[lg] };
  const gb = NAK_GANA[boy.nak];
  const gg = NAK_GANA[girl.nak];
  out.gana = { score: GANA_TABLE[gb][gg], boy: GANA_NAMES[gb], girl: GANA_NAMES[gg] };
  const d = (boy.rashi - girl.rashi + 12) % 12 + 1;
  const pair = Math.min(d, 14 - d);
  const bhakootBad = [2, 5, 6].includes(pair);
  out.bhakoot = { score: bhakootBad ? 0 : 7, boy: d, girl: (girl.rashi - boy.rashi + 12) % 12 + 1, pair };
  const nb = nadiOf(boy.nak);
  const ng = nadiOf(girl.nak);
  out.nadi = { score: nb === ng ? 0 : 8, boy: NADI_NAMES[nb], girl: NADI_NAMES[ng] };
  const total = KOOTAS.reduce((s, k) => s + out[k.key].score, 0);
  const notes = [];
  if (out.nadi.score === 0) {
    if (boy.rashi === girl.rashi && boy.nak !== girl.nak) notes.push("nadiSameRashi");
    else if (boy.nak === girl.nak && boy.rashi !== girl.rashi) notes.push("nadiSameNak");
    else notes.push("nadiDosha");
  }
  if (bhakootBad) {
    if (lb === lg || REL[lb][lg] === 1 && REL[lg][lb] === 1) notes.push("bhakootLords");
    else notes.push("bhakootDosha");
  }
  if (out.gana.score <= 1) notes.push("ganaDosha");
  return { kootas: out, total, notes };
}
function verdict(total) {
  if (total < 18) return { level: 0, label: L("Below 18 — not recommended by the classical rule", "18 से कम — शास्त्रीय नियम के अनुसार अनुशंसित नहीं") };
  if (total < 25) return { level: 1, label: L("18–24 — acceptable (average match)", "18–24 — स्वीकार्य (मध्यम मिलान)") };
  if (total < 33) return { level: 2, label: L("25–32 — good match", "25–32 — अच्छा मिलान") };
  return { level: 3, label: L("33–36 — excellent match", "33–36 — उत्तम मिलान") };
}
const nakAttributes = (nak) => ({
  gana: GANA_NAMES[NAK_GANA[nak]],
  yoni: YONI_NAMES[NAK_YONI[nak]],
  nadi: NADI_NAMES[nadiOf(nak)]
});
export {
  KOOTAS as K,
  nakAttributes as a,
  personFromMoon as b,
  gunaMilan as g,
  nakRashis as n,
  personFromNak as p,
  verdict as v
};
