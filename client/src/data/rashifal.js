// Classical gochar (transit) results counted from the Moon sign, for the yearly rashifal pages.
import { ingresses, jdFromDate, planetSign } from './planets.js';

const L = (en, hi) => ({ en, hi });

export const RASHI_SLUGS = ['mesh', 'vrishabh', 'mithun', 'kark', 'singh', 'kanya', 'tula', 'vrishchik', 'dhanu', 'makar', 'kumbh', 'meen'];

export const GOOD = { jupiter: [2, 5, 7, 9, 11], saturn: [3, 6, 11], rahu: [3, 6, 11], ketu: [3, 6, 11] };

export const GOCHAR = {
  jupiter: {
    1: L('Jupiter over the Moon sign brings new plans and a wider circle, but classical texts count it as unsettled: expenses, restlessness and a tendency to put on weight. Move carefully with big decisions.', 'गुरु चंद्र राशि पर नई योजनाएँ और नए संपर्क लाता है, पर शास्त्रों में इसे अस्थिर माना गया है: खर्च, बेचैनी और वज़न बढ़ने की प्रवृत्ति। बड़े निर्णय सोच-समझकर लें।'),
    2: L('Jupiter in the 2nd is one of its best positions: savings grow, family matters settle, speech carries weight and marriage talks move forward.', 'दूसरे भाव का गुरु सबसे शुभ स्थितियों में है: बचत बढ़ती है, परिवार के मामले सुलझते हैं, वाणी का प्रभाव बढ़ता है और विवाह की बात आगे बढ़ती है।'),
    3: L('Jupiter in the 3rd asks for more effort than it rewards. Short journeys, job changes and help from siblings feature; avoid overcommitting.', 'तीसरे भाव का गुरु फल से ज़्यादा प्रयास माँगता है। छोटी यात्राएँ, नौकरी में बदलाव और भाई-बहनों की मदद रहती है; अधिक वादे न करें।'),
    4: L('Jupiter in the 4th turns attention to home, property and mother. Classically it is not easy — domestic worries or a house move are common — but property purchases can work out.', 'चौथे भाव का गुरु घर, संपत्ति और माता पर ध्यान ले जाता है। शास्त्रीय रूप से यह आसान नहीं — घरेलू चिंता या घर बदलना आम है — पर संपत्ति की खरीद बन सकती है।'),
    5: L('Jupiter in the 5th is excellent: good news about children, success in studies and exams, clear thinking, romance and gains from well-judged investments.', 'पाँचवें भाव का गुरु उत्तम है: संतान से शुभ समाचार, पढ़ाई और परीक्षा में सफलता, स्पष्ट सोच, प्रेम और सोच-समझकर किए निवेश से लाभ।'),
    6: L('Jupiter in the 6th brings work pressure, competition and health matters to manage. It is a good time to clear loans and to build routine, less so for new ventures.', 'छठे भाव का गुरु काम का दबाव, प्रतिस्पर्धा और स्वास्थ्य के मामले लाता है। कर्ज़ चुकाने और दिनचर्या बनाने का अच्छा समय है, नए काम शुरू करने का कम।'),
    7: L('Jupiter in the 7th favours marriage, engagement and business partnerships. Relations with the spouse improve and travel brings benefits.', 'सातवें भाव का गुरु विवाह, सगाई और व्यापारिक साझेदारी के लिए शुभ है। जीवनसाथी से संबंध सुधरते हैं और यात्रा से लाभ होता है।'),
    8: L('Jupiter in the 8th is a testing position: delays, unexpected expenses and health to watch. It suits research, insurance matters and spiritual study.', 'आठवें भाव का गुरु परीक्षा का समय है: देरी, अचानक खर्च और स्वास्थ्य पर ध्यान। शोध, बीमा के मामलों और आध्यात्मिक अध्ययन के लिए अनुकूल।'),
    9: L('Jupiter in the 9th is very fortunate: luck supports effort, elders and teachers help, and pilgrimages, higher studies and long journeys go well.', 'नौवें भाव का गुरु बहुत भाग्यशाली है: भाग्य प्रयास का साथ देता है, बड़े और गुरु मदद करते हैं, तीर्थ, उच्च शिक्षा और लंबी यात्राएँ अच्छी रहती हैं।'),
    10: L('Jupiter in the 10th brings changes and extra responsibility at work. Classically mixed — position can shift — so keep good relations with seniors.', 'दसवें भाव का गुरु काम में बदलाव और अतिरिक्त ज़िम्मेदारी लाता है। शास्त्रीय रूप से मिश्रित — पद बदल सकता है — इसलिए वरिष्ठों से संबंध अच्छे रखें।'),
    11: L('Jupiter in the 11th is among the best: income rises, pending wishes are fulfilled, friends and contacts help and investments pay off.', 'ग्यारहवें भाव का गुरु सबसे शुभ में है: आय बढ़ती है, रुकी इच्छाएँ पूरी होती हैं, मित्र और संपर्क मदद करते हैं और निवेश का फल मिलता है।'),
    12: L('Jupiter in the 12th raises expenses — often on good causes, travel or family events. Foreign links and spiritual practice are favoured; guard savings.', 'बारहवें भाव का गुरु खर्च बढ़ाता है — अक्सर शुभ कामों, यात्रा या पारिवारिक आयोजनों पर। विदेश संबंध और साधना के लिए अनुकूल; बचत सँभालें।'),
  },
  saturn: {
    1: L('Saturn over the Moon sign is the peak of Sade Sati: heavier responsibilities, slower results and a need to look after health and mood. Steady, honest work is rewarded later.', 'चंद्र राशि पर शनि साढ़ेसाती का शिखर है: ज़िम्मेदारियाँ भारी, परिणाम धीमे और स्वास्थ्य व मन का ध्यान ज़रूरी। निरंतर, ईमानदार मेहनत का फल बाद में मिलता है।'),
    2: L('Saturn in the 2nd is the last phase of Sade Sati: money and family matters need care and speech should be measured, but things begin to settle.', 'दूसरे भाव का शनि साढ़ेसाती का अंतिम चरण है: धन और परिवार के मामलों में सावधानी और वाणी में संयम चाहिए, पर हालात सँभलने लगते हैं।'),
    3: L('Saturn in the 3rd is excellent: courage, success through effort, progress at work and help from colleagues and siblings.', 'तीसरे भाव का शनि उत्तम है: साहस, मेहनत से सफलता, काम में प्रगति और सहकर्मियों व भाई-बहनों की मदद।'),
    4: L('Saturn in the 4th is Kantak Shani (Dhaiya): unrest at home, property paperwork and mother’s health need attention. Avoid hasty moves.', 'चौथे भाव का शनि कंटक शनि (ढैया) है: घर में अशांति, संपत्ति के कागज़ और माता के स्वास्थ्य पर ध्यान दें। जल्दबाज़ी में बदलाव न करें।'),
    5: L('Saturn in the 5th asks for patience with children and studies; speculation and quick-money schemes should be avoided.', 'पाँचवें भाव का शनि संतान और पढ़ाई में धैर्य माँगता है; सट्टा और जल्दी पैसे की योजनाओं से बचें।'),
    6: L('Saturn in the 6th is one of its best positions: victory over rivals, old debts cleared, better health and a stable job.', 'छठे भाव का शनि सबसे शुभ स्थितियों में है: विरोधियों पर विजय, पुराने कर्ज़ चुकना, बेहतर स्वास्थ्य और स्थिर नौकरी।'),
    7: L('Saturn in the 7th tests partnerships and marriage: expect delays, practical disagreements and tiring travel. Clear agreements help.', 'सातवें भाव का शनि साझेदारी और विवाह की परीक्षा लेता है: देरी, व्यावहारिक मतभेद और थकाऊ यात्रा संभव। स्पष्ट समझौते मदद करते हैं।'),
    8: L('Saturn in the 8th is Ashtama Shani (Dhaiya): obstacles, delays and health matters. Avoid risks, keep documents in order and be patient.', 'आठवें भाव का शनि अष्टम शनि (ढैया) है: बाधाएँ, देरी और स्वास्थ्य के मामले। जोखिम से बचें, कागज़ात ठीक रखें और धैर्य रखें।'),
    9: L('Saturn in the 9th slows luck: results come only with effort, father’s health and long journeys need attention.', 'नौवें भाव का शनि भाग्य को धीमा करता है: परिणाम केवल मेहनत से, पिता का स्वास्थ्य और लंबी यात्राओं पर ध्यान दें।'),
    10: L('Saturn in the 10th brings a heavy workload and accountability at work. Honest, disciplined effort builds lasting status; shortcuts backfire.', 'दसवें भाव का शनि काम में भारी बोझ और जवाबदेही लाता है। ईमानदार, अनुशासित मेहनत स्थायी पद बनाती है; शॉर्टकट उल्टे पड़ते हैं।'),
    11: L('Saturn in the 11th is excellent: steady income growth, long-held ambitions fulfilled and gains through elders and networks.', 'ग्यारहवें भाव का शनि उत्तम है: आय में स्थिर वृद्धि, लंबे समय की महत्वाकांक्षाएँ पूरी और बड़ों व संपर्कों से लाभ।'),
    12: L('Saturn in the 12th starts Sade Sati: expenses, travel, disturbed sleep and distance from home are common. Budget carefully.', 'बारहवें भाव का शनि साढ़ेसाती शुरू करता है: खर्च, यात्रा, नींद में बाधा और घर से दूरी आम है। बजट सावधानी से बनाएँ।'),
  },
  rahu: {
    1: L('Rahu over the Moon sign brings big ambitions mixed with confusion; guard health and avoid impulsive decisions.', 'चंद्र राशि पर राहु बड़ी महत्वाकांक्षा के साथ भ्रम लाता है; स्वास्थ्य सँभालें और आवेग में निर्णय न लें।'),
    2: L('Rahu in the 2nd can unsettle family harmony and money flow; watch your words and avoid risky lending.', 'दूसरे भाव का राहु पारिवारिक सामंजस्य और धन प्रवाह को अस्थिर कर सकता है; वाणी पर ध्यान दें और जोखिम भरा उधार न दें।'),
    3: L('Rahu in the 3rd is favourable: boldness, success in media, sales and short trips, and an edge over competitors.', 'तीसरे भाव का राहु अनुकूल है: साहस, मीडिया, बिक्री और छोटी यात्राओं में सफलता, और प्रतिस्पर्धियों पर बढ़त।'),
    4: L('Rahu in the 4th disturbs peace at home and can bring property disputes; keep paperwork clean.', 'चौथे भाव का राहु घर की शांति भंग करता है और संपत्ति विवाद ला सकता है; कागज़ात साफ़ रखें।'),
    5: L('Rahu in the 5th distracts studies and can worry about children; avoid speculation and shortcuts.', 'पाँचवें भाव का राहु पढ़ाई में भटकाव और संतान की चिंता दे सकता है; सट्टा और शॉर्टकट से बचें।'),
    6: L('Rahu in the 6th is favourable: rivals are defeated, health improves and service jobs and litigation go your way.', 'छठे भाव का राहु अनुकूल है: विरोधी परास्त, स्वास्थ्य में सुधार और नौकरी व मुकदमे में सफलता।'),
    7: L('Rahu in the 7th can create misunderstandings with the spouse or partners; be transparent in agreements.', 'सातवें भाव का राहु जीवनसाथी या साझेदारों से गलतफ़हमी पैदा कर सकता है; समझौतों में पारदर्शिता रखें।'),
    8: L('Rahu in the 8th brings sudden events; drive carefully, look after health and avoid hidden dealings.', 'आठवें भाव का राहु अचानक घटनाएँ लाता है; सावधानी से वाहन चलाएँ, स्वास्थ्य देखें और छिपे सौदों से बचें।'),
    9: L('Rahu in the 9th questions beliefs and can strain ties with father or teachers; foreign links can still help.', 'नौवें भाव का राहु आस्था पर प्रश्न उठाता है और पिता या गुरु से तनाव दे सकता है; विदेश संबंध फिर भी मदद कर सकते हैं।'),
    10: L('Rahu in the 10th drives career ambition and can bring sudden rise, but office politics and pressure come with it.', 'दसवें भाव का राहु करियर की महत्वाकांक्षा बढ़ाता है और अचानक उन्नति दे सकता है, पर दफ़्तर की राजनीति और दबाव भी साथ आते हैं।'),
    11: L('Rahu in the 11th is favourable: gains from networks, technology and unusual sources, and wishes fulfilled.', 'ग्यारहवें भाव का राहु अनुकूल है: संपर्कों, तकनीक और असामान्य स्रोतों से लाभ, और इच्छाएँ पूरी।'),
    12: L('Rahu in the 12th raises expenses and can bring foreign travel; protect sleep and avoid unnecessary spending.', 'बारहवें भाव का राहु खर्च बढ़ाता है और विदेश यात्रा दे सकता है; नींद का ध्यान रखें और फ़िज़ूलखर्ची से बचें।'),
  },
  ketu: {
    1: L('Ketu over the Moon sign brings detachment and low energy at times; rest and routine help.', 'चंद्र राशि पर केतु कभी-कभी विरक्ति और कम ऊर्जा देता है; आराम और दिनचर्या मदद करते हैं।'),
    2: L('Ketu in the 2nd calls for care with food, speech and family savings.', 'दूसरे भाव का केतु भोजन, वाणी और पारिवारिक बचत में सावधानी माँगता है।'),
    3: L('Ketu in the 3rd is favourable: courage and quiet success through effort.', 'तीसरे भाव का केतु अनुकूल है: साहस और मेहनत से शांत सफलता।'),
    4: L('Ketu in the 4th can make home life feel unsettled; give time to family and mother.', 'चौथे भाव का केतु घर के जीवन को अस्थिर महसूस करा सकता है; परिवार और माता को समय दें।'),
    5: L('Ketu in the 5th can bring worries over children or studies; deep, research-type learning goes well.', 'पाँचवें भाव का केतु संतान या पढ़ाई की चिंता दे सकता है; गहरी, शोध-जैसी पढ़ाई अच्छी रहती है।'),
    6: L('Ketu in the 6th is favourable: problems are overcome and health improves.', 'छठे भाव का केतु अनुकूल है: समस्याएँ दूर होती हैं और स्वास्थ्य सुधरता है।'),
    7: L('Ketu in the 7th can create distance in partnerships; communicate clearly with the spouse.', 'सातवें भाव का केतु साझेदारी में दूरी ला सकता है; जीवनसाथी से स्पष्ट बात करें।'),
    8: L('Ketu in the 8th brings sudden changes and an interest in the spiritual and occult.', 'आठवें भाव का केतु अचानक बदलाव और आध्यात्म व गूढ़ विद्या में रुचि लाता है।'),
    9: L('Ketu in the 9th favours pilgrimage and spiritual practice, though luck may feel inconsistent.', 'नौवें भाव का केतु तीर्थ और साधना के लिए अनुकूल है, यद्यपि भाग्य अस्थिर लग सकता है।'),
    10: L('Ketu in the 10th can make career direction feel uncertain; avoid abrupt resignations.', 'दसवें भाव का केतु करियर की दिशा अनिश्चित महसूस करा सकता है; अचानक नौकरी न छोड़ें।'),
    11: L('Ketu in the 11th is favourable: gains and fulfilment of long-standing wishes.', 'ग्यारहवें भाव का केतु अनुकूल है: लाभ और पुरानी इच्छाओं की पूर्ति।'),
    12: L('Ketu in the 12th supports meditation and spiritual progress but can raise expenses.', 'बारहवें भाव का केतु ध्यान और आध्यात्मिक प्रगति में सहायक है पर खर्च बढ़ा सकता है।'),
  },
};

// Rashi lord → traditional weekly remedy
export const LORD_REMEDY = [
  L('Mars rules your sign: recite the Hanuman Chalisa on Tuesdays and offer red lentils.', 'आपकी राशि के स्वामी मंगल हैं: मंगलवार को हनुमान चालीसा पढ़ें और लाल मसूर दान करें।'),
  L('Venus rules your sign: worship Goddess Lakshmi on Fridays and keep your surroundings clean and fragrant.', 'आपकी राशि के स्वामी शुक्र हैं: शुक्रवार को माँ लक्ष्मी की पूजा करें और आसपास स्वच्छता व सुगंध रखें।'),
  L('Mercury rules your sign: worship Lord Ganesha on Wednesdays and offer green moong or feed cows green fodder.', 'आपकी राशि के स्वामी बुध हैं: बुधवार को गणेश जी की पूजा करें और हरी मूँग दान करें या गाय को हरा चारा खिलाएँ।'),
  L('The Moon rules your sign: offer water to Lord Shiva on Mondays and respect your mother.', 'आपकी राशि के स्वामी चंद्र हैं: सोमवार को शिवजी को जल चढ़ाएँ और माता का सम्मान करें।'),
  L('The Sun rules your sign: offer water to the rising Sun every morning and recite the Aditya Hridayam on Sundays.', 'आपकी राशि के स्वामी सूर्य हैं: रोज़ सुबह उगते सूर्य को जल दें और रविवार को आदित्य हृदय स्तोत्र पढ़ें।'),
  L('Mercury rules your sign: worship Lord Ganesha on Wednesdays and offer green moong or feed cows green fodder.', 'आपकी राशि के स्वामी बुध हैं: बुधवार को गणेश जी की पूजा करें और हरी मूँग दान करें या गाय को हरा चारा खिलाएँ।'),
  L('Venus rules your sign: worship Goddess Lakshmi on Fridays and keep your surroundings clean and fragrant.', 'आपकी राशि के स्वामी शुक्र हैं: शुक्रवार को माँ लक्ष्मी की पूजा करें और आसपास स्वच्छता व सुगंध रखें।'),
  L('Mars rules your sign: recite the Hanuman Chalisa on Tuesdays and offer red lentils.', 'आपकी राशि के स्वामी मंगल हैं: मंगलवार को हनुमान चालीसा पढ़ें और लाल मसूर दान करें।'),
  L('Jupiter rules your sign: worship Lord Vishnu on Thursdays, offer yellow sweets or turmeric and respect teachers.', 'आपकी राशि के स्वामी गुरु हैं: गुरुवार को विष्णु जी की पूजा करें, पीली मिठाई या हल्दी अर्पण करें और गुरुजनों का सम्मान करें।'),
  L('Saturn rules your sign: light a mustard-oil lamp under a peepal tree on Saturdays and help workers and the elderly.', 'आपकी राशि के स्वामी शनि हैं: शनिवार को पीपल के नीचे सरसों के तेल का दीपक जलाएँ और मज़दूरों व बुज़ुर्गों की मदद करें।'),
  L('Saturn rules your sign: light a mustard-oil lamp under a peepal tree on Saturdays and help workers and the elderly.', 'आपकी राशि के स्वामी शनि हैं: शनिवार को पीपल के नीचे सरसों के तेल का दीपक जलाएँ और मज़दूरों व बुज़ुर्गों की मदद करें।'),
  L('Jupiter rules your sign: worship Lord Vishnu on Thursdays, offer yellow sweets or turmeric and respect teachers.', 'आपकी राशि के स्वामी गुरु हैं: गुरुवार को विष्णु जी की पूजा करें, पीली मिठाई या हल्दी अर्पण करें और गुरुजनों का सम्मान करें।'),
];

const yearCache = new Map();
// Sign of each slow planet across a year, split at every ingress: [{ start, end, jupiter, saturn, rahu }]
export function yearTransits(year) {
  if (yearCache.has(year)) return yearCache.get(year);
  const a = jdFromDate(year, 1, 1);
  const b = jdFromDate(year + 1, 1, 1);
  const cuts = new Set([a, b]);
  const events = [];
  for (const p of ['jupiter', 'saturn', 'rahu']) {
    for (const x of ingresses(p, a, b, 1)) { cuts.add(x.jd); events.push({ planet: p, ...x }); }
  }
  const pts = [...cuts].sort((x, y) => x - y);
  const periods = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const mid = (pts[i] + pts[i + 1]) / 2;
    periods.push({ start: pts[i], end: pts[i + 1], jupiter: planetSign('jupiter', mid), saturn: planetSign('saturn', mid), rahu: planetSign('rahu', mid) });
  }
  const out = { periods, events: events.sort((x, y) => x.jd - y.jd), start: a, end: b };
  yearCache.set(year, out);
  return out;
}

export const houseFrom = (sign, moon) => ((sign - moon + 12) % 12) + 1;

// -3 … +5 style score for one period, used for the summary rating
export function periodScore(p, moon) {
  const j = houseFrom(p.jupiter, moon);
  const s = houseFrom(p.saturn, moon);
  const r = houseFrom(p.rahu, moon);
  const k = ((r + 5) % 12) + 1;
  let x = GOOD.jupiter.includes(j) ? 2 : j === 8 || j === 12 ? -1 : -0.5;
  x += GOOD.saturn.includes(s) ? 2 : [1, 2, 12, 4, 8].includes(s) ? -1.5 : -0.5;
  x += GOOD.rahu.includes(r) ? 0.75 : -0.25;
  x += GOOD.ketu.includes(k) ? 0.5 : -0.25;
  return x;
}
export const scoreLabel = (x) => (x >= 2 ? L('Favourable', 'अनुकूल') : x >= 0 ? L('Mixed', 'मिश्रित') : L('Challenging', 'चुनौतीपूर्ण'));
