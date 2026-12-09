// Fifth batch of blog articles (English + Hindi). Added once on server start and scheduled to
// follow the posts already scheduled (same Mon/Wed/Fri 10:00 IST cadence). They link to the
// site's free tools (panchang, Rahu Kaal, rashi calculator, Ekadashi / Purnima lists).

export const BLOG_BATCH5 = 'blog-batch-5';

export const blogPosts5 = [
  {
    slug: 'ekadashi-vrat-rules-food-parana',
    category: 'Vedic',
    title: 'Ekadashi Vrat Rules: What to Eat, What to Avoid and How to Do Parana',
    titleHi: 'एकादशी व्रत के नियम: क्या खाएँ, क्या न खाएँ और पारण कैसे करें',
    excerpt: 'How the Ekadashi fast is kept from Dashami to Dwadashi, the types of fast, foods allowed and avoided, and when and how to break it.',
    excerptHi: 'दशमी से द्वादशी तक एकादशी व्रत कैसे रखा जाता है, व्रत के प्रकार, क्या खा सकते हैं और क्या नहीं, और व्रत कब और कैसे खोलें।',
    seoTitle: 'Ekadashi Vrat Rules: Food, Fasting Types & Parana Time',
    metaDescription: 'Ekadashi fasting rules explained: the three days of the vrat, nirjala, phalahar and one-meal fasts, foods to eat and avoid, and how to do parana on Dwadashi.',
    content: `
<p>Ekadashi, the eleventh tithi of each half of the lunar month, is the most widely kept fast in the Hindu calendar. It comes twice a month and is dedicated to Lord Vishnu. The rules are simple, but a few details — when the fast starts, which foods are avoided and when it is broken — are often confused. Here is how it is traditionally kept.</p>

<h2>The vrat runs over three days</h2>
<ul>
<li><strong>Dashami (the day before):</strong> eat a simple, sattvik meal before sunset and avoid onion, garlic and heavy food at night.</li>
<li><strong>Ekadashi:</strong> the fasting day, from sunrise to sunrise. The day is spent in prayer, Vishnu Sahasranama or the Ekadashi katha, and many stay awake part of the night.</li>
<li><strong>Dwadashi (the day after):</strong> the fast is broken — this is called <em>parana</em>.</li>
</ul>
<p>The exact dates for the year, with the time each Ekadashi tithi begins and ends, are on our <a href="/ekadashi-2027">Ekadashi 2027 list</a>.</p>

<h2>Types of Ekadashi fast</h2>
<ul>
<li><strong>Nirjala:</strong> no food and no water. Kept by the strong-bodied, especially on Nirjala Ekadashi in Jyeshtha.</li>
<li><strong>Phalahar:</strong> fruit, milk, curd, nuts and fasting foods — the most common form.</li>
<li><strong>Ek-bhukt:</strong> one fasting meal in the day, for those who cannot go without food.</li>
</ul>
<p>Choose the form your health allows. The intention and the prayer are the heart of the vrat, not hardship.</p>

<h2>What to eat</h2>
<p>Fruits, milk and milk products, dry fruits, sabudana, singhara (water chestnut) flour, kuttu (buckwheat), rajgira, potato, sweet potato, arbi, cucumber, pumpkin and peanuts. Cook with ghee or groundnut oil and use sendha namak (rock salt) instead of common salt. Black pepper, jeera and green chilli are generally accepted.</p>

<h2>What to avoid</h2>
<p>All grains and pulses — rice above all, wheat, dal, besan and suji. Onion, garlic, non-vegetarian food and alcohol. Many also avoid common salt, turmeric and packaged foods that may contain grain flours. Avoid anger, arguments and sleeping in the day as far as possible; the vrat is as much about the mind as the stomach.</p>

<h2>Parana — breaking the fast</h2>
<ul>
<li>Break the fast on <strong>Dwadashi, after sunrise</strong>, and before Dwadashi tithi ends.</li>
<li>Avoid the first quarter of Dwadashi, called <em>Hari Vasar</em>; the morning after it is preferred.</li>
<li>Begin with tulsi water or a little of the prasad, then a light sattvik meal. Rice is usually eaten on Dwadashi.</li>
</ul>

<h2>Smarta and Vaishnava dates</h2>
<p>When Ekadashi is current at two sunrises, or Dashami runs into the early morning, Smarta households usually fast on the first day and Vaishnava followers (including ISKCON) often on the second. Follow your family or sampradaya tradition.</p>

<h2>Who should keep a lighter fast</h2>
<p>Children, the elderly, pregnant women and anyone who is unwell or on regular medication should keep a phalahar or one-meal fast, or simply observe the day with prayer. Never stop prescribed medicine for a fast.</p>

<p>Want to know which days and remedies suit your own chart? <a href="/vedic-astrology">Book a Vedic consultation</a> with Pt. Rajneesh Sharma.</p>
`.trim(),
    contentHi: `
<p>एकादशी, चंद्र मास के हर पक्ष की ग्यारहवीं तिथि, हिंदू पंचांग का सबसे ज़्यादा रखा जाने वाला व्रत है। यह महीने में दो बार आती है और भगवान विष्णु को समर्पित है। नियम सरल हैं, पर कुछ बातें — व्रत कब शुरू होता है, क्या नहीं खाया जाता और व्रत कब खोला जाता है — अक्सर उलझन पैदा करती हैं। परंपरा से यह व्रत ऐसे रखा जाता है।</p>

<h2>व्रत तीन दिन का होता है</h2>
<ul>
<li><strong>दशमी (एक दिन पहले):</strong> सूर्यास्त से पहले सादा, सात्विक भोजन करें और रात को प्याज़, लहसुन और भारी भोजन न लें।</li>
<li><strong>एकादशी:</strong> व्रत का दिन, सूर्योदय से सूर्योदय तक। दिन प्रार्थना, विष्णु सहस्रनाम या एकादशी कथा में बीतता है, और कई लोग रात का कुछ हिस्सा जागरण करते हैं।</li>
<li><strong>द्वादशी (अगला दिन):</strong> व्रत खोला जाता है — इसे <em>पारण</em> कहते हैं।</li>
</ul>
<p>साल की सटीक तारीखें, हर एकादशी तिथि के आरंभ और समाप्ति समय के साथ, हमारी <a href="/ekadashi-2027">एकादशी 2027 सूची</a> में हैं।</p>

<h2>एकादशी व्रत के प्रकार</h2>
<ul>
<li><strong>निर्जला:</strong> न अन्न, न जल। शारीरिक रूप से सक्षम लोग रखते हैं, ख़ासकर ज्येष्ठ की निर्जला एकादशी पर।</li>
<li><strong>फलाहार:</strong> फल, दूध, दही, मेवे और व्रत का भोजन — सबसे प्रचलित रूप।</li>
<li><strong>एकभुक्त:</strong> दिन में एक बार व्रत का भोजन, उनके लिए जो बिना भोजन नहीं रह सकते।</li>
</ul>
<p>जो रूप आपका स्वास्थ्य अनुमति दे, वही चुनें। व्रत का मूल भाव और प्रार्थना है, कष्ट नहीं।</p>

<h2>क्या खाएँ</h2>
<p>फल, दूध और दूध से बनी चीज़ें, मेवे, साबूदाना, सिंघाड़े का आटा, कुट्टू, राजगिरा, आलू, शकरकंद, अरबी, खीरा, कद्दू और मूँगफली। घी या मूँगफली के तेल में बनाएँ और साधारण नमक की जगह सेंधा नमक लें। काली मिर्च, जीरा और हरी मिर्च आमतौर पर मान्य हैं।</p>

<h2>क्या न खाएँ</h2>
<p>सभी अन्न और दालें — सबसे पहले चावल, फिर गेहूँ, दाल, बेसन और सूजी। प्याज़, लहसुन, मांसाहार और शराब। कई लोग साधारण नमक, हल्दी और ऐसे पैकेट वाले खाद्य भी नहीं लेते जिनमें अनाज का आटा हो सकता है। जहाँ तक हो सके क्रोध, विवाद और दिन में सोने से बचें; व्रत पेट के साथ मन का भी है।</p>

<h2>पारण — व्रत खोलना</h2>
<ul>
<li>व्रत <strong>द्वादशी को सूर्योदय के बाद</strong> और द्वादशी तिथि समाप्त होने से पहले खोलें।</li>
<li>द्वादशी का पहला चौथाई भाग, जिसे <em>हरि वासर</em> कहते हैं, टालें; उसके बाद की सुबह सबसे अच्छी मानी जाती है।</li>
<li>तुलसी जल या थोड़े प्रसाद से शुरुआत करें, फिर हल्का सात्विक भोजन। द्वादशी को आमतौर पर चावल खाया जाता है।</li>
</ul>

<h2>स्मार्त और वैष्णव तारीख</h2>
<p>जब एकादशी दो सूर्योदयों पर हो, या दशमी सुबह-सुबह तक चले, तो स्मार्त परिवार आमतौर पर पहले दिन और वैष्णव (इस्कॉन सहित) अक्सर दूसरे दिन व्रत रखते हैं। अपने परिवार या संप्रदाय की परंपरा मानें।</p>

<h2>किन्हें हल्का व्रत रखना चाहिए</h2>
<p>बच्चे, बुज़ुर्ग, गर्भवती महिलाएँ और जो बीमार हैं या नियमित दवा लेते हैं, वे फलाहार या एकभुक्त व्रत रखें, या केवल प्रार्थना से दिन मनाएँ। व्रत के लिए डॉक्टर की दी दवा कभी बंद न करें।</p>

<p>जानना चाहते हैं कि आपकी कुंडली के लिए कौन-से दिन और उपाय उचित हैं? पं. रजनीश शर्मा से <a href="/vedic-astrology">वैदिक परामर्श बुक करें</a>।</p>
`.trim(),
  },

  {
    slug: 'nakshatra-name-letters-baby-name',
    category: 'Vedic',
    title: 'Baby Name by Nakshatra: How the First Letter Is Chosen',
    titleHi: 'नक्षत्र से बच्चे का नाम: पहला अक्षर कैसे चुना जाता है',
    excerpt: 'Why Indian families choose a name from the birth nakshatra and its pada, how to find the right syllable, and what to do when the letter is hard to use.',
    excerptHi: 'भारतीय परिवार जन्म नक्षत्र और उसके चरण से नाम क्यों रखते हैं, सही अक्षर कैसे पता करें, और अक्षर कठिन हो तो क्या करें।',
    seoTitle: 'Baby Name by Nakshatra & Pada: Find the First Letter',
    metaDescription: 'How the nakshatra and pada at birth give the first syllable of a baby’s name (namakshar), how to find it from birth details, and options when the letter is difficult.',
    content: `
<p>In many Indian families the first letter of a child’s name is not chosen at random. It comes from the <strong>nakshatra</strong> the Moon was in at birth, and from the exact quarter of it — the <strong>pada</strong>. This name letter is called the <em>namakshar</em>, and the naming ceremony (namkaran) traditionally uses it.</p>

<h2>Why the nakshatra?</h2>
<p>The Moon’s position at birth is the most personal point in a Vedic chart: it gives the rashi, the nakshatra and the first dasha of life. The tradition holds that a name beginning with the sound of one’s own nakshatra pada is in harmony with the mind and brings the blessing of the nakshatra’s deity.</p>

<h2>How it works</h2>
<p>The zodiac is divided into 27 nakshatras of 13°20′, and each into four padas of 3°20′ — 108 padas in all. Each pada has its own syllable. For example:</p>
<ul>
<li><strong>Ashwini:</strong> Chu, Che, Cho, La</li>
<li><strong>Rohini:</strong> O, Va, Vi, Vu</li>
<li><strong>Pushya:</strong> Hu, He, Ho, Da</li>
<li><strong>Revati:</strong> De, Do, Cha, Chi</li>
</ul>
<p>A baby born with the Moon in Rohini pada 2 would get the syllable “Va” — names like Varun or Vasudha. The full table of all 27 nakshatras with their four syllables is on our <a href="/rashi-nakshatra-calculator">rashi and nakshatra calculator</a> page.</p>

<h2>Finding your baby’s letter</h2>
<p>You need the exact date, time and place of birth. The Moon moves through a pada in about six hours, so the birth time matters — a difference of even 20 minutes near the edge of a pada changes the letter. Use the time on the hospital record, enter it in the <a href="/rashi-nakshatra-calculator">calculator</a>, and it shows the nakshatra, the pada and the syllable.</p>

<h2>When the letter is difficult</h2>
<ul>
<li><strong>Use the rashi letters:</strong> some families choose from the broader set of letters for the Moon sign instead.</li>
<li><strong>Two names:</strong> a <em>naam</em> from the nakshatra letter used in rituals and horoscope matching, and a different everyday name.</li>
<li><strong>Close sounds:</strong> syllables like “Tha”, “Jha” or “Na” are often matched by names that begin with the nearest common sound — check with the family priest.</li>
</ul>

<h2>Is it compulsory?</h2>
<p>No. It is a tradition, and many happy, successful people have names that do not follow it. If you would like it, though, it is a simple way to connect the name with the moment of birth.</p>

<p>For a full horoscope of the newborn — the lagna, planets, dasha and an auspicious date for the naming ceremony — <a href="/vedic-astrology">consult Pt. Rajneesh Sharma</a>.</p>
`.trim(),
    contentHi: `
<p>कई भारतीय परिवारों में बच्चे के नाम का पहला अक्षर यूँ ही नहीं चुना जाता। यह जन्म के समय चंद्रमा जिस <strong>नक्षत्र</strong> में था, और उसके ठीक किस भाग — <strong>चरण</strong> — में था, उससे आता है। इस अक्षर को <em>नामाक्षर</em> कहते हैं, और नामकरण संस्कार में परंपरा से इसी का उपयोग होता है।</p>

<h2>नक्षत्र ही क्यों?</h2>
<p>जन्म के समय चंद्रमा की स्थिति वैदिक कुंडली का सबसे निजी बिंदु है: इससे राशि, नक्षत्र और जीवन की पहली दशा मिलती है। परंपरा के अनुसार अपने नक्षत्र चरण की ध्वनि से शुरू होने वाला नाम मन के साथ तालमेल में रहता है और नक्षत्र के देवता का आशीर्वाद लाता है।</p>

<h2>यह कैसे काम करता है</h2>
<p>राशिचक्र 13°20′ के 27 नक्षत्रों में बँटा है, और हर नक्षत्र 3°20′ के चार चरणों में — कुल 108 चरण। हर चरण का अपना अक्षर है। जैसे:</p>
<ul>
<li><strong>अश्विनी:</strong> चु, चे, चो, ला</li>
<li><strong>रोहिणी:</strong> ओ, वा, वी, वू</li>
<li><strong>पुष्य:</strong> हु, हे, हो, डा</li>
<li><strong>रेवती:</strong> दे, दो, चा, ची</li>
</ul>
<p>जिस बच्चे के जन्म पर चंद्रमा रोहिणी के दूसरे चरण में हो, उसे “वा” अक्षर मिलेगा — वरुण या वसुधा जैसे नाम। सभी 27 नक्षत्रों के चारों अक्षरों की पूरी तालिका हमारे <a href="/rashi-nakshatra-calculator">राशि और नक्षत्र कैलकुलेटर</a> पेज पर है।</p>

<h2>अपने बच्चे का अक्षर कैसे जानें</h2>
<p>जन्म की सही तारीख, समय और स्थान चाहिए। चंद्रमा एक चरण लगभग छह घंटे में पार करता है, इसलिए जन्म समय मायने रखता है — चरण की सीमा के पास 20 मिनट का अंतर भी अक्षर बदल देता है। अस्पताल के रिकॉर्ड वाला समय लें, उसे <a href="/rashi-nakshatra-calculator">कैलकुलेटर</a> में डालें, और वह नक्षत्र, चरण और अक्षर दिखा देगा।</p>

<h2>अक्षर कठिन हो तो</h2>
<ul>
<li><strong>राशि के अक्षर लें:</strong> कुछ परिवार चंद्र राशि के बड़े अक्षर-समूह में से नाम चुनते हैं।</li>
<li><strong>दो नाम:</strong> नक्षत्र अक्षर से एक <em>नाम</em> जो पूजा-पाठ और कुंडली मिलान में चलता है, और रोज़ के लिए अलग नाम।</li>
<li><strong>मिलती ध्वनि:</strong> “थ”, “झ” या “ञ” जैसे अक्षरों के लिए अक्सर सबसे नज़दीकी आम ध्वनि से शुरू होने वाला नाम चुना जाता है — परिवार के पुरोहित से पूछ लें।</li>
</ul>

<h2>क्या यह ज़रूरी है?</h2>
<p>नहीं। यह परंपरा है, और कई सुखी और सफल लोगों के नाम इसके अनुसार नहीं हैं। अगर आप चाहें, तो यह नाम को जन्म के क्षण से जोड़ने का सरल तरीका है।</p>

<p>नवजात की पूरी कुंडली — लग्न, ग्रह, दशा और नामकरण संस्कार का शुभ दिन — के लिए <a href="/vedic-astrology">पं. रजनीश शर्मा से परामर्श लें</a>।</p>
`.trim(),
  },

  {
    slug: 'staircase-vastu-direction-tips',
    category: 'Vastu',
    title: 'Staircase Vastu: Best Direction, Turning and What to Avoid',
    titleHi: 'सीढ़ियों का वास्तु: सही दिशा, घुमाव और किन बातों से बचें',
    excerpt: 'Where a staircase should go in a house, which way it should climb and turn, the number of steps, and simple corrections for a staircase in the wrong zone.',
    excerptHi: 'घर में सीढ़ियाँ कहाँ हों, किस दिशा में चढ़ें और मुड़ें, सीढ़ियों की संख्या, और ग़लत ज़ोन में बनी सीढ़ियों के सरल सुधार।',
    seoTitle: 'Staircase Vastu: Best Direction, Steps & Remedies',
    metaDescription: 'Staircase Vastu guide: best zones (south, west, south-west), clockwise climbing, odd number of steps, what to keep under the stairs and remedies without demolition.',
    content: `
<p>A staircase is heavy, and it carries movement up and down the house. In Vastu Shastra that makes its position important: in the right zone it supports stability and growth, in the wrong one it is thought to drain energy from the centre or the north-east of the home.</p>

<h2>The best zones</h2>
<ul>
<li><strong>South, west and south-west</strong> are the best places for an internal staircase — these zones can carry weight.</li>
<li><strong>South-east and north-west</strong> are acceptable.</li>
<li><strong>Avoid the north-east</strong> and the <strong>centre of the house (Brahmasthan)</strong>. A staircase here is one of the more serious Vastu faults.</li>
</ul>

<h2>Which way it should climb</h2>
<p>A person climbing should move from north to south or from east to west, so that they climb towards the heavier south or west. Where the staircase turns, it should turn <strong>clockwise</strong>. Spiral staircases are best avoided inside the home; if one is needed, keep it outside and turning clockwise.</p>

<h2>Steps and landings</h2>
<ul>
<li>Traditionally the number of steps in a flight is odd — 9, 11, 15, 17 or 21 — so that one starts and ends on the right foot.</li>
<li>Keep risers closed rather than open, and make every step the same height.</li>
<li>Good light at the top and bottom, and no broken or loose steps.</li>
</ul>

<h2>Under the staircase</h2>
<p>Use the space for storage of things that are not used daily. Avoid putting a pooja room, kitchen, toilet or a study table under the stairs. A small, tidy store is the best use.</p>

<h2>If the staircase is in the wrong zone</h2>
<p>Breaking a staircase is rarely practical. Common corrections include:</p>
<ul>
<li>Keeping the area very well lit and clutter-free.</li>
<li>Placing a Vastu-corrective yantra or a metal strip as advised after an inspection of the plan.</li>
<li>Using heavier furniture in the south-west to balance a staircase in the north-east.</li>
</ul>
<p>The right remedy depends on the whole layout, so it is worth having the plan checked. See also <a href="/blog/vastu-remedies-without-demolition">Vastu remedies without demolition</a>.</p>

<p>Building or buying a home? Send the floor plan for an <a href="/online-vastu-consultation">online Vastu consultation</a>, or book a <a href="/vastu-consultant-jaipur">site visit in Jaipur</a>.</p>
`.trim(),
    contentHi: `
<p>सीढ़ियाँ भारी होती हैं और घर में ऊपर-नीचे की आवाजाही इन्हीं से होती है। वास्तु शास्त्र में इसीलिए इनकी जगह महत्वपूर्ण है: सही ज़ोन में ये स्थिरता और प्रगति देती हैं, ग़लत ज़ोन में माना जाता है कि ये घर के केंद्र या उत्तर-पूर्व की ऊर्जा कम करती हैं।</p>

<h2>सबसे अच्छे ज़ोन</h2>
<ul>
<li>अंदर की सीढ़ियों के लिए <strong>दक्षिण, पश्चिम और दक्षिण-पश्चिम</strong> सबसे अच्छे हैं — ये ज़ोन भार उठा सकते हैं।</li>
<li><strong>दक्षिण-पूर्व और उत्तर-पश्चिम</strong> ठीक हैं।</li>
<li><strong>उत्तर-पूर्व</strong> और <strong>घर के केंद्र (ब्रह्मस्थान)</strong> से बचें। यहाँ सीढ़ियाँ वास्तु का गंभीर दोष मानी जाती हैं।</li>
</ul>

<h2>किस दिशा में चढ़ें</h2>
<p>चढ़ने वाला उत्तर से दक्षिण या पूर्व से पश्चिम की ओर जाए, ताकि वह भारी दक्षिण या पश्चिम की ओर चढ़े। जहाँ सीढ़ियाँ मुड़ें, वहाँ <strong>घड़ी की दिशा में (क्लॉकवाइज़)</strong> मुड़ें। घर के अंदर गोल (स्पाइरल) सीढ़ियों से बचें; ज़रूरी हो तो बाहर बनाएँ और क्लॉकवाइज़ घुमाव रखें।</p>

<h2>सीढ़ियाँ और लैंडिंग</h2>
<ul>
<li>परंपरा से एक फ़्लाइट में सीढ़ियों की संख्या विषम होती है — 9, 11, 15, 17 या 21 — ताकि शुरुआत और अंत दाएँ पैर से हो।</li>
<li>सीढ़ियों के बीच खुली जगह की बजाय बंद राइज़र रखें, और हर सीढ़ी की ऊँचाई एक जैसी हो।</li>
<li>ऊपर और नीचे अच्छी रोशनी हो, और कोई सीढ़ी टूटी या ढीली न हो।</li>
</ul>

<h2>सीढ़ियों के नीचे</h2>
<p>इस जगह को रोज़ काम न आने वाले सामान के भंडार के लिए इस्तेमाल करें। सीढ़ियों के नीचे पूजा कक्ष, रसोई, शौचालय या पढ़ाई की मेज़ न रखें। छोटा, साफ़-सुथरा स्टोर सबसे अच्छा उपयोग है।</p>

<h2>सीढ़ियाँ ग़लत ज़ोन में हों तो</h2>
<p>सीढ़ियाँ तोड़ना शायद ही व्यावहारिक हो। आम सुधार:</p>
<ul>
<li>उस जगह को बहुत अच्छी रोशनी में और बिना अव्यवस्था के रखना।</li>
<li>नक्शा देखकर दी गई सलाह के अनुसार वास्तु-सुधार यंत्र या धातु की पट्टी लगाना।</li>
<li>उत्तर-पूर्व की सीढ़ियों का संतुलन बनाने के लिए दक्षिण-पश्चिम में भारी फ़र्नीचर रखना।</li>
</ul>
<p>सही उपाय पूरे नक्शे पर निर्भर करता है, इसलिए नक्शा दिखा लेना अच्छा है। देखें <a href="/blog/vastu-remedies-without-demolition">बिना तोड़-फोड़ के वास्तु उपाय</a>।</p>

<p>घर बना या ख़रीद रहे हैं? <a href="/online-vastu-consultation">ऑनलाइन वास्तु परामर्श</a> के लिए फ्लोर प्लान भेजें, या <a href="/vastu-consultant-jaipur">जयपुर में साइट विज़िट</a> बुक करें।</p>
`.trim(),
  },

  {
    slug: 'moon-sign-rashi-vs-sun-sign',
    category: 'Vedic',
    title: 'Moon Sign vs Sun Sign: Why Your Rashi Is Different',
    titleHi: 'चंद्र राशि बनाम सूर्य राशि: आपकी राशि अलग क्यों है',
    excerpt: 'Why Vedic astrology goes by the Moon sign, why the Vedic zodiac is about 24° behind the western one, and which sign to read for your daily horoscope.',
    excerptHi: 'वैदिक ज्योतिष चंद्र राशि से क्यों चलता है, वैदिक राशिचक्र पश्चिमी से लगभग 24° पीछे क्यों है, और दैनिक राशिफल के लिए कौन-सी राशि देखें।',
    seoTitle: 'Moon Sign vs Sun Sign: Which Is Your Real Rashi?',
    metaDescription: 'Moon sign vs sun sign explained: why Indian astrology uses the Moon’s sign, the sidereal vs tropical zodiac, the ayanamsa, and how to find your rashi.',
    content: `
<p>Many people are surprised when an Indian astrologer tells them their rashi. A person who is a “Leo” in magazines may be told they are Vrishabha (Taurus), or a “Capricorn” may be Kumbha. Both answers can be right — they are measuring different things.</p>

<h2>Two differences, not one</h2>
<p><strong>1. Which planet.</strong> Western sun-sign astrology goes by the Sun’s sign at birth. In Vedic astrology your <em>rashi</em> is the sign of the <strong>Moon</strong>. The Moon stands for the mind and emotions, and the daily panchang, rashifal, Sade Sati and kundli matching all use it.</p>
<p><strong>2. Which zodiac.</strong> The western (tropical) zodiac starts from the spring equinox. The Vedic (sidereal) zodiac is fixed to the stars. Because of the slow precession of the Earth’s axis, the two have drifted apart by about 24° today — this gap is called the <em>ayanamsa</em>. So even the Sun’s sign is often one sign earlier in the Vedic chart.</p>

<h2>A quick example</h2>
<p>Someone born on 15 August has the Sun in Leo in the western zodiac, but in Cancer (Karka) in the Vedic zodiac. If the Moon that day was in Taurus, their Vedic rashi is Vrishabha — a third, different sign.</p>

<h2>Which one should I read?</h2>
<ul>
<li>For Indian <strong>rashifal</strong>, Sade Sati and transits — read your <strong>Moon sign</strong>.</li>
<li>Many astrologers also read from the <strong>Lagna</strong> (ascendant), which is often even more telling for events.</li>
<li>Western horoscopes in newspapers use the tropical Sun sign; they belong to a different system.</li>
</ul>

<h2>Find your rashi</h2>
<p>The Moon changes sign about every two and a quarter days, so the date usually decides it — but near a change, the time of birth matters. Enter your details in our free <a href="/rashi-nakshatra-calculator">rashi and nakshatra calculator</a>; it gives the Moon sign, the nakshatra and pada, the Vedic sun sign and the lagna.</p>

<h2>Why the Moon matters so much</h2>
<p>The Moon moves fastest of all the grahas, so it times events through the Vimshottari dasha, which starts from the Moon’s nakshatra. Its strength in the chart shows emotional balance, and its sign is the base for Sade Sati — Saturn passing over the sign before, the sign of, and the sign after the Moon. See <a href="/blog/shani-sade-sati-meaning-remedies">Shani Sade Sati: meaning and remedies</a>.</p>

<p>For a full reading of your Moon, lagna and running dasha, <a href="/vedic-astrology">book a consultation</a>.</p>
`.trim(),
    contentHi: `
<p>भारतीय ज्योतिषी जब किसी को उसकी राशि बताते हैं, तो कई लोग हैरान हो जाते हैं। जो व्यक्ति पत्रिकाओं में “लियो” है, उसकी राशि वृषभ निकल सकती है, या “कैप्रिकॉर्न” की राशि कुंभ। दोनों उत्तर सही हो सकते हैं — वे अलग चीज़ें माप रहे हैं।</p>

<h2>एक नहीं, दो अंतर</h2>
<p><strong>1. कौन-सा ग्रह।</strong> पश्चिमी सन-साइन ज्योतिष जन्म के समय सूर्य की राशि से चलता है। वैदिक ज्योतिष में आपकी <em>राशि</em> <strong>चंद्रमा</strong> की राशि है। चंद्रमा मन और भावनाओं का कारक है, और दैनिक पंचांग, राशिफल, साढ़ेसाती और कुंडली मिलान सब इसी से चलते हैं।</p>
<p><strong>2. कौन-सा राशिचक्र।</strong> पश्चिमी (सायन) राशिचक्र वसंत विषुव से शुरू होता है। वैदिक (निरयन) राशिचक्र तारों से जुड़ा है। पृथ्वी की धुरी के धीमे पुरस्सरण के कारण आज दोनों में लगभग 24° का अंतर है — इसे <em>अयनांश</em> कहते हैं। इसलिए वैदिक कुंडली में सूर्य की राशि भी अक्सर एक राशि पीछे होती है।</p>

<h2>एक उदाहरण</h2>
<p>15 अगस्त को जन्मे व्यक्ति का सूर्य पश्चिमी राशिचक्र में सिंह (लियो) में होता है, पर वैदिक राशिचक्र में कर्क में। अगर उस दिन चंद्रमा वृषभ में था, तो उसकी वैदिक राशि वृषभ है — तीसरी, अलग राशि।</p>

<h2>कौन-सी राशि पढ़ें?</h2>
<ul>
<li>भारतीय <strong>राशिफल</strong>, साढ़ेसाती और गोचर के लिए — अपनी <strong>चंद्र राशि</strong> पढ़ें।</li>
<li>कई ज्योतिषी <strong>लग्न</strong> से भी फल देखते हैं, जो घटनाओं के लिए अक्सर और ज़्यादा बताता है।</li>
<li>अख़बारों के पश्चिमी राशिफल सायन सूर्य राशि से होते हैं; वे अलग पद्धति के हैं।</li>
</ul>

<h2>अपनी राशि जानें</h2>
<p>चंद्रमा लगभग सवा दो दिन में राशि बदलता है, इसलिए अक्सर तारीख से ही राशि तय हो जाती है — पर बदलाव के पास जन्म समय मायने रखता है। हमारे मुफ़्त <a href="/rashi-nakshatra-calculator">राशि और नक्षत्र कैलकुलेटर</a> में अपना विवरण डालें; यह चंद्र राशि, नक्षत्र और चरण, वैदिक सूर्य राशि और लग्न बताता है।</p>

<h2>चंद्रमा इतना महत्वपूर्ण क्यों</h2>
<p>चंद्रमा सभी ग्रहों में सबसे तेज़ चलता है, इसलिए विंशोत्तरी दशा से घटनाओं का समय बताता है, जो चंद्रमा के नक्षत्र से शुरू होती है। कुंडली में इसका बल भावनात्मक संतुलन दिखाता है, और इसकी राशि साढ़ेसाती का आधार है — शनि का चंद्र राशि से पहले, उसी और उसके बाद वाली राशि से गुज़रना। देखें <a href="/blog/shani-sade-sati-meaning-remedies">शनि साढ़ेसाती: अर्थ और उपाय</a>।</p>

<p>अपने चंद्रमा, लग्न और चल रही दशा के पूरे विश्लेषण के लिए <a href="/vedic-astrology">परामर्श बुक करें</a>।</p>
`.trim(),
  },

  {
    slug: 'how-to-choose-shubh-muhurat',
    category: 'Vedic',
    title: 'How a Shubh Muhurat Is Chosen: Tithi, Nakshatra, Lagna and Your Chart',
    titleHi: 'शुभ मुहूर्त कैसे चुना जाता है: तिथि, नक्षत्र, लग्न और आपकी कुंडली',
    excerpt: 'What an astrologer checks before fixing a muhurat for marriage, griha pravesh, a new business or a vehicle — and what you can check yourself.',
    excerptHi: 'विवाह, गृह प्रवेश, नए व्यापार या वाहन के लिए मुहूर्त तय करने से पहले ज्योतिषी क्या देखते हैं — और आप ख़ुद क्या देख सकते हैं।',
    seoTitle: 'How to Choose a Shubh Muhurat: What Astrologers Check',
    metaDescription: 'How a shubh muhurat is fixed: panchang shuddhi (tithi, vara, nakshatra, yoga, karana), Rahu Kaal and Bhadra, the lagna, and matching it to your own birth chart.',
    content: `
<p>A muhurat is a window of time chosen so that a new beginning starts under favourable conditions. Families ask for one for marriage, griha pravesh, a business opening, buying a vehicle or property, and many other milestones. Here is what goes into choosing it — and why two astrologers can still give different times.</p>

<h2>Step 1: The panchang of the day</h2>
<p>The five limbs of the day are checked first:</p>
<ul>
<li><strong>Tithi:</strong> Rikta tithis (Chaturthi, Navami, Chaturdashi) and Amavasya are avoided for most beginnings.</li>
<li><strong>Vara:</strong> each task has preferred weekdays — for example Thursday and Friday for many auspicious ceremonies.</li>
<li><strong>Nakshatra:</strong> fixed nakshatras like Rohini and the Uttaras suit permanent things such as house-warming; movable ones suit travel and vehicles.</li>
<li><strong>Yoga and karana:</strong> Vyatipata and Vaidhriti yoga, and Vishti karana (Bhadra), are avoided.</li>
</ul>
<p>You can see all five for any date on our <a href="/aaj-ka-panchang">Aaj Ka Panchang</a> page.</p>

<h2>Step 2: Times to avoid within the day</h2>
<p>Rahu Kaal, Yamaganda and Gulika Kaal are left out, and the Choghadiya is used to pick a good slot for short tasks. See today’s timings on the <a href="/rahu-kaal-jaipur">Rahu Kaal and Choghadiya</a> page. Abhijit muhurat around midday is considered good for most work.</p>

<h2>Step 3: The season and larger factors</h2>
<p>Some periods are avoided altogether for certain ceremonies — for marriage, Chaturmas (from Devshayani to Devutthana Ekadashi), Kharmas when the Sun is in Sagittarius or Pisces, and the times when Jupiter or Venus are combust.</p>

<h2>Step 4: The lagna at that moment</h2>
<p>The rising sign at the start time matters a great deal. A strong lagna with benefics well placed, and the 8th house empty, is preferred. Because the lagna changes about every two hours, this is what narrows a good day down to a precise time.</p>

<h2>Step 5: Your own chart</h2>
<p>A muhurat is finally matched to the people involved — the Tara bala and Chandra bala from their birth nakshatra and rashi, and their running dasha. A date that is excellent for one person can be ordinary for another. This is why a general “good date” from a calendar is only a starting point.</p>

<h2>What you can do yourself</h2>
<ul>
<li>Avoid Amavasya, Rahu Kaal and Bhadra for small new starts.</li>
<li>Prefer a Shukla Paksha day with a good tithi and nakshatra.</li>
<li>For big events, ask for a muhurat made for your chart.</li>
</ul>

<p>Planning a marriage, griha pravesh or business launch? <a href="/vedic-astrology">Ask Pt. Rajneesh Sharma for a muhurat</a> based on your birth details.</p>
`.trim(),
    contentHi: `
<p>मुहूर्त समय की वह खिड़की है जो इसलिए चुनी जाती है कि कोई नई शुरुआत अनुकूल स्थितियों में हो। परिवार विवाह, गृह प्रवेश, व्यापार शुरू करने, वाहन या संपत्ति ख़रीदने और कई दूसरे अवसरों के लिए मुहूर्त पूछते हैं। इसे चुनने में क्या देखा जाता है — और दो ज्योतिषी फिर भी अलग समय क्यों बता सकते हैं, यह रहा।</p>

<h2>चरण 1: दिन का पंचांग</h2>
<p>सबसे पहले दिन के पाँच अंग देखे जाते हैं:</p>
<ul>
<li><strong>तिथि:</strong> रिक्ता तिथियाँ (चतुर्थी, नवमी, चतुर्दशी) और अमावस्या ज़्यादातर शुरुआतों में टाली जाती हैं।</li>
<li><strong>वार:</strong> हर काम के लिए पसंदीदा वार हैं — जैसे कई शुभ संस्कारों के लिए गुरुवार और शुक्रवार।</li>
<li><strong>नक्षत्र:</strong> रोहिणी और उत्तरा जैसे स्थिर नक्षत्र गृह प्रवेश जैसे स्थायी कामों के लिए, और चर नक्षत्र यात्रा और वाहन के लिए ठीक हैं।</li>
<li><strong>योग और करण:</strong> व्यतीपात और वैधृति योग, और विष्टि करण (भद्रा) टाले जाते हैं।</li>
</ul>
<p>किसी भी तारीख के पाँचों अंग हमारे <a href="/aaj-ka-panchang">आज का पंचांग</a> पेज पर देख सकते हैं।</p>

<h2>चरण 2: दिन के भीतर टालने वाले समय</h2>
<p>राहु काल, यमगंड और गुलिक काल छोड़ दिए जाते हैं, और छोटे कामों के लिए चौघड़िया से अच्छा समय चुना जाता है। आज के समय <a href="/rahu-kaal-jaipur">राहु काल और चौघड़िया</a> पेज पर देखें। दोपहर के आसपास का अभिजीत मुहूर्त ज़्यादातर कामों के लिए अच्छा माना जाता है।</p>

<h2>चरण 3: मौसम और बड़े कारक</h2>
<p>कुछ अवधियाँ कुछ संस्कारों के लिए पूरी तरह टाली जाती हैं — विवाह के लिए चातुर्मास (देवशयनी से देवउठनी एकादशी तक), खरमास जब सूर्य धनु या मीन में हो, और गुरु या शुक्र के अस्त होने का समय।</p>

<h2>चरण 4: उस क्षण का लग्न</h2>
<p>शुरुआत के समय उदय हो रही राशि बहुत मायने रखती है। मज़बूत लग्न, शुभ ग्रह अच्छी स्थिति में और आठवाँ भाव ख़ाली — यह पसंद किया जाता है। लग्न लगभग हर दो घंटे में बदलता है, इसलिए यही एक अच्छे दिन को सटीक समय तक सीमित करता है।</p>

<h2>चरण 5: आपकी अपनी कुंडली</h2>
<p>अंत में मुहूर्त संबंधित लोगों से मिलाया जाता है — उनके जन्म नक्षत्र और राशि से तारा बल और चंद्र बल, और उनकी चल रही दशा। जो तारीख एक व्यक्ति के लिए बहुत अच्छी हो, वह दूसरे के लिए साधारण हो सकती है। इसीलिए कैलेंडर की सामान्य “अच्छी तारीख” सिर्फ़ शुरुआत है।</p>

<h2>आप ख़ुद क्या कर सकते हैं</h2>
<ul>
<li>छोटी नई शुरुआत के लिए अमावस्या, राहु काल और भद्रा से बचें।</li>
<li>अच्छी तिथि और नक्षत्र वाला शुक्ल पक्ष का दिन चुनें।</li>
<li>बड़े अवसरों के लिए अपनी कुंडली के अनुसार बना मुहूर्त पूछें।</li>
</ul>

<p>विवाह, गृह प्रवेश या व्यापार की शुरुआत की योजना है? अपने जन्म विवरण के आधार पर <a href="/vedic-astrology">पं. रजनीश शर्मा से मुहूर्त पूछें</a>।</p>
`.trim(),
  },

  {
    slug: 'study-room-vastu-for-children',
    category: 'Vastu',
    title: 'Study Room Vastu for Children: Direction, Desk and Colours',
    titleHi: 'बच्चों के पढ़ाई के कमरे का वास्तु: दिशा, मेज़ और रंग',
    excerpt: 'Which zone suits a study room, which way a child should face while studying, where to place the desk and bookshelf, and the colours that help concentration.',
    excerptHi: 'पढ़ाई के कमरे के लिए कौन-सा ज़ोन ठीक है, पढ़ते समय बच्चे का मुख किधर हो, मेज़ और किताबों की अलमारी कहाँ रखें, और एकाग्रता के लिए कौन-से रंग।',
    seoTitle: 'Study Room Vastu: Best Direction to Face While Studying',
    metaDescription: 'Study room Vastu for children: best zones, facing east or north while studying, desk and bookshelf placement, colours, lighting and what to keep away from the desk.',
    content: `
<p>Exams, coaching and screens leave children with little room to focus. Vastu cannot replace hard work, but a well-placed study corner removes small distractions and supports a calm, steady mind. These are the main points we check for a child’s study area.</p>

<h2>The best zone</h2>
<ul>
<li><strong>East, north-east and north</strong> are the preferred zones for study. The north-east is linked with clarity and learning.</li>
<li><strong>West</strong> is a good second choice, especially for older students.</li>
<li>Avoid studying in the <strong>south-west corner</strong> if it is the parents’ zone, and avoid a desk under a beam or the staircase.</li>
</ul>

<h2>Which way to face</h2>
<p>The child should face <strong>east or north</strong> while studying. Sitting with the back to the door is unsettling — place the desk so the door is visible to the side. A solid wall behind the chair gives support; avoid sitting with the back to a window.</p>

<h2>The desk and bookshelf</h2>
<ul>
<li>A square or rectangular desk, not round or irregular, and big enough to keep clear.</li>
<li>Keep the bookshelf on the south or west wall; avoid heavy shelves above the head.</li>
<li>Keep the desk tidy — only the books for the current subject on it.</li>
<li>A table lamp on the south-east side of the desk.</li>
</ul>

<h2>Colours and light</h2>
<p>Light green, light yellow, cream and soft blue suit a study room. Avoid dark, loud colours and busy patterns. Daylight from the east or north is ideal; at night use steady white light without glare.</p>

<h2>Keep away from the desk</h2>
<p>Television, gaming consoles, mirrors facing the desk, and clutter under it. Keep phones out of reach during study hours. If the study area is in the bedroom, keep the bed and desk clearly separate.</p>

<h2>Supports from tradition</h2>
<p>Many families keep a picture of Maa Saraswati or Lord Ganesha in the north-east of the room, and a <a href="/yantra-shop/saraswati-yantra">Saraswati Yantra</a> on the study table is a traditional support for memory and concentration. A child’s horoscope can also show which subjects and fields come naturally — see <a href="/blog/career-astrology-10th-house">career astrology and the 10th house</a>.</p>

<p>Setting up a new home or room? Send the plan for an <a href="/online-vastu-consultation">online Vastu consultation</a>.</p>
`.trim(),
    contentHi: `
<p>परीक्षा, कोचिंग और स्क्रीन के बीच बच्चों के पास ध्यान लगाने की जगह कम रह जाती है। वास्तु मेहनत की जगह नहीं ले सकता, पर पढ़ाई की सही जगह छोटे-छोटे भटकाव हटाती है और मन को शांत और स्थिर रखने में मदद करती है। बच्चे की पढ़ाई की जगह में हम मुख्य रूप से ये बातें देखते हैं।</p>

<h2>सबसे अच्छा ज़ोन</h2>
<ul>
<li>पढ़ाई के लिए <strong>पूर्व, उत्तर-पूर्व और उत्तर</strong> पसंदीदा ज़ोन हैं। उत्तर-पूर्व स्पष्टता और ज्ञान से जुड़ा है।</li>
<li><strong>पश्चिम</strong> दूसरा अच्छा विकल्प है, ख़ासकर बड़े विद्यार्थियों के लिए।</li>
<li>अगर <strong>दक्षिण-पश्चिम कोना</strong> माता-पिता का ज़ोन है तो वहाँ पढ़ाई से बचें, और बीम या सीढ़ियों के नीचे मेज़ न रखें।</li>
</ul>

<h2>मुख किधर हो</h2>
<p>पढ़ते समय बच्चे का मुख <strong>पूर्व या उत्तर</strong> की ओर हो। दरवाज़े की ओर पीठ करके बैठना मन को अस्थिर करता है — मेज़ ऐसे रखें कि दरवाज़ा बगल से दिखे। कुर्सी के पीछे ठोस दीवार सहारा देती है; खिड़की की ओर पीठ करके बैठने से बचें।</p>

<h2>मेज़ और किताबों की अलमारी</h2>
<ul>
<li>चौकोर या आयताकार मेज़, गोल या टेढ़ी-मेढ़ी नहीं, और इतनी बड़ी कि साफ़ रखी जा सके।</li>
<li>किताबों की अलमारी दक्षिण या पश्चिम की दीवार पर रखें; सिर के ऊपर भारी शेल्फ़ न हो।</li>
<li>मेज़ साफ़ रखें — उस पर सिर्फ़ अभी पढ़े जा रहे विषय की किताबें हों।</li>
<li>टेबल लैंप मेज़ के दक्षिण-पूर्व हिस्से में।</li>
</ul>

<h2>रंग और रोशनी</h2>
<p>हल्का हरा, हल्का पीला, क्रीम और हल्का नीला पढ़ाई के कमरे के लिए ठीक हैं। गहरे, तेज़ रंग और भड़कीले पैटर्न से बचें। पूर्व या उत्तर से आती दिन की रोशनी सबसे अच्छी है; रात को बिना चकाचौंध वाली स्थिर सफ़ेद रोशनी लें।</p>

<h2>मेज़ से दूर रखें</h2>
<p>टीवी, गेमिंग कंसोल, मेज़ के सामने का आईना और मेज़ के नीचे का कबाड़। पढ़ाई के समय फ़ोन पहुँच से दूर रखें। अगर पढ़ाई की जगह शयनकक्ष में है, तो बिस्तर और मेज़ साफ़ तौर पर अलग रखें।</p>

<h2>परंपरा से सहायता</h2>
<p>कई परिवार कमरे के उत्तर-पूर्व में माँ सरस्वती या भगवान गणेश का चित्र रखते हैं, और पढ़ाई की मेज़ पर <a href="/yantra-shop/saraswati-yantra">सरस्वती यंत्र</a> स्मरण शक्ति और एकाग्रता के लिए परंपरागत सहायक है। बच्चे की कुंडली यह भी दिखा सकती है कि कौन-से विषय और क्षेत्र उसे स्वाभाविक रूप से आते हैं — देखें <a href="/blog/career-astrology-10th-house">करियर ज्योतिष और दशम भाव</a>।</p>

<p>नया घर या कमरा तैयार कर रहे हैं? <a href="/online-vastu-consultation">ऑनलाइन वास्तु परामर्श</a> के लिए नक्शा भेजें।</p>
`.trim(),
  },

  {
    slug: 'makar-sankranti-2027-date-punya-kaal',
    category: 'Vedic',
    title: 'Makar Sankranti 2027: Date, Sankranti Time and Punya Kaal',
    titleHi: 'मकर संक्रांति 2027: तारीख, संक्रांति का समय और पुण्य काल',
    excerpt: 'Why Makar Sankranti falls on 15 January in 2027, when the Sun enters Makara, how the punya kaal is decided, and what is done on the day.',
    excerptHi: '2027 में मकर संक्रांति 15 जनवरी को क्यों है, सूर्य मकर में कब प्रवेश करता है, पुण्य काल कैसे तय होता है, और इस दिन क्या किया जाता है।',
    seoTitle: 'Makar Sankranti 2027 Date, Time & Punya Kaal',
    metaDescription: 'Makar Sankranti 2027 is on Friday, 15 January: the Sun enters Makara at about 9:11 PM IST on 14 January, so the punya kaal is from sunrise on the 15th. Rituals and meaning.',
    content: `
<p>Makar Sankranti marks the Sun’s entry into Makara (Capricorn) in the sidereal zodiac. Unlike most Hindu festivals it follows the Sun, not the Moon, which is why it comes on 14 or 15 January almost every year. In <strong>2027 it falls on Friday, 15 January</strong>.</p>

<h2>Why the 15th and not the 14th?</h2>
<p>By our calculation the Sun enters Makara at about <strong>9:11 PM IST on Thursday, 14 January 2027</strong> — after sunset. When the Sankranti moment falls after sunset, the punya kaal (the auspicious time for bathing and charity) moves to the next day. So snan, daan and puja are done on the morning of <strong>15 January</strong>. Published panchangs give the moment between about 9:10 and 9:14 PM; the small difference comes from the method used.</p>

<h2>Punya kaal and maha punya kaal</h2>
<p>The punya kaal on 15 January begins at sunrise — around 7:17 AM in Jaipur — and the first hours of the morning, the <em>maha punya kaal</em>, are considered the most meritorious. Exact windows differ by city because sunrise does; check the local panchang or our <a href="/aaj-ka-panchang">Aaj Ka Panchang</a> page for your city’s sunrise.</p>

<h2>Why the date shifts slowly</h2>
<p>A hundred years ago Makar Sankranti usually fell on 13 or 14 January. The sidereal year is about 20 minutes longer than the calendar year, so the Sankranti moment drifts a little later each year, and the festival is moving from the 14th towards the 15th.</p>

<h2>What is done on the day</h2>
<ul>
<li><strong>Snan:</strong> a holy bath, in a river where possible, or with a few drops of Ganga jal at home.</li>
<li><strong>Surya arghya:</strong> water offered to the rising Sun with red flowers and akshat.</li>
<li><strong>Daan:</strong> til (sesame), jaggery, khichdi, blankets and warm clothes given in charity.</li>
<li><strong>Food:</strong> til-gud laddoos, khichdi, and in Rajasthan, til ki patti and pheeni.</li>
<li><strong>Kites:</strong> Jaipur’s skies fill with kites from the morning — one of the city’s best-loved festivals.</li>
</ul>

<h2>Uttarayan and Kharmas</h2>
<p>Makar Sankranti also ends <em>Kharmas</em>, the month when the Sun is in Dhanu (Sagittarius) and auspicious ceremonies like marriage are avoided. The Sun’s northward half of the year, Uttarayan, is traditionally associated with the start of the season for weddings and new ventures — see <a href="/blog/how-to-choose-shubh-muhurat">how a shubh muhurat is chosen</a>.</p>

<p>For a muhurat for a wedding, griha pravesh or new venture after Sankranti, <a href="/vedic-astrology">consult Pt. Rajneesh Sharma</a>.</p>
`.trim(),
    contentHi: `
<p>मकर संक्रांति निरयन राशिचक्र में सूर्य के मकर राशि में प्रवेश का पर्व है। ज़्यादातर हिंदू त्योहारों से अलग यह चंद्रमा नहीं, सूर्य से चलता है, इसलिए लगभग हर साल 14 या 15 जनवरी को आता है। <strong>2027 में यह शुक्रवार, 15 जनवरी को है</strong>।</p>

<h2>14 नहीं, 15 क्यों?</h2>
<p>हमारी गणना के अनुसार सूर्य <strong>गुरुवार, 14 जनवरी 2027 को रात लगभग 9:11 बजे (IST)</strong> मकर में प्रवेश करता है — सूर्यास्त के बाद। जब संक्रांति का क्षण सूर्यास्त के बाद हो, तो पुण्य काल (स्नान और दान का शुभ समय) अगले दिन चला जाता है। इसलिए स्नान, दान और पूजा <strong>15 जनवरी</strong> की सुबह होंगे। प्रकाशित पंचांग यह क्षण लगभग रात 9:10 से 9:14 के बीच बताते हैं; छोटा अंतर गणना की पद्धति से आता है।</p>

<h2>पुण्य काल और महा पुण्य काल</h2>
<p>15 जनवरी को पुण्य काल सूर्योदय से शुरू होता है — जयपुर में लगभग सुबह 7:17 — और सुबह के पहले घंटे, <em>महा पुण्य काल</em>, सबसे ज़्यादा पुण्यदायी माने जाते हैं। सटीक समय शहर के अनुसार बदलता है क्योंकि सूर्योदय बदलता है; अपने शहर का सूर्योदय स्थानीय पंचांग या हमारे <a href="/aaj-ka-panchang">आज का पंचांग</a> पेज पर देखें।</p>

<h2>तारीख धीरे-धीरे क्यों खिसकती है</h2>
<p>सौ साल पहले मकर संक्रांति आमतौर पर 13 या 14 जनवरी को होती थी। निरयन वर्ष कैलेंडर वर्ष से लगभग 20 मिनट लंबा है, इसलिए संक्रांति का क्षण हर साल थोड़ा आगे खिसकता है, और यह पर्व 14 से 15 जनवरी की ओर बढ़ रहा है।</p>

<h2>इस दिन क्या करते हैं</h2>
<ul>
<li><strong>स्नान:</strong> संभव हो तो नदी में पवित्र स्नान, या घर पर गंगाजल की कुछ बूँदें डालकर।</li>
<li><strong>सूर्य अर्घ्य:</strong> उगते सूर्य को लाल फूल और अक्षत के साथ जल।</li>
<li><strong>दान:</strong> तिल, गुड़, खिचड़ी, कंबल और गर्म कपड़ों का दान।</li>
<li><strong>भोजन:</strong> तिल-गुड़ के लड्डू, खिचड़ी, और राजस्थान में तिल पट्टी और फीणी।</li>
<li><strong>पतंग:</strong> सुबह से जयपुर का आसमान पतंगों से भर जाता है — शहर के सबसे प्रिय त्योहारों में से एक।</li>
</ul>

<h2>उत्तरायण और खरमास</h2>
<p>मकर संक्रांति से <em>खरमास</em> भी समाप्त होता है, वह महीना जब सूर्य धनु में होता है और विवाह जैसे शुभ संस्कार टाले जाते हैं। सूर्य का उत्तर की ओर का आधा वर्ष, उत्तरायण, परंपरा से विवाह और नए कामों के मौसम की शुरुआत से जुड़ा है — देखें <a href="/blog/how-to-choose-shubh-muhurat">शुभ मुहूर्त कैसे चुना जाता है</a>।</p>

<p>संक्रांति के बाद विवाह, गृह प्रवेश या नए काम के मुहूर्त के लिए <a href="/vedic-astrology">पं. रजनीश शर्मा से परामर्श लें</a>।</p>
`.trim(),
  },

  {
    slug: 'amavasya-pitru-tarpan-somvati-amavasya',
    category: 'Vedic',
    title: 'Amavasya: Pitru Tarpan, Somvati Amavasya and What to Avoid',
    titleHi: 'अमावस्या: पितृ तर्पण, सोमवती अमावस्या और किन बातों से बचें',
    excerpt: 'What Amavasya means in the Hindu calendar, how tarpan for the ancestors is done, why Somvati and Shani Amavasya are special, and the 2027 dates.',
    excerptHi: 'हिंदू पंचांग में अमावस्या का अर्थ, पितरों का तर्पण कैसे करें, सोमवती और शनि अमावस्या क्यों विशेष हैं, और 2027 की तारीखें।',
    seoTitle: 'Amavasya Meaning, Pitru Tarpan & Somvati Amavasya 2027',
    metaDescription: 'Amavasya explained: tarpan and charity for ancestors, Somvati Amavasya (Monday) and Shani Amavasya (Saturday) in 2027, and what is avoided on the new-moon day.',
    content: `
<p>Amavasya, the new-moon day, ends the dark half of every lunar month. The Moon is invisible, and the day is set aside in the Hindu calendar for the ancestors (pitrs), for quiet worship and for charity, rather than for celebration or new beginnings.</p>

<h2>Why Amavasya is for the ancestors</h2>
<p>The scriptures describe the ancestors as receiving offerings most easily on the new-moon day. Families therefore offer tarpan (water with sesame), feed Brahmins, cows, crows and dogs, and give charity on Amavasya, especially if they cannot perform shraddha on the exact death anniversary.</p>

<h2>How simple tarpan is done at home</h2>
<ul>
<li>After bathing, face south with a vessel of water, black sesame (til), a little rice and kusha grass if available.</li>
<li>Remember the ancestors by name and offer water through the right hand, three times for each.</li>
<li>Feed a portion of the meal to a cow, a crow and a dog, and give food or grain in charity.</li>
</ul>
<p>The afternoon is the traditional time for shraddha rituals; a family priest can guide the full procedure.</p>

<h2>Somvati and Shani Amavasya</h2>
<p>An Amavasya that falls on a <strong>Monday</strong> is <strong>Somvati Amavasya</strong>, observed with a holy bath, worship of Lord Shiva and circumambulation of the peepal tree. In 2027 Somvati Amavasya falls on <strong>8 March, 2 August and 27 December</strong>. An Amavasya on a <strong>Saturday</strong> is <strong>Shani Amavasya</strong>, linked to remedies for Saturn — in 2027 it comes once, on <strong>6 February</strong>, which is also Mauni Amavasya. All dates and exact tithi times are on our <a href="/purnima-amavasya-2027">Purnima and Amavasya 2027</a> page.</p>

<h2>What is avoided on Amavasya</h2>
<ul>
<li>Starting new ventures, marriage, griha pravesh and buying a vehicle or property.</li>
<li>Cutting hair and nails, and non-vegetarian food and alcohol in many families.</li>
<li>Arguments and harsh words at home — the day is meant to be calm.</li>
</ul>

<h2>Diwali — the brightest Amavasya</h2>
<p>Kartika Amavasya is the exception that proves the rule: on the darkest night of the year Lakshmi is worshipped with lamps. In 2027 Diwali falls on 29 October.</p>

<h2>Pitru dosha</h2>
<p>When a birth chart shows afflictions to the Sun and the 9th house, astrologers sometimes speak of pitru dosha. Regular Amavasya tarpan and charity are the traditional first remedy. A careful reading of the whole chart is needed before calling it a dosha — <a href="/vedic-astrology">book a consultation</a> if you are concerned.</p>
`.trim(),
    contentHi: `
<p>अमावस्या, नए चंद्रमा का दिन, हर चंद्र मास के कृष्ण पक्ष को समाप्त करती है। चंद्रमा दिखाई नहीं देता, और हिंदू पंचांग में यह दिन उत्सव या नई शुरुआत की बजाय पितरों, शांत पूजा और दान के लिए रखा गया है।</p>

<h2>अमावस्या पितरों के लिए क्यों</h2>
<p>शास्त्रों में कहा गया है कि अमावस्या के दिन पितर अर्पण सबसे सरलता से ग्रहण करते हैं। इसलिए परिवार अमावस्या पर तर्पण (तिल मिला जल) करते हैं, ब्राह्मण, गाय, कौवे और कुत्ते को भोजन देते हैं और दान करते हैं, ख़ासकर तब जब ठीक पुण्यतिथि पर श्राद्ध न कर पाएँ।</p>

<h2>घर पर सरल तर्पण कैसे करें</h2>
<ul>
<li>स्नान के बाद दक्षिण की ओर मुख करके जल का पात्र, काले तिल, थोड़े चावल और हो सके तो कुशा लेकर बैठें।</li>
<li>पितरों का नाम लेकर स्मरण करें और दाहिने हाथ से हर एक के लिए तीन बार जल अर्पित करें।</li>
<li>भोजन का एक भाग गाय, कौवे और कुत्ते को दें, और भोजन या अनाज का दान करें।</li>
</ul>
<p>श्राद्ध कर्म के लिए दोपहर का समय परंपरागत है; पूरी विधि के लिए परिवार के पुरोहित मार्गदर्शन कर सकते हैं।</p>

<h2>सोमवती और शनि अमावस्या</h2>
<p><strong>सोमवार</strong> को पड़ने वाली अमावस्या <strong>सोमवती अमावस्या</strong> है, जिसमें पवित्र स्नान, भगवान शिव की पूजा और पीपल की परिक्रमा की जाती है। 2027 में सोमवती अमावस्या <strong>8 मार्च, 2 अगस्त और 27 दिसंबर</strong> को है। <strong>शनिवार</strong> की अमावस्या <strong>शनि अमावस्या</strong> है, जो शनि के उपायों से जुड़ी है — 2027 में यह एक बार, <strong>6 फ़रवरी</strong> को है, जो मौनी अमावस्या भी है। सभी तारीखें और सटीक तिथि समय हमारे <a href="/purnima-amavasya-2027">पूर्णिमा और अमावस्या 2027</a> पेज पर हैं।</p>

<h2>अमावस्या पर किन बातों से बचें</h2>
<ul>
<li>नए काम की शुरुआत, विवाह, गृह प्रवेश और वाहन या संपत्ति ख़रीदना।</li>
<li>कई परिवारों में बाल और नाख़ून काटना, और मांसाहार व शराब।</li>
<li>घर में विवाद और कठोर शब्द — यह दिन शांति का है।</li>
</ul>

<h2>दीपावली — सबसे उजली अमावस्या</h2>
<p>कार्तिक अमावस्या अपवाद है: साल की सबसे अँधेरी रात में दीपों के साथ लक्ष्मी पूजा होती है। 2027 में दीपावली 29 अक्टूबर को है।</p>

<h2>पितृ दोष</h2>
<p>जब कुंडली में सूर्य और नवम भाव पीड़ित हों, तो ज्योतिषी कभी-कभी पितृ दोष की बात करते हैं। नियमित अमावस्या तर्पण और दान इसका परंपरागत पहला उपाय है। इसे दोष कहने से पहले पूरी कुंडली ध्यान से देखनी चाहिए — चिंता हो तो <a href="/vedic-astrology">परामर्श बुक करें</a>।</p>
`.trim(),
  },

  {
    slug: 'toilet-bathroom-vastu-tips',
    category: 'Vastu',
    title: 'Toilet and Bathroom Vastu: Direction, Seat Position and Remedies',
    titleHi: 'शौचालय और बाथरूम का वास्तु: दिशा, सीट की स्थिति और उपाय',
    excerpt: 'The right zones for a toilet and a bathroom, which way the WC should face, where water should drain, and simple fixes for a toilet in the north-east.',
    excerptHi: 'शौचालय और बाथरूम के लिए सही ज़ोन, WC का मुख किधर हो, पानी की निकासी कहाँ हो, और उत्तर-पूर्व में बने शौचालय के सरल सुधार।',
    seoTitle: 'Toilet Vastu: Best Direction, WC Facing & Remedies',
    metaDescription: 'Toilet and bathroom Vastu: best zones (west, north-west, south of south-west), WC facing north-south, drainage, exhaust, colours, and remedies for a toilet in the north-east.',
    content: `
<p>A toilet is where waste leaves the house, so Vastu Shastra is careful about where it goes. A toilet in the wrong zone is one of the most common Vastu faults in modern flats, where space is tight. The good news is that most of it can be managed without breaking walls.</p>

<h2>Toilet and bathroom are different</h2>
<p>A bathing area is relatively clean and can sit in the east or north. A <strong>toilet (WC)</strong> is the one to place carefully. In attached bathrooms, keep the WC at the far end, away from the north-east corner of the room.</p>

<h2>The best zones for a toilet</h2>
<ul>
<li><strong>West</strong> and <strong>north-west</strong> are the preferred zones.</li>
<li>The zone just south of the south-west, and between south and south-east, are also used.</li>
<li><strong>Avoid the north-east</strong> (the most sensitive zone), the <strong>centre</strong> of the house, and directly next to or above the pooja room or kitchen.</li>
</ul>

<h2>Which way the WC should face</h2>
<p>Place the seat so that the person faces <strong>north or south</strong> while using it — the WC itself aligned north-south. Avoid facing east, the direction of the rising Sun.</p>

<h2>Water, drainage and air</h2>
<ul>
<li>Let floor water drain towards the north or east inside the bathroom.</li>
<li>An exhaust fan or window on the east or north wall keeps the room dry.</li>
<li>Fix leaking taps quickly — a constant drip is linked in Vastu with a steady loss of money.</li>
<li>Keep the toilet door closed and the seat lid down.</li>
</ul>

<h2>Colours and upkeep</h2>
<p>Light colours — white, cream, light grey, light blue — suit bathrooms. Keep the space dry, well lit and fresh; a bowl of sea salt in a corner, changed every week, is a common traditional cleanser.</p>

<h2>If the toilet is in the north-east</h2>
<p>Moving a toilet is costly, so these corrections are commonly suggested:</p>
<ul>
<li>Stop using it as a toilet if an alternative exists, and use the space for bathing or storage.</li>
<li>Keep it spotless, dry and well ventilated at all times.</li>
<li>Use corrective metal strips or a Vastu yantra placed as advised after a plan review.</li>
</ul>
<p>Every home is different, so the right remedy depends on the full layout — see also <a href="/blog/vastu-remedies-without-demolition">Vastu remedies without demolition</a>.</p>

<p>Planning a renovation or buying a flat? Send the floor plan for an <a href="/online-vastu-consultation">online Vastu consultation</a>.</p>
`.trim(),
    contentHi: `
<p>शौचालय वह जगह है जहाँ से घर की गंदगी बाहर जाती है, इसलिए वास्तु शास्त्र इसकी जगह को लेकर सावधान है। आधुनिक फ्लैटों में, जहाँ जगह कम होती है, ग़लत ज़ोन में शौचालय सबसे आम वास्तु दोषों में से एक है। अच्छी बात यह है कि ज़्यादातर मामलों में बिना दीवार तोड़े सुधार हो सकता है।</p>

<h2>शौचालय और बाथरूम अलग हैं</h2>
<p>नहाने की जगह अपेक्षाकृत स्वच्छ होती है और पूर्व या उत्तर में हो सकती है। <strong>शौचालय (WC)</strong> की जगह ध्यान से चुननी होती है। अटैच्ड बाथरूम में WC कमरे के दूर वाले सिरे पर, कमरे के उत्तर-पूर्व कोने से दूर रखें।</p>

<h2>शौचालय के लिए सबसे अच्छे ज़ोन</h2>
<ul>
<li><strong>पश्चिम</strong> और <strong>उत्तर-पश्चिम</strong> पसंदीदा ज़ोन हैं।</li>
<li>दक्षिण-पश्चिम के ठीक दक्षिण का ज़ोन, और दक्षिण व दक्षिण-पूर्व के बीच का ज़ोन भी लिए जाते हैं।</li>
<li><strong>उत्तर-पूर्व</strong> (सबसे संवेदनशील ज़ोन), घर का <strong>केंद्र</strong>, और पूजा कक्ष या रसोई के ठीक बगल या ऊपर से बचें।</li>
</ul>

<h2>WC का मुख किधर हो</h2>
<p>सीट ऐसे लगाएँ कि उपयोग करते समय व्यक्ति का मुख <strong>उत्तर या दक्षिण</strong> की ओर हो — यानी WC उत्तर-दक्षिण दिशा में। उगते सूर्य की दिशा, पूर्व की ओर मुख करने से बचें।</p>

<h2>पानी, निकासी और हवा</h2>
<ul>
<li>बाथरूम के अंदर फ़र्श का पानी उत्तर या पूर्व की ओर बहे।</li>
<li>पूर्व या उत्तर की दीवार पर एग्ज़ॉस्ट फ़ैन या खिड़की कमरे को सूखा रखती है।</li>
<li>टपकते नल जल्दी ठीक करें — वास्तु में लगातार टपकते पानी को धन की लगातार हानि से जोड़ा जाता है।</li>
<li>शौचालय का दरवाज़ा बंद और सीट का ढक्कन नीचे रखें।</li>
</ul>

<h2>रंग और साफ़-सफ़ाई</h2>
<p>हल्के रंग — सफ़ेद, क्रीम, हल्का ग्रे, हल्का नीला — बाथरूम के लिए ठीक हैं। जगह सूखी, रोशन और ताज़ा रखें; कोने में समुद्री नमक का कटोरा, जो हर हफ़्ते बदला जाए, एक आम परंपरागत शुद्धिकारक है।</p>

<h2>अगर शौचालय उत्तर-पूर्व में हो</h2>
<p>शौचालय हटाना महँगा है, इसलिए आमतौर पर ये सुधार सुझाए जाते हैं:</p>
<ul>
<li>दूसरा विकल्प हो तो उसे शौचालय के रूप में इस्तेमाल बंद करें, और जगह को नहाने या भंडार के लिए लें।</li>
<li>उसे हर समय बिल्कुल साफ़, सूखा और हवादार रखें।</li>
<li>नक्शा देखकर दी गई सलाह के अनुसार सुधार वाली धातु की पट्टियाँ या वास्तु यंत्र लगाएँ।</li>
</ul>
<p>हर घर अलग है, इसलिए सही उपाय पूरे नक्शे पर निर्भर करता है — देखें <a href="/blog/vastu-remedies-without-demolition">बिना तोड़-फोड़ के वास्तु उपाय</a>।</p>

<p>रेनोवेशन की योजना है या फ्लैट ख़रीद रहे हैं? <a href="/online-vastu-consultation">ऑनलाइन वास्तु परामर्श</a> के लिए फ्लोर प्लान भेजें।</p>
`.trim(),
  },
];

// Publishing order: timely posts land near their dates (Makar Sankranti before 15 January,
// Amavasya before 7 January).
export const BLOG_SCHEDULE_ORDER_5 = [
  'ekadashi-vrat-rules-food-parana',
  'nakshatra-name-letters-baby-name',
  'staircase-vastu-direction-tips',
  'moon-sign-rashi-vs-sun-sign',
  'how-to-choose-shubh-muhurat',
  'study-room-vastu-for-children',
  'makar-sankranti-2027-date-punya-kaal',
  'amavasya-pitru-tarpan-somvati-amavasya',
  'toilet-bathroom-vastu-tips',
];
