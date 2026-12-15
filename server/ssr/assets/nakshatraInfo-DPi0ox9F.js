const L = (en, hi) => ({ en, hi });
const NAK_SLUGS = [
  "ashwini",
  "bharani",
  "krittika",
  "rohini",
  "mrigashira",
  "ardra",
  "punarvasu",
  "pushya",
  "ashlesha",
  "magha",
  "purva-phalguni",
  "uttara-phalguni",
  "hasta",
  "chitra",
  "swati",
  "vishakha",
  "anuradha",
  "jyeshtha",
  "mula",
  "purva-ashadha",
  "uttara-ashadha",
  "shravana",
  "dhanishta",
  "shatabhisha",
  "purva-bhadrapada",
  "uttara-bhadrapada",
  "revati"
];
const NATURE = {
  laghu: L("Laghu / Kshipra (light, swift)", "लघु / क्षिप्र"),
  ugra: L("Ugra (fierce)", "उग्र"),
  mishra: L("Mishra (mixed)", "मिश्र"),
  dhruva: L("Dhruva (fixed)", "ध्रुव (स्थिर)"),
  mridu: L("Mridu (soft)", "मृदु"),
  tikshna: L("Tikshna (sharp)", "तीक्ष्ण"),
  chara: L("Chara (movable)", "चर")
};
const NATURE_USE = {
  laghu: L("travel, starting studies, medicine, trade and quick tasks", "यात्रा, विद्यारंभ, औषधि, व्यापार और जल्दी पूरे होने वाले काम"),
  ugra: L("bold or difficult undertakings; avoided for gentle ceremonies", "साहसिक या कठिन काम; सौम्य संस्कारों के लिए टाला जाता है"),
  mishra: L("routine and mixed work", "नियमित और मिश्रित काम"),
  dhruva: L("foundation laying, house-warming, permanent works", "नींव, गृह प्रवेश और स्थायी काम"),
  mridu: L("marriage, new clothes, music, friendship and fine arts", "विवाह, नए वस्त्र, संगीत, मित्रता और ललित कलाएँ"),
  tikshna: L("separations, tantra and forceful remedies; avoided for auspicious starts", "अलगाव, तंत्र और कड़े उपाय; शुभ आरंभ के लिए टाला जाता है"),
  chara: L("travel, vehicles and anything that moves", "यात्रा, वाहन और चलने वाले काम")
};
const N = (deity, symbol, nature, traits) => ({ deity, symbol, nature, natureName: NATURE[nature], traits });
const NAK_INFO = [
  N(
    L("Ashwini Kumaras, the divine physicians", "अश्विनी कुमार (देव वैद्य)"),
    L("Horse’s head", "घोड़े का सिर"),
    "laghu",
    L("Ashwini natives are traditionally described as quick, energetic and pioneering — the first to start something. The link with the divine physicians gives a gift for healing and helping in emergencies. Patience and finishing what they begin are the lessons.", "अश्विनी जातक परंपरा से तेज़, ऊर्जावान और पहल करने वाले माने जाते हैं — कोई काम सबसे पहले शुरू करने वाले। देव वैद्यों से संबंध के कारण उपचार और संकट में मदद करने की क्षमता होती है। धैर्य और शुरू किया काम पूरा करना इनकी सीख है।")
  ),
  N(
    L("Yama, lord of dharma and death", "यम (धर्मराज)"),
    L("Yoni (womb)", "योनि"),
    "ugra",
    L("Bharani is the star of carrying and bearing. Natives are described as determined, responsible and able to bear heavy loads, with strong likes and dislikes. Yama’s rule gives a firm sense of right and wrong; restraint in desires is the lesson.", "भरणी धारण और वहन का नक्षत्र है। जातक दृढ़, ज़िम्मेदार और भारी बोझ उठाने में सक्षम माने जाते हैं, पसंद-नापसंद तीव्र होती है। यम के प्रभाव से सही-गलत की पक्की समझ मिलती है; इच्छाओं पर संयम इनकी सीख है।")
  ),
  N(
    L("Agni, the fire god", "अग्नि देव"),
    L("Razor or flame", "उस्तरा / ज्वाला"),
    "mishra",
    L("Krittika cuts and purifies like fire. Natives are described as sharp, honest, proud and protective, good at separating truth from falsehood. They can be blunt in speech; channelled well, the fire becomes leadership and discipline.", "कृत्तिका अग्नि की तरह काटती और शुद्ध करती है। जातक तीक्ष्ण, ईमानदार, स्वाभिमानी और रक्षक माने जाते हैं, सच और झूठ अलग करने में कुशल। वाणी कठोर हो सकती है; सही दिशा में यही अग्नि नेतृत्व और अनुशासन बनती है।")
  ),
  N(
    L("Brahma (Prajapati), the creator", "ब्रह्मा (प्रजापति)"),
    L("Chariot or ox-cart", "रथ / बैलगाड़ी"),
    "dhruva",
    L("Rohini, the Moon’s favourite star, is linked with growth, beauty and abundance. Natives are described as charming, artistic, fond of comfort and good at building wealth and family. Possessiveness and over-attachment are the traits to watch.", "रोहिणी, चंद्रमा का प्रिय नक्षत्र, वृद्धि, सौंदर्य और समृद्धि से जुड़ा है। जातक आकर्षक, कलाप्रिय, सुख-सुविधा पसंद और धन व परिवार बनाने में कुशल माने जाते हैं। अधिकार भाव और अधिक आसक्ति से बचना चाहिए।")
  ),
  N(
    L("Soma, the Moon god", "सोम (चंद्र देव)"),
    L("Deer’s head", "हिरण का सिर"),
    "mridu",
    L("Mrigashira is the searching star — the deer always looking for something. Natives are described as curious, gentle, fond of travel and learning, and good at research. Restlessness and doubt can follow; a clear goal settles them.", "मृगशिरा खोज का नक्षत्र है — हिरण जो हमेशा कुछ ढूँढता है। जातक जिज्ञासु, सौम्य, यात्रा और पढ़ाई के शौकीन तथा शोध में कुशल माने जाते हैं। बेचैनी और संदेह आ सकते हैं; स्पष्ट लक्ष्य से स्थिरता मिलती है।")
  ),
  N(
    L("Rudra, the storm form of Shiva", "रुद्र"),
    L("Teardrop or diamond", "आँसू की बूँद / हीरा"),
    "tikshna",
    L("Ardra is the storm that clears the air. Natives are described as intelligent, intense and analytical, often going through upheavals that later make them stronger. They do well in research, technology and crisis work; controlling anger is the lesson.", "आर्द्रा वह तूफ़ान है जो वातावरण साफ़ करता है। जातक बुद्धिमान, तीव्र और विश्लेषक माने जाते हैं, जीवन में उथल-पुथल आती है जो बाद में मज़बूत बनाती है। शोध, तकनीक और संकट के कामों में सफल; क्रोध पर नियंत्रण इनकी सीख है।")
  ),
  N(
    L("Aditi, mother of the gods", "अदिति (देव माता)"),
    L("Quiver of arrows", "बाणों का तरकश"),
    "chara",
    L("Punarvasu means “return of the light”. Natives are described as kind, optimistic, content with little and able to bounce back after setbacks. They love home and travel alike, and are often teachers or guides; indecision is the weak point.", "पुनर्वसु का अर्थ है “प्रकाश की वापसी”। जातक दयालु, आशावादी, थोड़े में संतुष्ट और असफलता के बाद फिर उठ खड़े होने वाले माने जाते हैं। घर और यात्रा दोनों प्रिय, अक्सर शिक्षक या मार्गदर्शक; अनिर्णय कमज़ोरी है।")
  ),
  N(
    L("Brihaspati, guru of the gods", "बृहस्पति (देव गुरु)"),
    L("Cow’s udder or lotus", "गाय का थन / कमल"),
    "laghu",
    L("Pushya, the nourisher, is considered the most auspicious nakshatra for beginnings — Pushya yoga is sought for buying gold and starting ventures. Natives are described as caring, dutiful, religious and dependable. Over-strictness with themselves is the trait to watch.", "पुष्य, पोषण करने वाला, आरंभ के लिए सबसे शुभ नक्षत्र माना जाता है — सोना खरीदने और काम शुरू करने के लिए पुष्य योग देखा जाता है। जातक देखभाल करने वाले, कर्तव्यनिष्ठ, धार्मिक और भरोसेमंद माने जाते हैं। स्वयं पर अधिक कठोरता से बचें।")
  ),
  N(
    L("The Nagas (serpent deities)", "नाग देवता"),
    L("Coiled serpent", "कुंडली मारे सर्प"),
    "tikshna",
    L("Ashlesha is the embracing serpent. Natives are described as perceptive, persuasive and deep, with strong intuition and a talent for strategy, medicine or occult study. Trust comes slowly to them; Ashlesha birth is one of the Gandmool stars for which a shanti puja is traditionally done.", "आश्लेषा लिपटने वाला सर्प है। जातक सूक्ष्मदर्शी, प्रभावशाली और गहरे, तीव्र अंतर्ज्ञान वाले और रणनीति, चिकित्सा या गूढ़ विद्या में कुशल माने जाते हैं। भरोसा धीरे करते हैं; आश्लेषा गंडमूल नक्षत्रों में है जिसके लिए परंपरा से शांति पूजा होती है।")
  ),
  N(
    L("The Pitris (ancestors)", "पितृ"),
    L("Royal throne", "राज सिंहासन"),
    "ugra",
    L("Magha is the star of lineage and authority. Natives are described as dignified, generous and proud of family and tradition, often reaching positions of status. Respect for ancestors is especially important for them. Magha is a Gandmool nakshatra.", "मघा वंश और अधिकार का नक्षत्र है। जातक गरिमामय, उदार और परिवार व परंपरा पर गर्व करने वाले माने जाते हैं, अक्सर ऊँचे पद तक पहुँचते हैं। पितरों का सम्मान इनके लिए विशेष महत्त्वपूर्ण है। मघा गंडमूल नक्षत्र है।")
  ),
  N(
    L("Bhaga, god of fortune and pleasure", "भग देव"),
    L("Front legs of a bed", "पलंग के अगले पाए"),
    "ugra",
    L("Purva Phalguni is the star of rest, romance and creativity. Natives are described as warm, sociable, artistic and generous, enjoying comfort and celebration. They shine in arts, media and hospitality; indulgence and laziness are the traps.", "पूर्वा फाल्गुनी विश्राम, प्रेम और रचनात्मकता का नक्षत्र है। जातक स्नेही, मिलनसार, कलात्मक और उदार माने जाते हैं, सुख और उत्सव पसंद करते हैं। कला, मीडिया और आतिथ्य में चमकते हैं; भोग-विलास और आलस्य से बचें।")
  ),
  N(
    L("Aryaman, god of contracts and friendship", "अर्यमा"),
    L("Back legs of a bed", "पलंग के पिछले पाए"),
    "dhruva",
    L("Uttara Phalguni is the star of commitment and patronage. Natives are described as reliable, helpful and steady in relationships, keeping their word and supporting others. They do well in management and public service; overwork is a risk.", "उत्तरा फाल्गुनी प्रतिबद्धता और संरक्षण का नक्षत्र है। जातक भरोसेमंद, मददगार और रिश्तों में स्थिर माने जाते हैं, वचन निभाते हैं और दूसरों को सहारा देते हैं। प्रबंधन और जन सेवा में सफल; अधिक काम से थकान का खतरा।")
  ),
  N(
    L("Savitr, the Sun as the giver", "सविता (सूर्य)"),
    L("Open hand", "हथेली"),
    "laghu",
    L("Hasta is the skilful hand. Natives are described as clever, practical, witty and good with their hands — crafts, healing, writing or trade. They are resourceful in difficulty; restlessness and over-planning are the weak points.", "हस्त कुशल हाथ का नक्षत्र है। जातक चतुर, व्यावहारिक, हाज़िरजवाब और हाथ के काम में कुशल माने जाते हैं — शिल्प, उपचार, लेखन या व्यापार। कठिनाई में उपाय निकाल लेते हैं; बेचैनी और अधिक योजना कमज़ोरी है।")
  ),
  N(
    L("Vishwakarma (Tvashtr), the divine architect", "विश्वकर्मा (त्वष्टा)"),
    L("Bright jewel or pearl", "चमकता रत्न / मोती"),
    "mridu",
    L("Chitra is the star of design and brilliance. Natives are described as stylish, creative and good at making beautiful things — architecture, design, jewellery, engineering. They like to be noticed; impatience in relationships is the lesson.", "चित्रा रचना और चमक का नक्षत्र है। जातक आकर्षक, रचनात्मक और सुंदर चीज़ें बनाने में कुशल माने जाते हैं — वास्तुकला, डिज़ाइन, आभूषण, इंजीनियरिंग। ध्यान आकर्षित करना पसंद है; रिश्तों में अधीरता इनकी सीख है।")
  ),
  N(
    L("Vayu, the wind god", "वायु देव"),
    L("Young sprout swaying in the wind", "हवा में झूलता अंकुर"),
    "chara",
    L("Swati is the independent wind. Natives are described as flexible, diplomatic, fair-minded and keen on freedom, with a talent for business and trade. They adapt to anything; making firm decisions is the lesson.", "स्वाति स्वतंत्र वायु है। जातक लचीले, कूटनीतिक, न्यायप्रिय और स्वतंत्रता पसंद, व्यापार में प्रतिभाशाली माने जाते हैं। हर परिस्थिति में ढल जाते हैं; पक्के निर्णय लेना इनकी सीख है।")
  ),
  N(
    L("Indra and Agni together", "इंद्र-अग्नि"),
    L("Triumphal arch or potter’s wheel", "तोरण द्वार / कुम्हार का चाक"),
    "mishra",
    L("Vishakha is the star of purpose. Natives are described as ambitious, focused and determined to reach a goal, often succeeding later in life after steady effort. Jealousy and impatience are the traps; a worthy goal brings out their best.", "विशाखा लक्ष्य का नक्षत्र है। जातक महत्वाकांक्षी, एकाग्र और लक्ष्य तक पहुँचने को दृढ़ माने जाते हैं, अक्सर निरंतर प्रयास से जीवन में बाद में सफलता मिलती है। ईर्ष्या और अधीरता से बचें; अच्छा लक्ष्य इनका सर्वश्रेष्ठ निकालता है।")
  ),
  N(
    L("Mitra, god of friendship", "मित्र देव"),
    L("Lotus", "कमल"),
    "mridu",
    L("Anuradha is the star of friendship and devotion. Natives are described as loyal, cooperative and good at keeping groups together, often succeeding away from their birthplace. They are devoted to their faith; hidden worries are the thing to share.", "अनुराधा मित्रता और भक्ति का नक्षत्र है। जातक वफ़ादार, सहयोगी और समूह को जोड़कर रखने में कुशल माने जाते हैं, अक्सर जन्मस्थान से दूर सफलता पाते हैं। आस्था में दृढ़; मन की चिंताएँ साझा करना सीखें।")
  ),
  N(
    L("Indra, king of the gods", "इंद्र देव"),
    L("Earring or umbrella", "कुंडल / छत्र"),
    "tikshna",
    L("Jyeshtha means “the eldest”. Natives are described as responsible, protective and capable of leadership, carrying the family’s burdens. They are sharp and private; pride and secrecy are the traits to watch. Jyeshtha is a Gandmool nakshatra.", "ज्येष्ठा का अर्थ है “सबसे बड़ा”। जातक ज़िम्मेदार, रक्षक और नेतृत्व में सक्षम माने जाते हैं, परिवार का भार उठाते हैं। तीक्ष्ण बुद्धि और निजी स्वभाव; अहंकार और गोपनीयता से बचें। ज्येष्ठा गंडमूल नक्षत्र है।")
  ),
  N(
    L("Nirriti, goddess of dissolution", "निऋति"),
    L("Bunch of roots", "जड़ों का गुच्छा"),
    "tikshna",
    L("Mula is the root — the star that goes to the bottom of things. Natives are described as investigative, philosophical and fearless, often drawn to research, medicine or spiritual study. Life may bring sudden changes. Mula is a Gandmool nakshatra.", "मूल जड़ है — हर बात की तह तक जाने वाला नक्षत्र। जातक खोजी, दार्शनिक और निडर माने जाते हैं, अक्सर शोध, चिकित्सा या अध्यात्म की ओर। जीवन में अचानक बदलाव आ सकते हैं। मूल गंडमूल नक्षत्र है।")
  ),
  N(
    L("Apas, the waters", "अपः (जल देवता)"),
    L("Winnowing fan or elephant tusk", "सूप / हाथी दाँत"),
    "ugra",
    L("Purva Ashadha is the “invincible” star. Natives are described as confident, persuasive and hard to defeat, with strong convictions and a love of water and travel. They inspire others; stubbornness is the weak point.", "पूर्वाषाढ़ा “अजेय” नक्षत्र है। जातक आत्मविश्वासी, प्रभावशाली और कठिनाई से हार मानने वाले, दृढ़ विश्वास वाले और जल व यात्रा प्रिय माने जाते हैं। दूसरों को प्रेरित करते हैं; हठ कमज़ोरी है।")
  ),
  N(
    L("The Vishwadevas (universal gods)", "विश्वेदेव"),
    L("Elephant tusk or planks of a bed", "हाथी दाँत / पलंग के तख्ते"),
    "dhruva",
    L("Uttara Ashadha is the star of final, lasting victory. Natives are described as principled, patient, responsible and respected, winning through steady effort rather than shortcuts. They are good leaders; rigidity is the trait to soften.", "उत्तराषाढ़ा अंतिम और स्थायी विजय का नक्षत्र है। जातक सिद्धांतवादी, धैर्यवान, ज़िम्मेदार और सम्मानित माने जाते हैं, शॉर्टकट नहीं, निरंतर प्रयास से जीतते हैं। अच्छे नेता; कठोरता कम करना सीख है।")
  ),
  N(
    L("Vishnu, the preserver", "भगवान विष्णु"),
    L("Ear or three footprints", "कान / तीन पदचिह्न"),
    "chara",
    L("Shravana is the star of listening and learning. Natives are described as attentive, wise, well-spoken and fond of knowledge and tradition, often teachers, counsellors or in media. They value reputation; sensitivity to criticism is the lesson.", "श्रवण सुनने और सीखने का नक्षत्र है। जातक ध्यान से सुनने वाले, बुद्धिमान, अच्छे वक्ता और ज्ञान व परंपरा के प्रेमी माने जाते हैं, अक्सर शिक्षक, सलाहकार या मीडिया में। प्रतिष्ठा को महत्त्व देते हैं; आलोचना से आहत होना सीख है।")
  ),
  N(
    L("The eight Vasus", "अष्ट वसु"),
    L("Drum (mridanga)", "मृदंग"),
    "chara",
    L("Dhanishta is the star of wealth and rhythm. Natives are described as ambitious, generous, musical and good at earning and managing money, doing well in groups and public life. Marriage may need extra patience — Dhanishta is linked with Mars, whose energy needs direction.", "धनिष्ठा धन और लय का नक्षत्र है। जातक महत्वाकांक्षी, उदार, संगीत प्रेमी और धन कमाने व संभालने में कुशल माने जाते हैं, समूह और सार्वजनिक जीवन में सफल। विवाह में धैर्य चाहिए — धनिष्ठा मंगल से जुड़ा है, जिसकी ऊर्जा को दिशा चाहिए।")
  ),
  N(
    L("Varuna, god of the cosmic waters", "वरुण देव"),
    L("Empty circle", "खाली वृत्त"),
    "chara",
    L("Shatabhisha means “a hundred healers”. Natives are described as independent, scientific, secretive and truthful, drawn to medicine, astrology, technology or research. They often prefer solitude; opening up to others is the lesson.", "शतभिषा का अर्थ है “सौ वैद्य”। जातक स्वतंत्र, वैज्ञानिक सोच वाले, गोपनीय और सत्यवादी माने जाते हैं, चिकित्सा, ज्योतिष, तकनीक या शोध की ओर झुकाव। अक्सर एकांत पसंद; दूसरों से खुलना सीख है।")
  ),
  N(
    L("Aja Ekapada, the one-footed goat", "अज एकपाद"),
    L("Front of a funeral cot or a sword", "शय्या का अगला भाग / तलवार"),
    "ugra",
    L("Purva Bhadrapada is the star of fire and transformation. Natives are described as idealistic, intense, generous and spiritual, capable of great sacrifice for a cause. Mood swings can come; a spiritual practice keeps them balanced.", "पूर्वा भाद्रपद अग्नि और परिवर्तन का नक्षत्र है। जातक आदर्शवादी, तीव्र, उदार और आध्यात्मिक माने जाते हैं, किसी उद्देश्य के लिए बड़ा त्याग कर सकते हैं। मनोदशा बदल सकती है; साधना से संतुलन रहता है।")
  ),
  N(
    L("Ahir Budhnya, serpent of the depths", "अहिर्बुध्न्य"),
    L("Back of a funeral cot or twins", "शय्या का पिछला भाग / जुड़वाँ"),
    "dhruva",
    L("Uttara Bhadrapada is the deep, calm water. Natives are described as wise, patient, self-controlled and compassionate, giving good advice and keeping secrets. They grow steadily over life; laziness or withdrawal is the trap.", "उत्तरा भाद्रपद गहरा, शांत जल है। जातक बुद्धिमान, धैर्यवान, संयमी और दयालु माने जाते हैं, अच्छी सलाह देते और रहस्य रखते हैं। जीवन में धीरे-धीरे उन्नति; आलस्य या अलगाव से बचें।")
  ),
  N(
    L("Pushan, the nourisher and guide", "पूषा देव"),
    L("Fish or drum", "मछली / ढोल"),
    "mridu",
    L("Revati, the last nakshatra, is the star of safe journeys and completion. Natives are described as gentle, kind, creative and protective of the weak, with a love of animals and travel. They can be too trusting. Revati is a Gandmool nakshatra.", "रेवती, अंतिम नक्षत्र, सुरक्षित यात्रा और पूर्णता का नक्षत्र है। जातक सौम्य, दयालु, रचनात्मक और कमज़ोरों के रक्षक, पशु और यात्रा प्रेमी माने जाते हैं। अधिक भरोसा कर लेते हैं। रेवती गंडमूल नक्षत्र है।")
  )
];
const GANDMOOL = [0, 8, 9, 17, 18, 26];
export {
  GANDMOOL as G,
  NAK_SLUGS as N,
  NAK_INFO as a,
  NATURE_USE as b
};
