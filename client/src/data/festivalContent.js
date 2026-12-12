// Written content for the festival pages (English + Hindi).
const L = (en, hi) => ({ en, hi });

export const NAVDURGA = [
  L('Shailaputri', 'शैलपुत्री'), L('Brahmacharini', 'ब्रह्मचारिणी'), L('Chandraghanta', 'चंद्रघंटा'), L('Kushmanda', 'कूष्मांडा'), L('Skandamata', 'स्कंदमाता'),
  L('Katyayani', 'कात्यायनी'), L('Kalaratri', 'कालरात्रि'), L('Mahagauri', 'महागौरी'), L('Siddhidatri', 'सिद्धिदात्री'),
];

// slug → page config. `id` is the festival in FESTIVALS; `related` are shown as a table of dates.
export const FESTIVAL_PAGES = [
  {
    id: 'diwali', slug: 'diwali-2027', seed: 270,
    title: L('Diwali 2027 Date & Lakshmi Puja Muhurat', 'दिवाली 2027 तारीख और लक्ष्मी पूजा मुहूर्त'),
    related: ['dhanteras', 'narak-chaturdashi', 'diwali', 'govardhan-puja', 'bhai-dooj'],
    about: [
      L('Diwali, the festival of lamps, is celebrated on the Amavasya of Kartika (Ashwin in the amanta calendar). It marks Lord Rama’s return to Ayodhya after fourteen years and, above all in North India, the worship of Goddess Lakshmi and Lord Ganesha for wealth, wisdom and a clean start to the new business year. Traders open new account books (bahi-khata) and homes are cleaned, decorated with rangoli and lit with diyas.', 'दीपावली, दीपों का पर्व, कार्तिक (अमांत पंचांग में आश्विन) की अमावस्या को मनाई जाती है। यह चौदह वर्ष बाद भगवान राम के अयोध्या लौटने की स्मृति है, और विशेषकर उत्तर भारत में धन, बुद्धि और नए व्यापारिक वर्ष की शुभ शुरुआत के लिए माँ लक्ष्मी और भगवान गणेश की पूजा का दिन है। व्यापारी नए बही-खाते शुरू करते हैं और घरों की सफ़ाई कर रंगोली व दीयों से सजाया जाता है।'),
      L('The Lakshmi Puja is done in Pradosh kaal — the roughly two and a half hours after sunset — while the Amavasya tithi is running. Within Pradosh, the fixed (sthir) Vrishabha lagna is considered the best window, because a fixed sign is believed to make Lakshmi stay in the home. Diwali is the middle day of the five-day Deepotsav that begins with Dhanteras and ends with Bhai Dooj.', 'लक्ष्मी पूजा प्रदोष काल — सूर्यास्त के बाद लगभग ढाई घंटे — में अमावस्या तिथि रहते की जाती है। प्रदोष में स्थिर वृषभ लग्न सबसे श्रेष्ठ माना जाता है, क्योंकि स्थिर लग्न में पूजा से लक्ष्मी के घर में स्थिर रहने की मान्यता है। दीपावली पाँच दिन के दीपोत्सव का बीच का दिन है, जो धनतेरस से शुरू होकर भाई दूज पर समाप्त होता है।'),
    ],
    rituals: [
      L('Clean the house and place a rangoli and a lamp at the main door in the evening.', 'घर की सफ़ाई करें और शाम को मुख्य द्वार पर रंगोली और दीपक रखें।'),
      L('Set up Lakshmi and Ganesha (Ganesha on Lakshmi’s left) on a red cloth on a raised seat facing east or north, with a kalash, coins and account books.', 'ऊँचे आसन पर लाल कपड़ा बिछाकर पूर्व या उत्तर मुख लक्ष्मी-गणेश (लक्ष्मी के बाईं ओर गणेश) स्थापित करें, साथ में कलश, सिक्के और बही-खाते रखें।'),
      L('Worship Ganesha first, then Lakshmi, Kuber and Saraswati, offering kheel-batashe, sweets, lotus or red flowers and a ghee lamp.', 'पहले गणेश, फिर लक्ष्मी, कुबेर और सरस्वती की पूजा करें — खील-बताशे, मिठाई, कमल या लाल फूल और घी का दीपक अर्पित करें।'),
      L('Recite the Shri Suktam or Lakshmi aarti and keep a lamp burning through the night.', 'श्री सूक्त या लक्ष्मी आरती का पाठ करें और रात भर एक दीपक जलता रखें।'),
      L('Light diyas across the house, terrace and courtyard after the puja.', 'पूजा के बाद पूरे घर, छत और आँगन में दीये जलाएँ।'),
    ],
  },
  {
    id: 'dhanteras', slug: 'dhanteras-2027', seed: 271,
    title: L('Dhanteras 2027 Date & Puja Muhurat', 'धनतेरस 2027 तारीख और पूजा मुहूर्त'),
    related: ['dhanteras', 'narak-chaturdashi', 'diwali', 'govardhan-puja', 'bhai-dooj'],
    about: [
      L('Dhanteras, or Dhanatrayodashi, opens the five days of Diwali. It falls on the Krishna Trayodashi of Kartika (Ashwin in the amanta calendar) and honours Lord Dhanvantari, the physician of the gods who rose from the churning of the ocean with a pot of amrit, as well as Kuber and Lakshmi. Buying gold, silver or a new utensil on this day is believed to bring lasting prosperity.', 'धनतेरस या धनत्रयोदशी दीपावली के पाँच दिनों की शुरुआत है। यह कार्तिक (अमांत में आश्विन) कृष्ण त्रयोदशी को आती है और समुद्र मंथन से अमृत कलश लेकर प्रकट हुए देव-वैद्य भगवान धन्वंतरि के साथ कुबेर और लक्ष्मी की पूजा का दिन है। इस दिन सोना, चाँदी या नया बर्तन खरीदना स्थायी समृद्धि देने वाला माना जाता है।'),
      L('The main worship is done in Pradosh kaal while Trayodashi is running. In the evening a four-wicked lamp is lit facing south at the door for Yama — the Yama Deepdaan — to protect the family from untimely death.', 'मुख्य पूजा त्रयोदशी रहते प्रदोष काल में होती है। शाम को घर के द्वार पर दक्षिण दिशा की ओर यमराज के लिए चौमुखा दीपक जलाया जाता है — यम दीपदान — जिससे परिवार की अकाल मृत्यु से रक्षा मानी जाती है।'),
    ],
    rituals: [
      L('Buy gold, silver, a brass or steel utensil, or a broom — and bring it home before the puja.', 'सोना, चाँदी, पीतल या स्टील का बर्तन, या झाड़ू खरीदें — और पूजा से पहले घर लाएँ।'),
      L('Worship Dhanvantari for health, and Kuber and Lakshmi for wealth, in the Pradosh window.', 'प्रदोष काल में स्वास्थ्य के लिए धन्वंतरि, और धन के लिए कुबेर व लक्ष्मी की पूजा करें।'),
      L('Light the Yama deepak facing south at the main door after sunset.', 'सूर्यास्त के बाद मुख्य द्वार पर दक्षिण मुख यम दीपक जलाएँ।'),
      L('Fill the new utensil with rice, sweets or coins before using it.', 'नए बर्तन को उपयोग से पहले चावल, मिठाई या सिक्कों से भरें।'),
    ],
  },
  {
    id: 'holi', slug: 'holi-2027', seed: 272,
    title: L('Holi 2027 Date & Holika Dahan Muhurat', 'होली 2027 तारीख और होलिका दहन मुहूर्त'),
    related: ['holika-dahan', 'holi'],
    about: [
      L('Holi is celebrated over two days at the end of Phalguna. On the evening of the Purnima, Holika Dahan is performed — a bonfire that recalls how Prahlad, a devotee of Vishnu, came out unharmed from the fire while his aunt Holika burned. The next morning, Dhulandi, people play with colours, visit relatives and share gujiya and thandai.', 'होली फाल्गुन के अंत में दो दिन मनाई जाती है। पूर्णिमा की शाम को होलिका दहन होता है — यह अग्नि उस कथा की याद है जिसमें विष्णु भक्त प्रह्लाद अग्नि से सुरक्षित निकल आए और उनकी बुआ होलिका जल गई। अगली सुबह धुलंडी पर लोग रंग खेलते हैं, संबंधियों से मिलते हैं और गुजिया व ठंडाई बाँटते हैं।'),
      L('Holika Dahan is done after sunset while Purnima prevails, but never during Bhadra (Vishti karana), which occupies the first half of the Purnima tithi. When Bhadra covers the evening, the fire is lit after Bhadra ends — or, by some traditions, in Bhadra’s “tail” (punchha). Holi of colours is always the day after the Dahan.', 'होलिका दहन सूर्यास्त के बाद पूर्णिमा रहते किया जाता है, पर भद्रा (विष्टि करण) में कभी नहीं, जो पूर्णिमा तिथि के पहले आधे भाग में रहती है। जब शाम को भद्रा हो, तो दहन भद्रा समाप्त होने के बाद — या कुछ परंपराओं में भद्रा पुच्छ में — होता है। रंगों की होली हमेशा दहन के अगले दिन होती है।'),
    ],
    rituals: [
      L('Worship the Holika pile with roli, rice, flowers, raw cotton thread, coconut and new wheat or barley ears.', 'होलिका की ढेरी की रोली, चावल, फूल, कच्चा सूत, नारियल और नई गेहूँ या जौ की बालियों से पूजा करें।'),
      L('Wind the raw thread around the pile three or seven times while walking around it.', 'परिक्रमा करते हुए कच्चा सूत तीन या सात बार लपेटें।'),
      L('Roast the grain ears in the fire and share them as prasad.', 'बालियों को अग्नि में भूनकर प्रसाद के रूप में बाँटें।'),
      L('On Dhulandi, play with natural colours, and visit elders for blessings.', 'धुलंडी पर प्राकृतिक रंगों से खेलें और बड़ों का आशीर्वाद लें।'),
    ],
  },
  {
    id: 'raksha-bandhan', slug: 'raksha-bandhan-2027', seed: 273,
    title: L('Raksha Bandhan 2027 Date & Rakhi Muhurat', 'रक्षा बंधन 2027 तारीख और राखी मुहूर्त'),
    about: [
      L('Raksha Bandhan falls on the Purnima of Shravana. Sisters tie a rakhi on their brothers’ wrists, pray for their long life and receive a promise of protection and a gift in return. The day is also Shravani Upakarma, when many Brahmins change their sacred thread, and in some regions it is celebrated as Narali Purnima or Kajari Purnima.', 'रक्षा बंधन श्रावण पूर्णिमा को आता है। बहनें भाइयों की कलाई पर राखी बाँधकर उनकी लंबी आयु की कामना करती हैं और बदले में रक्षा का वचन व उपहार पाती हैं। यही दिन श्रावणी उपाकर्म भी है, जब कई ब्राह्मण यज्ञोपवीत बदलते हैं, और कुछ क्षेत्रों में इसे नारली पूर्णिमा या कजरी पूर्णिमा के रूप में मनाया जाता है।'),
      L('The rakhi is tied while Purnima is running and outside Bhadra. Bhadra fills the first half of the Purnima tithi, so the best time is after it ends — ideally in the forenoon or afternoon (aparahna) of the day the Purnima prevails at sunrise.', 'राखी पूर्णिमा रहते और भद्रा के बाहर बाँधी जाती है। भद्रा पूर्णिमा तिथि के पहले आधे भाग में रहती है, इसलिए सबसे अच्छा समय उसके समाप्त होने के बाद है — आदर्श रूप से उस दिन के पूर्वाह्न या अपराह्न में जिस दिन सूर्योदय पर पूर्णिमा हो।'),
    ],
    rituals: [
      L('Prepare a thali with roli, rice, a lamp, sweets and the rakhi.', 'रोली, चावल, दीपक, मिठाई और राखी की थाली सजाएँ।'),
      L('Seat the brother facing east, apply tilak, tie the rakhi on the right wrist and do aarti.', 'भाई को पूर्व मुख बैठाकर तिलक करें, दाहिनी कलाई पर राखी बाँधें और आरती उतारें।'),
      L('Recite “Yena baddho Bali raja…” while tying, then offer sweets.', 'राखी बाँधते समय “येन बद्धो बली राजा…” मंत्र पढ़ें, फिर मिठाई खिलाएँ।'),
      L('Avoid tying the rakhi during Bhadra or after the Purnima has ended.', 'भद्रा में या पूर्णिमा समाप्त होने के बाद राखी न बाँधें।'),
    ],
  },
  {
    id: 'janmashtami', slug: 'janmashtami-2027', seed: 274,
    title: L('Janmashtami 2027 Date & Nishita Puja Time', 'जन्माष्टमी 2027 तारीख और निशीथ पूजा समय'),
    about: [
      L('Krishna Janmashtami celebrates the birth of Lord Krishna at midnight on the Krishna Ashtami of Bhadrapada (Shravana in the amanta calendar), in the Rohini nakshatra. Devotees fast through the day, decorate a cradle for Bal Gopal, sing bhajans and break the fast after the midnight puja. Dahi Handi is celebrated the next day in Maharashtra and many cities.', 'कृष्ण जन्माष्टमी भाद्रपद (अमांत में श्रावण) कृष्ण अष्टमी की मध्यरात्रि को रोहिणी नक्षत्र में भगवान कृष्ण के जन्म का उत्सव है। भक्त दिन भर उपवास रखते हैं, बाल गोपाल का झूला सजाते हैं, भजन गाते हैं और मध्यरात्रि की पूजा के बाद व्रत खोलते हैं। अगले दिन महाराष्ट्र और कई शहरों में दही हांडी मनाई जाती है।'),
      L('The festival is kept on the day the Ashtami tithi prevails at Nishita kaal — the 48 minutes around midnight. Smarta households follow this rule; many Vaishnava temples (ISKCON, Mathura-Vrindavan) instead keep the day on which Ashtami prevails at sunrise, so the two can fall on consecutive days.', 'यह पर्व उस दिन मनाया जाता है जब निशीथ काल — मध्यरात्रि के आसपास के 48 मिनट — में अष्टमी तिथि हो। स्मार्त परिवार यही नियम मानते हैं; कई वैष्णव मंदिर (इस्कॉन, मथुरा-वृंदावन) सूर्योदय की अष्टमी वाले दिन मनाते हैं, इसलिए दोनों लगातार दो दिनों पर पड़ सकते हैं।'),
    ],
    rituals: [
      L('Keep a fast (nirjala or phalahar) from sunrise until after the midnight puja.', 'सूर्योदय से मध्यरात्रि पूजा के बाद तक व्रत (निर्जल या फलाहार) रखें।'),
      L('Bathe Bal Gopal at midnight with panchamrit, dress him in new clothes and place him in a cradle.', 'मध्यरात्रि में बाल गोपाल को पंचामृत से स्नान कराएँ, नए वस्त्र पहनाएँ और झूले में बैठाएँ।'),
      L('Offer makhan-mishri, panjiri, tulsi leaves and fruits, then sing the aarti.', 'माखन-मिश्री, पंजीरी, तुलसी दल और फल अर्पित करें, फिर आरती गाएँ।'),
      L('Break the fast with prasad after the puja or at sunrise the next day, as per family custom.', 'पारिवारिक परंपरा के अनुसार पूजा के बाद या अगले दिन सूर्योदय पर प्रसाद से व्रत खोलें।'),
    ],
  },
  {
    id: 'ganesh-chaturthi', slug: 'ganesh-chaturthi-2027', seed: 275,
    title: L('Ganesh Chaturthi 2027 Date & Sthapana Muhurat', 'गणेश चतुर्थी 2027 तारीख और स्थापना मुहूर्त'),
    related: ['ganesh-chaturthi', 'anant-chaturdashi'],
    about: [
      L('Ganesh Chaturthi, the birthday of Lord Ganesha, falls on the Shukla Chaturthi of Bhadrapada. Families and community pandals install a clay idol of Ganesha and worship him for one and a half, three, five, seven or ten days; the festival ends with the immersion (visarjan) on Anant Chaturdashi.', 'गणेश चतुर्थी, भगवान गणेश का जन्मदिन, भाद्रपद शुक्ल चतुर्थी को आती है। परिवार और सार्वजनिक पंडाल मिट्टी की गणेश प्रतिमा स्थापित कर डेढ़, तीन, पाँच, सात या दस दिन पूजा करते हैं; पर्व अनंत चतुर्दशी पर विसर्जन के साथ समाप्त होता है।'),
      L('Ganesha is believed to have been born at midday, so the sthapana and puja are done in the Madhyahna — the middle fifth of the day — on the day Chaturthi prevails then. Seeing the Moon on this night is traditionally avoided (the “Kalank Chaturthi” belief from the Syamantaka story).', 'मान्यता है कि गणेश जी का जन्म मध्याह्न में हुआ, इसलिए स्थापना और पूजा उस दिन के मध्याह्न — दिन के बीच वाले पाँचवें भाग — में होती है जब उस समय चतुर्थी हो। इस रात चंद्र दर्शन से परंपरा में बचा जाता है (स्यमंतक मणि की कथा से “कलंक चतुर्थी” की मान्यता)।'),
    ],
    rituals: [
      L('Install a clay idol on a raised seat facing north or east, on red or yellow cloth.', 'मिट्टी की प्रतिमा को लाल या पीले कपड़े पर ऊँचे आसन पर उत्तर या पूर्व मुख स्थापित करें।'),
      L('Do prana-pratishtha and worship with durva grass (21 blades), red flowers and modak.', 'प्राण-प्रतिष्ठा करें और दूर्वा (21 तिनके), लाल फूल और मोदक से पूजा करें।'),
      L('Offer aarti morning and evening for as many days as the idol stays.', 'जितने दिन प्रतिमा रहे, सुबह-शाम आरती करें।'),
      L('Immerse the idol in water — preferably a tub at home or an artificial tank — on the chosen day.', 'तय दिन प्रतिमा का जल में विसर्जन करें — हो सके तो घर में टब या कृत्रिम कुंड में।'),
    ],
  },
  {
    id: 'sharad-navratri', slug: 'navratri-2027', seed: 276, navratri: 6,
    title: L('Navratri 2027 Dates, Ghatasthapana & Durga Ashtami', 'नवरात्रि 2027 तारीखें, घटस्थापना और दुर्गा अष्टमी'),
    related: ['sharad-navratri', 'durga-ashtami', 'dussehra'],
    about: [
      L('Sharad Navratri, the biggest of the four Navratris, runs through the bright half of Ashwin. On each of the nine days one form of Goddess Durga — the Navadurga — is worshipped, ending with Kanya Puja on Ashtami or Navami and Vijayadashami (Dussehra) on the tenth day. In Gujarat it is the season of garba and dandiya; in Bengal, of Durga Puja.', 'शारदीय नवरात्रि, चारों नवरात्रियों में सबसे बड़ी, आश्विन शुक्ल पक्ष में मनाई जाती है। नौ दिनों में हर दिन माँ दुर्गा के एक रूप — नवदुर्गा — की पूजा होती है, अष्टमी या नवमी को कन्या पूजन और दसवें दिन विजयादशमी (दशहरा) के साथ समापन होता है। गुजरात में यह गरबा-डांडिया और बंगाल में दुर्गा पूजा का समय है।'),
      L('Navratri begins with Ghatasthapana (kalash sthapana) on Pratipada, preferably in the first third of the day or in Abhijit muhurat, avoiding Chitra nakshatra and Vaidhriti yoga where possible. When a tithi is “lost” (kshaya) or spans two sunrises, the nine tithis do not fall on nine separate days — the table below shows the actual day for each.', 'नवरात्रि प्रतिपदा को घटस्थापना (कलश स्थापना) से शुरू होती है — हो सके तो दिन के पहले तिहाई भाग में या अभिजित मुहूर्त में, और चित्रा नक्षत्र व वैधृति योग से बचते हुए। जब कोई तिथि क्षय हो या दो सूर्योदय तक रहे, तो नौ तिथियाँ नौ अलग दिनों पर नहीं पड़तीं — नीचे की तालिका हर तिथि का असली दिन दिखाती है।'),
    ],
    rituals: [
      L('Sow barley in a clay pot and install a kalash with mango leaves and a coconut on Pratipada.', 'प्रतिपदा को मिट्टी के पात्र में जौ बोएँ और आम के पत्तों व नारियल के साथ कलश स्थापित करें।'),
      L('Light an akhand jyoti if you can keep it burning for all nine days.', 'अगर नौ दिन जलाए रख सकें तो अखंड ज्योति जलाएँ।'),
      L('Worship the day’s Navadurga form, recite the Durga Saptashati or Durga Chalisa, and keep a fast or a sattvic diet.', 'उस दिन के नवदुर्गा रूप की पूजा करें, दुर्गा सप्तशती या दुर्गा चालीसा का पाठ करें, और व्रत या सात्त्विक भोजन रखें।'),
      L('On Ashtami or Navami, honour nine young girls (and a boy as Bhairav) with food and gifts — Kanya Puja.', 'अष्टमी या नवमी को नौ कन्याओं (और भैरव रूप में एक बालक) को भोजन और उपहार देकर कन्या पूजन करें।'),
    ],
  },
  {
    id: 'chaitra-navratri', slug: 'chaitra-navratri-2027', seed: 277, navratri: 0,
    title: L('Chaitra Navratri 2027 Dates, Ghatasthapana & Ram Navami', 'चैत्र नवरात्रि 2027 तारीखें, घटस्थापना और राम नवमी'),
    related: ['chaitra-navratri', 'ram-navami', 'hanuman-jayanti'],
    about: [
      L('Chaitra Navratri begins on Chaitra Shukla Pratipada — the Hindu New Year, when the new Vikram Samvat starts and Gudi Padwa and Ugadi are celebrated. For nine days the Navadurga are worshipped, and the ninth day is Ram Navami, the birth of Lord Rama.', 'चैत्र नवरात्रि चैत्र शुक्ल प्रतिपदा से शुरू होती है — हिंदू नववर्ष, जब नया विक्रम संवत आरंभ होता है और गुड़ी पड़वा व उगादि मनाए जाते हैं। नौ दिनों तक नवदुर्गा की पूजा होती है और नौवाँ दिन भगवान राम के जन्म का पर्व राम नवमी है।'),
      L('Ghatasthapana follows the same rules as in Sharad Navratri. Ram Navami is kept on the day Navami prevails at midday (madhyahna), because Rama was born at noon; Hanuman Jayanti follows on Chaitra Purnima.', 'घटस्थापना के नियम शारदीय नवरात्रि जैसे ही हैं। राम नवमी उस दिन मनाई जाती है जब मध्याह्न में नवमी हो, क्योंकि राम का जन्म दोपहर में हुआ था; इसके बाद चैत्र पूर्णिमा को हनुमान जयंती आती है।'),
    ],
    rituals: [
      L('Install the kalash and sow barley on Pratipada; hoist a gudi or saffron flag for the new year.', 'प्रतिपदा को कलश स्थापित करें और जौ बोएँ; नववर्ष के लिए गुड़ी या भगवा ध्वज लगाएँ।'),
      L('Worship the day’s Navadurga form and read the Durga Saptashati.', 'उस दिन के नवदुर्गा रूप की पूजा करें और दुर्गा सप्तशती पढ़ें।'),
      L('On Ram Navami, worship Rama at midday and read the Ramcharitmanas or Ram Raksha Stotra.', 'राम नवमी पर मध्याह्न में राम की पूजा करें और रामचरितमानस या राम रक्षा स्तोत्र पढ़ें।'),
      L('Do Kanya Puja on Ashtami or Navami and end the fast after it.', 'अष्टमी या नवमी को कन्या पूजन करें और उसके बाद व्रत खोलें।'),
    ],
  },
  {
    id: 'dussehra', slug: 'dussehra-2027', seed: 278,
    title: L('Dussehra 2027 Date & Vijay Muhurat', 'दशहरा 2027 तारीख और विजय मुहूर्त'),
    related: ['sharad-navratri', 'durga-ashtami', 'dussehra'],
    about: [
      L('Dussehra, or Vijayadashami, falls on Ashwin Shukla Dashami, the day after Navratri. It celebrates Rama’s victory over Ravana and Durga’s victory over Mahishasura — the triumph of good over evil. Effigies of Ravana, Meghnad and Kumbhakarna are burnt in the evening, and the day is considered fully auspicious for starting new work, buying vehicles and beginning education.', 'दशहरा या विजयादशमी आश्विन शुक्ल दशमी को, नवरात्रि के अगले दिन आता है। यह रावण पर राम और महिषासुर पर दुर्गा की विजय — बुराई पर अच्छाई की जीत — का पर्व है। शाम को रावण, मेघनाद और कुंभकर्ण के पुतले जलाए जाते हैं, और यह दिन नए काम, वाहन खरीद और विद्यारंभ के लिए पूर्ण शुभ (अबूझ मुहूर्त) माना जाता है।'),
      L('Vijayadashami is kept on the day Dashami prevails in the Aparahna (afternoon). The Vijay muhurat — the 11th muhurta of the day, around mid-afternoon — is used for Shami puja, Aparajita puja and weapon worship (Shastra Puja).', 'विजयादशमी उस दिन मनाई जाती है जब अपराह्न में दशमी हो। विजय मुहूर्त — दिन का 11वाँ मुहूर्त, दोपहर बाद — में शमी पूजा, अपराजिता पूजा और शस्त्र पूजा की जाती है।'),
    ],
    rituals: [
      L('Worship Goddess Aparajita and the Shami tree in the afternoon; exchange Shami leaves as “gold”.', 'अपराह्न में माँ अपराजिता और शमी वृक्ष की पूजा करें; शमी पत्ते “सोना” मानकर बाँटें।'),
      L('Do Shastra Puja — worship tools, books, vehicles and instruments of your work.', 'शस्त्र पूजा करें — अपने काम के औज़ार, पुस्तकें, वाहन और उपकरण पूजें।'),
      L('Immerse the Navratri kalash and barley shoots, and end the Navratri fast.', 'नवरात्रि का कलश और जौ के अंकुर विसर्जित करें और नवरात्रि व्रत समाप्त करें।'),
      L('Watch Ravana Dahan in the evening and visit elders for blessings.', 'शाम को रावण दहन देखें और बड़ों का आशीर्वाद लें।'),
    ],
  },
  {
    id: 'karva-chauth', slug: 'karva-chauth-2027', seed: 279,
    title: L('Karva Chauth 2027 Date & Puja Time', 'करवा चौथ 2027 तारीख और पूजा समय'),
    about: [
      L('Karva Chauth is kept by married women for the long life and well-being of their husbands on the Krishna Chaturthi of Kartika (Ashwin in the amanta calendar). The fast is nirjala — without food or water — from sunrise until the Moon rises, and is broken after offering water (arghya) to the Moon and seeing the husband through a sieve.', 'करवा चौथ विवाहित स्त्रियाँ पति की लंबी आयु और कल्याण के लिए कार्तिक (अमांत में आश्विन) कृष्ण चतुर्थी को रखती हैं। व्रत सूर्योदय से चंद्रोदय तक निर्जल — बिना अन्न-जल — होता है, और चंद्रमा को अर्घ्य देकर तथा छलनी से पति को देखकर खोला जाता है।'),
      L('The fast is kept on the day the Chaturthi prevails at moonrise. The evening puja with the karva (earthen pot) and the katha is done in the Pradosh period before the Moon appears; moonrise itself differs by a few minutes from city to city.', 'व्रत उस दिन रखा जाता है जब चंद्रोदय के समय चतुर्थी हो। करवे (मिट्टी के पात्र) और कथा के साथ शाम की पूजा चंद्रोदय से पहले प्रदोष काल में होती है; चंद्रोदय का समय शहर के अनुसार कुछ मिनट बदलता है।'),
    ],
    rituals: [
      L('Eat sargi given by the mother-in-law before sunrise, then keep the fast.', 'सूर्योदय से पहले सास द्वारा दी गई सरगी खाएँ, फिर व्रत रखें।'),
      L('In the evening, worship Gauri, Shiva, Ganesha and Kartikeya with the karva and listen to the Karva Chauth katha.', 'शाम को करवे के साथ गौरी, शिव, गणेश और कार्तिकेय की पूजा करें और करवा चौथ की कथा सुनें।'),
      L('At moonrise, offer arghya to the Moon, look at it and then the husband through a sieve.', 'चंद्रोदय पर चंद्रमा को अर्घ्य दें, छलनी से पहले चंद्रमा और फिर पति को देखें।'),
      L('Break the fast with water and a sweet from the husband’s hand.', 'पति के हाथ से जल और मिठाई लेकर व्रत खोलें।'),
    ],
  },
  {
    id: 'maha-shivratri', slug: 'maha-shivratri-2027', seed: 280,
    title: L('Maha Shivratri 2027 Date & Nishita Puja Time', 'महाशिवरात्रि 2027 तारीख और निशीथ पूजा समय'),
    about: [
      L('Maha Shivratri, the great night of Shiva, falls on the Krishna Chaturdashi of Phalguna (Magha in the amanta calendar). It is celebrated as the night of Shiva’s marriage to Parvati and of his appearance as the infinite pillar of light (jyotirlinga). Devotees fast, stay awake through the night and offer water, milk and bel leaves to the Shivling in four prahars.', 'महाशिवरात्रि, शिव की महान रात्रि, फाल्गुन (अमांत में माघ) कृष्ण चतुर्दशी को आती है। इसे शिव-पार्वती विवाह और शिव के अनंत ज्योतिर्लिंग रूप में प्रकट होने की रात्रि के रूप में मनाया जाता है। भक्त उपवास रखते हैं, रात भर जागरण करते हैं और चार प्रहर में शिवलिंग पर जल, दूध और बेलपत्र चढ़ाते हैं।'),
      L('The festival is kept on the day the Chaturdashi tithi prevails at Nishita kaal (midnight), which is also the most important puja time. The fast is broken (parana) the next morning after sunrise, before the Chaturdashi ends where possible.', 'पर्व उस दिन मनाया जाता है जब निशीथ काल (मध्यरात्रि) में चतुर्दशी तिथि हो, और यही सबसे महत्वपूर्ण पूजा समय है। व्रत का पारण अगली सुबह सूर्योदय के बाद, हो सके तो चतुर्दशी समाप्त होने से पहले किया जाता है।'),
    ],
    rituals: [
      L('Fast through the day and night — nirjala, phalahar or a single sattvic meal, as you can keep it.', 'दिन-रात व्रत रखें — निर्जल, फलाहार या एक सात्त्विक भोजन, जैसा निभा सकें।'),
      L('Offer water, raw milk, curd, honey, ghee, bel leaves, dhatura and white flowers to the Shivling.', 'शिवलिंग पर जल, कच्चा दूध, दही, शहद, घी, बेलपत्र, धतूरा और सफ़ेद फूल चढ़ाएँ।'),
      L('Chant “Om Namah Shivaya” or the Mahamrityunjaya mantra, especially at Nishita kaal.', '“ॐ नमः शिवाय” या महामृत्युंजय मंत्र का जप करें, विशेषकर निशीथ काल में।'),
      L('Keep a night vigil (jagran) with bhajans, and break the fast the next morning.', 'भजनों के साथ रात्रि जागरण करें और अगली सुबह व्रत खोलें।'),
    ],
  },
  {
    id: 'makar-sankranti', slug: 'makar-sankranti-2027', seed: 281,
    title: L('Makar Sankranti 2027 Date & Punya Kaal', 'मकर संक्रांति 2027 तारीख और पुण्य काल'),
    about: [
      L('Makar Sankranti marks the Sun’s entry into sidereal Capricorn (Makara) and the start of Uttarayan, the Sun’s northward half-year. Unlike most festivals it follows the solar calendar, so it falls on 14 or 15 January almost every year. It is celebrated as Pongal in Tamil Nadu, Lohri the evening before in Punjab, Uttarayan with kite flying in Gujarat and Rajasthan, and Khichdi in Uttar Pradesh and Bihar.', 'मकर संक्रांति सूर्य के निरयन मकर राशि में प्रवेश और उत्तरायण — सूर्य के उत्तर की ओर बढ़ने के छह महीनों — की शुरुआत है। ज़्यादातर त्योहारों के विपरीत यह सौर पंचांग से चलती है, इसलिए लगभग हर साल 14 या 15 जनवरी को आती है। तमिलनाडु में इसे पोंगल, पंजाब में एक शाम पहले लोहड़ी, गुजरात और राजस्थान में पतंगबाज़ी के साथ उत्तरायण, और उत्तर प्रदेश-बिहार में खिचड़ी के रूप में मनाया जाता है।'),
      L('The holy bath and charity are done in the Punya kaal after the exact moment of ingress. When the Sun enters Makara after sunset, the Punya kaal — and the festival — moves to the next day.', 'पवित्र स्नान और दान संक्रांति के सटीक क्षण के बाद पुण्य काल में किए जाते हैं। जब सूर्य सूर्यास्त के बाद मकर में प्रवेश करे, तो पुण्य काल — और त्योहार — अगले दिन होता है।'),
    ],
    rituals: [
      L('Take a holy bath at sunrise — in the Ganga or another river, or add Ganga water to your bath at home.', 'सूर्योदय पर गंगा या किसी नदी में, या घर पर स्नान के जल में गंगाजल मिलाकर पवित्र स्नान करें।'),
      L('Offer water with sesame and red flowers to the Sun.', 'सूर्य को तिल और लाल फूल मिला जल अर्पित करें।'),
      L('Donate sesame, jaggery, khichdi, blankets or warm clothes.', 'तिल, गुड़, खिचड़ी, कंबल या गर्म कपड़े दान करें।'),
      L('Eat and share til-gud sweets and fly kites in the daytime.', 'तिल-गुड़ की मिठाई खाएँ-बाँटें और दिन में पतंग उड़ाएँ।'),
    ],
  },
];
