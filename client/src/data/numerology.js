// Indian (Vedic) numerology: Mulank, Bhagyank, Chaldean name number, Lo Shu grid
// and the content for the nine Mulank pages.
const L = (en, hi) => ({ en, hi });

export const reduce = (n) => {
  let x = Math.abs(Math.trunc(n));
  while (x > 9) x = String(x).split('').reduce((s, d) => s + Number(d), 0);
  return x;
};
const digitSum = (s) => String(s).replace(/\D/g, '').split('').reduce((a, d) => a + Number(d), 0);

export const mulank = (day) => reduce(day);
export const bhagyank = (day, month, year) => reduce(digitSum(`${day}${month}${year}`));
export const personalYear = (day, month, year) => reduce(digitSum(`${day}${month}`) + digitSum(year));

// Chaldean values — the system most Indian numerologists use for names (no letter has 9).
export const CHALDEAN = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8,
};
export const nameNumber = (name) => {
  const letters = String(name).toUpperCase().replace(/[^A-Z]/g, '').split('');
  if (!letters.length) return null;
  const compound = letters.reduce((s, c) => s + CHALDEAN[c], 0);
  return { compound, number: reduce(compound), letters: letters.length };
};

// Lo Shu grid, rows top to bottom
export const LOSHU_LAYOUT = [[4, 9, 2], [3, 5, 7], [8, 1, 6]];
// Digits of the date of birth (zeros dropped) + Bhagyank, + Mulank when the birth date is 10 or more
// (for dates 1–9 the Mulank digit is already in the date).
export const loShu = (day, month, year) => {
  const digits = `${day}${month}${year}`.replace(/\D/g, '').split('').map(Number).filter((d) => d > 0);
  if (day >= 10) digits.push(mulank(day));
  digits.push(bhagyank(day, month, year));
  const count = Array(10).fill(0);
  digits.forEach((d) => { count[d] += 1; });
  return { digits, count, missing: [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((d) => !count[d]) };
};
export const PLANES = [
  { nums: [4, 9, 2], name: L('Mental plane', 'मानसिक तल'), mean: L('thinking, planning and memory', 'सोच, योजना और याददाश्त') },
  { nums: [3, 5, 7], name: L('Emotional plane', 'भावनात्मक तल'), mean: L('feelings, sensitivity and inner balance', 'भावनाएँ, संवेदनशीलता और भीतरी संतुलन') },
  { nums: [8, 1, 6], name: L('Practical plane', 'व्यावहारिक तल'), mean: L('material skill, money and hands-on work', 'भौतिक कौशल, धन और व्यावहारिक काम') },
  { nums: [4, 3, 8], name: L('Thought plane', 'विचार तल'), mean: L('ideas and the ability to plan them out', 'विचार और उन्हें योजना में बदलने की क्षमता') },
  { nums: [9, 5, 1], name: L('Will plane', 'इच्छाशक्ति तल'), mean: L('determination and persistence', 'दृढ़ता और लगन') },
  { nums: [2, 7, 6], name: L('Action plane', 'कर्म तल'), mean: L('turning plans into action', 'योजना को कर्म में बदलना') },
  { nums: [4, 5, 6], name: L('Golden Raj Yog', 'स्वर्ण राजयोग'), mean: L('success, property and recognition', 'सफलता, संपत्ति और पहचान') },
  { nums: [2, 5, 8], name: L('Silver Raj Yog', 'रजत राजयोग'), mean: L('steady growth and social standing', 'स्थिर उन्नति और सामाजिक प्रतिष्ठा') },
];
export const MISSING_MEANING = {
  1: L('self-expression and communication may need conscious effort', 'अपनी बात रखने और संवाद पर सचेत मेहनत चाहिए'),
  2: L('sensitivity and patience with others may need work', 'दूसरों के प्रति संवेदनशीलता और धैर्य पर काम चाहिए'),
  3: L('imagination and memory benefit from practice', 'कल्पनाशक्ति और याददाश्त अभ्यास से बढ़ती है'),
  4: L('order, routine and discipline do not come naturally', 'व्यवस्था, दिनचर्या और अनुशासन सहज नहीं आते'),
  5: L('balance and steadiness need a deliberate centre', 'संतुलन और स्थिरता के लिए जानबूझकर केंद्र बनाना होता है'),
  6: L('home and family responsibilities can feel heavy', 'घर और परिवार की ज़िम्मेदारियाँ भारी लग सकती हैं'),
  7: L('setbacks become the teacher; patience is the lesson', 'असफलताएँ शिक्षक बनती हैं; धैर्य ही सबक है'),
  8: L('money handling and attention to detail need care', 'धन के प्रबंधन और बारीकियों पर ध्यान चाहिए'),
  9: L('drive and long-term ambition need nurturing', 'उत्साह और दीर्घकालिक महत्वाकांक्षा को पोषण चाहिए'),
};

// Planetary friendship (naisargika maitri). Rahu is read like Saturn and Ketu like Mars —
// the classical "Shanivat Rahu, Kujavat Ketu".
const PLANET_OF = { 1: 'sun', 2: 'moon', 3: 'jupiter', 4: 'saturn', 5: 'mercury', 6: 'venus', 7: 'mars', 8: 'saturn', 9: 'mars' };
const FRIENDS = {
  sun: { f: ['moon', 'mars', 'jupiter'], e: ['venus', 'saturn'] },
  moon: { f: ['sun', 'mercury'], e: [] },
  mars: { f: ['sun', 'moon', 'jupiter'], e: ['mercury'] },
  mercury: { f: ['sun', 'venus'], e: ['moon'] },
  jupiter: { f: ['sun', 'moon', 'mars'], e: ['mercury', 'venus'] },
  venus: { f: ['mercury', 'saturn'], e: ['sun', 'moon'] },
  saturn: { f: ['mercury', 'venus'], e: ['sun', 'moon', 'mars'] },
};
// 'friend' | 'neutral' | 'enemy' — how number a regards number b
export const relation = (a, b) => {
  const pa = PLANET_OF[a];
  const pb = PLANET_OF[b];
  if (a === b || pa === pb) return 'friend';
  if (FRIENDS[pa].f.includes(pb)) return 'friend';
  if (FRIENDS[pa].e.includes(pb)) return 'enemy';
  return 'neutral';
};
export const RELATION_LABEL = {
  friend: L('Friendly', 'मित्र'),
  neutral: L('Neutral', 'सम'),
  enemy: L('Challenging', 'शत्रु'),
};
export const groupsFor = (n) => {
  const g = { friend: [], neutral: [], enemy: [] };
  for (let k = 1; k <= 9; k += 1) if (k !== n) g[relation(n, k)].push(k);
  return g;
};

export const MULANK_DATES = (n) => [n, n + 9, n + 18, n + 27].filter((d) => d <= 31);

export const NUMBERS = {
  1: {
    planet: L('Sun', 'सूर्य'), day: L('Sunday', 'रविवार'), colour: L('Gold, orange, saffron', 'सुनहरा, नारंगी, केसरिया'),
    gem: L('Ruby (Manik)', 'माणिक्य'), deity: L('Surya', 'सूर्य देव'), yantra: 'navgrah-yantra',
    keyword: L('The leader', 'नेतृत्वकर्ता'),
    traits: L(
      'Mulank 1 is ruled by the Sun, and people born on the 1st, 10th, 19th or 28th usually carry its stamp: independence, self-belief and a need to be in charge of their own work. They think in terms of goals, dislike being told how to do things, and are often the first in a family or office to try something new. Their warmth is real, but so is their pride — criticism lands hard, and they can confuse firmness with stubbornness. When the Sun is well supported in the birth chart, this number gives authority, government or administrative links and a name that people remember.',
      'मूलांक 1 का स्वामी सूर्य है। 1, 10, 19 या 28 तारीख को जन्मे लोगों में इसकी छाप दिखती है: स्वतंत्रता, आत्मविश्वास और अपने काम पर खुद का नियंत्रण रखने की चाह। ये लक्ष्य के हिसाब से सोचते हैं, किसी का बताया तरीका पसंद नहीं करते, और परिवार या दफ्तर में अक्सर सबसे पहले कुछ नया करते हैं। इनकी गर्मजोशी सच्ची होती है, पर अभिमान भी — आलोचना इन्हें चुभती है, और दृढ़ता कभी-कभी ज़िद बन जाती है। कुंडली में सूर्य अच्छा हो तो यह अंक अधिकार, सरकारी या प्रशासनिक संबंध और नाम दिलाता है।',
    ),
    strengths: L('Initiative, courage, clear vision, loyalty, ability to lead a team', 'पहल, साहस, स्पष्ट दृष्टि, वफ़ादारी, टीम का नेतृत्व'),
    challenges: L('Ego, impatience, difficulty delegating, sensitivity to criticism', 'अहंकार, अधीरता, काम बाँटने में कठिनाई, आलोचना से आहत होना'),
    career: L('Administration, government service, management, politics, own business, medicine', 'प्रशासन, सरकारी सेवा, प्रबंधन, राजनीति, अपना व्यवसाय, चिकित्सा'),
    remedy: L('Offer water to the rising Sun, respect your father and seniors, and recite the Aditya Hridayam or “Om Suryaya Namah” on Sundays.', 'उगते सूर्य को जल चढ़ाएँ, पिता और बड़ों का सम्मान करें, और रविवार को आदित्य हृदय स्तोत्र या “ॐ सूर्याय नमः” का जप करें।'),
  },
  2: {
    planet: L('Moon', 'चंद्र'), day: L('Monday', 'सोमवार'), colour: L('White, silver, cream', 'सफ़ेद, चाँदी, क्रीम'),
    gem: L('Pearl (Moti)', 'मोती'), deity: L('Shiva', 'भगवान शिव'), yantra: 'navgrah-yantra',
    keyword: L('The peacemaker', 'शांतिदूत'),
    traits: L(
      'Mulank 2 belongs to the Moon, and those born on the 2nd, 11th, 20th or 29th tend to be gentle, imaginative and quick to sense the mood of a room. They work best in partnership, remember small kindnesses for years and often have a creative or artistic side that others discover late. Like the Moon, their mood changes — confidence one week, doubt the next — and they can postpone decisions in the hope that things settle on their own. A strong Moon in the chart turns this sensitivity into intuition, diplomacy and a natural talent for caring for people.',
      'मूलांक 2 का स्वामी चंद्रमा है। 2, 11, 20 या 29 तारीख को जन्मे लोग प्रायः कोमल, कल्पनाशील और माहौल को तुरंत भाँपने वाले होते हैं। ये साझेदारी में सबसे अच्छा काम करते हैं, छोटी-सी मदद भी सालों याद रखते हैं, और इनमें अक्सर कलात्मक पक्ष होता है जो दूसरों को बाद में पता चलता है। चंद्रमा की तरह इनका मन भी बदलता है — एक हफ्ते आत्मविश्वास, अगले हफ्ते संदेह — और ये निर्णय टालते हैं कि चीज़ें अपने आप सुलझ जाएँ। कुंडली में चंद्र मज़बूत हो तो यही संवेदनशीलता अंतर्ज्ञान, कूटनीति और सेवा-भाव बन जाती है।',
    ),
    strengths: L('Empathy, diplomacy, imagination, loyalty, good listening', 'सहानुभूति, कूटनीति, कल्पना, वफ़ादारी, ध्यान से सुनना'),
    challenges: L('Mood swings, indecision, over-dependence on others, worry', 'मन का उतार-चढ़ाव, अनिर्णय, दूसरों पर अधिक निर्भरता, चिंता'),
    career: L('Counselling, nursing, hospitality, arts and music, dairy and liquids, public relations', 'परामर्श, नर्सिंग, आतिथ्य, कला और संगीत, दूध व तरल पदार्थों का व्यापार, जनसंपर्क'),
    remedy: L('Offer water or milk on a Shivling on Mondays, respect and care for your mother, and keep a regular sleep routine.', 'सोमवार को शिवलिंग पर जल या दूध चढ़ाएँ, माता का सम्मान और सेवा करें, और नींद का नियमित समय रखें।'),
  },
  3: {
    planet: L('Jupiter', 'गुरु (बृहस्पति)'), day: L('Thursday', 'गुरुवार'), colour: L('Yellow, saffron', 'पीला, केसरिया'),
    gem: L('Yellow sapphire (Pukhraj)', 'पुखराज'), deity: L('Vishnu', 'भगवान विष्णु'), yantra: 'navgrah-yantra',
    keyword: L('The teacher', 'मार्गदर्शक'),
    traits: L(
      'Mulank 3 is ruled by Jupiter, the guru among planets. People born on the 3rd, 12th, 21st or 30th usually value knowledge, principles and respect; they like to advise, and others come to them for it. They are disciplined about what they believe in, generous with time and often drawn to teaching, law, finance or religion. The shadow side is a tendency to preach, to take on too many responsibilities and to expect others to live by their rules. With Jupiter strong in the chart, this number brings wisdom, children’s happiness, wealth through right means and a respected place in society.',
      'मूलांक 3 का स्वामी गुरु है, जो ग्रहों में शिक्षक माना जाता है। 3, 12, 21 या 30 तारीख को जन्मे लोग ज्ञान, सिद्धांत और सम्मान को महत्व देते हैं; इन्हें सलाह देना अच्छा लगता है और लोग इनसे सलाह लेने आते हैं। अपने विश्वासों को लेकर ये अनुशासित होते हैं, समय देने में उदार होते हैं, और अक्सर शिक्षण, कानून, वित्त या धर्म की ओर खिंचते हैं। इसका दूसरा पहलू है उपदेश देने की आदत, बहुत ज़िम्मेदारियाँ ले लेना और दूसरों से अपने नियमों पर चलने की अपेक्षा। कुंडली में गुरु मज़बूत हो तो यह अंक विवेक, संतान सुख, सही तरीके से धन और समाज में सम्मान देता है।',
    ),
    strengths: L('Wisdom, honesty, discipline, generosity, optimism', 'विवेक, ईमानदारी, अनुशासन, उदारता, आशावाद'),
    challenges: L('Preachiness, rigidity, over-commitment, pride in knowledge', 'उपदेश देने की आदत, कठोरता, ज़रूरत से ज़्यादा ज़िम्मेदारी, ज्ञान का अभिमान'),
    career: L('Teaching, law, banking and finance, consulting, religious and spiritual work, publishing', 'शिक्षण, कानून, बैंकिंग और वित्त, परामर्श, धार्मिक-आध्यात्मिक कार्य, प्रकाशन'),
    remedy: L('Respect teachers and elders, donate yellow lentils, turmeric or bananas on Thursdays, and apply a little saffron or turmeric tilak.', 'गुरुजनों और बड़ों का सम्मान करें, गुरुवार को चने की दाल, हल्दी या केले दान करें, और केसर या हल्दी का तिलक लगाएँ।'),
  },
  4: {
    planet: L('Rahu', 'राहु'), day: L('Saturday', 'शनिवार'), colour: L('Grey, electric blue, khaki', 'स्लेटी, गहरा नीला, खाकी'),
    gem: L('Hessonite (Gomed)', 'गोमेद'), deity: L('Durga', 'माँ दुर्गा'), yantra: 'navgrah-yantra',
    keyword: L('The reformer', 'परिवर्तनकारी'),
    traits: L(
      'Mulank 4 is ruled by Rahu, and those born on the 4th, 13th, 22nd or 31st often see the world differently from the people around them. They question rules, like technology and unusual methods, and work extremely hard once something captures them. Life for a 4 tends to move in sudden turns — unexpected gains, unexpected obstacles — and they may feel misunderstood or that success comes late. The lesson of this number is steadiness: when they avoid shortcuts and keep their finances orderly, the same unconventional mind brings breakthroughs in research, technology, foreign work and large organisations.',
      'मूलांक 4 का स्वामी राहु है। 4, 13, 22 या 31 तारीख को जन्मे लोग अक्सर दुनिया को आसपास के लोगों से अलग नज़र से देखते हैं। ये नियमों पर सवाल उठाते हैं, तकनीक और अलग तरीकों को पसंद करते हैं, और कोई काम मन में बैठ जाए तो बहुत मेहनत करते हैं। इनका जीवन अचानक मोड़ों से चलता है — अचानक लाभ, अचानक रुकावटें — और इन्हें लग सकता है कि लोग इन्हें समझते नहीं या सफलता देर से मिलती है। इस अंक का सबक स्थिरता है: शॉर्टकट से बचें और पैसे का हिसाब साफ़ रखें, तो यही अलग सोच शोध, तकनीक, विदेश और बड़े संगठनों में बड़ी सफलता देती है।',
    ),
    strengths: L('Original thinking, hard work, technical skill, courage to change systems', 'मौलिक सोच, कड़ी मेहनत, तकनीकी कौशल, व्यवस्था बदलने का साहस'),
    challenges: L('Sudden ups and downs, rebelliousness, confusion, temptation of shortcuts', 'अचानक उतार-चढ़ाव, विद्रोही स्वभाव, भ्रम, शॉर्टकट का लालच'),
    career: L('IT and electronics, research, engineering, foreign trade, media, politics', 'आईटी और इलेक्ट्रॉनिक्स, शोध, इंजीनियरिंग, विदेश व्यापार, मीडिया, राजनीति'),
    remedy: L('Keep your word and your accounts clean, feed birds, avoid intoxicants, and worship Durga — especially during Navratri.', 'अपनी बात और हिसाब दोनों साफ़ रखें, पक्षियों को दाना डालें, नशे से दूर रहें, और माँ दुर्गा की उपासना करें — विशेषकर नवरात्रि में।'),
  },
  5: {
    planet: L('Mercury', 'बुध'), day: L('Wednesday', 'बुधवार'), colour: L('Green, light green', 'हरा, हल्का हरा'),
    gem: L('Emerald (Panna)', 'पन्ना'), deity: L('Ganesha', 'भगवान गणेश'), yantra: 'saraswati-yantra',
    keyword: L('The communicator', 'संवादक'),
    traits: L(
      'Mulank 5 belongs to Mercury, the planet of speech, trade and intelligence. People born on the 5th, 14th or 23rd are usually quick-witted, curious and good with numbers or words; they pick up new skills fast and are at home in business, sales and anything that needs a sharp mind and a pleasant tongue. They love change and travel and can get restless with routine. The weak points are scattered energy, nervousness and a habit of starting many things at once. A well-placed Mercury makes this one of the most adaptable numbers, with success in commerce, writing, accounts and communication.',
      'मूलांक 5 का स्वामी बुध है, जो वाणी, व्यापार और बुद्धि का ग्रह है। 5, 14 या 23 तारीख को जन्मे लोग प्रायः हाज़िरजवाब, जिज्ञासु और अंकों या शब्दों में कुशल होते हैं; ये नए हुनर जल्दी सीखते हैं और व्यापार, बिक्री और तेज़ दिमाग व मीठी वाणी वाले कामों में सहज रहते हैं। इन्हें बदलाव और यात्रा पसंद है और एक जैसी दिनचर्या से ये ऊब जाते हैं। कमज़ोरियाँ हैं बिखरी ऊर्जा, घबराहट और एक साथ कई काम शुरू करने की आदत। बुध अच्छा हो तो यह सबसे लचीला अंक है — व्यापार, लेखन, लेखा और संचार में सफलता देता है।',
    ),
    strengths: L('Intelligence, wit, business sense, adaptability, communication', 'बुद्धि, हाज़िरजवाबी, व्यापारिक समझ, लचीलापन, संवाद कौशल'),
    challenges: L('Restlessness, nervous energy, impatience, unfinished projects', 'बेचैनी, घबराहट, अधीरता, अधूरे काम'),
    career: L('Business and trade, accounts, sales and marketing, journalism and writing, travel, IT', 'व्यापार, लेखा, बिक्री और मार्केटिंग, पत्रकारिता और लेखन, यात्रा, आईटी'),
    remedy: L('Offer durva grass to Ganesha on Wednesdays, feed green fodder to a cow, and keep your word in business dealings.', 'बुधवार को गणेश जी को दूर्वा चढ़ाएँ, गाय को हरा चारा खिलाएँ, और व्यापार में अपनी बात पर कायम रहें।'),
  },
  6: {
    planet: L('Venus', 'शुक्र'), day: L('Friday', 'शुक्रवार'), colour: L('White, pink, light blue', 'सफ़ेद, गुलाबी, हल्का नीला'),
    gem: L('Diamond or white sapphire', 'हीरा या सफ़ेद पुखराज'), deity: L('Lakshmi', 'माँ लक्ष्मी'), yantra: 'mahalaxmi-yantra',
    keyword: L('The nurturer', 'पालनकर्ता'),
    traits: L(
      'Mulank 6 is ruled by Venus. People born on the 6th, 15th or 24th are drawn to beauty, comfort and harmony — a well-kept home, good food, music, design and close relationships matter a great deal to them. They are responsible towards family, generous with friends and often become the person everyone turns to in a crisis. Their challenge is balance: love of comfort can turn into indulgence or overspending, and the wish to keep everyone happy can make them avoid hard conversations. With Venus strong, this number gives charm, artistic talent, a happy married life and steady prosperity.',
      'मूलांक 6 का स्वामी शुक्र है। 6, 15 या 24 तारीख को जन्मे लोग सुंदरता, आराम और सामंजस्य की ओर खिंचते हैं — सजा हुआ घर, अच्छा भोजन, संगीत, डिज़ाइन और निकट संबंध इनके लिए बहुत मायने रखते हैं। ये परिवार के प्रति ज़िम्मेदार, दोस्तों के प्रति उदार होते हैं, और संकट में अक्सर सब इन्हीं की ओर देखते हैं। चुनौती संतुलन की है: आराम का शौक विलासिता या फ़िज़ूलखर्ची बन सकता है, और सबको खुश रखने की चाह कठिन बातचीत टालने पर मजबूर करती है। शुक्र मज़बूत हो तो यह अंक आकर्षण, कला, सुखी वैवाहिक जीवन और स्थिर समृद्धि देता है।',
    ),
    strengths: L('Charm, artistic sense, responsibility, loyalty in love, hospitality', 'आकर्षण, कलात्मक समझ, ज़िम्मेदारी, प्रेम में वफ़ादारी, आतिथ्य'),
    challenges: L('Indulgence, overspending, avoiding conflict, possessiveness', 'विलासिता, फ़िज़ूलखर्ची, टकराव से बचना, अधिकार-भाव'),
    career: L('Fashion, design and interiors, arts, film and music, hospitality, beauty, luxury trade', 'फ़ैशन, डिज़ाइन और इंटीरियर, कला, फ़िल्म और संगीत, आतिथ्य, सौंदर्य, विलासिता का व्यापार'),
    remedy: L('Worship Lakshmi on Fridays, keep the home clean and fragrant, respect women in the family, and donate white sweets or rice.', 'शुक्रवार को लक्ष्मी पूजा करें, घर साफ़ और सुगंधित रखें, परिवार की स्त्रियों का सम्मान करें, और सफ़ेद मिठाई या चावल दान करें।'),
  },
  7: {
    planet: L('Ketu', 'केतु'), day: L('Tuesday', 'मंगलवार'), colour: L('Smoky grey, multicolour, light yellow', 'धुएँ जैसा स्लेटी, बहुरंगी, हल्का पीला'),
    gem: L('Cat’s eye (Lehsunia)', 'लहसुनिया'), deity: L('Ganesha', 'भगवान गणेश'), yantra: 'navgrah-yantra',
    keyword: L('The seeker', 'साधक'),
    traits: L(
      'Mulank 7 is ruled by Ketu, the planet of detachment and inner knowledge. Those born on the 7th, 16th or 25th are often thoughtful, private and intuitive; they want to understand why things happen, not just what happened, and may be drawn to spirituality, research, healing or the occult. They need time alone and can seem distant even to people close to them. Material life sometimes feels unsettled — plans change at the last minute — which teaches them patience and faith. When Ketu is supportive in the chart, this number gives deep insight, technical or research brilliance and spiritual growth.',
      'मूलांक 7 का स्वामी केतु है, जो वैराग्य और आंतरिक ज्ञान का ग्रह है। 7, 16 या 25 तारीख को जन्मे लोग प्रायः विचारशील, एकांतप्रिय और अंतर्ज्ञानी होते हैं; ये जानना चाहते हैं कि चीज़ें क्यों होती हैं, सिर्फ़ क्या हुआ यह नहीं, और अध्यात्म, शोध, उपचार या गूढ़ विद्याओं की ओर खिंच सकते हैं। इन्हें अकेले समय चाहिए और करीबी लोगों को भी ये कभी-कभी दूर लगते हैं। भौतिक जीवन कभी-कभी अस्थिर लगता है — योजनाएँ आख़िरी समय पर बदल जाती हैं — जो इन्हें धैर्य और श्रद्धा सिखाता है। कुंडली में केतु अनुकूल हो तो यह अंक गहरी समझ, तकनीकी या शोध में प्रतिभा और आध्यात्मिक उन्नति देता है।',
    ),
    strengths: L('Intuition, depth, research ability, independence, spiritual insight', 'अंतर्ज्ञान, गहराई, शोध क्षमता, स्वतंत्रता, आध्यात्मिक समझ'),
    challenges: L('Isolation, doubt, sudden changes of plan, difficulty expressing feelings', 'अकेलापन, संदेह, योजनाओं में अचानक बदलाव, भावनाएँ व्यक्त करने में कठिनाई'),
    career: L('Research and science, healing and alternative medicine, astrology, spirituality, software, investigation', 'शोध और विज्ञान, उपचार और वैकल्पिक चिकित्सा, ज्योतिष, अध्यात्म, सॉफ़्टवेयर, जाँच-पड़ताल'),
    remedy: L('Worship Ganesha, feed stray dogs, meditate daily, and donate a multicoloured blanket to someone in need.', 'गणेश जी की पूजा करें, आवारा कुत्तों को भोजन दें, रोज़ ध्यान करें, और किसी ज़रूरतमंद को बहुरंगी कंबल दान करें।'),
  },
  8: {
    planet: L('Saturn', 'शनि'), day: L('Saturday', 'शनिवार'), colour: L('Dark blue, black, navy', 'गहरा नीला, काला, नेवी'),
    gem: L('Blue sapphire (Neelam) — only after a chart check', 'नीलम — केवल कुंडली जाँच के बाद'), deity: L('Hanuman and Shani Dev', 'हनुमान जी और शनि देव'), yantra: 'shani-yantra',
    keyword: L('The builder', 'निर्माता'),
    traits: L(
      'Mulank 8 is ruled by Saturn. People born on the 8th, 17th or 26th usually mature early, carry responsibility seriously and build slowly but solidly. They are patient, practical and fair, and their success — often in business, law, property or large organisations — tends to come after delays that would discourage others. Saturn’s discipline can also show as pessimism, loneliness or a feeling that life tests them more than others. The key for an 8 is honest effort without shortcuts; Saturn rewards exactly that, and many 8s reach real authority and wealth in the second half of life.',
      'मूलांक 8 का स्वामी शनि है। 8, 17 या 26 तारीख को जन्मे लोग प्रायः जल्दी परिपक्व होते हैं, ज़िम्मेदारी गंभीरता से निभाते हैं और धीरे पर मज़बूती से निर्माण करते हैं। ये धैर्यवान, व्यावहारिक और न्यायप्रिय होते हैं, और इनकी सफलता — अक्सर व्यापार, कानून, संपत्ति या बड़े संगठनों में — ऐसी देरी के बाद आती है जिससे दूसरे हार मान लें। शनि का अनुशासन निराशा, अकेलेपन या इस भावना के रूप में भी दिख सकता है कि जीवन इनकी परीक्षा ज़्यादा लेता है। मूलांक 8 की कुंजी है बिना शॉर्टकट की ईमानदार मेहनत; शनि ठीक इसी का फल देते हैं, और कई मूलांक 8 वाले जीवन के उत्तरार्ध में सच्चा अधिकार और धन पाते हैं।',
    ),
    strengths: L('Patience, discipline, endurance, sense of justice, long-term planning', 'धैर्य, अनुशासन, सहनशीलता, न्याय-भावना, दीर्घकालिक योजना'),
    challenges: L('Delays, pessimism, overwork, reserved or lonely nature', 'देरी, निराशावाद, अत्यधिक काम, संकोची या अकेला स्वभाव'),
    career: L('Law and judiciary, property and construction, mining and oil, manufacturing, labour-intensive industry, administration', 'कानून और न्यायपालिका, संपत्ति और निर्माण, खनन और तेल, उत्पादन, श्रम-आधारित उद्योग, प्रशासन'),
    remedy: L('Recite the Hanuman Chalisa on Tuesdays and Saturdays, donate mustard oil or black sesame on Saturdays, and help workers and elderly people.', 'मंगलवार और शनिवार को हनुमान चालीसा पढ़ें, शनिवार को सरसों का तेल या काले तिल दान करें, और मज़दूरों व बुज़ुर्गों की मदद करें।'),
  },
  9: {
    planet: L('Mars', 'मंगल'), day: L('Tuesday', 'मंगलवार'), colour: L('Red, coral, maroon', 'लाल, मूंगिया, मैरून'),
    gem: L('Red coral (Moonga)', 'मूंगा'), deity: L('Hanuman', 'हनुमान जी'), yantra: 'mangal-yantra',
    keyword: L('The warrior', 'योद्धा'),
    traits: L(
      'Mulank 9 is ruled by Mars. Those born on the 9th, 18th or 27th are energetic, brave and direct; they protect the people they love, fight for causes and do not give up easily. They like action more than talk, and often do well in uniformed services, sports, surgery, engineering or property. The same fire can show as anger, impatience and quarrels, and accidents or injuries come more easily when they rush. When the energy is directed — through exercise, a mission or service — 9 becomes one of the most successful numbers, with leadership, land and courage that others rely on.',
      'मूलांक 9 का स्वामी मंगल है। 9, 18 या 27 तारीख को जन्मे लोग ऊर्जावान, साहसी और स्पष्टवादी होते हैं; ये अपनों की रक्षा करते हैं, किसी उद्देश्य के लिए लड़ते हैं और आसानी से हार नहीं मानते। इन्हें बातों से ज़्यादा काम पसंद है, और ये अक्सर वर्दी वाली सेवाओं, खेल, सर्जरी, इंजीनियरिंग या ज़मीन-जायदाद में अच्छा करते हैं। यही आग गुस्से, अधीरता और झगड़ों के रूप में भी दिख सकती है, और जल्दबाज़ी में दुर्घटना या चोट की संभावना बढ़ती है। ऊर्जा को सही दिशा मिले — व्यायाम, किसी लक्ष्य या सेवा से — तो 9 सबसे सफल अंकों में से है, जो नेतृत्व, भूमि और ऐसा साहस देता है जिस पर दूसरे भरोसा करें।',
    ),
    strengths: L('Courage, energy, protectiveness, determination, leadership in action', 'साहस, ऊर्जा, रक्षा-भाव, दृढ़ता, कर्म में नेतृत्व'),
    challenges: L('Anger, impatience, quarrels, risk-taking and accidents', 'क्रोध, अधीरता, झगड़े, जोखिम और दुर्घटनाएँ'),
    career: L('Army and police, sports, surgery, engineering, real estate, fire and safety, manufacturing', 'सेना और पुलिस, खेल, सर्जरी, इंजीनियरिंग, रियल एस्टेट, अग्नि और सुरक्षा, उत्पादन'),
    remedy: L('Recite the Hanuman Chalisa on Tuesdays, donate red lentils (masoor), exercise regularly and keep your temper in check.', 'मंगलवार को हनुमान चालीसा पढ़ें, लाल मसूर दान करें, नियमित व्यायाम करें और क्रोध पर नियंत्रण रखें।'),
  },
};
