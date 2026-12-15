import { d as useParams, j as jsxRuntimeExports, b as useT, r as reactExports, u as useApp } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, D as DISCLAIMER } from "./Layout-B4aE42um.js";
import { B as Breadcrumb, F as Faq } from "./ui-CRQ2bBGu.js";
import { R as RASHIS } from "./jyotish-CNDIK36J.js";
import { i as ingresses, p as planetSign, j as jdFromDate } from "./planets-C2NIJiXD.js";
import NotFound from "./NotFound-BdK66GAv.js";
import "stream";
import "util";
const L$1 = (en, hi) => ({ en, hi });
const RASHI_SLUGS = ["mesh", "vrishabh", "mithun", "kark", "singh", "kanya", "tula", "vrishchik", "dhanu", "makar", "kumbh", "meen"];
const GOOD = { jupiter: [2, 5, 7, 9, 11], saturn: [3, 6, 11], rahu: [3, 6, 11], ketu: [3, 6, 11] };
const GOCHAR = {
  jupiter: {
    1: L$1("Jupiter over the Moon sign brings new plans and a wider circle, but classical texts count it as unsettled: expenses, restlessness and a tendency to put on weight. Move carefully with big decisions.", "गुरु चंद्र राशि पर नई योजनाएँ और नए संपर्क लाता है, पर शास्त्रों में इसे अस्थिर माना गया है: खर्च, बेचैनी और वज़न बढ़ने की प्रवृत्ति। बड़े निर्णय सोच-समझकर लें।"),
    2: L$1("Jupiter in the 2nd is one of its best positions: savings grow, family matters settle, speech carries weight and marriage talks move forward.", "दूसरे भाव का गुरु सबसे शुभ स्थितियों में है: बचत बढ़ती है, परिवार के मामले सुलझते हैं, वाणी का प्रभाव बढ़ता है और विवाह की बात आगे बढ़ती है।"),
    3: L$1("Jupiter in the 3rd asks for more effort than it rewards. Short journeys, job changes and help from siblings feature; avoid overcommitting.", "तीसरे भाव का गुरु फल से ज़्यादा प्रयास माँगता है। छोटी यात्राएँ, नौकरी में बदलाव और भाई-बहनों की मदद रहती है; अधिक वादे न करें।"),
    4: L$1("Jupiter in the 4th turns attention to home, property and mother. Classically it is not easy — domestic worries or a house move are common — but property purchases can work out.", "चौथे भाव का गुरु घर, संपत्ति और माता पर ध्यान ले जाता है। शास्त्रीय रूप से यह आसान नहीं — घरेलू चिंता या घर बदलना आम है — पर संपत्ति की खरीद बन सकती है।"),
    5: L$1("Jupiter in the 5th is excellent: good news about children, success in studies and exams, clear thinking, romance and gains from well-judged investments.", "पाँचवें भाव का गुरु उत्तम है: संतान से शुभ समाचार, पढ़ाई और परीक्षा में सफलता, स्पष्ट सोच, प्रेम और सोच-समझकर किए निवेश से लाभ।"),
    6: L$1("Jupiter in the 6th brings work pressure, competition and health matters to manage. It is a good time to clear loans and to build routine, less so for new ventures.", "छठे भाव का गुरु काम का दबाव, प्रतिस्पर्धा और स्वास्थ्य के मामले लाता है। कर्ज़ चुकाने और दिनचर्या बनाने का अच्छा समय है, नए काम शुरू करने का कम।"),
    7: L$1("Jupiter in the 7th favours marriage, engagement and business partnerships. Relations with the spouse improve and travel brings benefits.", "सातवें भाव का गुरु विवाह, सगाई और व्यापारिक साझेदारी के लिए शुभ है। जीवनसाथी से संबंध सुधरते हैं और यात्रा से लाभ होता है।"),
    8: L$1("Jupiter in the 8th is a testing position: delays, unexpected expenses and health to watch. It suits research, insurance matters and spiritual study.", "आठवें भाव का गुरु परीक्षा का समय है: देरी, अचानक खर्च और स्वास्थ्य पर ध्यान। शोध, बीमा के मामलों और आध्यात्मिक अध्ययन के लिए अनुकूल।"),
    9: L$1("Jupiter in the 9th is very fortunate: luck supports effort, elders and teachers help, and pilgrimages, higher studies and long journeys go well.", "नौवें भाव का गुरु बहुत भाग्यशाली है: भाग्य प्रयास का साथ देता है, बड़े और गुरु मदद करते हैं, तीर्थ, उच्च शिक्षा और लंबी यात्राएँ अच्छी रहती हैं।"),
    10: L$1("Jupiter in the 10th brings changes and extra responsibility at work. Classically mixed — position can shift — so keep good relations with seniors.", "दसवें भाव का गुरु काम में बदलाव और अतिरिक्त ज़िम्मेदारी लाता है। शास्त्रीय रूप से मिश्रित — पद बदल सकता है — इसलिए वरिष्ठों से संबंध अच्छे रखें।"),
    11: L$1("Jupiter in the 11th is among the best: income rises, pending wishes are fulfilled, friends and contacts help and investments pay off.", "ग्यारहवें भाव का गुरु सबसे शुभ में है: आय बढ़ती है, रुकी इच्छाएँ पूरी होती हैं, मित्र और संपर्क मदद करते हैं और निवेश का फल मिलता है।"),
    12: L$1("Jupiter in the 12th raises expenses — often on good causes, travel or family events. Foreign links and spiritual practice are favoured; guard savings.", "बारहवें भाव का गुरु खर्च बढ़ाता है — अक्सर शुभ कामों, यात्रा या पारिवारिक आयोजनों पर। विदेश संबंध और साधना के लिए अनुकूल; बचत सँभालें।")
  },
  saturn: {
    1: L$1("Saturn over the Moon sign is the peak of Sade Sati: heavier responsibilities, slower results and a need to look after health and mood. Steady, honest work is rewarded later.", "चंद्र राशि पर शनि साढ़ेसाती का शिखर है: ज़िम्मेदारियाँ भारी, परिणाम धीमे और स्वास्थ्य व मन का ध्यान ज़रूरी। निरंतर, ईमानदार मेहनत का फल बाद में मिलता है।"),
    2: L$1("Saturn in the 2nd is the last phase of Sade Sati: money and family matters need care and speech should be measured, but things begin to settle.", "दूसरे भाव का शनि साढ़ेसाती का अंतिम चरण है: धन और परिवार के मामलों में सावधानी और वाणी में संयम चाहिए, पर हालात सँभलने लगते हैं।"),
    3: L$1("Saturn in the 3rd is excellent: courage, success through effort, progress at work and help from colleagues and siblings.", "तीसरे भाव का शनि उत्तम है: साहस, मेहनत से सफलता, काम में प्रगति और सहकर्मियों व भाई-बहनों की मदद।"),
    4: L$1("Saturn in the 4th is Kantak Shani (Dhaiya): unrest at home, property paperwork and mother’s health need attention. Avoid hasty moves.", "चौथे भाव का शनि कंटक शनि (ढैया) है: घर में अशांति, संपत्ति के कागज़ और माता के स्वास्थ्य पर ध्यान दें। जल्दबाज़ी में बदलाव न करें।"),
    5: L$1("Saturn in the 5th asks for patience with children and studies; speculation and quick-money schemes should be avoided.", "पाँचवें भाव का शनि संतान और पढ़ाई में धैर्य माँगता है; सट्टा और जल्दी पैसे की योजनाओं से बचें।"),
    6: L$1("Saturn in the 6th is one of its best positions: victory over rivals, old debts cleared, better health and a stable job.", "छठे भाव का शनि सबसे शुभ स्थितियों में है: विरोधियों पर विजय, पुराने कर्ज़ चुकना, बेहतर स्वास्थ्य और स्थिर नौकरी।"),
    7: L$1("Saturn in the 7th tests partnerships and marriage: expect delays, practical disagreements and tiring travel. Clear agreements help.", "सातवें भाव का शनि साझेदारी और विवाह की परीक्षा लेता है: देरी, व्यावहारिक मतभेद और थकाऊ यात्रा संभव। स्पष्ट समझौते मदद करते हैं।"),
    8: L$1("Saturn in the 8th is Ashtama Shani (Dhaiya): obstacles, delays and health matters. Avoid risks, keep documents in order and be patient.", "आठवें भाव का शनि अष्टम शनि (ढैया) है: बाधाएँ, देरी और स्वास्थ्य के मामले। जोखिम से बचें, कागज़ात ठीक रखें और धैर्य रखें।"),
    9: L$1("Saturn in the 9th slows luck: results come only with effort, father’s health and long journeys need attention.", "नौवें भाव का शनि भाग्य को धीमा करता है: परिणाम केवल मेहनत से, पिता का स्वास्थ्य और लंबी यात्राओं पर ध्यान दें।"),
    10: L$1("Saturn in the 10th brings a heavy workload and accountability at work. Honest, disciplined effort builds lasting status; shortcuts backfire.", "दसवें भाव का शनि काम में भारी बोझ और जवाबदेही लाता है। ईमानदार, अनुशासित मेहनत स्थायी पद बनाती है; शॉर्टकट उल्टे पड़ते हैं।"),
    11: L$1("Saturn in the 11th is excellent: steady income growth, long-held ambitions fulfilled and gains through elders and networks.", "ग्यारहवें भाव का शनि उत्तम है: आय में स्थिर वृद्धि, लंबे समय की महत्वाकांक्षाएँ पूरी और बड़ों व संपर्कों से लाभ।"),
    12: L$1("Saturn in the 12th starts Sade Sati: expenses, travel, disturbed sleep and distance from home are common. Budget carefully.", "बारहवें भाव का शनि साढ़ेसाती शुरू करता है: खर्च, यात्रा, नींद में बाधा और घर से दूरी आम है। बजट सावधानी से बनाएँ।")
  },
  rahu: {
    1: L$1("Rahu over the Moon sign brings big ambitions mixed with confusion; guard health and avoid impulsive decisions.", "चंद्र राशि पर राहु बड़ी महत्वाकांक्षा के साथ भ्रम लाता है; स्वास्थ्य सँभालें और आवेग में निर्णय न लें।"),
    2: L$1("Rahu in the 2nd can unsettle family harmony and money flow; watch your words and avoid risky lending.", "दूसरे भाव का राहु पारिवारिक सामंजस्य और धन प्रवाह को अस्थिर कर सकता है; वाणी पर ध्यान दें और जोखिम भरा उधार न दें।"),
    3: L$1("Rahu in the 3rd is favourable: boldness, success in media, sales and short trips, and an edge over competitors.", "तीसरे भाव का राहु अनुकूल है: साहस, मीडिया, बिक्री और छोटी यात्राओं में सफलता, और प्रतिस्पर्धियों पर बढ़त।"),
    4: L$1("Rahu in the 4th disturbs peace at home and can bring property disputes; keep paperwork clean.", "चौथे भाव का राहु घर की शांति भंग करता है और संपत्ति विवाद ला सकता है; कागज़ात साफ़ रखें।"),
    5: L$1("Rahu in the 5th distracts studies and can worry about children; avoid speculation and shortcuts.", "पाँचवें भाव का राहु पढ़ाई में भटकाव और संतान की चिंता दे सकता है; सट्टा और शॉर्टकट से बचें।"),
    6: L$1("Rahu in the 6th is favourable: rivals are defeated, health improves and service jobs and litigation go your way.", "छठे भाव का राहु अनुकूल है: विरोधी परास्त, स्वास्थ्य में सुधार और नौकरी व मुकदमे में सफलता।"),
    7: L$1("Rahu in the 7th can create misunderstandings with the spouse or partners; be transparent in agreements.", "सातवें भाव का राहु जीवनसाथी या साझेदारों से गलतफ़हमी पैदा कर सकता है; समझौतों में पारदर्शिता रखें।"),
    8: L$1("Rahu in the 8th brings sudden events; drive carefully, look after health and avoid hidden dealings.", "आठवें भाव का राहु अचानक घटनाएँ लाता है; सावधानी से वाहन चलाएँ, स्वास्थ्य देखें और छिपे सौदों से बचें।"),
    9: L$1("Rahu in the 9th questions beliefs and can strain ties with father or teachers; foreign links can still help.", "नौवें भाव का राहु आस्था पर प्रश्न उठाता है और पिता या गुरु से तनाव दे सकता है; विदेश संबंध फिर भी मदद कर सकते हैं।"),
    10: L$1("Rahu in the 10th drives career ambition and can bring sudden rise, but office politics and pressure come with it.", "दसवें भाव का राहु करियर की महत्वाकांक्षा बढ़ाता है और अचानक उन्नति दे सकता है, पर दफ़्तर की राजनीति और दबाव भी साथ आते हैं।"),
    11: L$1("Rahu in the 11th is favourable: gains from networks, technology and unusual sources, and wishes fulfilled.", "ग्यारहवें भाव का राहु अनुकूल है: संपर्कों, तकनीक और असामान्य स्रोतों से लाभ, और इच्छाएँ पूरी।"),
    12: L$1("Rahu in the 12th raises expenses and can bring foreign travel; protect sleep and avoid unnecessary spending.", "बारहवें भाव का राहु खर्च बढ़ाता है और विदेश यात्रा दे सकता है; नींद का ध्यान रखें और फ़िज़ूलखर्ची से बचें।")
  },
  ketu: {
    1: L$1("Ketu over the Moon sign brings detachment and low energy at times; rest and routine help.", "चंद्र राशि पर केतु कभी-कभी विरक्ति और कम ऊर्जा देता है; आराम और दिनचर्या मदद करते हैं।"),
    2: L$1("Ketu in the 2nd calls for care with food, speech and family savings.", "दूसरे भाव का केतु भोजन, वाणी और पारिवारिक बचत में सावधानी माँगता है।"),
    3: L$1("Ketu in the 3rd is favourable: courage and quiet success through effort.", "तीसरे भाव का केतु अनुकूल है: साहस और मेहनत से शांत सफलता।"),
    4: L$1("Ketu in the 4th can make home life feel unsettled; give time to family and mother.", "चौथे भाव का केतु घर के जीवन को अस्थिर महसूस करा सकता है; परिवार और माता को समय दें।"),
    5: L$1("Ketu in the 5th can bring worries over children or studies; deep, research-type learning goes well.", "पाँचवें भाव का केतु संतान या पढ़ाई की चिंता दे सकता है; गहरी, शोध-जैसी पढ़ाई अच्छी रहती है।"),
    6: L$1("Ketu in the 6th is favourable: problems are overcome and health improves.", "छठे भाव का केतु अनुकूल है: समस्याएँ दूर होती हैं और स्वास्थ्य सुधरता है।"),
    7: L$1("Ketu in the 7th can create distance in partnerships; communicate clearly with the spouse.", "सातवें भाव का केतु साझेदारी में दूरी ला सकता है; जीवनसाथी से स्पष्ट बात करें।"),
    8: L$1("Ketu in the 8th brings sudden changes and an interest in the spiritual and occult.", "आठवें भाव का केतु अचानक बदलाव और आध्यात्म व गूढ़ विद्या में रुचि लाता है।"),
    9: L$1("Ketu in the 9th favours pilgrimage and spiritual practice, though luck may feel inconsistent.", "नौवें भाव का केतु तीर्थ और साधना के लिए अनुकूल है, यद्यपि भाग्य अस्थिर लग सकता है।"),
    10: L$1("Ketu in the 10th can make career direction feel uncertain; avoid abrupt resignations.", "दसवें भाव का केतु करियर की दिशा अनिश्चित महसूस करा सकता है; अचानक नौकरी न छोड़ें।"),
    11: L$1("Ketu in the 11th is favourable: gains and fulfilment of long-standing wishes.", "ग्यारहवें भाव का केतु अनुकूल है: लाभ और पुरानी इच्छाओं की पूर्ति।"),
    12: L$1("Ketu in the 12th supports meditation and spiritual progress but can raise expenses.", "बारहवें भाव का केतु ध्यान और आध्यात्मिक प्रगति में सहायक है पर खर्च बढ़ा सकता है।")
  }
};
const LORD_REMEDY = [
  L$1("Mars rules your sign: recite the Hanuman Chalisa on Tuesdays and offer red lentils.", "आपकी राशि के स्वामी मंगल हैं: मंगलवार को हनुमान चालीसा पढ़ें और लाल मसूर दान करें।"),
  L$1("Venus rules your sign: worship Goddess Lakshmi on Fridays and keep your surroundings clean and fragrant.", "आपकी राशि के स्वामी शुक्र हैं: शुक्रवार को माँ लक्ष्मी की पूजा करें और आसपास स्वच्छता व सुगंध रखें।"),
  L$1("Mercury rules your sign: worship Lord Ganesha on Wednesdays and offer green moong or feed cows green fodder.", "आपकी राशि के स्वामी बुध हैं: बुधवार को गणेश जी की पूजा करें और हरी मूँग दान करें या गाय को हरा चारा खिलाएँ।"),
  L$1("The Moon rules your sign: offer water to Lord Shiva on Mondays and respect your mother.", "आपकी राशि के स्वामी चंद्र हैं: सोमवार को शिवजी को जल चढ़ाएँ और माता का सम्मान करें।"),
  L$1("The Sun rules your sign: offer water to the rising Sun every morning and recite the Aditya Hridayam on Sundays.", "आपकी राशि के स्वामी सूर्य हैं: रोज़ सुबह उगते सूर्य को जल दें और रविवार को आदित्य हृदय स्तोत्र पढ़ें।"),
  L$1("Mercury rules your sign: worship Lord Ganesha on Wednesdays and offer green moong or feed cows green fodder.", "आपकी राशि के स्वामी बुध हैं: बुधवार को गणेश जी की पूजा करें और हरी मूँग दान करें या गाय को हरा चारा खिलाएँ।"),
  L$1("Venus rules your sign: worship Goddess Lakshmi on Fridays and keep your surroundings clean and fragrant.", "आपकी राशि के स्वामी शुक्र हैं: शुक्रवार को माँ लक्ष्मी की पूजा करें और आसपास स्वच्छता व सुगंध रखें।"),
  L$1("Mars rules your sign: recite the Hanuman Chalisa on Tuesdays and offer red lentils.", "आपकी राशि के स्वामी मंगल हैं: मंगलवार को हनुमान चालीसा पढ़ें और लाल मसूर दान करें।"),
  L$1("Jupiter rules your sign: worship Lord Vishnu on Thursdays, offer yellow sweets or turmeric and respect teachers.", "आपकी राशि के स्वामी गुरु हैं: गुरुवार को विष्णु जी की पूजा करें, पीली मिठाई या हल्दी अर्पण करें और गुरुजनों का सम्मान करें।"),
  L$1("Saturn rules your sign: light a mustard-oil lamp under a peepal tree on Saturdays and help workers and the elderly.", "आपकी राशि के स्वामी शनि हैं: शनिवार को पीपल के नीचे सरसों के तेल का दीपक जलाएँ और मज़दूरों व बुज़ुर्गों की मदद करें।"),
  L$1("Saturn rules your sign: light a mustard-oil lamp under a peepal tree on Saturdays and help workers and the elderly.", "आपकी राशि के स्वामी शनि हैं: शनिवार को पीपल के नीचे सरसों के तेल का दीपक जलाएँ और मज़दूरों व बुज़ुर्गों की मदद करें।"),
  L$1("Jupiter rules your sign: worship Lord Vishnu on Thursdays, offer yellow sweets or turmeric and respect teachers.", "आपकी राशि के स्वामी गुरु हैं: गुरुवार को विष्णु जी की पूजा करें, पीली मिठाई या हल्दी अर्पण करें और गुरुजनों का सम्मान करें।")
];
const yearCache = /* @__PURE__ */ new Map();
function yearTransits(year) {
  if (yearCache.has(year)) return yearCache.get(year);
  const a = jdFromDate(year, 1, 1);
  const b = jdFromDate(year + 1, 1, 1);
  const cuts = /* @__PURE__ */ new Set([a, b]);
  const events = [];
  for (const p of ["jupiter", "saturn", "rahu"]) {
    for (const x of ingresses(p, a, b, 1)) {
      cuts.add(x.jd);
      events.push({ planet: p, ...x });
    }
  }
  const pts = [...cuts].sort((x, y) => x - y);
  const periods = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const mid = (pts[i] + pts[i + 1]) / 2;
    periods.push({ start: pts[i], end: pts[i + 1], jupiter: planetSign("jupiter", mid), saturn: planetSign("saturn", mid), rahu: planetSign("rahu", mid) });
  }
  const out = { periods, events: events.sort((x, y) => x.jd - y.jd), start: a, end: b };
  yearCache.set(year, out);
  return out;
}
const houseFrom = (sign, moon) => (sign - moon + 12) % 12 + 1;
function periodScore(p, moon) {
  const j = houseFrom(p.jupiter, moon);
  const s = houseFrom(p.saturn, moon);
  const r = houseFrom(p.rahu, moon);
  const k = (r + 5) % 12 + 1;
  let x = GOOD.jupiter.includes(j) ? 2 : j === 8 || j === 12 ? -1 : -0.5;
  x += GOOD.saturn.includes(s) ? 2 : [1, 2, 12, 4, 8].includes(s) ? -1.5 : -0.5;
  x += GOOD.rahu.includes(r) ? 0.75 : -0.25;
  x += GOOD.ketu.includes(k) ? 0.5 : -0.25;
  return x;
}
const scoreLabel = (x) => x >= 2 ? L$1("Favourable", "अनुकूल") : x >= 0 ? L$1("Mixed", "मिश्रित") : L$1("Challenging", "चुनौतीपूर्ण");
const RASHIFAL_YEAR = 2027;
const L = (en, hi) => ({ en, hi });
const cell = { padding: "9px 10px" };
const translit = (i) => RASHI_SLUGS[i][0].toUpperCase() + RASHI_SLUGS[i].slice(1);
const english = (i) => RASHIS[i].name.en.split(" ")[0];
const PLANET = { jupiter: L("Jupiter (Guru)", "गुरु (बृहस्पति)"), saturn: L("Saturn (Shani)", "शनि"), rahu: L("Rahu", "राहु"), ketu: L("Ketu", "केतु") };
const ord = (n) => `${n}${["th", "st", "nd", "rd"][n % 10 > 3 || [11, 12, 13].includes(n) ? 0 : n % 10]}`;
function useFmt() {
  const { lang } = useApp();
  return (jd, withYear = false) => new Date((jd - 24405875e-1) * 864e5 + 5.5 * 36e5).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-GB", { day: "numeric", month: "short", ...withYear ? { year: "numeric" } : {}, timeZone: "UTC" });
}
function runsFor(periods, key, moon) {
  const out = [];
  for (const p of periods) {
    const sign = key === "ketu" ? (p.rahu + 6) % 12 : p[key];
    const h = houseFrom(sign, moon);
    const last = out[out.length - 1];
    if (last && last.house === h) last.end = p.end;
    else out.push({ house: h, sign, start: p.start, end: p.end });
  }
  return out;
}
function RashifalRoute() {
  const { rashi } = useParams();
  if (!rashi) return /* @__PURE__ */ jsxRuntimeExports.jsx(RashifalIndex, {});
  const i = RASHI_SLUGS.indexOf(rashi);
  if (i < 0) return /* @__PURE__ */ jsxRuntimeExports.jsx(NotFound, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsx(RashifalPage, { moon: i }, i);
}
function RashifalPage({ moon }) {
  const t = useT();
  const fmt = useFmt();
  const Y = RASHIFAL_YEAR;
  const data = reactExports.useMemo(() => {
    const yt2 = yearTransits(Y);
    const span = yt2.end - yt2.start;
    const avg2 = yt2.periods.reduce((s, p) => s + periodScore(p, moon) * (p.end - p.start), 0) / span;
    const runs2 = Object.fromEntries(["jupiter", "saturn", "rahu", "ketu"].map((k) => [k, runsFor(yt2.periods, k, moon)]));
    return { yt: yt2, avg: avg2, runs: runs2 };
  }, [moon, Y]);
  const { yt, avg, runs } = data;
  const nameEn = `${translit(moon)} (${english(moon)})`;
  const nameHi = RASHIS[moon].name.hi;
  const first = yt.periods[0];
  const jh0 = houseFrom(first.jupiter, moon);
  const sh0 = houseFrom(first.saturn, moon);
  const rh0 = houseFrom(first.rahu, moon);
  const overall = scoreLabel(avg);
  const best = yt.periods.filter((p) => periodScore(p, moon) >= 2 && p.end - p.start > 10);
  const saturnHouses = [...new Set(runs.saturn.map((r) => r.house))];
  const ssNote = saturnHouses.some((h) => [12, 1, 2].includes(h)) ? L("Sade Sati is running for this sign during 2027.", "2027 में इस राशि पर साढ़ेसाती चल रही है।") : saturnHouses.some((h) => [4, 8].includes(h)) ? L("Shani Dhaiya (small panoti) is running for this sign during part of 2027.", "2027 के कुछ समय इस राशि पर शनि की ढैया चल रही है।") : L("There is no Sade Sati or Dhaiya for this sign in 2027.", "2027 में इस राशि पर न साढ़ेसाती है, न ढैया।");
  const weak = ["jupiter", "saturn", "rahu"].filter((k) => runs[k].some((r) => !GOOD[k].includes(r.house)));
  const PLANET_REMEDY = {
    jupiter: L("For Jupiter: fast or eat simply on Thursdays, donate turmeric, chana dal or yellow cloth, and recite “Om Brim Brihaspataye Namah”.", "गुरु के लिए: गुरुवार को व्रत या सात्विक भोजन, हल्दी, चने की दाल या पीला वस्त्र दान, और “ॐ बृं बृहस्पतये नमः” का जाप।"),
    saturn: L("For Saturn: light a mustard-oil lamp on Saturdays, recite the Hanuman Chalisa or “Om Sham Shanaishcharaya Namah”, and help workers and the needy.", "शनि के लिए: शनिवार को सरसों के तेल का दीपक, हनुमान चालीसा या “ॐ शं शनैश्चराय नमः” का जाप, और मज़दूरों व ज़रूरतमंदों की मदद।"),
    rahu: L("For Rahu: worship Goddess Durga, recite “Om Ram Rahave Namah” and keep away from intoxicants and shortcuts.", "राहु के लिए: माँ दुर्गा की आराधना, “ॐ रां राहवे नमः” का जाप और नशे व शॉर्टकट से दूरी।")
  };
  const section = (k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "10px" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "serif", style: { fontSize: 24, margin: 0, fontWeight: 500 }, children: [
      t(PLANET[k]),
      " ",
      t(`in ${Y}`, `${Y} में`)
    ] }),
    runs[k].map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: "16px 20px", gap: 6 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "eyebrow", style: { fontSize: 11, letterSpacing: ".15em" }, children: [
        fmt(r.start),
        " – ",
        fmt(r.end - 0.5),
        " · ",
        t(RASHIS[r.sign].name),
        " · ",
        t(`${ord(r.house)} from your Moon`, `चंद्र से ${r.house}वाँ`)
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", style: { margin: 0 }, children: t(GOCHAR[k][r.house]) })
    ] }, r.start))
  ] }, k);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageShell,
    {
      title: L(`${translit(moon)} Rashifal ${Y} — ${english(moon)} Horoscope ${Y} by Moon Sign`, `${nameHi} राशिफल ${Y} — गुरु, शनि और राहु का गोचर फल`),
      description: L(`${nameEn} rashifal ${Y}: Jupiter, Saturn and Rahu–Ketu transits for the ${english(moon)} Moon sign with exact dates, what each means, favourable periods, Sade Sati status and remedies.`, `${nameHi} राशिफल ${Y}: ${nameHi} राशि के लिए गुरु, शनि और राहु-केतु का गोचर, सटीक तारीखें, हर गोचर का फल, अनुकूल समय, साढ़ेसाती की स्थिति और उपाय।`),
      disclaimer: DISCLAIMER.jyotish,
      seed: 230 + moon,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "22px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L(`Rashifal ${Y}`, `राशिफल ${Y}`), to: `/rashifal-${Y}` }, { label: L(translit(moon), nameHi) }] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
            t(`${translit(moon)} Rashifal`, `${nameHi} राशिफल`),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: Y })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 780 }, children: t(
            `For the ${english(moon)} (${translit(moon)}) Moon sign, ${Y} opens with Jupiter in your ${ord(jh0)} house, Saturn in your ${ord(sh0)} and Rahu in your ${ord(rh0)}. Taken together the year looks ${overall.en.toLowerCase()}. Below are the exact dates of every change, what each transit means for you and the remedies that help.`,
            `${nameHi} राशि के लिए ${Y} की शुरुआत में गुरु आपके ${jh0}वें भाव में, शनि ${sh0}वें में और राहु ${rh0}वें भाव में है। कुल मिलाकर वर्ष ${overall.hi} दिखता है। नीचे हर बदलाव की सटीक तारीख, हर गोचर का आप पर फल और सहायक उपाय दिए गए हैं।`
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "10px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "chip", children: [
              t("Overall", "कुल मिलाकर"),
              ": ",
              t(overall)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chip", children: t(ssNote) })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "16px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", children: t(`${Y} at a glance`, `${Y} एक नज़र में`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: "clamp(12.5px,3.4vw,15px)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Period", "अवधि") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Jupiter", "गुरु") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Saturn", "शनि") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Rahu", "राहु") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Overall", "कुल") })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: yt.periods.map((p) => {
              const sc = periodScore(p, moon);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { style: { ...cell, whiteSpace: "nowrap" }, children: [
                  fmt(p.start),
                  " – ",
                  fmt(p.end - 0.5)
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: houseFrom(p.jupiter, moon) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: houseFrom(p.saturn, moon) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: houseFrom(p.rahu, moon) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...cell, color: sc >= 2 ? "var(--gold-2)" : sc < 0 ? "var(--muted)" : void 0 }, children: t(scoreLabel(sc)) })
              ] }, p.start);
            }) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", style: { fontSize: 13, margin: 0 }, children: t("Numbers are houses counted from your Moon sign (1 = your own sign). Jupiter is classically good in the 2nd, 5th, 7th, 9th and 11th; Saturn, Rahu and Ketu in the 3rd, 6th and 11th.", "संख्याएँ आपकी चंद्र राशि से गिने भाव हैं (1 = आपकी अपनी राशि)। शास्त्रों में गुरु दूसरे, पाँचवें, सातवें, नौवें और ग्यारहवें भाव में शुभ है; शनि, राहु और केतु तीसरे, छठे और ग्यारहवें में।") }),
          best.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "body", style: { margin: 0 }, children: [
            t("Most favourable stretch", "सबसे अनुकूल समय"),
            ": ",
            best.map((p) => `${fmt(p.start)} – ${fmt(p.end - 0.5)}`).join(", "),
            "."
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "28px", maxWidth: 920 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", children: t("Transit by transit", "हर गोचर का फल") }),
          section("jupiter"),
          section("saturn"),
          section("rahu"),
          section("ketu")
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "14px", maxWidth: 920 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", children: t(`Remedies for ${translit(moon)} in ${Y}`, `${Y} में ${nameHi} राशि के उपाय`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "body", style: { margin: 0 }, children: [
            "• ",
            t(LORD_REMEDY[moon])
          ] }),
          weak.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "body", style: { margin: 0 }, children: [
            "• ",
            t(PLANET_REMEDY[k])
          ] }, k)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "muted", style: { fontSize: 14, margin: 0 }, children: [
            t("This rashifal goes by the Moon sign only, so it is the same for everyone with this rashi. Your Lagna, the dasha you are running and the strength of these planets in your own chart decide how strongly you feel each transit. ", "यह राशिफल केवल चंद्र राशि से है, इसलिए इस राशि वाले सभी के लिए एक है। आपका लग्न, चल रही दशा और आपकी कुंडली में इन ग्रहों का बल तय करते हैं कि हर गोचर कितना असर करेगा। "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vedic-astrology", children: t("Get a personal reading", "व्यक्तिगत परामर्श लें") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "10px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/sade-sati-calculator", className: "btn-ghost btn-sm", children: t("Sade Sati calculator", "साढ़ेसाती कैलकुलेटर") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rashi-nakshatra-calculator", className: "btn-ghost btn-sm", children: t("Find your rashi", "अपनी राशि जानें") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/hindu-calendar-${Y}`, className: "btn-ghost btn-sm", children: t(`Hindu Calendar ${Y}`, `हिंदू कैलेंडर ${Y}`) })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L(`${translit(moon)} rashifal ${Y} — questions`, `${nameHi} राशिफल ${Y} — प्रश्न-उत्तर`), items: [
          [L(`How will ${Y} be for ${translit(moon)} rashi?`, `${nameHi} राशि के लिए ${Y} कैसा रहेगा?`), L(`Overall ${overall.en.toLowerCase()}. Jupiter starts the year in your ${ord(jh0)} house and Saturn in your ${ord(sh0)}; the table above shows how this changes through the year and which months are best.`, `कुल मिलाकर ${overall.hi}। वर्ष की शुरुआत में गुरु आपके ${jh0}वें और शनि ${sh0}वें भाव में है; ऊपर की तालिका में साल भर के बदलाव और सबसे अच्छे महीने दिए हैं।`)],
          [L(`Is there Sade Sati for ${translit(moon)} in ${Y}?`, `क्या ${Y} में ${nameHi} राशि पर साढ़ेसाती है?`), ssNote],
          [L("Is this based on the Moon sign or the sun sign?", "यह चंद्र राशि पर आधारित है या सूर्य राशि पर?"), L("On the Moon sign (rashi), as Vedic rashifal always is. If you do not know your rashi, find it from your birth details with the Rashi & Nakshatra Calculator.", "चंद्र राशि पर, जैसा वैदिक राशिफल हमेशा होता है। राशि पता न हो तो राशि और नक्षत्र कैलकुलेटर से जन्म विवरण डालकर जानें।")],
          [L("How are the dates worked out?", "तारीखें कैसे निकाली गई हैं?"), L("The transits are computed from planetary positions with the Lahiri ayanamsa used in Indian panchangs. Dates can differ by a day from printed panchangs.", "गोचर ग्रहों की स्थिति से भारतीय पंचांगों में प्रयुक्त लाहिड़ी अयनांश के साथ गणित हैं। छपे पंचांगों से एक दिन का अंतर हो सकता है।")]
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-tight", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "14px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", style: { fontSize: 28 }, children: t(`Rashifal ${Y} for other signs`, `अन्य राशियों का राशिफल ${Y}`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "row", style: { "--gap": "8px" }, children: RASHI_SLUGS.map((s, i) => i !== moon && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/rashifal-${Y}/${s}`, className: "chip", children: t(translit(i), RASHIS[i].name.hi) }, s)) })
        ] }) })
      ]
    }
  );
}
function RashifalIndex() {
  const t = useT();
  const fmt = useFmt();
  const Y = RASHIFAL_YEAR;
  const yt = reactExports.useMemo(() => yearTransits(Y), [Y]);
  const evName = (e) => e.planet === "jupiter" ? L("Jupiter", "गुरु") : e.planet === "saturn" ? L("Saturn", "शनि") : L("Rahu", "राहु");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageShell,
    {
      title: L(`Rashifal ${Y} — Yearly Horoscope for All 12 Moon Signs`, `राशिफल ${Y} — सभी 12 राशियों का वार्षिक राशिफल`),
      description: L(`Vedic rashifal ${Y} for all 12 Moon signs, based on the year’s Jupiter, Saturn and Rahu–Ketu transits with exact dates, favourable periods and remedies.`, `सभी 12 राशियों का वैदिक राशिफल ${Y} — वर्ष के गुरु, शनि और राहु-केतु गोचर पर आधारित, सटीक तारीखें, अनुकूल समय और उपाय।`),
      disclaimer: DISCLAIMER.jyotish,
      seed: 229,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "22px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L(`Rashifal ${Y}`, `राशिफल ${Y}`) }] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
            t("Rashifal", "राशिफल"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: Y })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 760 }, children: t(`The big picture of a year comes from the slow planets. In ${Y} Jupiter moves between Leo, Cancer and Virgo, Saturn crosses from Pisces into Aries and back, and Rahu stays in Capricorn with Ketu in Cancer. Choose your Moon sign for what these transits mean for you.`, `वर्ष की बड़ी तस्वीर धीमे ग्रहों से बनती है। ${Y} में गुरु सिंह, कर्क और कन्या के बीच, शनि मीन से मेष और वापस, और राहु मकर में तथा केतु कर्क में रहता है। अपनी चंद्र राशि चुनकर जानें कि ये गोचर आपके लिए क्या कहते हैं।`) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "wrap section stack", style: { "--gap": "18px" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid", style: { "--min": "220px", "--gap": "12px" }, children: RASHI_SLUGS.map((s, i) => {
          const avg = yt.periods.reduce((a, p) => a + periodScore(p, i) * (p.end - p.start), 0) / (yt.end - yt.start);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: `/rashifal-${Y}/${s}`, className: "card", style: { padding: "18px 20px", gap: 4 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "serif", style: { fontSize: 24, color: "var(--gold-2)" }, children: t(`${translit(i)} (${english(i)})`, RASHIS[i].name.hi) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "muted", style: { fontSize: 14 }, children: [
              t(`Rashifal ${Y}`, `राशिफल ${Y}`),
              " · ",
              t(scoreLabel(avg))
            ] })
          ] }, s);
        }) }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "14px", maxWidth: 820 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", children: t(`Major transits of ${Y}`, `${Y} के प्रमुख गोचर`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: 15 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Date", "तारीख") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Planet", "ग्रह") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Moves", "गोचर") })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: yt.events.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...cell, whiteSpace: "nowrap" }, children: fmt(e.jd, true) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: t(evName(e)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "muted", style: cell, children: [
                t(RASHIS[e.from].name),
                " → ",
                t(RASHIS[e.to].name)
              ] })
            ] }, `${e.planet}-${e.jd}`)) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", style: { fontSize: 14, margin: 0 }, children: t("Retrograde planets can step back into the previous sign, which is why Jupiter and Saturn each appear more than once. Rahu stays in Capricorn for the whole year.", "वक्री ग्रह पिछली राशि में लौट सकते हैं, इसीलिए गुरु और शनि एक से अधिक बार दिखते हैं। राहु पूरे वर्ष मकर में रहता है।") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack prose", style: { "--gap": "14px", maxWidth: 900 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", children: t("How this rashifal is made", "यह राशिफल कैसे बना है") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Vedic yearly predictions are read from gochar — the transit of the planets counted from your Moon sign. Jupiter takes about a year to cross a sign, Saturn about two and a half years and Rahu–Ketu about eighteen months, so these three set the tone of the year. The faster planets change every few weeks and shape individual months instead.", "वैदिक वार्षिक फल गोचर से देखा जाता है — ग्रहों का चंद्र राशि से गिना गया भ्रमण। गुरु एक राशि लगभग एक साल में, शनि लगभग ढाई साल में और राहु-केतु लगभग अठारह महीने में पार करते हैं, इसलिए यही तीन वर्ष की दिशा तय करते हैं। तेज़ ग्रह कुछ हफ़्तों में बदलते हैं और अलग-अलग महीनों को प्रभावित करते हैं।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Classical texts list the houses where each planet gives good results in transit: Jupiter in the 2nd, 5th, 7th, 9th and 11th from the Moon; Saturn, Rahu and Ketu in the 3rd, 6th and 11th. Saturn in the 12th, 1st and 2nd is Sade Sati, and in the 4th or 8th it is Dhaiya. Each sign page applies these rules to the exact transit dates of the year, period by period.", "शास्त्रों में बताया गया है कि गोचर में कौन-सा ग्रह किस भाव में शुभ फल देता है: गुरु चंद्र से दूसरे, पाँचवें, सातवें, नौवें और ग्यारहवें में; शनि, राहु और केतु तीसरे, छठे और ग्यारहवें में। बारहवें, पहले और दूसरे का शनि साढ़ेसाती है, और चौथे या आठवें का ढैया। हर राशि का पेज इन नियमों को वर्ष की सटीक गोचर तारीखों पर, अवधि-दर-अवधि लागू करता है।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t("Because it goes by the Moon sign alone, a rashifal is the same for everyone of that sign. The Lagna, the running dasha and the strength of each planet in your own chart decide how strongly a transit is felt — for that, a personal reading is needed.", "केवल चंद्र राशि पर आधारित होने से राशिफल उस राशि के सभी लोगों के लिए एक होता है। लग्न, चल रही दशा और आपकी कुंडली में हर ग्रह का बल तय करते हैं कि गोचर कितना असर करेगा — इसके लिए व्यक्तिगत परामर्श ज़रूरी है।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/rashi-nakshatra-calculator", children: t("Don’t know your rashi? Find it from your birth details.", "राशि नहीं पता? जन्म विवरण से जानें।") }),
            " · ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/sade-sati-calculator", children: t("Sade Sati calculator", "साढ़ेसाती कैलकुलेटर") }),
            " · ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vedic-astrology", children: t("Personal consultation", "व्यक्तिगत परामर्श") })
          ] })
        ] }) })
      ]
    }
  );
}
export {
  RASHIFAL_YEAR,
  RashifalRoute as default
};
