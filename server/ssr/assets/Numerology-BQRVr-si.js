import { b as useT, r as reactExports, j as jsxRuntimeExports, d as useParams } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { P as PageShell, D as DISCLAIMER } from "./Layout-k6VqlAQO.js";
import { B as Breadcrumb, F as Faq } from "./ui-CRQ2bBGu.js";
import NotFound from "./NotFound-BsP07LOL.js";
import "stream";
import "util";
const L$1 = (en, hi) => ({ en, hi });
const reduce = (n) => {
  let x = Math.abs(Math.trunc(n));
  while (x > 9) x = String(x).split("").reduce((s, d) => s + Number(d), 0);
  return x;
};
const digitSum = (s) => String(s).replace(/\D/g, "").split("").reduce((a, d) => a + Number(d), 0);
const mulank = (day) => reduce(day);
const bhagyank = (day, month, year) => reduce(digitSum(`${day}${month}${year}`));
const personalYear = (day, month, year) => reduce(digitSum(`${day}${month}`) + digitSum(year));
const CHALDEAN = {
  A: 1,
  I: 1,
  J: 1,
  Q: 1,
  Y: 1,
  B: 2,
  K: 2,
  R: 2,
  C: 3,
  G: 3,
  L: 3,
  S: 3,
  D: 4,
  M: 4,
  T: 4,
  E: 5,
  H: 5,
  N: 5,
  X: 5,
  U: 6,
  V: 6,
  W: 6,
  O: 7,
  Z: 7,
  F: 8,
  P: 8
};
const nameNumber = (name) => {
  const letters = String(name).toUpperCase().replace(/[^A-Z]/g, "").split("");
  if (!letters.length) return null;
  const compound = letters.reduce((s, c) => s + CHALDEAN[c], 0);
  return { compound, number: reduce(compound), letters: letters.length };
};
const LOSHU_LAYOUT = [[4, 9, 2], [3, 5, 7], [8, 1, 6]];
const loShu = (day, month, year) => {
  const digits = `${day}${month}${year}`.replace(/\D/g, "").split("").map(Number).filter((d) => d > 0);
  if (day >= 10) digits.push(mulank(day));
  digits.push(bhagyank(day, month, year));
  const count = Array(10).fill(0);
  digits.forEach((d) => {
    count[d] += 1;
  });
  return { digits, count, missing: [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((d) => !count[d]) };
};
const PLANES = [
  { nums: [4, 9, 2], name: L$1("Mental plane", "मानसिक तल"), mean: L$1("thinking, planning and memory", "सोच, योजना और याददाश्त") },
  { nums: [3, 5, 7], name: L$1("Emotional plane", "भावनात्मक तल"), mean: L$1("feelings, sensitivity and inner balance", "भावनाएँ, संवेदनशीलता और भीतरी संतुलन") },
  { nums: [8, 1, 6], name: L$1("Practical plane", "व्यावहारिक तल"), mean: L$1("material skill, money and hands-on work", "भौतिक कौशल, धन और व्यावहारिक काम") },
  { nums: [4, 3, 8], name: L$1("Thought plane", "विचार तल"), mean: L$1("ideas and the ability to plan them out", "विचार और उन्हें योजना में बदलने की क्षमता") },
  { nums: [9, 5, 1], name: L$1("Will plane", "इच्छाशक्ति तल"), mean: L$1("determination and persistence", "दृढ़ता और लगन") },
  { nums: [2, 7, 6], name: L$1("Action plane", "कर्म तल"), mean: L$1("turning plans into action", "योजना को कर्म में बदलना") },
  { nums: [4, 5, 6], name: L$1("Golden Raj Yog", "स्वर्ण राजयोग"), mean: L$1("success, property and recognition", "सफलता, संपत्ति और पहचान") },
  { nums: [2, 5, 8], name: L$1("Silver Raj Yog", "रजत राजयोग"), mean: L$1("steady growth and social standing", "स्थिर उन्नति और सामाजिक प्रतिष्ठा") }
];
const MISSING_MEANING = {
  1: L$1("self-expression and communication may need conscious effort", "अपनी बात रखने और संवाद पर सचेत मेहनत चाहिए"),
  2: L$1("sensitivity and patience with others may need work", "दूसरों के प्रति संवेदनशीलता और धैर्य पर काम चाहिए"),
  3: L$1("imagination and memory benefit from practice", "कल्पनाशक्ति और याददाश्त अभ्यास से बढ़ती है"),
  4: L$1("order, routine and discipline do not come naturally", "व्यवस्था, दिनचर्या और अनुशासन सहज नहीं आते"),
  5: L$1("balance and steadiness need a deliberate centre", "संतुलन और स्थिरता के लिए जानबूझकर केंद्र बनाना होता है"),
  6: L$1("home and family responsibilities can feel heavy", "घर और परिवार की ज़िम्मेदारियाँ भारी लग सकती हैं"),
  7: L$1("setbacks become the teacher; patience is the lesson", "असफलताएँ शिक्षक बनती हैं; धैर्य ही सबक है"),
  8: L$1("money handling and attention to detail need care", "धन के प्रबंधन और बारीकियों पर ध्यान चाहिए"),
  9: L$1("drive and long-term ambition need nurturing", "उत्साह और दीर्घकालिक महत्वाकांक्षा को पोषण चाहिए")
};
const PLANET_OF = { 1: "sun", 2: "moon", 3: "jupiter", 4: "saturn", 5: "mercury", 6: "venus", 7: "mars", 8: "saturn", 9: "mars" };
const FRIENDS = {
  sun: { f: ["moon", "mars", "jupiter"], e: ["venus", "saturn"] },
  moon: { f: ["sun", "mercury"], e: [] },
  mars: { f: ["sun", "moon", "jupiter"], e: ["mercury"] },
  mercury: { f: ["sun", "venus"], e: ["moon"] },
  jupiter: { f: ["sun", "moon", "mars"], e: ["mercury", "venus"] },
  venus: { f: ["mercury", "saturn"], e: ["sun", "moon"] },
  saturn: { f: ["mercury", "venus"], e: ["sun", "moon", "mars"] }
};
const relation = (a, b) => {
  const pa = PLANET_OF[a];
  const pb = PLANET_OF[b];
  if (a === b || pa === pb) return "friend";
  if (FRIENDS[pa].f.includes(pb)) return "friend";
  if (FRIENDS[pa].e.includes(pb)) return "enemy";
  return "neutral";
};
const RELATION_LABEL = {
  friend: L$1("Friendly", "मित्र"),
  neutral: L$1("Neutral", "सम"),
  enemy: L$1("Challenging", "शत्रु")
};
const groupsFor = (n) => {
  const g = { friend: [], neutral: [], enemy: [] };
  for (let k = 1; k <= 9; k += 1) if (k !== n) g[relation(n, k)].push(k);
  return g;
};
const MULANK_DATES = (n) => [n, n + 9, n + 18, n + 27].filter((d) => d <= 31);
const NUMBERS = {
  1: {
    planet: L$1("Sun", "सूर्य"),
    day: L$1("Sunday", "रविवार"),
    colour: L$1("Gold, orange, saffron", "सुनहरा, नारंगी, केसरिया"),
    gem: L$1("Ruby (Manik)", "माणिक्य"),
    deity: L$1("Surya", "सूर्य देव"),
    yantra: "navgrah-yantra",
    keyword: L$1("The leader", "नेतृत्वकर्ता"),
    traits: L$1(
      "Mulank 1 is ruled by the Sun, and people born on the 1st, 10th, 19th or 28th usually carry its stamp: independence, self-belief and a need to be in charge of their own work. They think in terms of goals, dislike being told how to do things, and are often the first in a family or office to try something new. Their warmth is real, but so is their pride — criticism lands hard, and they can confuse firmness with stubbornness. When the Sun is well supported in the birth chart, this number gives authority, government or administrative links and a name that people remember.",
      "मूलांक 1 का स्वामी सूर्य है। 1, 10, 19 या 28 तारीख को जन्मे लोगों में इसकी छाप दिखती है: स्वतंत्रता, आत्मविश्वास और अपने काम पर खुद का नियंत्रण रखने की चाह। ये लक्ष्य के हिसाब से सोचते हैं, किसी का बताया तरीका पसंद नहीं करते, और परिवार या दफ्तर में अक्सर सबसे पहले कुछ नया करते हैं। इनकी गर्मजोशी सच्ची होती है, पर अभिमान भी — आलोचना इन्हें चुभती है, और दृढ़ता कभी-कभी ज़िद बन जाती है। कुंडली में सूर्य अच्छा हो तो यह अंक अधिकार, सरकारी या प्रशासनिक संबंध और नाम दिलाता है।"
    ),
    strengths: L$1("Initiative, courage, clear vision, loyalty, ability to lead a team", "पहल, साहस, स्पष्ट दृष्टि, वफ़ादारी, टीम का नेतृत्व"),
    challenges: L$1("Ego, impatience, difficulty delegating, sensitivity to criticism", "अहंकार, अधीरता, काम बाँटने में कठिनाई, आलोचना से आहत होना"),
    career: L$1("Administration, government service, management, politics, own business, medicine", "प्रशासन, सरकारी सेवा, प्रबंधन, राजनीति, अपना व्यवसाय, चिकित्सा"),
    remedy: L$1("Offer water to the rising Sun, respect your father and seniors, and recite the Aditya Hridayam or “Om Suryaya Namah” on Sundays.", "उगते सूर्य को जल चढ़ाएँ, पिता और बड़ों का सम्मान करें, और रविवार को आदित्य हृदय स्तोत्र या “ॐ सूर्याय नमः” का जप करें।")
  },
  2: {
    planet: L$1("Moon", "चंद्र"),
    day: L$1("Monday", "सोमवार"),
    colour: L$1("White, silver, cream", "सफ़ेद, चाँदी, क्रीम"),
    gem: L$1("Pearl (Moti)", "मोती"),
    deity: L$1("Shiva", "भगवान शिव"),
    yantra: "navgrah-yantra",
    keyword: L$1("The peacemaker", "शांतिदूत"),
    traits: L$1(
      "Mulank 2 belongs to the Moon, and those born on the 2nd, 11th, 20th or 29th tend to be gentle, imaginative and quick to sense the mood of a room. They work best in partnership, remember small kindnesses for years and often have a creative or artistic side that others discover late. Like the Moon, their mood changes — confidence one week, doubt the next — and they can postpone decisions in the hope that things settle on their own. A strong Moon in the chart turns this sensitivity into intuition, diplomacy and a natural talent for caring for people.",
      "मूलांक 2 का स्वामी चंद्रमा है। 2, 11, 20 या 29 तारीख को जन्मे लोग प्रायः कोमल, कल्पनाशील और माहौल को तुरंत भाँपने वाले होते हैं। ये साझेदारी में सबसे अच्छा काम करते हैं, छोटी-सी मदद भी सालों याद रखते हैं, और इनमें अक्सर कलात्मक पक्ष होता है जो दूसरों को बाद में पता चलता है। चंद्रमा की तरह इनका मन भी बदलता है — एक हफ्ते आत्मविश्वास, अगले हफ्ते संदेह — और ये निर्णय टालते हैं कि चीज़ें अपने आप सुलझ जाएँ। कुंडली में चंद्र मज़बूत हो तो यही संवेदनशीलता अंतर्ज्ञान, कूटनीति और सेवा-भाव बन जाती है।"
    ),
    strengths: L$1("Empathy, diplomacy, imagination, loyalty, good listening", "सहानुभूति, कूटनीति, कल्पना, वफ़ादारी, ध्यान से सुनना"),
    challenges: L$1("Mood swings, indecision, over-dependence on others, worry", "मन का उतार-चढ़ाव, अनिर्णय, दूसरों पर अधिक निर्भरता, चिंता"),
    career: L$1("Counselling, nursing, hospitality, arts and music, dairy and liquids, public relations", "परामर्श, नर्सिंग, आतिथ्य, कला और संगीत, दूध व तरल पदार्थों का व्यापार, जनसंपर्क"),
    remedy: L$1("Offer water or milk on a Shivling on Mondays, respect and care for your mother, and keep a regular sleep routine.", "सोमवार को शिवलिंग पर जल या दूध चढ़ाएँ, माता का सम्मान और सेवा करें, और नींद का नियमित समय रखें।")
  },
  3: {
    planet: L$1("Jupiter", "गुरु (बृहस्पति)"),
    day: L$1("Thursday", "गुरुवार"),
    colour: L$1("Yellow, saffron", "पीला, केसरिया"),
    gem: L$1("Yellow sapphire (Pukhraj)", "पुखराज"),
    deity: L$1("Vishnu", "भगवान विष्णु"),
    yantra: "navgrah-yantra",
    keyword: L$1("The teacher", "मार्गदर्शक"),
    traits: L$1(
      "Mulank 3 is ruled by Jupiter, the guru among planets. People born on the 3rd, 12th, 21st or 30th usually value knowledge, principles and respect; they like to advise, and others come to them for it. They are disciplined about what they believe in, generous with time and often drawn to teaching, law, finance or religion. The shadow side is a tendency to preach, to take on too many responsibilities and to expect others to live by their rules. With Jupiter strong in the chart, this number brings wisdom, children’s happiness, wealth through right means and a respected place in society.",
      "मूलांक 3 का स्वामी गुरु है, जो ग्रहों में शिक्षक माना जाता है। 3, 12, 21 या 30 तारीख को जन्मे लोग ज्ञान, सिद्धांत और सम्मान को महत्व देते हैं; इन्हें सलाह देना अच्छा लगता है और लोग इनसे सलाह लेने आते हैं। अपने विश्वासों को लेकर ये अनुशासित होते हैं, समय देने में उदार होते हैं, और अक्सर शिक्षण, कानून, वित्त या धर्म की ओर खिंचते हैं। इसका दूसरा पहलू है उपदेश देने की आदत, बहुत ज़िम्मेदारियाँ ले लेना और दूसरों से अपने नियमों पर चलने की अपेक्षा। कुंडली में गुरु मज़बूत हो तो यह अंक विवेक, संतान सुख, सही तरीके से धन और समाज में सम्मान देता है।"
    ),
    strengths: L$1("Wisdom, honesty, discipline, generosity, optimism", "विवेक, ईमानदारी, अनुशासन, उदारता, आशावाद"),
    challenges: L$1("Preachiness, rigidity, over-commitment, pride in knowledge", "उपदेश देने की आदत, कठोरता, ज़रूरत से ज़्यादा ज़िम्मेदारी, ज्ञान का अभिमान"),
    career: L$1("Teaching, law, banking and finance, consulting, religious and spiritual work, publishing", "शिक्षण, कानून, बैंकिंग और वित्त, परामर्श, धार्मिक-आध्यात्मिक कार्य, प्रकाशन"),
    remedy: L$1("Respect teachers and elders, donate yellow lentils, turmeric or bananas on Thursdays, and apply a little saffron or turmeric tilak.", "गुरुजनों और बड़ों का सम्मान करें, गुरुवार को चने की दाल, हल्दी या केले दान करें, और केसर या हल्दी का तिलक लगाएँ।")
  },
  4: {
    planet: L$1("Rahu", "राहु"),
    day: L$1("Saturday", "शनिवार"),
    colour: L$1("Grey, electric blue, khaki", "स्लेटी, गहरा नीला, खाकी"),
    gem: L$1("Hessonite (Gomed)", "गोमेद"),
    deity: L$1("Durga", "माँ दुर्गा"),
    yantra: "navgrah-yantra",
    keyword: L$1("The reformer", "परिवर्तनकारी"),
    traits: L$1(
      "Mulank 4 is ruled by Rahu, and those born on the 4th, 13th, 22nd or 31st often see the world differently from the people around them. They question rules, like technology and unusual methods, and work extremely hard once something captures them. Life for a 4 tends to move in sudden turns — unexpected gains, unexpected obstacles — and they may feel misunderstood or that success comes late. The lesson of this number is steadiness: when they avoid shortcuts and keep their finances orderly, the same unconventional mind brings breakthroughs in research, technology, foreign work and large organisations.",
      "मूलांक 4 का स्वामी राहु है। 4, 13, 22 या 31 तारीख को जन्मे लोग अक्सर दुनिया को आसपास के लोगों से अलग नज़र से देखते हैं। ये नियमों पर सवाल उठाते हैं, तकनीक और अलग तरीकों को पसंद करते हैं, और कोई काम मन में बैठ जाए तो बहुत मेहनत करते हैं। इनका जीवन अचानक मोड़ों से चलता है — अचानक लाभ, अचानक रुकावटें — और इन्हें लग सकता है कि लोग इन्हें समझते नहीं या सफलता देर से मिलती है। इस अंक का सबक स्थिरता है: शॉर्टकट से बचें और पैसे का हिसाब साफ़ रखें, तो यही अलग सोच शोध, तकनीक, विदेश और बड़े संगठनों में बड़ी सफलता देती है।"
    ),
    strengths: L$1("Original thinking, hard work, technical skill, courage to change systems", "मौलिक सोच, कड़ी मेहनत, तकनीकी कौशल, व्यवस्था बदलने का साहस"),
    challenges: L$1("Sudden ups and downs, rebelliousness, confusion, temptation of shortcuts", "अचानक उतार-चढ़ाव, विद्रोही स्वभाव, भ्रम, शॉर्टकट का लालच"),
    career: L$1("IT and electronics, research, engineering, foreign trade, media, politics", "आईटी और इलेक्ट्रॉनिक्स, शोध, इंजीनियरिंग, विदेश व्यापार, मीडिया, राजनीति"),
    remedy: L$1("Keep your word and your accounts clean, feed birds, avoid intoxicants, and worship Durga — especially during Navratri.", "अपनी बात और हिसाब दोनों साफ़ रखें, पक्षियों को दाना डालें, नशे से दूर रहें, और माँ दुर्गा की उपासना करें — विशेषकर नवरात्रि में।")
  },
  5: {
    planet: L$1("Mercury", "बुध"),
    day: L$1("Wednesday", "बुधवार"),
    colour: L$1("Green, light green", "हरा, हल्का हरा"),
    gem: L$1("Emerald (Panna)", "पन्ना"),
    deity: L$1("Ganesha", "भगवान गणेश"),
    yantra: "saraswati-yantra",
    keyword: L$1("The communicator", "संवादक"),
    traits: L$1(
      "Mulank 5 belongs to Mercury, the planet of speech, trade and intelligence. People born on the 5th, 14th or 23rd are usually quick-witted, curious and good with numbers or words; they pick up new skills fast and are at home in business, sales and anything that needs a sharp mind and a pleasant tongue. They love change and travel and can get restless with routine. The weak points are scattered energy, nervousness and a habit of starting many things at once. A well-placed Mercury makes this one of the most adaptable numbers, with success in commerce, writing, accounts and communication.",
      "मूलांक 5 का स्वामी बुध है, जो वाणी, व्यापार और बुद्धि का ग्रह है। 5, 14 या 23 तारीख को जन्मे लोग प्रायः हाज़िरजवाब, जिज्ञासु और अंकों या शब्दों में कुशल होते हैं; ये नए हुनर जल्दी सीखते हैं और व्यापार, बिक्री और तेज़ दिमाग व मीठी वाणी वाले कामों में सहज रहते हैं। इन्हें बदलाव और यात्रा पसंद है और एक जैसी दिनचर्या से ये ऊब जाते हैं। कमज़ोरियाँ हैं बिखरी ऊर्जा, घबराहट और एक साथ कई काम शुरू करने की आदत। बुध अच्छा हो तो यह सबसे लचीला अंक है — व्यापार, लेखन, लेखा और संचार में सफलता देता है।"
    ),
    strengths: L$1("Intelligence, wit, business sense, adaptability, communication", "बुद्धि, हाज़िरजवाबी, व्यापारिक समझ, लचीलापन, संवाद कौशल"),
    challenges: L$1("Restlessness, nervous energy, impatience, unfinished projects", "बेचैनी, घबराहट, अधीरता, अधूरे काम"),
    career: L$1("Business and trade, accounts, sales and marketing, journalism and writing, travel, IT", "व्यापार, लेखा, बिक्री और मार्केटिंग, पत्रकारिता और लेखन, यात्रा, आईटी"),
    remedy: L$1("Offer durva grass to Ganesha on Wednesdays, feed green fodder to a cow, and keep your word in business dealings.", "बुधवार को गणेश जी को दूर्वा चढ़ाएँ, गाय को हरा चारा खिलाएँ, और व्यापार में अपनी बात पर कायम रहें।")
  },
  6: {
    planet: L$1("Venus", "शुक्र"),
    day: L$1("Friday", "शुक्रवार"),
    colour: L$1("White, pink, light blue", "सफ़ेद, गुलाबी, हल्का नीला"),
    gem: L$1("Diamond or white sapphire", "हीरा या सफ़ेद पुखराज"),
    deity: L$1("Lakshmi", "माँ लक्ष्मी"),
    yantra: "mahalaxmi-yantra",
    keyword: L$1("The nurturer", "पालनकर्ता"),
    traits: L$1(
      "Mulank 6 is ruled by Venus. People born on the 6th, 15th or 24th are drawn to beauty, comfort and harmony — a well-kept home, good food, music, design and close relationships matter a great deal to them. They are responsible towards family, generous with friends and often become the person everyone turns to in a crisis. Their challenge is balance: love of comfort can turn into indulgence or overspending, and the wish to keep everyone happy can make them avoid hard conversations. With Venus strong, this number gives charm, artistic talent, a happy married life and steady prosperity.",
      "मूलांक 6 का स्वामी शुक्र है। 6, 15 या 24 तारीख को जन्मे लोग सुंदरता, आराम और सामंजस्य की ओर खिंचते हैं — सजा हुआ घर, अच्छा भोजन, संगीत, डिज़ाइन और निकट संबंध इनके लिए बहुत मायने रखते हैं। ये परिवार के प्रति ज़िम्मेदार, दोस्तों के प्रति उदार होते हैं, और संकट में अक्सर सब इन्हीं की ओर देखते हैं। चुनौती संतुलन की है: आराम का शौक विलासिता या फ़िज़ूलखर्ची बन सकता है, और सबको खुश रखने की चाह कठिन बातचीत टालने पर मजबूर करती है। शुक्र मज़बूत हो तो यह अंक आकर्षण, कला, सुखी वैवाहिक जीवन और स्थिर समृद्धि देता है।"
    ),
    strengths: L$1("Charm, artistic sense, responsibility, loyalty in love, hospitality", "आकर्षण, कलात्मक समझ, ज़िम्मेदारी, प्रेम में वफ़ादारी, आतिथ्य"),
    challenges: L$1("Indulgence, overspending, avoiding conflict, possessiveness", "विलासिता, फ़िज़ूलखर्ची, टकराव से बचना, अधिकार-भाव"),
    career: L$1("Fashion, design and interiors, arts, film and music, hospitality, beauty, luxury trade", "फ़ैशन, डिज़ाइन और इंटीरियर, कला, फ़िल्म और संगीत, आतिथ्य, सौंदर्य, विलासिता का व्यापार"),
    remedy: L$1("Worship Lakshmi on Fridays, keep the home clean and fragrant, respect women in the family, and donate white sweets or rice.", "शुक्रवार को लक्ष्मी पूजा करें, घर साफ़ और सुगंधित रखें, परिवार की स्त्रियों का सम्मान करें, और सफ़ेद मिठाई या चावल दान करें।")
  },
  7: {
    planet: L$1("Ketu", "केतु"),
    day: L$1("Tuesday", "मंगलवार"),
    colour: L$1("Smoky grey, multicolour, light yellow", "धुएँ जैसा स्लेटी, बहुरंगी, हल्का पीला"),
    gem: L$1("Cat’s eye (Lehsunia)", "लहसुनिया"),
    deity: L$1("Ganesha", "भगवान गणेश"),
    yantra: "navgrah-yantra",
    keyword: L$1("The seeker", "साधक"),
    traits: L$1(
      "Mulank 7 is ruled by Ketu, the planet of detachment and inner knowledge. Those born on the 7th, 16th or 25th are often thoughtful, private and intuitive; they want to understand why things happen, not just what happened, and may be drawn to spirituality, research, healing or the occult. They need time alone and can seem distant even to people close to them. Material life sometimes feels unsettled — plans change at the last minute — which teaches them patience and faith. When Ketu is supportive in the chart, this number gives deep insight, technical or research brilliance and spiritual growth.",
      "मूलांक 7 का स्वामी केतु है, जो वैराग्य और आंतरिक ज्ञान का ग्रह है। 7, 16 या 25 तारीख को जन्मे लोग प्रायः विचारशील, एकांतप्रिय और अंतर्ज्ञानी होते हैं; ये जानना चाहते हैं कि चीज़ें क्यों होती हैं, सिर्फ़ क्या हुआ यह नहीं, और अध्यात्म, शोध, उपचार या गूढ़ विद्याओं की ओर खिंच सकते हैं। इन्हें अकेले समय चाहिए और करीबी लोगों को भी ये कभी-कभी दूर लगते हैं। भौतिक जीवन कभी-कभी अस्थिर लगता है — योजनाएँ आख़िरी समय पर बदल जाती हैं — जो इन्हें धैर्य और श्रद्धा सिखाता है। कुंडली में केतु अनुकूल हो तो यह अंक गहरी समझ, तकनीकी या शोध में प्रतिभा और आध्यात्मिक उन्नति देता है।"
    ),
    strengths: L$1("Intuition, depth, research ability, independence, spiritual insight", "अंतर्ज्ञान, गहराई, शोध क्षमता, स्वतंत्रता, आध्यात्मिक समझ"),
    challenges: L$1("Isolation, doubt, sudden changes of plan, difficulty expressing feelings", "अकेलापन, संदेह, योजनाओं में अचानक बदलाव, भावनाएँ व्यक्त करने में कठिनाई"),
    career: L$1("Research and science, healing and alternative medicine, astrology, spirituality, software, investigation", "शोध और विज्ञान, उपचार और वैकल्पिक चिकित्सा, ज्योतिष, अध्यात्म, सॉफ़्टवेयर, जाँच-पड़ताल"),
    remedy: L$1("Worship Ganesha, feed stray dogs, meditate daily, and donate a multicoloured blanket to someone in need.", "गणेश जी की पूजा करें, आवारा कुत्तों को भोजन दें, रोज़ ध्यान करें, और किसी ज़रूरतमंद को बहुरंगी कंबल दान करें।")
  },
  8: {
    planet: L$1("Saturn", "शनि"),
    day: L$1("Saturday", "शनिवार"),
    colour: L$1("Dark blue, black, navy", "गहरा नीला, काला, नेवी"),
    gem: L$1("Blue sapphire (Neelam) — only after a chart check", "नीलम — केवल कुंडली जाँच के बाद"),
    deity: L$1("Hanuman and Shani Dev", "हनुमान जी और शनि देव"),
    yantra: "shani-yantra",
    keyword: L$1("The builder", "निर्माता"),
    traits: L$1(
      "Mulank 8 is ruled by Saturn. People born on the 8th, 17th or 26th usually mature early, carry responsibility seriously and build slowly but solidly. They are patient, practical and fair, and their success — often in business, law, property or large organisations — tends to come after delays that would discourage others. Saturn’s discipline can also show as pessimism, loneliness or a feeling that life tests them more than others. The key for an 8 is honest effort without shortcuts; Saturn rewards exactly that, and many 8s reach real authority and wealth in the second half of life.",
      "मूलांक 8 का स्वामी शनि है। 8, 17 या 26 तारीख को जन्मे लोग प्रायः जल्दी परिपक्व होते हैं, ज़िम्मेदारी गंभीरता से निभाते हैं और धीरे पर मज़बूती से निर्माण करते हैं। ये धैर्यवान, व्यावहारिक और न्यायप्रिय होते हैं, और इनकी सफलता — अक्सर व्यापार, कानून, संपत्ति या बड़े संगठनों में — ऐसी देरी के बाद आती है जिससे दूसरे हार मान लें। शनि का अनुशासन निराशा, अकेलेपन या इस भावना के रूप में भी दिख सकता है कि जीवन इनकी परीक्षा ज़्यादा लेता है। मूलांक 8 की कुंजी है बिना शॉर्टकट की ईमानदार मेहनत; शनि ठीक इसी का फल देते हैं, और कई मूलांक 8 वाले जीवन के उत्तरार्ध में सच्चा अधिकार और धन पाते हैं।"
    ),
    strengths: L$1("Patience, discipline, endurance, sense of justice, long-term planning", "धैर्य, अनुशासन, सहनशीलता, न्याय-भावना, दीर्घकालिक योजना"),
    challenges: L$1("Delays, pessimism, overwork, reserved or lonely nature", "देरी, निराशावाद, अत्यधिक काम, संकोची या अकेला स्वभाव"),
    career: L$1("Law and judiciary, property and construction, mining and oil, manufacturing, labour-intensive industry, administration", "कानून और न्यायपालिका, संपत्ति और निर्माण, खनन और तेल, उत्पादन, श्रम-आधारित उद्योग, प्रशासन"),
    remedy: L$1("Recite the Hanuman Chalisa on Tuesdays and Saturdays, donate mustard oil or black sesame on Saturdays, and help workers and elderly people.", "मंगलवार और शनिवार को हनुमान चालीसा पढ़ें, शनिवार को सरसों का तेल या काले तिल दान करें, और मज़दूरों व बुज़ुर्गों की मदद करें।")
  },
  9: {
    planet: L$1("Mars", "मंगल"),
    day: L$1("Tuesday", "मंगलवार"),
    colour: L$1("Red, coral, maroon", "लाल, मूंगिया, मैरून"),
    gem: L$1("Red coral (Moonga)", "मूंगा"),
    deity: L$1("Hanuman", "हनुमान जी"),
    yantra: "mangal-yantra",
    keyword: L$1("The warrior", "योद्धा"),
    traits: L$1(
      "Mulank 9 is ruled by Mars. Those born on the 9th, 18th or 27th are energetic, brave and direct; they protect the people they love, fight for causes and do not give up easily. They like action more than talk, and often do well in uniformed services, sports, surgery, engineering or property. The same fire can show as anger, impatience and quarrels, and accidents or injuries come more easily when they rush. When the energy is directed — through exercise, a mission or service — 9 becomes one of the most successful numbers, with leadership, land and courage that others rely on.",
      "मूलांक 9 का स्वामी मंगल है। 9, 18 या 27 तारीख को जन्मे लोग ऊर्जावान, साहसी और स्पष्टवादी होते हैं; ये अपनों की रक्षा करते हैं, किसी उद्देश्य के लिए लड़ते हैं और आसानी से हार नहीं मानते। इन्हें बातों से ज़्यादा काम पसंद है, और ये अक्सर वर्दी वाली सेवाओं, खेल, सर्जरी, इंजीनियरिंग या ज़मीन-जायदाद में अच्छा करते हैं। यही आग गुस्से, अधीरता और झगड़ों के रूप में भी दिख सकती है, और जल्दबाज़ी में दुर्घटना या चोट की संभावना बढ़ती है। ऊर्जा को सही दिशा मिले — व्यायाम, किसी लक्ष्य या सेवा से — तो 9 सबसे सफल अंकों में से है, जो नेतृत्व, भूमि और ऐसा साहस देता है जिस पर दूसरे भरोसा करें।"
    ),
    strengths: L$1("Courage, energy, protectiveness, determination, leadership in action", "साहस, ऊर्जा, रक्षा-भाव, दृढ़ता, कर्म में नेतृत्व"),
    challenges: L$1("Anger, impatience, quarrels, risk-taking and accidents", "क्रोध, अधीरता, झगड़े, जोखिम और दुर्घटनाएँ"),
    career: L$1("Army and police, sports, surgery, engineering, real estate, fire and safety, manufacturing", "सेना और पुलिस, खेल, सर्जरी, इंजीनियरिंग, रियल एस्टेट, अग्नि और सुरक्षा, उत्पादन"),
    remedy: L$1("Recite the Hanuman Chalisa on Tuesdays, donate red lentils (masoor), exercise regularly and keep your temper in check.", "मंगलवार को हनुमान चालीसा पढ़ें, लाल मसूर दान करें, नियमित व्यायाम करें और क्रोध पर नियंत्रण रखें।")
  }
};
const L = (en, hi) => ({ en, hi });
const cell = { padding: "9px 10px" };
const YEAR = 2027;
const ordinal = (d) => `${d}${d % 10 === 1 && d !== 11 ? "st" : d % 10 === 2 && d !== 12 ? "nd" : d % 10 === 3 && d !== 13 ? "rd" : "th"}`;
const relColour = { friend: "var(--gold-2)", neutral: void 0, enemy: "var(--muted)" };
function NumerologyRoute() {
  const { slug } = useParams();
  const m = /^mulank-([1-9])$/.exec(slug || "");
  if (!m) return /* @__PURE__ */ jsxRuntimeExports.jsx(NotFound, {});
  const n = Number(m[1]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(MulankPage, { n }, n);
}
function Fact({ k, v }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: "14px 18px", gap: 4 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow", style: { letterSpacing: ".18em", fontSize: 11 }, children: k }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 17 }, children: v })
  ] });
}
function NumLinks({ nums }) {
  const t = useT();
  if (!nums.length) return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", children: "—" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "row", style: { "--gap": "6px", display: "inline-flex" }, children: nums.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: `/numerology/mulank-${k}`, className: "chip", children: [
    k,
    " · ",
    t(NUMBERS[k].planet)
  ] }, k)) });
}
function LoShuGrid({ count }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 76px))", gap: 6 }, "aria-label": "Lo Shu grid", children: LOSHU_LAYOUT.flat().map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { aspectRatio: "1", border: "1px solid var(--line)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: count[d] > 2 ? 16 : 22, background: count[d] ? "var(--bg-hover)" : void 0, color: count[d] ? "var(--gold-2)" : "var(--muted)" }, children: count[d] ? String(d).repeat(count[d]) : "·" }, d)) });
}
function NumerologyCalculator() {
  const t = useT();
  const [name, setName] = reactExports.useState("");
  const [dob, setDob] = reactExports.useState("");
  const [res, setRes] = reactExports.useState(null);
  const [err, setErr] = reactExports.useState("");
  const onSubmit = (e) => {
    e.preventDefault();
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dob);
    if (!m) {
      setErr(t("Please enter your date of birth.", "कृपया जन्म तिथि डालें।"));
      setRes(null);
      return;
    }
    const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
    setErr("");
    const mu = mulank(d);
    const bh = bhagyank(d, mo, y);
    setRes({ d, mo, y, mu, bh, py: personalYear(d, mo, YEAR), nm: nameNumber(name), name: name.trim(), grid: loShu(d, mo, y) });
  };
  const relText = (a, b) => t(RELATION_LABEL[relation(a, b)]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageShell,
    {
      title: L("Numerology Calculator — Mulank, Bhagyank, Name Number & Lo Shu Grid", "अंक ज्योतिष कैलकुलेटर — मूलांक, भाग्यांक, नामांक और लो शू ग्रिड"),
      description: L("Free numerology calculator: find your Mulank (psychic number), Bhagyank (destiny number), Chaldean name number, personal year 2027 and Lo Shu grid with missing numbers from your date of birth.", "मुफ़्त अंक ज्योतिष कैलकुलेटर: जन्म तिथि से अपना मूलांक, भाग्यांक, कैल्डियन नामांक, 2027 का व्यक्तिगत वर्ष और लो शू ग्रिड व छूटे अंक जानें।"),
      disclaimer: DISCLAIMER.jyotish,
      seed: 250,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "24px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L("Vedic", "वैदिक"), to: "/vedic-astrology" }, { label: L("Numerology Calculator", "अंक ज्योतिष कैलकुलेटर") }] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
            t("Numerology", "अंक ज्योतिष"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("Calculator", "कैलकुलेटर") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 760 }, children: t("Enter your date of birth (and your name, if you want the name number) to get your Mulank, Bhagyank, Chaldean name number, personal year for 2027 and your Lo Shu grid — with the planet behind each number and how well they get along.", "अपनी जन्म तिथि (और नामांक के लिए नाम) डालें और पाएँ अपना मूलांक, भाग्यांक, कैल्डियन नामांक, 2027 का व्यक्तिगत वर्ष और लो शू ग्रिड — हर अंक का ग्रह और आपस में उनका मेल भी।") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit, className: "card", style: { padding: "clamp(18px,3vw,26px)", gap: 14, maxWidth: 720 }, noValidate: true, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "220px", "--gap": "14px" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
                t("Date of birth", "जन्म तिथि"),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", className: "input", min: "1900-01-01", max: "2100-12-31", value: dob, onChange: (e) => setDob(e.target.value) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field", children: [
                t("Name (optional, in English letters)", "नाम (वैकल्पिक, अंग्रेज़ी अक्षरों में)"),
                /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", className: "input", maxLength: 80, placeholder: t("e.g. Rahul Sharma", "जैसे Rahul Sharma"), value: name, onChange: (e) => setName(e.target.value) })
              ] })
            ] }),
            err && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { role: "alert", style: { margin: 0, color: "var(--danger, #b3261e)" }, children: err }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn", children: t("Calculate", "गणना करें") }) })
          ] })
        ] }) }),
        res && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", "aria-live": "polite", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "22px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Your", "आपके"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("numbers", "अंक") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "200px", "--gap": "10px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Fact, { k: t("Mulank (psychic number)", "मूलांक"), v: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/numerology/mulank-${res.mu}`, children: res.mu }),
              " · ",
              t(NUMBERS[res.mu].planet)
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Fact, { k: t("Bhagyank (destiny number)", "भाग्यांक"), v: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              res.bh,
              " · ",
              t(NUMBERS[res.bh].planet)
            ] }) }),
            res.nm && /* @__PURE__ */ jsxRuntimeExports.jsx(Fact, { k: t("Name number (Chaldean)", "नामांक (कैल्डियन)"), v: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              res.nm.compound,
              " → ",
              res.nm.number,
              " · ",
              t(NUMBERS[res.nm.number].planet)
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Fact, { k: t(`Personal year ${YEAR}`, `व्यक्तिगत वर्ष ${YEAR}`), v: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              res.py,
              " · ",
              t(NUMBERS[res.py].planet)
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "prose", style: { maxWidth: 860 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t(
              `Mulank ${res.mu} (${NUMBERS[res.mu].planet.en}) shows your nature and how you act day to day — “${NUMBERS[res.mu].keyword.en.toLowerCase()}”. Bhagyank ${res.bh} (${NUMBERS[res.bh].planet.en}) shows the direction life pushes you in. ${res.mu === res.bh ? "Both are the same number, so what you want and where life takes you point the same way." : `${NUMBERS[res.mu].planet.en} regards ${NUMBERS[res.bh].planet.en} as ${RELATION_LABEL[relation(res.mu, res.bh)].en.toLowerCase()}, so the pair is ${relation(res.mu, res.bh) === "friend" ? "supportive" : relation(res.mu, res.bh) === "neutral" ? "workable" : "one that needs conscious balance"}.`}`,
              `मूलांक ${res.mu} (${NUMBERS[res.mu].planet.hi}) आपका स्वभाव और रोज़ का व्यवहार दिखाता है — “${NUMBERS[res.mu].keyword.hi}”। भाग्यांक ${res.bh} (${NUMBERS[res.bh].planet.hi}) बताता है कि जीवन आपको किस दिशा में ले जाता है। ${res.mu === res.bh ? "दोनों अंक एक ही हैं, इसलिए आपकी चाह और जीवन की दिशा एक ओर हैं।" : `${NUMBERS[res.mu].planet.hi} के लिए ${NUMBERS[res.bh].planet.hi} ${RELATION_LABEL[relation(res.mu, res.bh)].hi} है, इसलिए यह जोड़ी ${relation(res.mu, res.bh) === "friend" ? "सहयोगी" : relation(res.mu, res.bh) === "neutral" ? "ठीक-ठाक" : "सचेत संतुलन माँगने वाली"} है।`}`
            ) }),
            res.nm && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t(
              `The name “${res.name}” adds up to ${res.nm.compound}, which reduces to ${res.nm.number} (${NUMBERS[res.nm.number].planet.en}). Against your Mulank it is ${relText(res.mu, res.nm.number).toLowerCase()}, and against your Bhagyank ${relText(res.bh, res.nm.number).toLowerCase()}. Indian numerologists prefer a name number that is friendly to both.`,
              `नाम “${res.name}” का योग ${res.nm.compound} है, जो घटकर ${res.nm.number} (${NUMBERS[res.nm.number].planet.hi}) बनता है। आपके मूलांक के लिए यह ${relText(res.mu, res.nm.number)} और भाग्यांक के लिए ${relText(res.bh, res.nm.number)} है। भारतीय अंक ज्योतिष में ऐसा नामांक अच्छा माना जाता है जो दोनों का मित्र हो।`
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t(
              `${YEAR} is personal year ${res.py} for you, a ${NUMBERS[res.py].planet.en} year. Your personal year changes on each birthday’s calendar year and runs in a nine-year cycle — 1 for beginnings, 5 for change and travel, 9 for completion.`,
              `${YEAR} आपके लिए व्यक्तिगत वर्ष ${res.py} है — ${NUMBERS[res.py].planet.hi} का वर्ष। व्यक्तिगत वर्ष हर कैलेंडर वर्ष में बदलता है और नौ साल के चक्र में चलता है — 1 शुरुआत का, 5 बदलाव और यात्रा का, 9 पूर्णता का।`
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "280px", "--gap": "24px", alignItems: "start" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "10px" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "serif", style: { fontSize: 22, margin: 0, fontWeight: 500 }, children: t("Your Lo Shu grid", "आपका लो शू ग्रिड") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoShuGrid, { count: res.grid.count }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", style: { fontSize: 13, margin: 0 }, children: t(`Digits used: ${res.grid.digits.join(", ")}`, `इस्तेमाल अंक: ${res.grid.digits.join(", ")}`) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "10px" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "serif", style: { fontSize: 22, margin: 0, fontWeight: 500 }, children: t("Complete planes", "पूर्ण तल (प्लेन)") }),
              PLANES.filter((p) => p.nums.every((d) => res.grid.count[d])).length ? /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { style: { margin: 0, paddingLeft: 18 }, children: PLANES.filter((p) => p.nums.every((d) => res.grid.count[d])).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: t(p.name) }),
                " (",
                p.nums.join("-"),
                ") — ",
                t(p.mean)
              ] }, p.nums.join(""))) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", style: { margin: 0 }, children: t("No complete plane — common, and not a bad sign by itself.", "कोई पूर्ण तल नहीं — यह आम है और अपने आप में बुरा संकेत नहीं।") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "serif", style: { fontSize: 22, margin: "8px 0 0", fontWeight: 500 }, children: t("Missing numbers", "छूटे हुए अंक") }),
              res.grid.missing.length ? /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { style: { margin: 0, paddingLeft: 18 }, children: res.grid.missing.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: d }),
                " (",
                t(NUMBERS[d].planet),
                ") — ",
                t(MISSING_MEANING[d])
              ] }, d)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", style: { margin: 0 }, children: t("None — every number is present.", "कोई नहीं — सभी अंक मौजूद हैं।") })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "12px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/numerology/mulank-${res.mu}`, className: "btn btn-sm", children: t(`Read about Mulank ${res.mu}`, `मूलांक ${res.mu} के बारे में पढ़ें`) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book", className: "btn-ghost btn-sm", children: t("Ask for a name correction", "नाम सुधार के लिए परामर्श") })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack prose", style: { "--gap": "14px", maxWidth: 900 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("How the numbers are", "अंकों की"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("worked out", "गणना") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: t("Mulank", "मूलांक") }),
            " — ",
            t("add the digits of the day of birth until one digit is left. Someone born on the 28th has Mulank 2 + 8 = 10 → 1.", "जन्म की तारीख के अंकों को तब तक जोड़ें जब तक एक अंक न बचे। 28 तारीख को जन्मे व्यक्ति का मूलांक 2 + 8 = 10 → 1।")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: t("Bhagyank", "भाग्यांक") }),
            " — ",
            t("add every digit of the full date of birth. For 14-08-1990: 1+4+0+8+1+9+9+0 = 32 → 5.", "पूरी जन्म तिथि के सभी अंक जोड़ें। 14-08-1990 के लिए: 1+4+0+8+1+9+9+0 = 32 → 5।")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: t("Name number", "नामांक") }),
            " — ",
            t("each English letter gets a value from the Chaldean table below (no letter has 9, which is treated as sacred). Add the values of the whole name and reduce. Use the name you actually sign and are called by.", "हर अंग्रेज़ी अक्षर को नीचे दी कैल्डियन तालिका से अंक मिलता है (किसी अक्षर का मान 9 नहीं, क्योंकि 9 को पवित्र माना जाता है)। पूरे नाम का योग निकालकर एक अंक तक घटाएँ। वही नाम लें जिससे आप हस्ताक्षर करते हैं और पुकारे जाते हैं।")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: t("Lo Shu grid", "लो शू ग्रिड") }),
            " — ",
            t("place each non-zero digit of the date of birth in the 3×3 magic square (4-9-2 / 3-5-7 / 8-1-6), then add the Bhagyank, and the Mulank when the birth date is 10 or more. Full rows, columns and diagonals are “planes”; empty boxes are the missing numbers.", "जन्म तिथि के हर गैर-शून्य अंक को 3×3 जादुई वर्ग (4-9-2 / 3-5-7 / 8-1-6) में रखें, फिर भाग्यांक जोड़ें, और तारीख 10 या उससे अधिक हो तो मूलांक भी। पूरी पंक्ति, स्तंभ या विकर्ण “तल” कहलाते हैं; खाली खाने छूटे हुए अंक हैं।")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: t("Friendly numbers", "मित्र अंक") }),
            " — ",
            t("each number is ruled by a planet (1 Sun, 2 Moon, 3 Jupiter, 4 Rahu, 5 Mercury, 6 Venus, 7 Ketu, 8 Saturn, 9 Mars). Friendship follows the classical planetary friendships of Jyotish, with Rahu read like Saturn and Ketu like Mars.", "हर अंक का एक ग्रह है (1 सूर्य, 2 चंद्र, 3 गुरु, 4 राहु, 5 बुध, 6 शुक्र, 7 केतु, 8 शनि, 9 मंगल)। मित्रता ज्योतिष की नैसर्गिक ग्रह मैत्री से ली गई है — राहु को शनि जैसा और केतु को मंगल जैसा माना गया है।")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { borderCollapse: "collapse", fontSize: 15 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("caption", { className: "muted", style: { textAlign: "left", fontSize: 13, paddingBottom: 6 }, children: t("Chaldean letter values", "कैल्डियन अक्षर मान") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: [1, 2, 3, 4, 5, 6, 7, 8].map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...cell, fontWeight: 600, color: "var(--gold-2)" }, children: v }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...cell, letterSpacing: ".12em" }, children: Object.keys(CHALDEAN).filter((c) => CHALDEAN[c] === v).join(" ") })
            ] }, v)) })
          ] }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "18px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Mulank 1 to 9", "मूलांक 1 से 9"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("at a glance", "एक नज़र में") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: "clamp(13px,3.6vw,15px)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Mulank", "मूलांक") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Born on", "जन्म तारीख") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Planet", "ग्रह") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: cell, children: t("Friendly numbers", "मित्र अंक") })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { ...cell, whiteSpace: "nowrap" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/numerology/mulank-${n}`, children: t(`Mulank ${n}`, `मूलांक ${n}`) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", style: cell, children: MULANK_DATES(n).join(", ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: t(NUMBERS[n].planet) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", style: cell, children: groupsFor(n).friend.join(", ") })
            ] }, n)) })
          ] }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L("Numerology — questions", "अंक ज्योतिष — प्रश्न-उत्तर"), items: [
          [L("What is the difference between Mulank and Bhagyank?", "मूलांक और भाग्यांक में क्या अंतर है?"), L("Mulank comes from the day of birth alone and describes your temperament. Bhagyank comes from the whole date and describes the course of life and the results you get. Most numerologists read both together.", "मूलांक केवल जन्म की तारीख से निकलता है और स्वभाव बताता है। भाग्यांक पूरी जन्म तिथि से निकलता है और जीवन की दिशा व मिलने वाले फल बताता है। ज़्यादातर अंक ज्योतिषी दोनों को साथ पढ़ते हैं।")],
          [L("Should I change the spelling of my name?", "क्या मुझे अपने नाम की स्पेलिंग बदलनी चाहिए?"), L("A name number that is unfriendly to your Mulank or Bhagyank is often corrected by adding or changing a letter. It is best done after looking at the birth chart as well, because the planets there decide how much a number can help. Change it only in the name you will actually use and sign.", "जो नामांक मूलांक या भाग्यांक का शत्रु हो, उसे अक्सर एक अक्षर जोड़कर या बदलकर ठीक किया जाता है। यह जन्म कुंडली देखकर करना सबसे अच्छा है, क्योंकि वहाँ के ग्रह तय करते हैं कि कोई अंक कितनी मदद कर सकता है। बदलाव उसी नाम में करें जिसे आप सच में इस्तेमाल करेंगे और जिससे हस्ताक्षर करेंगे।")],
          [L("Which is used in India — Chaldean or Pythagorean?", "भारत में कौन-सी पद्धति चलती है — कैल्डियन या पाइथागोरियन?"), L("Most Indian numerologists use the Chaldean system for names because it is based on the sound of letters and links naturally to the nine planets. This calculator uses Chaldean values.", "भारत में ज़्यादातर अंक ज्योतिषी नाम के लिए कैल्डियन पद्धति का उपयोग करते हैं, क्योंकि यह अक्षरों की ध्वनि पर आधारित है और नौ ग्रहों से स्वाभाविक रूप से जुड़ती है। यह कैलकुलेटर कैल्डियन मान इस्तेमाल करता है।")],
          [L("Is numerology enough without a kundli?", "क्या कुंडली के बिना अंक ज्योतिष काफ़ी है?"), L("Numerology gives a quick, useful picture from the date alone, but it cannot show house positions, dashas or transits. For decisions such as marriage, career changes or gemstones, read it together with the birth chart.", "अंक ज्योतिष केवल तारीख से जल्दी और उपयोगी झलक देता है, पर भाव, दशा या गोचर नहीं दिखा सकता। विवाह, करियर बदलाव या रत्न जैसे निर्णयों के लिए इसे जन्म कुंडली के साथ पढ़ें।")]
        ] })
      ]
    }
  );
}
function MulankPage({ n }) {
  const t = useT();
  const N = NUMBERS[n];
  const g = groupsFor(n);
  const dates = MULANK_DATES(n);
  const datesEn = dates.map(ordinal).join(", ").replace(/, ([^,]*)$/, " or $1");
  const datesHi = dates.join(", ").replace(/, ([^,]*)$/, " या $1");
  const prev = n === 1 ? 9 : n - 1;
  const next = n === 9 ? 1 : n + 1;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageShell,
    {
      title: L(`Mulank ${n} — ${N.planet.en} Number: Nature, Career, Lucky Colour & Friendly Numbers`, `मूलांक ${n} — ${N.planet.hi} का अंक: स्वभाव, करियर, शुभ रंग और मित्र अंक`),
      description: L(`Mulank ${n} (born on the ${datesEn}) is ruled by ${N.planet.en}: personality, strengths, career, lucky day, colour and gemstone, friendly and challenging numbers, and simple remedies.`, `मूलांक ${n} (${datesHi} तारीख को जन्म) का स्वामी ${N.planet.hi} है: स्वभाव, खूबियाँ, करियर, शुभ वार, रंग और रत्न, मित्र व शत्रु अंक, और सरल उपाय।`),
      disclaimer: DISCLAIMER.jyotish,
      seed: 250 + n,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "24px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L("Numerology", "अंक ज्योतिष"), to: "/numerology-calculator" }, { label: L(`Mulank ${n}`, `मूलांक ${n}`) }] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1 rise", children: [
            t("Mulank", "मूलांक"),
            " ",
            n,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("em", { children: [
              "— ",
              t(N.keyword)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { maxWidth: 760 }, children: t(
            `Anyone born on the ${datesEn} of any month has Mulank ${n}. Its planet is ${N.planet.en}, which colours temperament, the kind of work that suits, and the numbers, days and colours that support you.`,
            `किसी भी महीने की ${datesHi} तारीख को जन्मे हर व्यक्ति का मूलांक ${n} होता है। इसका ग्रह ${N.planet.hi} है, जो स्वभाव, अनुकूल काम और सहायक अंक, वार व रंग तय करता है।`
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid", style: { "--min": "190px", "--gap": "10px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Fact, { k: t("Birth dates", "जन्म तारीखें"), v: dates.join(", ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Fact, { k: t("Ruling planet", "स्वामी ग्रह"), v: t(N.planet) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Fact, { k: t("Day", "वार"), v: t(N.day) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Fact, { k: t("Colours", "शुभ रंग"), v: t(N.colour) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Fact, { k: t("Gemstone", "रत्न"), v: t(N.gem) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Fact, { k: t("Deity", "देवता"), v: t(N.deity) })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "18px", maxWidth: 920 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t(`Nature of Mulank ${n}`, `मूलांक ${n} का`),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("people", "स्वभाव") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "prose", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t(N.traits) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: t("Strengths:", "खूबियाँ:") }),
              " ",
              t(N.strengths),
              "."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: t("Watch out for:", "सावधानी:") }),
              " ",
              t(N.challenges),
              "."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: t("Careers that suit:", "अनुकूल करियर:") }),
              " ",
              t(N.career),
              "."
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "16px", maxWidth: 920 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Friendly and challenging", "मित्र और शत्रु"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("numbers", "अंक") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", style: { margin: 0 }, children: t(
            `These follow ${N.planet.en}’s natural friendships in Jyotish. A partner, business associate or name number from the friendly group tends to support a Mulank ${n} person; the challenging group needs more give and take.`,
            `ये ज्योतिष में ${N.planet.hi} की नैसर्गिक मैत्री पर आधारित हैं। मित्र समूह का जीवनसाथी, व्यापारिक साझेदार या नामांक मूलांक ${n} वाले व्यक्ति का साथ देता है; शत्रु समूह के साथ ज़्यादा तालमेल चाहिए।`
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: 15 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: ["friend", "neutral", "enemy"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid var(--line)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { ...cell, textAlign: "left", whiteSpace: "nowrap", color: relColour[k] }, children: t(RELATION_LABEL[k]) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cell, children: /* @__PURE__ */ jsxRuntimeExports.jsx(NumLinks, { nums: g[k] }) })
          ] }, k)) }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack prose", style: { "--gap": "14px", maxWidth: 920 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Remedies for", ""),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t(`Mulank ${n}`, `मूलांक ${n}`) }),
            " ",
            t("", "के उपाय")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t(N.remedy) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t(
            `${N.gem.en.split(" —")[0]} is the traditional gemstone of ${N.planet.en}, but a gemstone strengthens a planet for better or worse — wear one only after the birth chart confirms ${N.planet.en} is a helpful planet for you. Wearing the number’s colours and doing the remedies above carries no such risk.`,
            `${N.gem.hi.split(" —")[0]} ${N.planet.hi} का परंपरागत रत्न है, पर रत्न ग्रह को अच्छे या बुरे दोनों तरह से बलवान करता है — इसे तभी पहनें जब कुंडली से पुष्टि हो कि ${N.planet.hi} आपके लिए शुभ ग्रह है। अंक के रंग पहनने और ऊपर दिए उपाय करने में ऐसा कोई जोखिम नहीं है।`
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            t("A related yantra: ", "संबंधित यंत्र: "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/yantra-shop/${N.yantra}`, children: t(N.yantra.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ")) }),
            t(". To see all your numbers together — Bhagyank, name number and Lo Shu grid — use the ", "। अपने सभी अंक एक साथ — भाग्यांक, नामांक और लो शू ग्रिड — देखने के लिए "),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/numerology-calculator", children: t("Numerology Calculator", "अंक ज्योतिष कैलकुलेटर") }),
            t(".", " का उपयोग करें।")
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L(`Mulank ${n} — questions`, `मूलांक ${n} — प्रश्न-उत्तर`), items: [
          [L(`Which dates have Mulank ${n}?`, `किन तारीखों का मूलांक ${n} होता है?`), L(`The ${datesEn} of every month. The month and year do not change the Mulank — they go into the Bhagyank.`, `हर महीने की ${datesHi} तारीख। महीना और वर्ष मूलांक नहीं बदलते — वे भाग्यांक में जुड़ते हैं।`)],
          [L(`Which numbers are lucky for Mulank ${n}?`, `मूलांक ${n} के लिए कौन-से अंक शुभ हैं?`), L(`${[n, ...g.friend].join(", ")} are considered supportive. ${g.enemy.length ? `${g.enemy.join(" and ")} ${g.enemy.length > 1 ? "are" : "is"} considered challenging.` : "No number is treated as an enemy of this one."}`, `${[n, ...g.friend].join(", ")} सहायक माने जाते हैं। ${g.enemy.length ? `${g.enemy.join(" और ")} शत्रु अंक माने जाते हैं।` : "इस अंक का कोई शत्रु अंक नहीं माना जाता।"}`)],
          [L(`What is the lucky colour and day for Mulank ${n}?`, `मूलांक ${n} का शुभ रंग और वार क्या है?`), L(`${N.colour.en}, and ${N.day.en} — the day of ${N.planet.en}. Important work and remedies are often started on this day.`, `${N.colour.hi}, और ${N.day.hi} — ${N.planet.hi} का दिन। महत्वपूर्ण काम और उपाय अक्सर इसी दिन शुरू किए जाते हैं।`)],
          [L(`Can Mulank ${n} marry Mulank ${g.enemy[0] || g.neutral[0]}?`, `क्या मूलांक ${n} का विवाह मूलांक ${g.enemy[0] || g.neutral[0]} से हो सकता है?`), L("Yes. Number compatibility is only a small part of the picture; marriage matching is decided by the two birth charts — guna milan, Manglik status and the 7th house. Use the Guna Milan Calculator for a first check.", "हाँ। अंकों का मेल तस्वीर का छोटा हिस्सा है; विवाह मिलान दोनों कुंडलियों से तय होता है — गुण मिलान, मांगलिक स्थिति और सप्तम भाव। पहली जाँच के लिए गुण मिलान कैलकुलेटर देखें।")]
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-tight", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap row between", style: { "--gap": "14px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: `/numerology/mulank-${prev}`, className: "btn-ghost", children: [
            "← ",
            t(`Mulank ${prev}`, `मूलांक ${prev}`)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/numerology-calculator", className: "btn-ghost", children: t("Numerology Calculator", "अंक ज्योतिष कैलकुलेटर") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: `/numerology/mulank-${next}`, className: "btn-ghost", children: [
            t(`Mulank ${next}`, `मूलांक ${next}`),
            " →"
          ] })
        ] }) })
      ]
    }
  );
}
export {
  NumerologyRoute,
  NumerologyCalculator as default
};
