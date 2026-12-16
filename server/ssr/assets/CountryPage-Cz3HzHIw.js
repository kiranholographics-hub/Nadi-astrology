import { d as useParams, b as useT, u as useApp, a as usePrice, c as useInitialData, r as reactExports, j as jsxRuntimeExports, w as waLink } from "../entry-server.js";
import { L as Link } from "./Icons-DGrjQuJw.js";
import { f as getCountry, a as getPosts, P as PageShell, D as DISCLAIMER } from "./Layout-D0AJ_jQV.js";
import { B as Breadcrumb, b as Steps, P as PriceCard, F as Faq } from "./ui-CRQ2bBGu.js";
import { PostCard } from "./Blog-DMWaHUxh.js";
import { a as SLOTS_IST } from "./services-BBr_FL3p.js";
import { G as GALLERY, i as imgUrl } from "./gallery-DOiyTTq_.js";
import NotFound from "./NotFound-ralOWFNB.js";
import "stream";
import "util";
const L$1 = (en, hi) => ({ en, hi });
const COUNTRY_GUIDES = {
  usa: {
    when: L$1("On the West Coast the first slots fall around 8:30–11:30 pm, which suits a Friday or Saturday evening. On the East Coast the last slots of the Indian day fall at about 6:30–7:30 am, before work.", "वेस्ट कोस्ट पर पहले स्लॉट रात लगभग 8:30–11:30 बजे पड़ते हैं — शुक्रवार या शनिवार की शाम ठीक रहती है। ईस्ट कोस्ट पर भारत के दिन के आख़िरी स्लॉट सुबह लगभग 6:30–7:30 बजे, काम से पहले पड़ते हैं।"),
    prep: L$1("Ink pads are sold at any pharmacy or office store. Keep your parents’ and spouse’s names handy, because the reader confirms the leaf with them, and invite family in India to join the same video call.", "इंक पैड किसी भी फ़ार्मेसी या ऑफिस स्टोर पर मिल जाता है। माता-पिता और जीवनसाथी के नाम पास रखें, क्योंकि रीडर इन्हीं से पट्टे की पुष्टि करते हैं, और भारत में परिवार को उसी वीडियो कॉल में जोड़ लें।"),
    remedies: L$1("Most remedies — mantra, fasting, charity — can be done at home. Temple visits suggested in the Shanti kandam can usually be done at a Hindu temple in your city; a pooja in India can be arranged when you visit.", "ज़्यादातर उपाय — मंत्र, व्रत, दान — घर पर हो जाते हैं। शांति कांडम में बताए मंदिर दर्शन आमतौर पर आपके शहर के किसी हिंदू मंदिर में हो सकते हैं; भारत आने पर पूजा करवाई जा सकती है।")
  },
  uk: {
    when: L$1("Slots run from early morning to lunchtime in the UK — roughly 4:30 am to 12:30 pm in winter and an hour later in summer. A Saturday morning slot is the easiest for most working clients.", "UK में स्लॉट सुबह से दोपहर तक पड़ते हैं — सर्दियों में लगभग सुबह 4:30 से दोपहर 12:30, गर्मियों में एक घंटा बाद। ज़्यादातर नौकरीपेशा क्लाइंट्स के लिए शनिवार सुबह का स्लॉट सबसे आसान है।"),
    prep: L$1("Take the thumb print on plain white paper in daylight by a window; a phone photo is enough. If your parents live in India, they can join the call to help answer the reader’s questions.", "खिड़की के पास दिन की रोशनी में सादे सफ़ेद कागज़ पर अंगूठे का निशान लें; फ़ोन की फ़ोटो काफ़ी है। माता-पिता भारत में हों तो वे कॉल में जुड़कर रीडर के सवालों के जवाब में मदद कर सकते हैं।"),
    remedies: L$1("The UK has many Hindu temples, including large ones in London, Leicester and Birmingham, so temple remedies from the leaf can usually be done close to home.", "UK में कई हिंदू मंदिर हैं, लंदन, लेस्टर और बर्मिंघम में बड़े मंदिरों सहित, इसलिए पट्टे में बताए मंदिर वाले उपाय आमतौर पर घर के पास हो जाते हैं।")
  },
  canada: {
    when: L$1("From Toronto, the last slots of the Indian day fall at about 6:30–7:30 am Eastern time. From Vancouver, the first slots fall in the evening, around 8:30–11:30 pm Pacific time.", "टोरंटो से भारत के दिन के आख़िरी स्लॉट ईस्टर्न समय में सुबह लगभग 6:30–7:30 बजे पड़ते हैं। वैंकूवर से पहले स्लॉट शाम को, पैसिफ़िक समय में लगभग रात 8:30–11:30 बजे पड़ते हैं।"),
    prep: L$1("Families in the Greater Toronto Area often prefer the reading in Tamil — mention it when you book. Keep the names of parents and siblings ready for the leaf search.", "ग्रेटर टोरंटो क्षेत्र के परिवार अक्सर तमिल में रीडिंग चाहते हैं — बुकिंग के समय बता दें। पट्टे की खोज के लिए माता-पिता और भाई-बहनों के नाम तैयार रखें।"),
    remedies: L$1("Toronto, Brampton and Vancouver have well-established Hindu and Tamil temples, so remedies that involve a temple visit or abhishekam can usually be done locally.", "टोरंटो, ब्रैम्पटन और वैंकूवर में पुराने हिंदू और तमिल मंदिर हैं, इसलिए मंदिर दर्शन या अभिषेक वाले उपाय आमतौर पर वहीं हो जाते हैं।")
  },
  australia: {
    when: L$1("Australia is ahead of India, so our slots fall in your afternoon and evening — about 3:30–11:30 pm in Sydney and Melbourne during daylight saving, and 12:30–8:30 pm in Perth. After-work slots are easy to find.", "ऑस्ट्रेलिया भारत से आगे है, इसलिए हमारे स्लॉट आपकी दोपहर और शाम में पड़ते हैं — डेलाइट सेविंग में सिडनी और मेलबर्न में लगभग 3:30–11:30 बजे, और पर्थ में 12:30–8:30 बजे। काम के बाद के स्लॉट आसानी से मिल जाते हैं।"),
    prep: L$1("Officeworks and Kmart sell ink pads. Upload the thumb photo a few days before your slot so the leaf search can begin in time.", "Officeworks और Kmart पर इंक पैड मिलते हैं। स्लॉट से कुछ दिन पहले अंगूठे की फ़ोटो अपलोड करें, ताकि पट्टे की खोज समय पर शुरू हो सके।"),
    remedies: L$1("Sydney, Melbourne, Brisbane and Perth all have Hindu temples where remedies from the leaf can be done. Because of biosecurity rules, yantras are sent without flowers, seeds or other organic items.", "सिडनी, मेलबर्न, ब्रिस्बेन और पर्थ — सब जगह हिंदू मंदिर हैं जहाँ पट्टे के उपाय हो सकते हैं। बायोसिक्योरिटी नियमों के कारण यंत्र बिना फूल, बीज या दूसरी जैविक चीज़ों के भेजे जाते हैं।")
  },
  singapore: {
    when: L$1("Singapore is 2½ hours ahead of India, so every slot falls between 12:30 and 8:30 pm — a lunch-hour or early-evening slot fits a working day.", "सिंगापुर भारत से 2½ घंटे आगे है, इसलिए हर स्लॉट दोपहर 12:30 से रात 8:30 के बीच पड़ता है — लंच या शाम का स्लॉट काम के दिन में आसानी से आ जाता है।"),
    prep: L$1("Many Singapore families know Nadi jothidam well and prefer to hear the leaf in Tamil — say so when you book, and Pandit ji’s analysis follows in English or Hindi.", "सिंगापुर के कई परिवार नाड़ी ज्योतिष को अच्छी तरह जानते हैं और पट्टा तमिल में सुनना चाहते हैं — बुकिंग में बता दें; पंडित जी का विश्लेषण अंग्रेज़ी या हिंदी में होता है।"),
    remedies: L$1("Temple remedies can be done at Singapore’s long-established Hindu temples, such as those around Serangoon Road in Little India.", "मंदिर वाले उपाय सिंगापुर के पुराने हिंदू मंदिरों में हो सकते हैं, जैसे लिटिल इंडिया में सेरंगून रोड के आसपास के मंदिर।")
  },
  malaysia: {
    when: L$1("Malaysia is 2½ hours ahead of India, so slots fall between 12:30 and 8:30 pm Malaysian time — easy to fit after office hours on a weekday.", "मलेशिया भारत से 2½ घंटे आगे है, इसलिए स्लॉट मलेशिया के समय से दोपहर 12:30 से रात 8:30 के बीच पड़ते हैं — काम के दिन ऑफिस के बाद आसानी से।"),
    prep: L$1("Most Malaysian clients take the reading in Tamil. Keep the names of your parents and siblings ready; the reader confirms the leaf with them before reading the kandams.", "मलेशिया के ज़्यादातर क्लाइंट रीडिंग तमिल में लेते हैं। माता-पिता और भाई-बहनों के नाम तैयार रखें; कांडम पढ़ने से पहले रीडर इन्हीं से पट्टे की पुष्टि करते हैं।"),
    remedies: L$1("With temples in every Indian neighbourhood — and Murugan worship at places like Batu Caves — temple remedies from the Shanti kandam are easy to carry out in Malaysia.", "हर भारतीय इलाक़े में मंदिर हैं — और बातू गुफ़ाओं जैसी जगहों पर मुरुगन पूजा — इसलिए शांति कांडम के मंदिर वाले उपाय मलेशिया में आसानी से हो जाते हैं।")
  },
  uae: {
    when: L$1("The UAE is 1½ hours behind India, so slots run from 8:30 am to 4:30 pm in Dubai and Abu Dhabi — a weekend morning slot is the most relaxed.", "UAE भारत से 1½ घंटे पीछे है, इसलिए दुबई और अबू धाबी में स्लॉट सुबह 8:30 से शाम 4:30 तक हैं — वीकेंड की सुबह का स्लॉट सबसे आराम का है।"),
    prep: L$1("The call runs on Zoom, which works in the UAE. Many Gulf clients also book an office visit in Jaipur during their trip home — upload the thumb print before you travel.", "कॉल Zoom पर होती है, जो UAE में चलता है। खाड़ी के कई क्लाइंट घर आने पर जयपुर ऑफिस विज़िट भी बुक करते हैं — यात्रा से पहले अंगूठे का निशान अपलोड कर दें।"),
    remedies: L$1("With Hindu temples now open in Dubai and Abu Dhabi, remedies that involve a temple visit can be done locally; mantra and charity remedies can be done anywhere.", "अब दुबई और अबू धाबी में हिंदू मंदिर खुल गए हैं, इसलिए मंदिर दर्शन वाले उपाय वहीं हो सकते हैं; मंत्र और दान वाले उपाय कहीं भी हो जाते हैं।")
  },
  "new-zealand": {
    when: L$1("New Zealand is far ahead of India: the first slots of the Indian morning fall around 5:30–7:30 pm in Auckland during summer time, so book an early slot for an evening call.", "न्यूज़ीलैंड भारत से काफ़ी आगे है: गर्मियों के समय में भारत की सुबह के पहले स्लॉट ऑकलैंड में शाम लगभग 5:30–7:30 बजे पड़ते हैं, इसलिए शाम की कॉल के लिए सुबह का स्लॉट बुक करें।"),
    prep: L$1("Fiji Indian and South Indian families often have relatives in India or Fiji who can join the call — useful when the reader asks about parents and grandparents.", "फ़िजी-भारतीय और दक्षिण भारतीय परिवारों के रिश्तेदार अक्सर भारत या फ़िजी में होते हैं जो कॉल में जुड़ सकते हैं — यह तब काम आता है जब रीडर माता-पिता और दादा-दादी के बारे में पूछते हैं।"),
    remedies: L$1("Auckland and Wellington have Hindu temples for temple remedies. New Zealand’s biosecurity rules are strict, so yantras are sent as metal and printed material only.", "ऑकलैंड और वेलिंगटन में मंदिर वाले उपायों के लिए हिंदू मंदिर हैं। न्यूज़ीलैंड के बायोसिक्योरिटी नियम सख़्त हैं, इसलिए यंत्र सिर्फ़ धातु और छपी सामग्री के रूप में भेजे जाते हैं।")
  },
  qatar: {
    when: L$1("Qatar is 2½ hours behind India, so slots run from 7:30 am to 3:30 pm in Doha. With the weekend on Friday and Saturday, a Friday or Saturday morning slot suits most families.", "क़तर भारत से 2½ घंटे पीछे है, इसलिए दोहा में स्लॉट सुबह 7:30 से दोपहर 3:30 तक हैं। वीकेंड शुक्रवार-शनिवार होने से ज़्यादातर परिवारों को शुक्रवार या शनिवार सुबह का स्लॉट ठीक रहता है।"),
    prep: L$1("Use Zoom for the call. Many Doha clients are from Kerala and Tamil Nadu and prefer the leaf read in Tamil or with Malayalam-speaking family on the call — mention it when you book.", "कॉल के लिए Zoom इस्तेमाल करें। दोहा के कई क्लाइंट केरल और तमिलनाडु से हैं और पट्टा तमिल में सुनना या मलयालम बोलने वाले परिवार को कॉल में रखना पसंद करते हैं — बुकिंग में बता दें।"),
    remedies: L$1("Remedies are chosen so they can be done privately at home in Qatar — mantra, fasting and charity — and any temple pooja can be done on your next visit to India.", "उपाय ऐसे चुने जाते हैं जो क़तर में घर पर निजी तौर पर हो सकें — मंत्र, व्रत और दान — और मंदिर की कोई पूजा अगली भारत यात्रा में करवाई जा सकती है।")
  },
  kuwait: {
    when: L$1("Kuwait is 2½ hours behind India, so slots run from 7:30 am to 3:30 pm. A Friday or Saturday morning slot fits the Kuwaiti weekend.", "कुवैत भारत से 2½ घंटे पीछे है, इसलिए स्लॉट सुबह 7:30 से दोपहर 3:30 तक हैं। कुवैत के वीकेंड में शुक्रवार या शनिवार सुबह का स्लॉट ठीक रहता है।"),
    prep: L$1("Use Zoom for the call and a quiet room. Keep your passport-style details handy — full name, parents’ names and place of birth — as the reader matches them against the leaf.", "कॉल के लिए Zoom और एक शांत कमरा रखें। पूरा नाम, माता-पिता के नाम और जन्मस्थान जैसी जानकारी पास रखें, क्योंकि रीडर इन्हें पट्टे से मिलाते हैं।"),
    remedies: L$1("Remedies are kept to what can be done at home in Kuwait — mantra, fasting, charity and a yantra in the prayer corner — with any temple pooja left for your trip to India.", "उपाय वही रखे जाते हैं जो कुवैत में घर पर हो सकें — मंत्र, व्रत, दान और पूजा के कोने में यंत्र — मंदिर की पूजा भारत यात्रा के लिए रखी जाती है।")
  },
  oman: {
    when: L$1("Oman is just 1½ hours behind India, so slots run from 8:30 am to 4:30 pm in Muscat — a weekend morning or a weekday afternoon both work.", "ओमान भारत से सिर्फ़ 1½ घंटे पीछे है, इसलिए मस्कट में स्लॉट सुबह 8:30 से शाम 4:30 तक हैं — वीकेंड की सुबह या काम के दिन की दोपहर, दोनों ठीक हैं।"),
    prep: L$1("Use Zoom for the call. If you are travelling home soon, book an office visit in Jaipur instead and upload the thumb print in advance.", "कॉल के लिए Zoom इस्तेमाल करें। जल्द घर आ रहे हों, तो जयपुर ऑफिस विज़िट बुक करें और अंगूठे का निशान पहले से अपलोड कर दें।"),
    remedies: L$1("Muscat has long-standing Hindu temples serving the Indian community, so temple remedies can often be done locally, alongside mantra and charity at home.", "मस्कट में भारतीय समुदाय के लिए पुराने हिंदू मंदिर हैं, इसलिए मंदिर वाले उपाय अक्सर वहीं हो जाते हैं, साथ में घर पर मंत्र और दान।")
  },
  germany: {
    when: L$1("Germany is 3½–4½ hours behind India, so slots run from early morning to early afternoon. The 13:00–18:00 India-time slots — 8:30 am to 1:30 pm in winter — are the most comfortable.", "जर्मनी भारत से 3½–4½ घंटे पीछे है, इसलिए स्लॉट सुबह से दोपहर तक पड़ते हैं। भारत के समय से 13:00–18:00 के स्लॉट — सर्दियों में सुबह 8:30 से दोपहर 1:30 — सबसे आरामदायक हैं।"),
    prep: L$1("A stamp pad from any stationery shop or drugstore works for the thumb print. The reading is translated into English or Hindi; Tamil-speaking families can hear it in Tamil.", "अंगूठे के निशान के लिए किसी भी स्टेशनरी या ड्रगस्टोर का स्टैम्प पैड चल जाता है। रीडिंग अंग्रेज़ी या हिंदी में अनुवाद होती है; तमिल बोलने वाले परिवार तमिल में सुन सकते हैं।"),
    remedies: L$1("Germany has Tamil Hindu temples, including well-known ones in North Rhine-Westphalia, so temple remedies from the leaf can be done there. Yantras pay EU import VAT on arrival.", "जर्मनी में तमिल हिंदू मंदिर हैं, नॉर्थ राइन-वेस्टफ़ेलिया के जाने-माने मंदिरों सहित, इसलिए पट्टे के मंदिर वाले उपाय वहाँ हो सकते हैं। यंत्र पर पहुँचने पर EU इम्पोर्ट VAT लगता है।")
  },
  mauritius: {
    when: L$1("Mauritius is 1½ hours behind India, so every slot falls between 8:30 am and 4:30 pm — easy to book on any day.", "मॉरीशस भारत से 1½ घंटे पीछे है, इसलिए हर स्लॉट सुबह 8:30 से शाम 4:30 के बीच पड़ता है — किसी भी दिन आसानी से बुक हो जाता है।"),
    prep: L$1("Tamil families often prefer the leaf in Tamil, and Bhojpuri- and Hindi-speaking families can hear the translation in Hindi. Keep the names of parents and grandparents ready.", "तमिल परिवार अक्सर पट्टा तमिल में सुनना पसंद करते हैं, और भोजपुरी व हिंदी बोलने वाले परिवार अनुवाद हिंदी में सुन सकते हैं। माता-पिता और दादा-दादी के नाम तैयार रखें।"),
    remedies: L$1("With temples and kovils across the island and pilgrimages such as Grand Bassin (Ganga Talao) for Mahashivratri, temple and Shiva remedies from the leaf fit naturally into life in Mauritius.", "पूरे द्वीप में मंदिर और कोविल हैं, और महाशिवरात्रि पर ग्रैंड बेसिन (गंगा तालाब) जैसी तीर्थयात्राएँ होती हैं — इसलिए पट्टे के मंदिर और शिव उपाय मॉरीशस के जीवन में स्वाभाविक रूप से हो जाते हैं।")
  }
};
const L = (en, hi) => ({ en, hi });
const BOOK = "/book?service=nadi-general-2-kandam";
function istToday() {
  return new Date(Date.now() + 330 * 6e4).toISOString().slice(0, 10);
}
function slotIn(tz, hhmm, lang) {
  try {
    const d = /* @__PURE__ */ new Date(`${istToday()}T${hhmm}:00+05:30`);
    return d.toLocaleString(lang === "hi" ? "hi-IN" : "en-US", { timeZone: tz, weekday: "short", hour: "numeric", minute: "2-digit" });
  } catch {
    return "—";
  }
}
function CountryPage() {
  var _a, _b, _c, _d, _e, _f, _g;
  const { slug } = useParams();
  const t = useT();
  const { lang, currency, setCurrency } = useApp();
  const price = usePrice();
  const initial = useInitialData(`country:${slug}`);
  const initialPosts = useInitialData(`posts:country:${slug}`);
  const [data, setData] = reactExports.useState(initial);
  const [posts, setPosts] = reactExports.useState(initialPosts || []);
  const tt = (o) => t({ en: (o == null ? void 0 : o.en) || "", hi: (o == null ? void 0 : o.hi) || null });
  reactExports.useEffect(() => {
    if (initial !== void 0) {
      setData(initial);
      setPosts(initialPosts || []);
      return;
    }
    setData(void 0);
    getCountry(slug).then(setData).catch(() => setData(null));
    setPosts([]);
    getPosts({ country: slug, limit: 3 }).then(setPosts);
  }, [slug]);
  reactExports.useEffect(() => {
    try {
      if (currency === "INR" && !sessionStorage.getItem("ptrs.usdSet")) {
        sessionStorage.setItem("ptrs.usdSet", "1");
        setCurrency("USD");
      }
    } catch {
    }
  }, []);
  const c = data == null ? void 0 : data.item;
  const photos = reactExports.useMemo(() => {
    const intl = GALLERY.filter((g) => /international/i.test(g.alt));
    const start = ((c == null ? void 0 : c.order) || 1) * 7 % Math.max(1, intl.length - 6);
    return intl.slice(start, start + 6);
  }, [c == null ? void 0 : c.order]);
  if (data === null) return /* @__PURE__ */ jsxRuntimeExports.jsx(NotFound, {});
  if (data === void 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(PageShell, { title: L("Nadi Astrology", "नाड़ी ज्योतिष"), seed: 39, children: /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", style: { minHeight: "60vh" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow-lg", children: [
      "— ",
      t("NADI ASTROLOGY · WORLDWIDE", "नाड़ी ज्योतिष · दुनिया भर में")
    ] }) }) }) });
  }
  const name = c ? t(c.name, c.nameHi || null) : "";
  const inName = c ? t(c.inName || c.name, c.nameHi || null) : "";
  const schema = c ? {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Nadi Astrology Reading in ${c.inName || c.name}`,
    serviceType: "Nadi astrology consultation",
    areaServed: { "@type": "Country", name: c.name },
    provider: { "@type": "Person", name: "Pt. Rajneesh Sharma", address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressCountry: "IN" } },
    availableChannel: { "@type": "ServiceChannel", serviceUrl: typeof window !== "undefined" ? window.location.href : void 0, availableLanguage: ["English", "Hindi", "Tamil"] }
  } : null;
  const title = c ? L(c.seoTitle || `Nadi Astrology in ${c.inName || c.name} — Online Palm Leaf Reading`, `${c.nameHi || c.name} में नाड़ी ज्योतिष — ऑनलाइन ताड़-पत्र रीडिंग`) : L("Nadi Astrology", "नाड़ी ज्योतिष");
  const description = c ? L(c.metaDescription || ((_b = (_a = c.intro) == null ? void 0 : _a.en) == null ? void 0 : _b.slice(0, 160)), ((_d = (_c = c.intro) == null ? void 0 : _c.hi) == null ? void 0 : _d.slice(0, 160)) || null) : void 0;
  const cta = { to: BOOK, label: L("Book Nadi Reading", "नाड़ी रीडिंग बुक करें") };
  const generalFaq = [
    [L("How do I send my thumb impression from abroad?", "विदेश से अंगूठे का निशान कैसे भेजें?"), L("Press your thumb on an ink pad (or use a little lipstick), press it on white paper, and upload a clear photo while booking. Men send the right thumb, women the left.", "अंगूठे को इंक पैड (या थोड़ी लिपस्टिक) पर लगाकर सफ़ेद कागज़ पर छापें, और बुकिंग के समय उसकी साफ़ फोटो अपलोड करें। पुरुष दायाँ अंगूठा, महिलाएँ बायाँ।")],
    [L("What if my leaf is not found?", "अगर मेरा पट्टा न मिले तो?"), L("Not everyone has a leaf. Please ask on WhatsApp about the refund terms before you book.", "हर व्यक्ति का पट्टा होना ज़रूरी नहीं। बुकिंग से पहले WhatsApp पर रिफंड की शर्तें पूछ लें।")]
  ];
  const faqs = c ? [...(c.faqs || []).map((f) => {
    var _a2, _b2, _c2, _d2;
    return [{ en: (_a2 = f.q) == null ? void 0 : _a2.en, hi: ((_b2 = f.q) == null ? void 0 : _b2.hi) || null }, { en: (_c2 = f.a) == null ? void 0 : _c2.en, hi: ((_d2 = f.a) == null ? void 0 : _d2.hi) || null }];
  }), ...generalFaq] : [];
  const shipping = (c == null ? void 0 : c.shippingDays) ? t(`Delivery to ${c.name}: about ${c.shippingDays} working days after dispatch.`, `${c.nameHi || c.name} में डिलीवरी: डिस्पैच के बाद लगभग ${c.shippingDays} कार्य-दिवस।`) : t("Delivery time to your city is confirmed on WhatsApp before dispatch.", "आपके शहर तक डिलीवरी का समय डिस्पैच से पहले WhatsApp पर बताया जाता है।");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageShell, { title, description, cta, disclaimer: DISCLAIMER.jyotish, schema, seed: ((c == null ? void 0 : c.order) || 3) * 13, revealKey: c == null ? void 0 : c.slug, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "hero", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap-wide stack", style: { "--gap": "36px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { items: [{ label: L("Nadi Astrology", "नाड़ी ज्योतिष"), to: "/nadi-astrology" }, { label: c ? L(c.name, c.nameHi || null) : "…" }] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-text rise", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow-lg", children: [
            "— ",
            t("NADI ASTROLOGY · WORLDWIDE", "नाड़ी ज्योतिष · दुनिया भर में")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h1", children: [
            t(`Nadi Astrology in ${inName}`, `${inName} में नाड़ी ज्योतिष`),
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("Online Palm Leaf Reading", "ऑनलाइन ताड़-पत्र रीडिंग") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", children: c ? tt(c.intro) : "…" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "14px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: BOOK, className: "btn", children: t("Book Nadi Reading", "नाड़ी रीडिंग बुक करें") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: waLink(t(`Hello, I am in ${(c == null ? void 0 : c.name) || "abroad"} and would like a Nadi reading.`, `नमस्ते, मैं ${(c == null ? void 0 : c.nameHi) || (c == null ? void 0 : c.name) || "विदेश"} से हूँ और नाड़ी रीडिंग करवाना चाहता/चाहती हूँ।`)), className: "btn-ghost", children: t("Ask on WhatsApp", "WhatsApp पर पूछें") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "10px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chip", children: t(`Video call from ${(c == null ? void 0 : c.name) || "abroad"}`, `${(c == null ? void 0 : c.nameHi) || (c == null ? void 0 : c.name) || "विदेश"} से वीडियो कॉल`) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chip", children: t("English · Hindi · Tamil", "हिंदी · अंग्रेज़ी · तमिल") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chip", children: t("Pay in USD · PayPal", "USD में भुगतान · PayPal") })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hero-art", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 600 600", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { className: "spin", fill: "none", stroke: "#D9B26F", strokeOpacity: ".4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "300", r: "280" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "300", cy: "300", rx: "120", ry: "280" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "300", cy: "300", rx: "220", ry: "280" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "300", cy: "300", rx: "280", ry: "100" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20 300 H580 M300 20 V580" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("g", { className: "spin-rev", fill: "none", stroke: "#EDE6D6", strokeOpacity: ".2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "300", r: "250", strokeDasharray: "2 8" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "300", cy: "300", r: "118", fill: "#0B0C18", stroke: "#D9B26F" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: "300", y: "318", textAnchor: "middle", fontFamily: "Cormorant Garamond, serif", fontSize: "64", fill: "#F0D49B", letterSpacing: "4", children: (c == null ? void 0 : c.code) || "" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("text", { x: "300", y: "352", textAnchor: "middle", fontFamily: "Manrope, sans-serif", fontSize: "12", fill: "#A7A2B8", letterSpacing: "3", children: [
            "JAIPUR ⟷ ",
            ((c == null ? void 0 : c.code) || "").toUpperCase()
          ] })
        ] }) })
      ] })
    ] }) }),
    c && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      ((_e = c.timezones) == null ? void 0 : _e.length) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "28px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack reveal", style: { "--gap": "12px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow", children: [
            "— ",
            t("Your local time", "आपका स्थानीय समय")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", children: [
            t("Consultation slots in", "परामर्श के स्लॉट —"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: name })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", children: t("Slots are fixed in India time (IST). Here is what they mean where you are today — daylight saving is taken into account automatically.", "स्लॉट भारत के समय (IST) में तय हैं। आज आपके यहाँ ये किस समय पड़ते हैं, नीचे देखें — डेलाइट सेविंग अपने-आप गिनी जाती है।") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "reveal", style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "slot-table", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: t("India (IST)", "भारत (IST)") }),
            c.timezones.map((z) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: z.label }, z.tz))
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: SLOTS_IST.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: h }),
            c.timezones.map((z) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: slotIn(z.tz, h, lang) }, z.tz))
          ] }, h)) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: BOOK, className: "btn", style: { alignSelf: "flex-start" }, children: t("Pick a slot", "स्लॉट चुनें") })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap row", style: { "--gap": "56px", alignItems: "flex-start" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack reveal", style: { flex: "1 1 420px", "--gap": "18px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow", children: [
            "— ",
            t(`Clients in ${c.name}`, `${c.nameHi || c.name} के क्लाइंट`)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2", style: { fontSize: "clamp(30px,3.4vw,46px)" }, children: [
            t("The Nadi tradition,", "नाड़ी परंपरा,"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t("far from home", "घर से दूर") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", style: { fontSize: 16, lineHeight: 1.8 }, children: tt(c.community) }),
          ((_f = c.cities) == null ? void 0 : _f.length) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "10px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "muted", style: { fontSize: 13 }, children: t("Online readings for clients in", "इन जगहों के क्लाइंट्स के लिए ऑनलाइन रीडिंग") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "row", style: { "--gap": "8px" }, children: c.cities.map((city) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chip", children: city }, city)) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "reveal", style: { flex: "1 1 420px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: 10 }, children: [
          photos.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: imgUrl(g), alt: t(g.alt, g.altHi), loading: "lazy", decoding: "async", style: { width: "100%", aspectRatio: "1 / 1", objectFit: g.fit || "cover", borderRadius: 4, border: "1px solid var(--line)" } }, g.src)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "small", style: { gridColumn: "1 / -1" }, children: [
            t("International clients with Pt. Rajneesh Sharma at the Jaipur office", "जयपुर ऑफिस में पं. रजनीश शर्मा के साथ विदेशी क्लाइंट"),
            " · ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/gallery", children: t("Gallery", "गैलरी") })
          ] })
        ] })
      ] }) }),
      COUNTRY_GUIDES[c.slug] && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-tight", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "28px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2 reveal", style: { fontSize: "clamp(28px,3.2vw,42px)" }, children: t(`A practical guide for clients in ${c.inName || c.name}`, `${c.nameHi || c.name} के क्लाइंट्स के लिए ज़रूरी बातें`) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid reveal", style: { "--min": "260px", "--gap": "16px" }, children: [
          [L("Best time to book", "बुक करने का सही समय"), COUNTRY_GUIDES[c.slug].when],
          [L("Getting ready", "तैयारी"), COUNTRY_GUIDES[c.slug].prep],
          [L("Remedies where you live", "वहीं रहते हुए उपाय"), COUNTRY_GUIDES[c.slug].remedies]
        ].map(([h, d]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", style: { padding: 24, gap: 10 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "serif", style: { fontSize: 22, margin: 0, fontWeight: 500 }, children: t(h) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", children: t(d) })
        ] }, h.en)) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section stack", style: { "--gap": "44px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2 reveal", children: t(`How it works from ${c.name}`, `${c.nameHi || c.name} से कैसे होता है`) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Steps, { items: [
          [L("Book and upload your thumb", "बुक करें और अंगूठा अपलोड करें"), L("Choose a package, pay in USD via PayPal and upload a photo of your thumb impression.", "पैकेज चुनें, PayPal से USD में भुगतान करें और अंगूठे के निशान की फोटो अपलोड करें।")],
          [L("Your leaf is searched for", "पट्टा खोजा जाता है"), L("Nadi readers search the leaf bundles. On a short call you answer yes/no to confirm it is yours.", "नाड़ी रीडर पट्टों के गट्ठर में खोजते हैं। छोटी कॉल पर आप हाँ/ना में बताते हैं कि पट्टा आपका है।")],
          [L("The reading, on video", "वीडियो पर रीडिंग"), L("The leaf is read with live translation at a time that suits your time zone. You receive the recording.", "आपके टाइम ज़ोन के हिसाब से समय पर, अनुवाद के साथ पट्टा पढ़ा जाता है। रिकॉर्डिंग मिलती है।")],
          [L("Analysis and remedies", "विश्लेषण और उपाय"), L("Pt. Rajneesh Sharma studies the leaf with your birth chart (Vedic/KP) and sends a written summary of remedies.", "पं. रजनीश शर्मा पट्टे को कुंडली (वैदिक/केपी) के साथ देखते हैं और उपायों का लिखित सारांश भेजते हैं।")]
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "40px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "h2 reveal", children: [
          t("Packages & fees", "पैकेज और फ़ीस"),
          currency === "USD" ? "" : ` (${t("switch to $ USD in the top bar", "ऊपर $ USD चुनें")})`
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid reveal", style: { "--min": "280px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PriceCard, { title: L("General (Kandam 1)", "सामान्य (कांडम 1)"), price: price(null, null), sub: L("International · PayPal", "विदेश · PayPal"), points: [L("Leaf search + general reading", "पट्टा खोज + सामान्य रीडिंग"), L("Recording", "रिकॉर्डिंग")], to: "/book?service=nadi-general" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PriceCard, { featured: true, badge: L("RECOMMENDED", "सुझाया गया"), title: L("General + 2 Kandams + Analysis", "सामान्य + 2 कांडम + विश्लेषण"), price: price(null, null), sub: L("International · PayPal", "विदेश · PayPal"), points: [L("2 kandams of your choice", "आपकी पसंद के 2 कांडम"), L("Vedic/KP analysis by Pt. Rajneesh Sharma", "पं. रजनीश शर्मा का वैदिक/केपी विश्लेषण"), L("Written summary of remedies", "उपायों का लिखित सारांश")], to: BOOK }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PriceCard, { title: L("Shanti Kandam (remedies)", "शांति कांडम (उपाय)"), price: price(null, null), sub: L("International · PayPal", "विदेश · PayPal"), points: [L("Past karma and traditional remedies", "पूर्व कर्म और पारंपरिक उपाय"), L("Yantra advice", "यंत्र सलाह")], to: "/book?service=nadi-shanti" })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "band", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap section row", style: { "--gap": "48px", alignItems: "center" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack reveal", style: { flex: "1 1 420px", "--gap": "16px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow", children: [
            "— ",
            t("Remedy yantras", "उपाय के यंत्र")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", style: { fontSize: "clamp(30px,3.4vw,44px)" }, children: t(`Energized yantras, shipped to ${c.name}`, `प्राण-प्रतिष्ठित यंत्र, ${c.nameHi || c.name} तक`) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", children: tt(c.customsNote) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body", children: shipping }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "10px 24px", fontSize: 14, color: "var(--text-2)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tick", children: t("Video proof of pran-pratishtha", "प्राण-प्रतिष्ठा का वीडियो प्रमाण") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tick", children: t("Tracking link on WhatsApp", "WhatsApp पर ट्रैकिंग लिंक") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tick", children: t("Free replacement if it arrives broken", "टूटा पहुँचे तो मुफ़्त रिप्लेसमेंट") })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/yantra-shop", className: "btn reveal", children: t("Browse the Yantra Shop", "यंत्र शॉप देखें") })
      ] }) }),
      posts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap stack", style: { "--gap": "32px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row between reveal", style: { "--gap": "16px", alignItems: "flex-end" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stack", style: { "--gap": "10px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow", children: [
              "— ",
              t("Latest updates", "ताज़ा अपडेट")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h2", style: { fontSize: "clamp(30px,3.4vw,44px)" }, children: t("From the blog", "ब्लॉग से") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/blog", className: "link-arrow", children: [
            t("All articles", "सभी लेख"),
            " →"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid", style: { "--min": "280px" }, children: posts.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(PostCard, { p }, p.slug)) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { title: L(`Nadi astrology in ${c.inName || c.name} — FAQ`, `${c.nameHi || c.name} में नाड़ी ज्योतिष — प्रश्न-उत्तर`), items: faqs }),
      ((_g = data.others) == null ? void 0 : _g.length) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "wrap z", style: { maxWidth: 860, paddingBottom: "var(--sp-section)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "row", style: { "--gap": "10px 20px", fontSize: 14, color: "var(--muted)" }, children: [
        t("Nadi readings for other countries:", "दूसरे देशों के लिए नाड़ी रीडिंग:"),
        data.others.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/nadi-astrology/${o.slug}`, children: t(o.name, o.nameHi || null) }, o.slug))
      ] }) })
    ] })
  ] });
}
export {
  CountryPage as default
};
