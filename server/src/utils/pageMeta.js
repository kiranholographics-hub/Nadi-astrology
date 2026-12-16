import fs from 'node:fs';
import Post, { liveFilter } from '../models/Post.js';
import Country from '../models/Country.js';
import Yantra from '../models/Yantra.js';
import { yantraContent, yantraNameHi } from '../data/yantraContent.js';
import { renderPage } from './ssr.js';

// Title / description per page, put into the HTML before it is sent, so Google and
// WhatsApp / Facebook link previews see the right text without running the React app.
// Keep in sync with the PageShell title / description in client/src/pages (English).
const NAME = 'Pt. Rajneesh Sharma';
const HOME_TITLE = `Astrologer in Jaipur — ${NAME} | Nadi, Vedic, KP & Vastu`;
const DEFAULT_DESC = 'Pt. Rajneesh Sharma — Vedic, KP & Nadi astrologer and Vastu consultant in Jaipur. 12 years of experience, 4000+ office-visit clients, online consultations worldwide.';
const NAME_HI = 'पं. रजनीश शर्मा';
const HOME_TITLE_HI = 'जयपुर में ज्योतिषी — पं. रजनीश शर्मा | नाड़ी, वैदिक, केपी व वास्तु';
const DEFAULT_DESC_HI = 'पं. रजनीश शर्मा — वैदिक, केपी और नाड़ी ज्योतिषी तथा वास्तु सलाहकार, जयपुर। 12 वर्ष, 4000+ ऑफिस विज़िट क्लाइंट, दुनिया भर में ऑनलाइन परामर्श।';

const STATIC = {
  '/nadi-astrology': ['Nadi Astrology in Jaipur — Palm Leaf Reading, Office & Online', 'Nadi palm leaf reading by traditional Nadi readers, with Vedic/KP analysis and remedies by Pt. Rajneesh Sharma. Office visit in Jaipur or online video call.'],
  '/vedic-astrology': ['Vedic Astrologer in Jaipur: Birth Chart Consultation', 'Vedic birth chart consultation with Pt. Rajneesh Sharma, Jaipur — career, marriage, business, dasha periods and remedies. 30 or 60 minutes, office visit or video call.'],
  '/rahu-kaal/delhi': ['Rahu Kaal Today Delhi: Rahu Kaal & Choghadiya Timings', 'Rahu Kaal today in Delhi with Yamaganda, Gulika Kaal, sunrise, sunset, the day and night Choghadiya and a 7-day table — worked out for Delhi\'s own sunrise. Updated daily.'],
  '/rahu-kaal/mumbai': ['Rahu Kaal Today Mumbai: Rahu Kaal & Choghadiya Timings', 'Rahu Kaal today in Mumbai with Yamaganda, Gulika Kaal, sunrise, sunset, the day and night Choghadiya and a 7-day table — worked out for Mumbai\'s own sunrise. Updated daily.'],
  '/rahu-kaal/bengaluru': ['Rahu Kaal Today Bengaluru: Rahu Kaal & Choghadiya Timings', 'Rahu Kaal today in Bengaluru with Yamaganda, Gulika Kaal, sunrise, sunset, the day and night Choghadiya and a 7-day table — worked out for Bengaluru\'s own sunrise. Updated daily.'],
  '/rahu-kaal/chennai': ['Rahu Kaal Today Chennai: Rahu Kaal & Choghadiya Timings', 'Rahu Kaal today in Chennai with Yamaganda, Gulika Kaal, sunrise, sunset, the day and night Choghadiya and a 7-day table — worked out for Chennai\'s own sunrise. Updated daily.'],
  '/rahu-kaal/kolkata': ['Rahu Kaal Today Kolkata: Rahu Kaal & Choghadiya Timings', 'Rahu Kaal today in Kolkata with Yamaganda, Gulika Kaal, sunrise, sunset, the day and night Choghadiya and a 7-day table — worked out for Kolkata\'s own sunrise. Updated daily.'],
  '/rahu-kaal/hyderabad': ['Rahu Kaal Today Hyderabad: Rahu Kaal & Choghadiya Timings', 'Rahu Kaal today in Hyderabad with Yamaganda, Gulika Kaal, sunrise, sunset, the day and night Choghadiya and a 7-day table — worked out for Hyderabad\'s own sunrise. Updated daily.'],
  '/rahu-kaal/ahmedabad': ['Rahu Kaal Today Ahmedabad: Rahu Kaal & Choghadiya Timings', 'Rahu Kaal today in Ahmedabad with Yamaganda, Gulika Kaal, sunrise, sunset, the day and night Choghadiya and a 7-day table — worked out for Ahmedabad\'s own sunrise. Updated daily.'],
  '/rahu-kaal/pune': ['Rahu Kaal Today Pune: Rahu Kaal & Choghadiya Timings', 'Rahu Kaal today in Pune with Yamaganda, Gulika Kaal, sunrise, sunset, the day and night Choghadiya and a 7-day table — worked out for Pune\'s own sunrise. Updated daily.'],
  '/rahu-kaal/lucknow': ['Rahu Kaal Today Lucknow: Rahu Kaal & Choghadiya Timings', 'Rahu Kaal today in Lucknow with Yamaganda, Gulika Kaal, sunrise, sunset, the day and night Choghadiya and a 7-day table — worked out for Lucknow\'s own sunrise. Updated daily.'],
  '/rahu-kaal/jodhpur': ['Rahu Kaal Today Jodhpur: Rahu Kaal & Choghadiya Timings', 'Rahu Kaal today in Jodhpur with Yamaganda, Gulika Kaal, sunrise, sunset, the day and night Choghadiya and a 7-day table — worked out for Jodhpur\'s own sunrise. Updated daily.'],
  '/rahu-kaal/udaipur': ['Rahu Kaal Today Udaipur: Rahu Kaal & Choghadiya Timings', 'Rahu Kaal today in Udaipur with Yamaganda, Gulika Kaal, sunrise, sunset, the day and night Choghadiya and a 7-day table — worked out for Udaipur\'s own sunrise. Updated daily.'],
  '/rahu-kaal/kota': ['Rahu Kaal Today Kota: Rahu Kaal & Choghadiya Timings', 'Rahu Kaal today in Kota with Yamaganda, Gulika Kaal, sunrise, sunset, the day and night Choghadiya and a 7-day table — worked out for Kota\'s own sunrise. Updated daily.'],
  '/rahu-kaal/ajmer': ['Rahu Kaal Today Ajmer: Rahu Kaal & Choghadiya Timings', 'Rahu Kaal today in Ajmer with Yamaganda, Gulika Kaal, sunrise, sunset, the day and night Choghadiya and a 7-day table — worked out for Ajmer\'s own sunrise. Updated daily.'],
  '/hindu-calendar-2027': ['Hindu Calendar 2027 — Month-wise Panchang, Festivals & Sankranti', 'Hindu calendar 2027 for Jaipur, month by month: daily tithi and nakshatra, Ekadashi, Purnima, Amavasya, all 12 Sankrantis with exact times, and major festivals.'],
  '/hindu-calendar-2027/january': ['Hindu Calendar January 2027 — Panchang, Tithi & Festivals', 'January 2027 Hindu calendar for Jaipur: tithi and nakshatra at sunrise for every day with end times, Ekadashi, Purnima, Amavasya, Sankranti and festivals.'],
  '/hindu-calendar-2027/february': ['Hindu Calendar February 2027 — Panchang, Tithi & Festivals', 'February 2027 Hindu calendar for Jaipur: tithi and nakshatra at sunrise for every day with end times, Ekadashi, Purnima, Amavasya, Sankranti and festivals.'],
  '/hindu-calendar-2027/march': ['Hindu Calendar March 2027 — Panchang, Tithi & Festivals', 'March 2027 Hindu calendar for Jaipur: tithi and nakshatra at sunrise for every day with end times, Ekadashi, Purnima, Amavasya, Sankranti and festivals.'],
  '/hindu-calendar-2027/april': ['Hindu Calendar April 2027 — Panchang, Tithi & Festivals', 'April 2027 Hindu calendar for Jaipur: tithi and nakshatra at sunrise for every day with end times, Ekadashi, Purnima, Amavasya, Sankranti and festivals.'],
  '/hindu-calendar-2027/may': ['Hindu Calendar May 2027 — Panchang, Tithi & Festivals', 'May 2027 Hindu calendar for Jaipur: tithi and nakshatra at sunrise for every day with end times, Ekadashi, Purnima, Amavasya, Sankranti and festivals.'],
  '/hindu-calendar-2027/june': ['Hindu Calendar June 2027 — Panchang, Tithi & Festivals', 'June 2027 Hindu calendar for Jaipur: tithi and nakshatra at sunrise for every day with end times, Ekadashi, Purnima, Amavasya, Sankranti and festivals.'],
  '/hindu-calendar-2027/july': ['Hindu Calendar July 2027 — Panchang, Tithi & Festivals', 'July 2027 Hindu calendar for Jaipur: tithi and nakshatra at sunrise for every day with end times, Ekadashi, Purnima, Amavasya, Sankranti and festivals.'],
  '/hindu-calendar-2027/august': ['Hindu Calendar August 2027 — Panchang, Tithi & Festivals', 'August 2027 Hindu calendar for Jaipur: tithi and nakshatra at sunrise for every day with end times, Ekadashi, Purnima, Amavasya, Sankranti and festivals.'],
  '/hindu-calendar-2027/september': ['Hindu Calendar September 2027 — Panchang, Tithi & Festivals', 'September 2027 Hindu calendar for Jaipur: tithi and nakshatra at sunrise for every day with end times, Ekadashi, Purnima, Amavasya, Sankranti and festivals.'],
  '/hindu-calendar-2027/october': ['Hindu Calendar October 2027 — Panchang, Tithi & Festivals', 'October 2027 Hindu calendar for Jaipur: tithi and nakshatra at sunrise for every day with end times, Ekadashi, Purnima, Amavasya, Sankranti and festivals.'],
  '/hindu-calendar-2027/november': ['Hindu Calendar November 2027 — Panchang, Tithi & Festivals', 'November 2027 Hindu calendar for Jaipur: tithi and nakshatra at sunrise for every day with end times, Ekadashi, Purnima, Amavasya, Sankranti and festivals.'],
  '/hindu-calendar-2027/december': ['Hindu Calendar December 2027 — Panchang, Tithi & Festivals', 'December 2027 Hindu calendar for Jaipur: tithi and nakshatra at sunrise for every day with end times, Ekadashi, Purnima, Amavasya, Sankranti and festivals.'],
  '/ekadashi-2027': ['Ekadashi 2027 List — All Ekadashi Dates with Tithi Timings', 'All 25 Ekadashi fasts of 2027 with their names, dates, and the exact time each Ekadashi tithi begins and ends (IST), worked out for Jaipur.'],
  '/purnima-amavasya-2027': ['Purnima & Amavasya 2027 — Full Moon and New Moon Dates with Timings', 'Every Purnima and Amavasya of 2027 with dates and exact tithi start and end times (IST), Somvati Amavasya and the festivals that fall on them.'],
  '/aaj-ka-panchang': ['Aaj Ka Panchang Jaipur — Today’s Tithi, Nakshatra, Yoga, Karana', 'Today’s panchang for Jaipur and other Indian cities: tithi, nakshatra, yoga and karana with end times, paksha, Hindu month, Vikram Samvat, sunrise, Rahu Kaal and Abhijit muhurat.'],
  '/nakshatra': ['27 Nakshatras — List with Lord, Deity, Rashi, Gana and Name Letters', 'All 27 nakshatras of Vedic astrology with their position, rashi, lord, deity, symbol, gana, nadi and name letters, and a page on each with padas and marriage compatibility.'],
  '/nakshatra/ashwini': ['Ashwini Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Ashwini nakshatra: lord Ketu, deity, symbol, gana, yoni, nadi, name letters Chu, Che, Cho, La, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/bharani': ['Bharani Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Bharani nakshatra: lord Venus, deity, symbol, gana, yoni, nadi, name letters Li, Lu, Le, Lo, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/krittika': ['Krittika Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Krittika nakshatra: lord Sun, deity, symbol, gana, yoni, nadi, name letters A, I, U, E, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/rohini': ['Rohini Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Rohini nakshatra: lord Moon, deity, symbol, gana, yoni, nadi, name letters O, Va, Vi, Vu, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/mrigashira': ['Mrigashira Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Mrigashira nakshatra: lord Mars, deity, symbol, gana, yoni, nadi, name letters Ve, Vo, Ka, Ki, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/ardra': ['Ardra Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Ardra nakshatra: lord Rahu, deity, symbol, gana, yoni, nadi, name letters Ku, Gha, Na, Chha, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/punarvasu': ['Punarvasu Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Punarvasu nakshatra: lord Jupiter, deity, symbol, gana, yoni, nadi, name letters Ke, Ko, Ha, Hi, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/pushya': ['Pushya Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Pushya nakshatra: lord Saturn, deity, symbol, gana, yoni, nadi, name letters Hu, He, Ho, Da, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/ashlesha': ['Ashlesha Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Ashlesha nakshatra: lord Mercury, deity, symbol, gana, yoni, nadi, name letters Di, Du, De, Do, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/magha': ['Magha Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Magha nakshatra: lord Ketu, deity, symbol, gana, yoni, nadi, name letters Ma, Mi, Mu, Me, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/purva-phalguni': ['Purva Phalguni Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Purva Phalguni nakshatra: lord Venus, deity, symbol, gana, yoni, nadi, name letters Mo, Ta, Ti, Tu, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/uttara-phalguni': ['Uttara Phalguni Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Uttara Phalguni nakshatra: lord Sun, deity, symbol, gana, yoni, nadi, name letters Te, To, Pa, Pi, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/hasta': ['Hasta Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Hasta nakshatra: lord Moon, deity, symbol, gana, yoni, nadi, name letters Pu, Sha, Na, Tha, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/chitra': ['Chitra Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Chitra nakshatra: lord Mars, deity, symbol, gana, yoni, nadi, name letters Pe, Po, Ra, Ri, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/swati': ['Swati Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Swati nakshatra: lord Rahu, deity, symbol, gana, yoni, nadi, name letters Ru, Re, Ro, Ta, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/vishakha': ['Vishakha Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Vishakha nakshatra: lord Jupiter, deity, symbol, gana, yoni, nadi, name letters Ti, Tu, Te, To, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/anuradha': ['Anuradha Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Anuradha nakshatra: lord Saturn, deity, symbol, gana, yoni, nadi, name letters Na, Ni, Nu, Ne, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/jyeshtha': ['Jyeshtha Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Jyeshtha nakshatra: lord Mercury, deity, symbol, gana, yoni, nadi, name letters No, Ya, Yi, Yu, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/mula': ['Mula Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Mula nakshatra: lord Ketu, deity, symbol, gana, yoni, nadi, name letters Ye, Yo, Bha, Bhi, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/purva-ashadha': ['Purva Ashadha Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Purva Ashadha nakshatra: lord Venus, deity, symbol, gana, yoni, nadi, name letters Bhu, Dha, Pha, Dha, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/uttara-ashadha': ['Uttara Ashadha Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Uttara Ashadha nakshatra: lord Sun, deity, symbol, gana, yoni, nadi, name letters Bhe, Bho, Ja, Ji, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/shravana': ['Shravana Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Shravana nakshatra: lord Moon, deity, symbol, gana, yoni, nadi, name letters Khi, Khu, Khe, Kho, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/dhanishta': ['Dhanishta Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Dhanishta nakshatra: lord Mars, deity, symbol, gana, yoni, nadi, name letters Ga, Gi, Gu, Ge, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/shatabhisha': ['Shatabhisha Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Shatabhisha nakshatra: lord Rahu, deity, symbol, gana, yoni, nadi, name letters Go, Sa, Si, Su, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/purva-bhadrapada': ['Purva Bhadrapada Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Purva Bhadrapada nakshatra: lord Jupiter, deity, symbol, gana, yoni, nadi, name letters Se, So, Da, Di, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/uttara-bhadrapada': ['Uttara Bhadrapada Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Uttara Bhadrapada nakshatra: lord Saturn, deity, symbol, gana, yoni, nadi, name letters Du, Tha, Jha, Na, the four padas and guna milan scores with all 27 nakshatras.'],
  '/nakshatra/revati': ['Revati Nakshatra — Lord, Deity, Name Letters, Padas & Compatibility', 'Revati nakshatra: lord Mercury, deity, symbol, gana, yoni, nadi, name letters De, Do, Cha, Chi, the four padas and guna milan scores with all 27 nakshatras.'],
  '/sade-sati-calculator': ['Shani Sade Sati Calculator — Sade Sati & Dhaiya Dates by Rashi', 'Free Sade Sati calculator: choose your Moon sign or enter birth details to see if Shani Sade Sati or Dhaiya is running, its three phases with dates, and all past and future periods.'],
  '/rashifal-2027': ['Rashifal 2027 — Yearly Horoscope for All 12 Moon Signs', 'Vedic rashifal 2027 for all 12 Moon signs, based on the year’s Jupiter, Saturn and Rahu–Ketu transits with exact dates, favourable periods and remedies.'],
  '/rashifal-2027/mesh': ['Mesh Rashifal 2027 — Aries Horoscope 2027 by Moon Sign', 'Mesh (Aries) rashifal 2027: Jupiter, Saturn and Rahu–Ketu transits for the Aries Moon sign with exact dates, what each means, favourable periods, Sade Sati status and remedies.'],
  '/rashifal-2027/vrishabh': ['Vrishabh Rashifal 2027 — Taurus Horoscope 2027 by Moon Sign', 'Vrishabh (Taurus) rashifal 2027: Jupiter, Saturn and Rahu–Ketu transits for the Taurus Moon sign with exact dates, what each means, favourable periods, Sade Sati status and remedies.'],
  '/rashifal-2027/mithun': ['Mithun Rashifal 2027 — Gemini Horoscope 2027 by Moon Sign', 'Mithun (Gemini) rashifal 2027: Jupiter, Saturn and Rahu–Ketu transits for the Gemini Moon sign with exact dates, what each means, favourable periods, Sade Sati status and remedies.'],
  '/rashifal-2027/kark': ['Kark Rashifal 2027 — Cancer Horoscope 2027 by Moon Sign', 'Kark (Cancer) rashifal 2027: Jupiter, Saturn and Rahu–Ketu transits for the Cancer Moon sign with exact dates, what each means, favourable periods, Sade Sati status and remedies.'],
  '/rashifal-2027/singh': ['Singh Rashifal 2027 — Leo Horoscope 2027 by Moon Sign', 'Singh (Leo) rashifal 2027: Jupiter, Saturn and Rahu–Ketu transits for the Leo Moon sign with exact dates, what each means, favourable periods, Sade Sati status and remedies.'],
  '/rashifal-2027/kanya': ['Kanya Rashifal 2027 — Virgo Horoscope 2027 by Moon Sign', 'Kanya (Virgo) rashifal 2027: Jupiter, Saturn and Rahu–Ketu transits for the Virgo Moon sign with exact dates, what each means, favourable periods, Sade Sati status and remedies.'],
  '/rashifal-2027/tula': ['Tula Rashifal 2027 — Libra Horoscope 2027 by Moon Sign', 'Tula (Libra) rashifal 2027: Jupiter, Saturn and Rahu–Ketu transits for the Libra Moon sign with exact dates, what each means, favourable periods, Sade Sati status and remedies.'],
  '/rashifal-2027/vrishchik': ['Vrishchik Rashifal 2027 — Scorpio Horoscope 2027 by Moon Sign', 'Vrishchik (Scorpio) rashifal 2027: Jupiter, Saturn and Rahu–Ketu transits for the Scorpio Moon sign with exact dates, what each means, favourable periods, Sade Sati status and remedies.'],
  '/rashifal-2027/dhanu': ['Dhanu Rashifal 2027 — Sagittarius Horoscope 2027 by Moon Sign', 'Dhanu (Sagittarius) rashifal 2027: Jupiter, Saturn and Rahu–Ketu transits for the Sagittarius Moon sign with exact dates, what each means, favourable periods, Sade Sati status and remedies.'],
  '/rashifal-2027/makar': ['Makar Rashifal 2027 — Capricorn Horoscope 2027 by Moon Sign', 'Makar (Capricorn) rashifal 2027: Jupiter, Saturn and Rahu–Ketu transits for the Capricorn Moon sign with exact dates, what each means, favourable periods, Sade Sati status and remedies.'],
  '/rashifal-2027/kumbh': ['Kumbh Rashifal 2027 — Aquarius Horoscope 2027 by Moon Sign', 'Kumbh (Aquarius) rashifal 2027: Jupiter, Saturn and Rahu–Ketu transits for the Aquarius Moon sign with exact dates, what each means, favourable periods, Sade Sati status and remedies.'],
  '/rashifal-2027/meen': ['Meen Rashifal 2027 — Pisces Horoscope 2027 by Moon Sign', 'Meen (Pisces) rashifal 2027: Jupiter, Saturn and Rahu–Ketu transits for the Pisces Moon sign with exact dates, what each means, favourable periods, Sade Sati status and remedies.'],
  '/festivals-2027': ['Hindu Festivals 2027 — Dates of Diwali, Holi, Navratri, Raksha Bandhan & More', 'Full list of Hindu festivals in 2027 with dates worked out from the tithi rules: Makar Sankranti, Maha Shivratri, Holi, Navratri, Raksha Bandhan, Janmashtami, Ganesh Chaturthi, Dussehra, Karva Chauth, Diwali and more.'],
  '/diwali-2027': ['Diwali 2027 Date & Lakshmi Puja Muhurat (29 October)', 'Diwali (Lakshmi Puja) 2027 falls on Friday, 29 October 2027. Exact tithi timings, puja muhurat and the rule behind the date, for Jaipur, Delhi, Mumbai and other cities, with how the festival is celebrated.'],
  '/dhanteras-2027': ['Dhanteras 2027 Date & Puja Muhurat (27 October)', 'Dhanteras 2027 falls on Wednesday, 27 October 2027. Exact tithi timings, puja muhurat and the rule behind the date, for Jaipur, Delhi, Mumbai and other cities, with how the festival is celebrated.'],
  '/holi-2027': ['Holi 2027 Date & Holika Dahan Muhurat (22 March)', 'Holi (Dhulandi) 2027 falls on Monday, 22 March 2027. Exact tithi timings, puja muhurat and the rule behind the date, for Jaipur, Delhi, Mumbai and other cities, with how the festival is celebrated.'],
  '/raksha-bandhan-2027': ['Raksha Bandhan 2027 Date & Rakhi Muhurat (17 August)', 'Raksha Bandhan 2027 falls on Tuesday, 17 August 2027. Exact tithi timings, puja muhurat and the rule behind the date, for Jaipur, Delhi, Mumbai and other cities, with how the festival is celebrated.'],
  '/janmashtami-2027': ['Janmashtami 2027 Date & Nishita Puja Time (24 August)', 'Krishna Janmashtami 2027 falls on Tuesday, 24 August 2027. Exact tithi timings, puja muhurat and the rule behind the date, for Jaipur, Delhi, Mumbai and other cities, with how the festival is celebrated.'],
  '/ganesh-chaturthi-2027': ['Ganesh Chaturthi 2027 Date & Sthapana Muhurat (4 September)', 'Ganesh Chaturthi 2027 falls on Saturday, 4 September 2027. Exact tithi timings, puja muhurat and the rule behind the date, for Jaipur, Delhi, Mumbai and other cities, with how the festival is celebrated.'],
  '/navratri-2027': ['Navratri 2027 Dates, Ghatasthapana & Durga Ashtami (30 September)', 'Sharad Navratri begins 2027 falls on Thursday, 30 September 2027. Exact tithi timings, puja muhurat and the rule behind the date, for Jaipur, Delhi, Mumbai and other cities, with how the festival is celebrated.'],
  '/chaitra-navratri-2027': ['Chaitra Navratri 2027 Dates, Ghatasthapana & Ram Navami (7 April)', 'Chaitra Navratri begins 2027 falls on Wednesday, 7 April 2027. Exact tithi timings, puja muhurat and the rule behind the date, for Jaipur, Delhi, Mumbai and other cities, with how the festival is celebrated.'],
  '/dussehra-2027': ['Dussehra 2027 Date & Vijay Muhurat (9 October)', 'Dussehra (Vijayadashami) 2027 falls on Saturday, 9 October 2027. Exact tithi timings, puja muhurat and the rule behind the date, for Jaipur, Delhi, Mumbai and other cities, with how the festival is celebrated.'],
  '/karva-chauth-2027': ['Karva Chauth 2027 Date & Puja Time (18 October)', 'Karva Chauth 2027 falls on Monday, 18 October 2027. Exact tithi timings, puja muhurat and the rule behind the date, for Jaipur, Delhi, Mumbai and other cities, with how the festival is celebrated.'],
  '/maha-shivratri-2027': ['Maha Shivratri 2027 Date & Nishita Puja Time (6 March)', 'Maha Shivratri 2027 falls on Saturday, 6 March 2027. Exact tithi timings, puja muhurat and the rule behind the date, for Jaipur, Delhi, Mumbai and other cities, with how the festival is celebrated.'],
  '/makar-sankranti-2027': ['Makar Sankranti 2027 Date & Punya Kaal (15 January)', 'Makar Sankranti 2027 falls on Friday, 15 January 2027. Exact tithi timings, puja muhurat and the rule behind the date, for Jaipur, Delhi, Mumbai and other cities, with how the festival is celebrated.'],
  '/free-kundli': ['Free Kundli Online — Janam Kundli with Lagna Chart, Navamsa & Dasha', 'Free janam kundli by date, time and place of birth: North Indian Lagna, Moon and Navamsa charts, all nine planets with sign, degree, nakshatra and house, and the Vimshottari dasha with antardashas.'],
  '/vivah-muhurat-2027': ["Vivah Muhurat 2027 — Shubh Marriage Dates Month by Month", "All 119 Hindu marriage muhurat dates of 2027 with nakshatra, tithi and timings, plus Kharmas, Chaturmas and Guru–Shukra asta periods when weddings are not held."],
  '/griha-pravesh-muhurat-2027': ["Griha Pravesh Muhurat 2027 — Auspicious Dates to Move into a New Home", "All 41 griha pravesh muhurat dates of 2027, month by month, with nakshatra, tithi and timings for your city, the periods to avoid and the house-warming puja."],
  '/vahan-kharid-muhurat-2027': ["Vehicle Purchase Muhurat 2027 — Shubh Dates to Buy a Car or Bike", "All 157 vahan kharid muhurat dates of 2027 with nakshatra, tithi and timings for your city, the days to avoid and the vehicle puja."],
  '/mundan-muhurat-2027': ["Mundan Muhurat 2027 — Auspicious Dates for a Child's First Haircut", "All 61 mundan (chudakarma) muhurat dates of 2027 with nakshatra, tithi and timings for your city, the right age and how the ceremony is done."],
  "/annaprashan-muhurat-2027": ["Annaprashan Muhurat 2027 — Dates for a Baby's First Rice Feeding", "All 105 annaprashan muhurat dates of 2027 with nakshatra, tithi and timings for your city, the right month for a boy or girl, and the ceremony."],
  "/shubh-muhurat-2027": ["Shubh Muhurat 2027 — All Auspicious Dates in One Place", "Shubh muhurat 2027 month by month: vivah, griha pravesh, vehicle purchase, mundan and annaprashan dates, Abujh days, and the periods to avoid."],
  "/shani-gochar-2027": ["Shani Gochar 2027 — Saturn Transit to Aries, Dates & Effects on 12 Rashis", "Shani gochar 2027: exact dates of Saturn's sign changes and retrograde period, effects on all 12 Moon signs, Sade Sati and Dhaiya, and remedies."],
  "/guru-gochar-2027": ["Guru Gochar 2027 — Jupiter Transit Dates, Vakri Period & Effects on 12 Rashis", "Guru gochar 2027: exact dates of Jupiter's sign changes and retrograde period, effects on all 12 Moon signs, and remedies."],
  "/rahu-ketu-gochar-2027": ["Rahu Ketu Gochar 2027 — Rahu in Capricorn, Ketu in Cancer: Effects on 12 Rashis", "Rahu Ketu gochar 2027: Rahu in Capricorn and Ketu in Cancer all year — date of entry, effects on all 12 Moon signs and remedies."],
  "/pradosh-vrat-2027": ["Pradosh Vrat 2027 — All 25 Dates with Puja Time", "Pradosh vrat 2027 list: all 25 dates with pradosh kaal puja time, Som, Bhaum and Shani Pradosh, vrat vidhi and what each weekday's pradosh is kept for."],
  "/masik-shivratri-2027": ["Masik Shivratri 2027 — All 13 Dates with Nishita Puja Time", "Masik Shivratri 2027 list: all 13 monthly Shivratri dates with nishita kaal puja time, Maha Shivratri, vrat vidhi and Shiva mantras."],
  '/numerology-calculator': ['Numerology Calculator — Mulank, Bhagyank, Name Number & Lo Shu Grid', 'Free numerology calculator: find your Mulank (psychic number), Bhagyank (destiny number), Chaldean name number, personal year 2027 and Lo Shu grid with missing numbers from your date of birth.'],
  '/numerology/mulank-1': ['Mulank 1 — Sun Number: Nature, Career, Lucky Colour & Friendly Numbers', 'Mulank 1 (born on the 1st, 10th, 19th or 28th) is ruled by Sun: personality, strengths, career, lucky day, colour and gemstone, friendly and challenging numbers, and simple remedies.'],
  '/numerology/mulank-2': ['Mulank 2 — Moon Number: Nature, Career, Lucky Colour & Friendly Numbers', 'Mulank 2 (born on the 2nd, 11th, 20th or 29th) is ruled by Moon: personality, strengths, career, lucky day, colour and gemstone, friendly and challenging numbers, and simple remedies.'],
  '/numerology/mulank-3': ['Mulank 3 — Jupiter Number: Nature, Career, Lucky Colour & Friendly Numbers', 'Mulank 3 (born on the 3rd, 12th, 21st or 30th) is ruled by Jupiter: personality, strengths, career, lucky day, colour and gemstone, friendly and challenging numbers, and simple remedies.'],
  '/numerology/mulank-4': ['Mulank 4 — Rahu Number: Nature, Career, Lucky Colour & Friendly Numbers', 'Mulank 4 (born on the 4th, 13th, 22nd or 31st) is ruled by Rahu: personality, strengths, career, lucky day, colour and gemstone, friendly and challenging numbers, and simple remedies.'],
  '/numerology/mulank-5': ['Mulank 5 — Mercury Number: Nature, Career, Lucky Colour & Friendly Numbers', 'Mulank 5 (born on the 5th, 14th or 23rd) is ruled by Mercury: personality, strengths, career, lucky day, colour and gemstone, friendly and challenging numbers, and simple remedies.'],
  '/numerology/mulank-6': ['Mulank 6 — Venus Number: Nature, Career, Lucky Colour & Friendly Numbers', 'Mulank 6 (born on the 6th, 15th or 24th) is ruled by Venus: personality, strengths, career, lucky day, colour and gemstone, friendly and challenging numbers, and simple remedies.'],
  '/numerology/mulank-7': ['Mulank 7 — Ketu Number: Nature, Career, Lucky Colour & Friendly Numbers', 'Mulank 7 (born on the 7th, 16th or 25th) is ruled by Ketu: personality, strengths, career, lucky day, colour and gemstone, friendly and challenging numbers, and simple remedies.'],
  '/numerology/mulank-8': ['Mulank 8 — Saturn Number: Nature, Career, Lucky Colour & Friendly Numbers', 'Mulank 8 (born on the 8th, 17th or 26th) is ruled by Saturn: personality, strengths, career, lucky day, colour and gemstone, friendly and challenging numbers, and simple remedies.'],
  '/numerology/mulank-9': ['Mulank 9 — Mars Number: Nature, Career, Lucky Colour & Friendly Numbers', 'Mulank 9 (born on the 9th, 18th or 27th) is ruled by Mars: personality, strengths, career, lucky day, colour and gemstone, friendly and challenging numbers, and simple remedies.'],
  '/manglik-dosha-calculator': ['Manglik Dosha Calculator — Check Mangal Dosh by Date of Birth', 'Free Manglik dosha check: enter date, time and place of birth to see which house Mars is in from the Lagna and the Moon, whether you are Manglik or partly Manglik, and the factors that cancel it.'],
  '/guna-milan-calculator': ['Guna Milan Calculator — Free 36 Gun Kundli Matching by Date of Birth', 'Free Ashtakoot guna milan: enter the boy’s and girl’s birth details or nakshatra and get the score out of 36 with all 8 kootas, Nadi, Bhakoot and Gana dosha and their cancellations.'],
  '/rashi-nakshatra-calculator': ['Rashi & Nakshatra Calculator — Moon Sign, Nakshatra, Lagna by Date of Birth', 'Free Vedic calculator: find your Moon sign (rashi), nakshatra and pada, name letters, Lagna and the Vimshottari dasha running at birth from your date, time and place of birth.'],
  '/rahu-kaal-jaipur': ['Rahu Kaal Today Jaipur: Rahu Kaal & Choghadiya Timings', 'Rahu Kaal today in Jaipur with Yamaganda, Gulika Kaal, sunrise, sunset and the day and night Choghadiya — also for Delhi, Mumbai and other cities. Updated daily.'],
  '/kundli-milan': ['Kundli Matching — Guna Milan & Manglik Check Before Marriage', 'Kundli matching by Pt. Rajneesh Sharma, Jaipur: guna milan, Manglik check and guidance. Report + 20-minute call, at the office or by video.'],
  '/kp-prashna': ['KP Prashna — One Question, Answered with Timing', 'KP Prashna (horary astrology) with Pt. Rajneesh Sharma: pick a number from 1–249 and get your specific question answered with timing. No birth time needed.'],
  '/vastu-consultant-jaipur': ['Vastu Consultant in Jaipur: Home, Office & Factory', 'Astro-Vastu by Pt. Rajneesh Sharma, Jaipur: your floor plan read together with the birth charts of up to 5 family members. Remedies without demolition first. Online report, quick call or site visit.'],
  '/online-vastu-consultation': ['Online Vastu Consultation — Astro-Vastu Report from Your Floor Plan', 'Online Vastu consultation: a PDF Astro-Vastu report from your floor plan, true North and family birth details, with remedies without demolition. For India and abroad.'],
  '/yantra-shop': ['Energized Yantra Shop — Pran-Pratishtha by Pt. Rajneesh Sharma', '15 energized yantras with size, metal, installation guide and video. Shipping across India and worldwide.'],
  '/videos': ['Astrology & Vastu Videos', 'Videos by Pt. Rajneesh Sharma on Nadi, Vedic, KP astrology, Vastu and yantras.'],
  '/gallery': ['Photo Gallery — Consultations, Nadi Leaves, Vastu, Pooja', 'Photos of Pt. Rajneesh Sharma’s work: consultations at the Jaipur office, clients from abroad, Nadi palm leaves, Vastu site visits, pooja-havan and pilgrimages.'],
  '/about': ['About — Vedic, KP & Nadi Astrologer in Jaipur', 'Pt. Rajneesh Sharma: Vedic, KP and Nadi astrologer and Astro-Vastu consultant in Jaipur with 12 years of experience and 4000+ office-visit clients.'],
  '/contact': ['Contact Astrologer in Jaipur — Office, WhatsApp & Email', 'Contact Pt. Rajneesh Sharma, astrologer and Vastu consultant in Jaipur: office address, map, WhatsApp, email and timings. Online consultations worldwide.'],
  '/faq': ['FAQ — Nadi Reading, Astrology Consultation, Vastu & Yantra', 'Answers to common questions: how a Nadi palm leaf reading works, online astrology consultation, birth time, Vastu without demolition, yantra shipping and payment.'],
  '/blog': ['Blog — Nadi, Vedic, KP & Vastu', 'Articles and updates by Pt. Rajneesh Sharma on Nadi, Vedic, KP astrology and Vastu.'],
  '/book': ['Book Consultation', 'Book a Vedic, KP, Nadi or Vastu consultation — choose a service, pick a slot in your time zone, add your details and pay.'],
  '/privacy-policy': ['Privacy Policy', 'How Pt. Rajneesh Sharma’s website collects, uses and protects your details, thumb impressions and floor plans, and how to view or delete them.'],
  '/terms': ['Terms of Service', 'Terms for astrology, Nadi and Vastu consultations and yantra orders with Pt. Rajneesh Sharma, Jaipur: nature of the service, booking, payment and testimonials.'],
  '/refund-policy': ['Refund & Cancellation Policy', 'Refund and cancellation terms for consultations, Nadi readings, Vastu reports and yantra orders with Pt. Rajneesh Sharma.'],
  '/shipping-policy': ['Shipping Policy', 'How energized yantras are packed and shipped from Jaipur across India and worldwide, and who pays customs duty abroad.'],
};

// Hindi (/hi/…) — same pages, from the Hindi PageShell title / description.
const STATIC_HI = {
  '/nadi-astrology': ['नाड़ी ज्योतिष जयपुर — ताड़-पत्र रीडिंग, ऑफिस और ऑनलाइन', 'पारंपरिक नाड़ी रीडर्स द्वारा ताड़-पत्र रीडिंग, साथ में पं. रजनीश शर्मा का वैदिक/केपी विश्लेषण और उपाय। जयपुर ऑफिस या ऑनलाइन वीडियो कॉल।'],
  '/vedic-astrology': ['जयपुर में वैदिक ज्योतिषी: कुंडली परामर्श', 'पं. रजनीश शर्मा, जयपुर से वैदिक कुंडली परामर्श — करियर, शादी, व्यापार, दशा और उपाय। 30 या 60 मिनट, ऑफिस विज़िट या वीडियो कॉल।'],
  '/rahu-kaal/delhi': ['आज का राहु काल दिल्ली — राहु काल और चौघड़िया समय', 'दिल्ली में आज का राहु काल, यमगंड, गुलिक काल, सूर्योदय, सूर्यास्त, दिन-रात का चौघड़िया और 7 दिन की तालिका — दिल्ली के अपने सूर्योदय से। रोज़ अपडेट।'],
  '/rahu-kaal/mumbai': ['आज का राहु काल मुंबई — राहु काल और चौघड़िया समय', 'मुंबई में आज का राहु काल, यमगंड, गुलिक काल, सूर्योदय, सूर्यास्त, दिन-रात का चौघड़िया और 7 दिन की तालिका — मुंबई के अपने सूर्योदय से। रोज़ अपडेट।'],
  '/rahu-kaal/bengaluru': ['आज का राहु काल बेंगलुरु — राहु काल और चौघड़िया समय', 'बेंगलुरु में आज का राहु काल, यमगंड, गुलिक काल, सूर्योदय, सूर्यास्त, दिन-रात का चौघड़िया और 7 दिन की तालिका — बेंगलुरु के अपने सूर्योदय से। रोज़ अपडेट।'],
  '/rahu-kaal/chennai': ['आज का राहु काल चेन्नई — राहु काल और चौघड़िया समय', 'चेन्नई में आज का राहु काल, यमगंड, गुलिक काल, सूर्योदय, सूर्यास्त, दिन-रात का चौघड़िया और 7 दिन की तालिका — चेन्नई के अपने सूर्योदय से। रोज़ अपडेट।'],
  '/rahu-kaal/kolkata': ['आज का राहु काल कोलकाता — राहु काल और चौघड़िया समय', 'कोलकाता में आज का राहु काल, यमगंड, गुलिक काल, सूर्योदय, सूर्यास्त, दिन-रात का चौघड़िया और 7 दिन की तालिका — कोलकाता के अपने सूर्योदय से। रोज़ अपडेट।'],
  '/rahu-kaal/hyderabad': ['आज का राहु काल हैदराबाद — राहु काल और चौघड़िया समय', 'हैदराबाद में आज का राहु काल, यमगंड, गुलिक काल, सूर्योदय, सूर्यास्त, दिन-रात का चौघड़िया और 7 दिन की तालिका — हैदराबाद के अपने सूर्योदय से। रोज़ अपडेट।'],
  '/rahu-kaal/ahmedabad': ['आज का राहु काल अहमदाबाद — राहु काल और चौघड़िया समय', 'अहमदाबाद में आज का राहु काल, यमगंड, गुलिक काल, सूर्योदय, सूर्यास्त, दिन-रात का चौघड़िया और 7 दिन की तालिका — अहमदाबाद के अपने सूर्योदय से। रोज़ अपडेट।'],
  '/rahu-kaal/pune': ['आज का राहु काल पुणे — राहु काल और चौघड़िया समय', 'पुणे में आज का राहु काल, यमगंड, गुलिक काल, सूर्योदय, सूर्यास्त, दिन-रात का चौघड़िया और 7 दिन की तालिका — पुणे के अपने सूर्योदय से। रोज़ अपडेट।'],
  '/rahu-kaal/lucknow': ['आज का राहु काल लखनऊ — राहु काल और चौघड़िया समय', 'लखनऊ में आज का राहु काल, यमगंड, गुलिक काल, सूर्योदय, सूर्यास्त, दिन-रात का चौघड़िया और 7 दिन की तालिका — लखनऊ के अपने सूर्योदय से। रोज़ अपडेट।'],
  '/rahu-kaal/jodhpur': ['आज का राहु काल जोधपुर — राहु काल और चौघड़िया समय', 'जोधपुर में आज का राहु काल, यमगंड, गुलिक काल, सूर्योदय, सूर्यास्त, दिन-रात का चौघड़िया और 7 दिन की तालिका — जोधपुर के अपने सूर्योदय से। रोज़ अपडेट।'],
  '/rahu-kaal/udaipur': ['आज का राहु काल उदयपुर — राहु काल और चौघड़िया समय', 'उदयपुर में आज का राहु काल, यमगंड, गुलिक काल, सूर्योदय, सूर्यास्त, दिन-रात का चौघड़िया और 7 दिन की तालिका — उदयपुर के अपने सूर्योदय से। रोज़ अपडेट।'],
  '/rahu-kaal/kota': ['आज का राहु काल कोटा — राहु काल और चौघड़िया समय', 'कोटा में आज का राहु काल, यमगंड, गुलिक काल, सूर्योदय, सूर्यास्त, दिन-रात का चौघड़िया और 7 दिन की तालिका — कोटा के अपने सूर्योदय से। रोज़ अपडेट।'],
  '/rahu-kaal/ajmer': ['आज का राहु काल अजमेर — राहु काल और चौघड़िया समय', 'अजमेर में आज का राहु काल, यमगंड, गुलिक काल, सूर्योदय, सूर्यास्त, दिन-रात का चौघड़िया और 7 दिन की तालिका — अजमेर के अपने सूर्योदय से। रोज़ अपडेट।'],
  '/hindu-calendar-2027': ['हिंदू कैलेंडर 2027 — मासिक पंचांग, त्योहार और संक्रांति', 'जयपुर के लिए हिंदू कैलेंडर 2027, महीने-दर-महीने: रोज़ की तिथि और नक्षत्र, एकादशी, पूर्णिमा, अमावस्या, सभी 12 संक्रांतियाँ सटीक समय के साथ, और मुख्य त्योहार।'],
  '/hindu-calendar-2027/january': ['हिंदू कैलेंडर जनवरी 2027 — पंचांग, तिथि और त्योहार', 'जनवरी 2027 का हिंदू कैलेंडर (जयपुर): हर दिन सूर्योदय पर तिथि और नक्षत्र समाप्ति समय के साथ, एकादशी, पूर्णिमा, अमावस्या, संक्रांति और त्योहार।'],
  '/hindu-calendar-2027/february': ['हिंदू कैलेंडर फ़रवरी 2027 — पंचांग, तिथि और त्योहार', 'फ़रवरी 2027 का हिंदू कैलेंडर (जयपुर): हर दिन सूर्योदय पर तिथि और नक्षत्र समाप्ति समय के साथ, एकादशी, पूर्णिमा, अमावस्या, संक्रांति और त्योहार।'],
  '/hindu-calendar-2027/march': ['हिंदू कैलेंडर मार्च 2027 — पंचांग, तिथि और त्योहार', 'मार्च 2027 का हिंदू कैलेंडर (जयपुर): हर दिन सूर्योदय पर तिथि और नक्षत्र समाप्ति समय के साथ, एकादशी, पूर्णिमा, अमावस्या, संक्रांति और त्योहार।'],
  '/hindu-calendar-2027/april': ['हिंदू कैलेंडर अप्रैल 2027 — पंचांग, तिथि और त्योहार', 'अप्रैल 2027 का हिंदू कैलेंडर (जयपुर): हर दिन सूर्योदय पर तिथि और नक्षत्र समाप्ति समय के साथ, एकादशी, पूर्णिमा, अमावस्या, संक्रांति और त्योहार।'],
  '/hindu-calendar-2027/may': ['हिंदू कैलेंडर मई 2027 — पंचांग, तिथि और त्योहार', 'मई 2027 का हिंदू कैलेंडर (जयपुर): हर दिन सूर्योदय पर तिथि और नक्षत्र समाप्ति समय के साथ, एकादशी, पूर्णिमा, अमावस्या, संक्रांति और त्योहार।'],
  '/hindu-calendar-2027/june': ['हिंदू कैलेंडर जून 2027 — पंचांग, तिथि और त्योहार', 'जून 2027 का हिंदू कैलेंडर (जयपुर): हर दिन सूर्योदय पर तिथि और नक्षत्र समाप्ति समय के साथ, एकादशी, पूर्णिमा, अमावस्या, संक्रांति और त्योहार।'],
  '/hindu-calendar-2027/july': ['हिंदू कैलेंडर जुलाई 2027 — पंचांग, तिथि और त्योहार', 'जुलाई 2027 का हिंदू कैलेंडर (जयपुर): हर दिन सूर्योदय पर तिथि और नक्षत्र समाप्ति समय के साथ, एकादशी, पूर्णिमा, अमावस्या, संक्रांति और त्योहार।'],
  '/hindu-calendar-2027/august': ['हिंदू कैलेंडर अगस्त 2027 — पंचांग, तिथि और त्योहार', 'अगस्त 2027 का हिंदू कैलेंडर (जयपुर): हर दिन सूर्योदय पर तिथि और नक्षत्र समाप्ति समय के साथ, एकादशी, पूर्णिमा, अमावस्या, संक्रांति और त्योहार।'],
  '/hindu-calendar-2027/september': ['हिंदू कैलेंडर सितंबर 2027 — पंचांग, तिथि और त्योहार', 'सितंबर 2027 का हिंदू कैलेंडर (जयपुर): हर दिन सूर्योदय पर तिथि और नक्षत्र समाप्ति समय के साथ, एकादशी, पूर्णिमा, अमावस्या, संक्रांति और त्योहार।'],
  '/hindu-calendar-2027/october': ['हिंदू कैलेंडर अक्टूबर 2027 — पंचांग, तिथि और त्योहार', 'अक्टूबर 2027 का हिंदू कैलेंडर (जयपुर): हर दिन सूर्योदय पर तिथि और नक्षत्र समाप्ति समय के साथ, एकादशी, पूर्णिमा, अमावस्या, संक्रांति और त्योहार।'],
  '/hindu-calendar-2027/november': ['हिंदू कैलेंडर नवंबर 2027 — पंचांग, तिथि और त्योहार', 'नवंबर 2027 का हिंदू कैलेंडर (जयपुर): हर दिन सूर्योदय पर तिथि और नक्षत्र समाप्ति समय के साथ, एकादशी, पूर्णिमा, अमावस्या, संक्रांति और त्योहार।'],
  '/hindu-calendar-2027/december': ['हिंदू कैलेंडर दिसंबर 2027 — पंचांग, तिथि और त्योहार', 'दिसंबर 2027 का हिंदू कैलेंडर (जयपुर): हर दिन सूर्योदय पर तिथि और नक्षत्र समाप्ति समय के साथ, एकादशी, पूर्णिमा, अमावस्या, संक्रांति और त्योहार।'],
  '/ekadashi-2027': ['एकादशी 2027 सूची — सभी एकादशी की तारीख और तिथि समय', '2027 की सभी 25 एकादशी — नाम, तारीख और हर एकादशी तिथि के आरंभ व समाप्ति का सटीक समय (IST), जयपुर के अनुसार।'],
  '/purnima-amavasya-2027': ['पूर्णिमा और अमावस्या 2027 — सभी तारीख और तिथि समय', '2027 की हर पूर्णिमा और अमावस्या — तारीख, तिथि के आरंभ और समाप्ति का सटीक समय (IST), सोमवती अमावस्या और इन पर पड़ने वाले त्योहार।'],
  '/aaj-ka-panchang': ['आज का पंचांग जयपुर — आज की तिथि, नक्षत्र, योग, करण', 'जयपुर और दूसरे शहरों का आज का पंचांग: तिथि, नक्षत्र, योग और करण समाप्ति समय के साथ, पक्ष, हिंदू मास, विक्रम संवत, सूर्योदय, राहु काल और अभिजीत मुहूर्त।'],
  '/nakshatra': ['27 नक्षत्र — स्वामी, देवता, राशि, गण और नाम अक्षर सहित सूची', 'वैदिक ज्योतिष के सभी 27 नक्षत्र — स्थिति, राशि, स्वामी, देवता, प्रतीक, गण, नाड़ी और नाम अक्षर, और हर नक्षत्र का अलग पेज चरण व विवाह मिलान के साथ।'],
  '/nakshatra/ashwini': ['अश्विनी नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'अश्विनी नक्षत्र: स्वामी केतु, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर चु, चे, चो, ला, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/bharani': ['भरणी नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'भरणी नक्षत्र: स्वामी शुक्र, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर ली, लू, ले, लो, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/krittika': ['कृत्तिका नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'कृत्तिका नक्षत्र: स्वामी सूर्य, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर अ, ई, उ, ए, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/rohini': ['रोहिणी नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'रोहिणी नक्षत्र: स्वामी चंद्र, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर ओ, वा, वी, वू, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/mrigashira': ['मृगशिरा नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'मृगशिरा नक्षत्र: स्वामी मंगल, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर वे, वो, का, की, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/ardra': ['आर्द्रा नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'आर्द्रा नक्षत्र: स्वामी राहु, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर कु, घ, ङ, छ, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/punarvasu': ['पुनर्वसु नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'पुनर्वसु नक्षत्र: स्वामी गुरु, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर के, को, हा, ही, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/pushya': ['पुष्य नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'पुष्य नक्षत्र: स्वामी शनि, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर हु, हे, हो, डा, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/ashlesha': ['आश्लेषा नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'आश्लेषा नक्षत्र: स्वामी बुध, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर डी, डू, डे, डो, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/magha': ['मघा नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'मघा नक्षत्र: स्वामी केतु, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर मा, मी, मू, मे, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/purva-phalguni': ['पूर्वा फाल्गुनी नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'पूर्वा फाल्गुनी नक्षत्र: स्वामी शुक्र, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर मो, टा, टी, टू, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/uttara-phalguni': ['उत्तरा फाल्गुनी नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'उत्तरा फाल्गुनी नक्षत्र: स्वामी सूर्य, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर टे, टो, पा, पी, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/hasta': ['हस्त नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'हस्त नक्षत्र: स्वामी चंद्र, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर पू, ष, ण, ठ, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/chitra': ['चित्रा नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'चित्रा नक्षत्र: स्वामी मंगल, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर पे, पो, रा, री, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/swati': ['स्वाति नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'स्वाति नक्षत्र: स्वामी राहु, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर रू, रे, रो, ता, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/vishakha': ['विशाखा नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'विशाखा नक्षत्र: स्वामी गुरु, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर ती, तू, ते, तो, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/anuradha': ['अनुराधा नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'अनुराधा नक्षत्र: स्वामी शनि, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर ना, नी, नू, ने, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/jyeshtha': ['ज्येष्ठा नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'ज्येष्ठा नक्षत्र: स्वामी बुध, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर नो, या, यी, यू, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/mula': ['मूल नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'मूल नक्षत्र: स्वामी केतु, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर ये, यो, भा, भी, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/purva-ashadha': ['पूर्वाषाढ़ा नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'पूर्वाषाढ़ा नक्षत्र: स्वामी शुक्र, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर भू, धा, फा, ढा, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/uttara-ashadha': ['उत्तराषाढ़ा नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'उत्तराषाढ़ा नक्षत्र: स्वामी सूर्य, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर भे, भो, जा, जी, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/shravana': ['श्रवण नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'श्रवण नक्षत्र: स्वामी चंद्र, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर खी, खू, खे, खो, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/dhanishta': ['धनिष्ठा नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'धनिष्ठा नक्षत्र: स्वामी मंगल, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर गा, गी, गु, गे, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/shatabhisha': ['शतभिषा नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'शतभिषा नक्षत्र: स्वामी राहु, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर गो, सा, सी, सू, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/purva-bhadrapada': ['पूर्वा भाद्रपद नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'पूर्वा भाद्रपद नक्षत्र: स्वामी गुरु, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर से, सो, दा, दी, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/uttara-bhadrapada': ['उत्तरा भाद्रपद नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'उत्तरा भाद्रपद नक्षत्र: स्वामी शनि, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर दू, थ, झ, ञ, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/nakshatra/revati': ['रेवती नक्षत्र — स्वामी, देवता, नाम अक्षर, चरण और विवाह मिलान', 'रेवती नक्षत्र: स्वामी बुध, देवता, प्रतीक, गण, योनि, नाड़ी, नाम अक्षर दे, दो, चा, ची, चारों चरण और सभी 27 नक्षत्रों से गुण मिलान।'],
  '/sade-sati-calculator': ['शनि साढ़ेसाती कैलकुलेटर — राशि अनुसार साढ़ेसाती और ढैया की तारीखें', 'मुफ़्त साढ़ेसाती कैलकुलेटर: अपनी चंद्र राशि चुनें या जन्म विवरण डालें और जानें कि शनि की साढ़ेसाती या ढैया चल रही है या नहीं, तीनों चरणों की तारीखें और पिछली व आगे की सभी अवधियाँ।'],
  '/rashifal-2027': ['राशिफल 2027 — सभी 12 राशियों का वार्षिक राशिफल', 'सभी 12 राशियों का वैदिक राशिफल 2027 — वर्ष के गुरु, शनि और राहु-केतु गोचर पर आधारित, सटीक तारीखें, अनुकूल समय और उपाय।'],
  '/rashifal-2027/mesh': ['मेष राशिफल 2027 — गुरु, शनि और राहु का गोचर फल', 'मेष राशिफल 2027: मेष राशि के लिए गुरु, शनि और राहु-केतु का गोचर, सटीक तारीखें, हर गोचर का फल, अनुकूल समय, साढ़ेसाती की स्थिति और उपाय।'],
  '/rashifal-2027/vrishabh': ['वृषभ राशिफल 2027 — गुरु, शनि और राहु का गोचर फल', 'वृषभ राशिफल 2027: वृषभ राशि के लिए गुरु, शनि और राहु-केतु का गोचर, सटीक तारीखें, हर गोचर का फल, अनुकूल समय, साढ़ेसाती की स्थिति और उपाय।'],
  '/rashifal-2027/mithun': ['मिथुन राशिफल 2027 — गुरु, शनि और राहु का गोचर फल', 'मिथुन राशिफल 2027: मिथुन राशि के लिए गुरु, शनि और राहु-केतु का गोचर, सटीक तारीखें, हर गोचर का फल, अनुकूल समय, साढ़ेसाती की स्थिति और उपाय।'],
  '/rashifal-2027/kark': ['कर्क राशिफल 2027 — गुरु, शनि और राहु का गोचर फल', 'कर्क राशिफल 2027: कर्क राशि के लिए गुरु, शनि और राहु-केतु का गोचर, सटीक तारीखें, हर गोचर का फल, अनुकूल समय, साढ़ेसाती की स्थिति और उपाय।'],
  '/rashifal-2027/singh': ['सिंह राशिफल 2027 — गुरु, शनि और राहु का गोचर फल', 'सिंह राशिफल 2027: सिंह राशि के लिए गुरु, शनि और राहु-केतु का गोचर, सटीक तारीखें, हर गोचर का फल, अनुकूल समय, साढ़ेसाती की स्थिति और उपाय।'],
  '/rashifal-2027/kanya': ['कन्या राशिफल 2027 — गुरु, शनि और राहु का गोचर फल', 'कन्या राशिफल 2027: कन्या राशि के लिए गुरु, शनि और राहु-केतु का गोचर, सटीक तारीखें, हर गोचर का फल, अनुकूल समय, साढ़ेसाती की स्थिति और उपाय।'],
  '/rashifal-2027/tula': ['तुला राशिफल 2027 — गुरु, शनि और राहु का गोचर फल', 'तुला राशिफल 2027: तुला राशि के लिए गुरु, शनि और राहु-केतु का गोचर, सटीक तारीखें, हर गोचर का फल, अनुकूल समय, साढ़ेसाती की स्थिति और उपाय।'],
  '/rashifal-2027/vrishchik': ['वृश्चिक राशिफल 2027 — गुरु, शनि और राहु का गोचर फल', 'वृश्चिक राशिफल 2027: वृश्चिक राशि के लिए गुरु, शनि और राहु-केतु का गोचर, सटीक तारीखें, हर गोचर का फल, अनुकूल समय, साढ़ेसाती की स्थिति और उपाय।'],
  '/rashifal-2027/dhanu': ['धनु राशिफल 2027 — गुरु, शनि और राहु का गोचर फल', 'धनु राशिफल 2027: धनु राशि के लिए गुरु, शनि और राहु-केतु का गोचर, सटीक तारीखें, हर गोचर का फल, अनुकूल समय, साढ़ेसाती की स्थिति और उपाय।'],
  '/rashifal-2027/makar': ['मकर राशिफल 2027 — गुरु, शनि और राहु का गोचर फल', 'मकर राशिफल 2027: मकर राशि के लिए गुरु, शनि और राहु-केतु का गोचर, सटीक तारीखें, हर गोचर का फल, अनुकूल समय, साढ़ेसाती की स्थिति और उपाय।'],
  '/rashifal-2027/kumbh': ['कुंभ राशिफल 2027 — गुरु, शनि और राहु का गोचर फल', 'कुंभ राशिफल 2027: कुंभ राशि के लिए गुरु, शनि और राहु-केतु का गोचर, सटीक तारीखें, हर गोचर का फल, अनुकूल समय, साढ़ेसाती की स्थिति और उपाय।'],
  '/rashifal-2027/meen': ['मीन राशिफल 2027 — गुरु, शनि और राहु का गोचर फल', 'मीन राशिफल 2027: मीन राशि के लिए गुरु, शनि और राहु-केतु का गोचर, सटीक तारीखें, हर गोचर का फल, अनुकूल समय, साढ़ेसाती की स्थिति और उपाय।'],
  '/festivals-2027': ['हिंदू त्योहार 2027 — दिवाली, होली, नवरात्रि, रक्षा बंधन और सभी त्योहारों की तारीखें', '2027 के सभी हिंदू त्योहारों की सूची, तिथि के नियमों से निकाली तारीखों के साथ: मकर संक्रांति, महाशिवरात्रि, होली, नवरात्रि, रक्षा बंधन, जन्माष्टमी, गणेश चतुर्थी, दशहरा, करवा चौथ, दिवाली और अन्य।'],
  '/diwali-2027': ['दिवाली 2027 तारीख और लक्ष्मी पूजा मुहूर्त (29 अक्टूबर)', 'दीपावली (लक्ष्मी पूजा) 2027 शुक्रवार, 29 अक्टूबर 2027 को है। तिथि का सटीक समय, पूजा मुहूर्त और तारीख का नियम — जयपुर, दिल्ली, मुंबई और दूसरे शहरों के लिए — और पर्व कैसे मनाएँ।'],
  '/dhanteras-2027': ['धनतेरस 2027 तारीख और पूजा मुहूर्त (27 अक्टूबर)', 'धनतेरस 2027 बुधवार, 27 अक्टूबर 2027 को है। तिथि का सटीक समय, पूजा मुहूर्त और तारीख का नियम — जयपुर, दिल्ली, मुंबई और दूसरे शहरों के लिए — और पर्व कैसे मनाएँ।'],
  '/holi-2027': ['होली 2027 तारीख और होलिका दहन मुहूर्त (22 मार्च)', 'होली (धुलंडी) 2027 सोमवार, 22 मार्च 2027 को है। तिथि का सटीक समय, पूजा मुहूर्त और तारीख का नियम — जयपुर, दिल्ली, मुंबई और दूसरे शहरों के लिए — और पर्व कैसे मनाएँ।'],
  '/raksha-bandhan-2027': ['रक्षा बंधन 2027 तारीख और राखी मुहूर्त (17 अगस्त)', 'रक्षा बंधन 2027 मंगलवार, 17 अगस्त 2027 को है। तिथि का सटीक समय, पूजा मुहूर्त और तारीख का नियम — जयपुर, दिल्ली, मुंबई और दूसरे शहरों के लिए — और पर्व कैसे मनाएँ।'],
  '/janmashtami-2027': ['जन्माष्टमी 2027 तारीख और निशीथ पूजा समय (24 अगस्त)', 'कृष्ण जन्माष्टमी 2027 मंगलवार, 24 अगस्त 2027 को है। तिथि का सटीक समय, पूजा मुहूर्त और तारीख का नियम — जयपुर, दिल्ली, मुंबई और दूसरे शहरों के लिए — और पर्व कैसे मनाएँ।'],
  '/ganesh-chaturthi-2027': ['गणेश चतुर्थी 2027 तारीख और स्थापना मुहूर्त (4 सितंबर)', 'गणेश चतुर्थी 2027 शनिवार, 4 सितंबर 2027 को है। तिथि का सटीक समय, पूजा मुहूर्त और तारीख का नियम — जयपुर, दिल्ली, मुंबई और दूसरे शहरों के लिए — और पर्व कैसे मनाएँ।'],
  '/navratri-2027': ['नवरात्रि 2027 तारीखें, घटस्थापना और दुर्गा अष्टमी (30 सितंबर)', 'शारदीय नवरात्रि आरंभ 2027 गुरुवार, 30 सितंबर 2027 को है। तिथि का सटीक समय, पूजा मुहूर्त और तारीख का नियम — जयपुर, दिल्ली, मुंबई और दूसरे शहरों के लिए — और पर्व कैसे मनाएँ।'],
  '/chaitra-navratri-2027': ['चैत्र नवरात्रि 2027 तारीखें, घटस्थापना और राम नवमी (7 अप्रैल)', 'चैत्र नवरात्रि आरंभ 2027 बुधवार, 7 अप्रैल 2027 को है। तिथि का सटीक समय, पूजा मुहूर्त और तारीख का नियम — जयपुर, दिल्ली, मुंबई और दूसरे शहरों के लिए — और पर्व कैसे मनाएँ।'],
  '/dussehra-2027': ['दशहरा 2027 तारीख और विजय मुहूर्त (9 अक्टूबर)', 'दशहरा (विजयादशमी) 2027 शनिवार, 9 अक्टूबर 2027 को है। तिथि का सटीक समय, पूजा मुहूर्त और तारीख का नियम — जयपुर, दिल्ली, मुंबई और दूसरे शहरों के लिए — और पर्व कैसे मनाएँ।'],
  '/karva-chauth-2027': ['करवा चौथ 2027 तारीख और पूजा समय (18 अक्टूबर)', 'करवा चौथ 2027 सोमवार, 18 अक्टूबर 2027 को है। तिथि का सटीक समय, पूजा मुहूर्त और तारीख का नियम — जयपुर, दिल्ली, मुंबई और दूसरे शहरों के लिए — और पर्व कैसे मनाएँ।'],
  '/maha-shivratri-2027': ['महाशिवरात्रि 2027 तारीख और निशीथ पूजा समय (6 मार्च)', 'महाशिवरात्रि 2027 शनिवार, 6 मार्च 2027 को है। तिथि का सटीक समय, पूजा मुहूर्त और तारीख का नियम — जयपुर, दिल्ली, मुंबई और दूसरे शहरों के लिए — और पर्व कैसे मनाएँ।'],
  '/makar-sankranti-2027': ['मकर संक्रांति 2027 तारीख और पुण्य काल (15 जनवरी)', 'मकर संक्रांति 2027 शुक्रवार, 15 जनवरी 2027 को है। तिथि का सटीक समय, पूजा मुहूर्त और तारीख का नियम — जयपुर, दिल्ली, मुंबई और दूसरे शहरों के लिए — और पर्व कैसे मनाएँ।'],
  '/free-kundli': ['फ्री कुंडली ऑनलाइन — लग्न चार्ट, नवांश और दशा सहित जन्म कुंडली', 'जन्म तिथि, समय और स्थान से मुफ़्त जन्म कुंडली: उत्तर भारतीय लग्न, चंद्र और नवांश चार्ट, नौ ग्रहों की राशि, अंश, नक्षत्र और भाव, और अंतर्दशा सहित विंशोत्तरी दशा।'],
  '/vivah-muhurat-2027': ["विवाह मुहूर्त 2027 — शादी की शुभ तारीखें, महीने के हिसाब से", "2027 की सभी 119 विवाह मुहूर्त तारीखें — नक्षत्र, तिथि और समय के साथ, और खरमास, चातुर्मास व गुरु–शुक्र अस्त की अवधि जब विवाह नहीं होते।"],
  '/griha-pravesh-muhurat-2027': ["गृह प्रवेश मुहूर्त 2027 — नए घर में प्रवेश की शुभ तारीखें", "2027 की सभी 41 गृह प्रवेश मुहूर्त तारीखें, महीने के हिसाब से — नक्षत्र, तिथि और आपके शहर के समय के साथ, किन दिनों से बचें और गृह प्रवेश पूजा की विधि।"],
  '/vahan-kharid-muhurat-2027': ["वाहन खरीद मुहूर्त 2027 — कार या बाइक खरीदने की शुभ तारीखें", "2027 की सभी 157 वाहन खरीद मुहूर्त तारीखें — नक्षत्र, तिथि और आपके शहर के समय के साथ, किन दिनों से बचें और वाहन पूजा।"],
  '/mundan-muhurat-2027': ["मुंडन मुहूर्त 2027 — बच्चे के मुंडन संस्कार की शुभ तारीखें", "2027 की सभी 61 मुंडन (चूड़ाकर्म) मुहूर्त तारीखें — नक्षत्र, तिथि और आपके शहर के समय के साथ, सही उम्र और संस्कार की विधि।"],
  "/annaprashan-muhurat-2027": ["अन्नप्राशन मुहूर्त 2027 — शिशु को पहली बार अन्न खिलाने की शुभ तारीखें", "2027 की सभी 105 अन्नप्राशन मुहूर्त तारीखें — नक्षत्र, तिथि और आपके शहर के समय के साथ, लड़के-लड़की के लिए सही महीना और विधि।"],
  "/shubh-muhurat-2027": ["शुभ मुहूर्त 2027 — सभी शुभ तारीखें एक जगह", "2027 के शुभ मुहूर्त महीनेवार: विवाह, गृह प्रवेश, वाहन खरीद, मुंडन और अन्नप्राशन की तारीखें, अबूझ मुहूर्त और टालने वाली अवधि।"],
  "/shani-gochar-2027": ["शनि गोचर 2027 — मेष में शनि, तारीखें और 12 राशियों पर प्रभाव", "शनि गोचर 2027: शनि के राशि परिवर्तन और वक्री अवधि की सटीक तारीखें, 12 राशियों पर प्रभाव, साढ़ेसाती व ढैया और उपाय।"],
  "/guru-gochar-2027": ["गुरु गोचर 2027 — बृहस्पति गोचर की तारीखें, वक्री अवधि और 12 राशियों पर प्रभाव", "गुरु गोचर 2027: गुरु के राशि परिवर्तन और वक्री अवधि की सटीक तारीखें, 12 राशियों पर प्रभाव और उपाय।"],
  "/rahu-ketu-gochar-2027": ["राहु केतु गोचर 2027 — राहु मकर और केतु कर्क में: 12 राशियों पर प्रभाव", "राहु केतु गोचर 2027: पूरे साल राहु मकर और केतु कर्क में — प्रवेश की तारीख, 12 राशियों पर प्रभाव और उपाय।"],
  "/pradosh-vrat-2027": ["प्रदोष व्रत 2027 — सभी 25 तारीखें और पूजा का समय", "प्रदोष व्रत 2027 सूची: सभी 25 तारीखें प्रदोष काल पूजा समय के साथ, सोम, भौम और शनि प्रदोष, व्रत विधि और हर वार के प्रदोष का फल।"],
  "/masik-shivratri-2027": ["मासिक शिवरात्रि 2027 — सभी 13 तारीखें और निशीथ पूजा समय", "मासिक शिवरात्रि 2027 सूची: सभी 13 तारीखें निशीथ काल पूजा समय के साथ, महाशिवरात्रि, व्रत विधि और शिव मंत्र।"],
  '/numerology-calculator': ['अंक ज्योतिष कैलकुलेटर — मूलांक, भाग्यांक, नामांक और लो शू ग्रिड', 'मुफ़्त अंक ज्योतिष कैलकुलेटर: जन्म तिथि से अपना मूलांक, भाग्यांक, कैल्डियन नामांक, 2027 का व्यक्तिगत वर्ष और लो शू ग्रिड व छूटे अंक जानें।'],
  '/numerology/mulank-1': ['मूलांक 1 — सूर्य का अंक: स्वभाव, करियर, शुभ रंग और मित्र अंक', 'मूलांक 1 (1, 10, 19 या 28 तारीख को जन्म) का स्वामी सूर्य है: स्वभाव, खूबियाँ, करियर, शुभ वार, रंग और रत्न, मित्र व शत्रु अंक, और सरल उपाय।'],
  '/numerology/mulank-2': ['मूलांक 2 — चंद्र का अंक: स्वभाव, करियर, शुभ रंग और मित्र अंक', 'मूलांक 2 (2, 11, 20 या 29 तारीख को जन्म) का स्वामी चंद्र है: स्वभाव, खूबियाँ, करियर, शुभ वार, रंग और रत्न, मित्र व शत्रु अंक, और सरल उपाय।'],
  '/numerology/mulank-3': ['मूलांक 3 — गुरु (बृहस्पति) का अंक: स्वभाव, करियर, शुभ रंग और मित्र अंक', 'मूलांक 3 (3, 12, 21 या 30 तारीख को जन्म) का स्वामी गुरु (बृहस्पति) है: स्वभाव, खूबियाँ, करियर, शुभ वार, रंग और रत्न, मित्र व शत्रु अंक, और सरल उपाय।'],
  '/numerology/mulank-4': ['मूलांक 4 — राहु का अंक: स्वभाव, करियर, शुभ रंग और मित्र अंक', 'मूलांक 4 (4, 13, 22 या 31 तारीख को जन्म) का स्वामी राहु है: स्वभाव, खूबियाँ, करियर, शुभ वार, रंग और रत्न, मित्र व शत्रु अंक, और सरल उपाय।'],
  '/numerology/mulank-5': ['मूलांक 5 — बुध का अंक: स्वभाव, करियर, शुभ रंग और मित्र अंक', 'मूलांक 5 (5, 14 या 23 तारीख को जन्म) का स्वामी बुध है: स्वभाव, खूबियाँ, करियर, शुभ वार, रंग और रत्न, मित्र व शत्रु अंक, और सरल उपाय।'],
  '/numerology/mulank-6': ['मूलांक 6 — शुक्र का अंक: स्वभाव, करियर, शुभ रंग और मित्र अंक', 'मूलांक 6 (6, 15 या 24 तारीख को जन्म) का स्वामी शुक्र है: स्वभाव, खूबियाँ, करियर, शुभ वार, रंग और रत्न, मित्र व शत्रु अंक, और सरल उपाय।'],
  '/numerology/mulank-7': ['मूलांक 7 — केतु का अंक: स्वभाव, करियर, शुभ रंग और मित्र अंक', 'मूलांक 7 (7, 16 या 25 तारीख को जन्म) का स्वामी केतु है: स्वभाव, खूबियाँ, करियर, शुभ वार, रंग और रत्न, मित्र व शत्रु अंक, और सरल उपाय।'],
  '/numerology/mulank-8': ['मूलांक 8 — शनि का अंक: स्वभाव, करियर, शुभ रंग और मित्र अंक', 'मूलांक 8 (8, 17 या 26 तारीख को जन्म) का स्वामी शनि है: स्वभाव, खूबियाँ, करियर, शुभ वार, रंग और रत्न, मित्र व शत्रु अंक, और सरल उपाय।'],
  '/numerology/mulank-9': ['मूलांक 9 — मंगल का अंक: स्वभाव, करियर, शुभ रंग और मित्र अंक', 'मूलांक 9 (9, 18 या 27 तारीख को जन्म) का स्वामी मंगल है: स्वभाव, खूबियाँ, करियर, शुभ वार, रंग और रत्न, मित्र व शत्रु अंक, और सरल उपाय।'],
  '/manglik-dosha-calculator': ['मांगलिक दोष कैलकुलेटर — जन्म तिथि से मंगल दोष जाँचें', 'मुफ़्त मांगलिक दोष जाँच: जन्म तिथि, समय और स्थान डालें और देखें कि मंगल लग्न और चंद्र से किस भाव में है, आप मांगलिक या आंशिक मांगलिक हैं या नहीं, और दोष के परिहार।'],
  '/guna-milan-calculator': ['गुण मिलान कैलकुलेटर — जन्म तिथि से मुफ़्त 36 गुण कुंडली मिलान', 'मुफ़्त अष्टकूट गुण मिलान: लड़के और लड़की का जन्म विवरण या नक्षत्र डालें और 36 में से गुण, आठों कूट, नाड़ी, भकूट व गण दोष और उनका परिहार जानें।'],
  '/rashi-nakshatra-calculator': ['राशि और नक्षत्र कैलकुलेटर — जन्म तिथि से चंद्र राशि, नक्षत्र, लग्न', 'मुफ़्त वैदिक कैलकुलेटर: जन्म तिथि, समय और स्थान से अपनी चंद्र राशि, नक्षत्र और चरण, नाम अक्षर, लग्न और जन्म के समय की विंशोत्तरी दशा जानें।'],
  '/rahu-kaal-jaipur': ['आज का राहु काल जयपुर — राहु काल और चौघड़िया समय', 'जयपुर में आज का राहु काल, यमगंड, गुलिक काल, सूर्योदय, सूर्यास्त और दिन-रात का चौघड़िया — दिल्ली, मुंबई और दूसरे शहरों के लिए भी। रोज़ अपडेट।'],
  '/kundli-milan': ['कुंडली मिलान — शादी से पहले गुण मिलान और मांगलिक जाँच', 'पं. रजनीश शर्मा, जयपुर द्वारा कुंडली मिलान: गुण मिलान, मांगलिक जाँच और मार्गदर्शन। रिपोर्ट + 20 मिनट कॉल, ऑफिस या वीडियो।'],
  '/kp-prashna': ['केपी प्रश्न — एक प्रश्न, समय के साथ उत्तर', 'पं. रजनीश शर्मा के साथ केपी प्रश्न: 1–249 में से एक नंबर चुनें और अपने विशेष प्रश्न का समय के साथ उत्तर पाएँ। जन्म समय की ज़रूरत नहीं।'],
  '/vastu-consultant-jaipur': ['जयपुर में वास्तु सलाहकार: घर, ऑफिस और फैक्ट्री', 'पं. रजनीश शर्मा, जयपुर द्वारा एस्ट्रो-वास्तु: घर के प्लान के साथ परिवार के 5 सदस्यों तक की कुंडली। पहले बिना तोड़-फोड़ उपाय। ऑनलाइन रिपोर्ट, क्विक कॉल या साइट विज़िट।'],
  '/online-vastu-consultation': ['ऑनलाइन वास्तु परामर्श — फ्लोर प्लान से एस्ट्रो-वास्तु रिपोर्ट', 'ऑनलाइन वास्तु परामर्श: फ्लोर प्लान, उत्तर दिशा और परिवार के जन्म विवरण से PDF एस्ट्रो-वास्तु रिपोर्ट, बिना तोड़-फोड़ उपाय। भारत और विदेश।'],
  '/yantra-shop': ['प्राण-प्रतिष्ठित यंत्र शॉप — पं. रजनीश शर्मा द्वारा प्राण-प्रतिष्ठा', '15 प्राण-प्रतिष्ठित यंत्र — साइज़, धातु, स्थापना विधि और वीडियो के साथ। भारत और दुनिया भर में शिपिंग।'],
  '/videos': ['ज्योतिष और वास्तु वीडियो', 'क्लाइंट के अनुभव और पं. रजनीश शर्मा के नाड़ी, वैदिक, केपी, वास्तु और यंत्र स्थापना पर वीडियो।'],
  '/gallery': ['फोटो गैलरी — परामर्श, नाड़ी पट्टे, वास्तु, पूजा', 'पं. रजनीश शर्मा के काम की तस्वीरें: जयपुर ऑफिस में परामर्श, विदेशी क्लाइंट, नाड़ी ताड़-पत्र, वास्तु साइट विज़िट, पूजा-हवन और तीर्थ यात्रा।'],
  '/about': ['परिचय — जयपुर के वैदिक, केपी और नाड़ी ज्योतिषी', 'पं. रजनीश शर्मा: जयपुर के वैदिक, केपी और नाड़ी ज्योतिषी तथा एस्ट्रो-वास्तु सलाहकार — 12 वर्ष का अनुभव, 4000+ ऑफिस विज़िट क्लाइंट।'],
  '/contact': ['जयपुर में ज्योतिषी से संपर्क — ऑफिस, WhatsApp और ईमेल', 'जयपुर के ज्योतिषी और वास्तु सलाहकार पं. रजनीश शर्मा से संपर्क: ऑफिस पता, मैप, WhatsApp, ईमेल और समय। दुनिया भर में ऑनलाइन परामर्श।'],
  '/faq': ['प्रश्न-उत्तर — नाड़ी रीडिंग, ज्योतिष परामर्श, वास्तु और यंत्र', 'आम सवालों के जवाब: नाड़ी ताड़-पत्र रीडिंग कैसे होती है, ऑनलाइन ज्योतिष परामर्श, जन्म समय, बिना तोड़-फोड़ वास्तु, यंत्र शिपिंग और भुगतान।'],
  '/blog': ['ब्लॉग — नाड़ी, वैदिक, केपी और वास्तु', 'नाड़ी, वैदिक, केपी और वास्तु पर पं. रजनीश शर्मा के लेख और अपडेट।'],
  '/book': ['परामर्श बुक करें', 'वैदिक, केपी, नाड़ी या वास्तु परामर्श बुक करें — सेवा चुनें, अपने टाइम ज़ोन में स्लॉट, जानकारी और भुगतान।'],
  '/privacy-policy': ['गोपनीयता नीति', 'पं. रजनीश शर्मा की वेबसाइट आपकी जानकारी, अंगूठे के निशान और फ्लोर प्लान कैसे लेती, उपयोग और सुरक्षित रखती है, और उन्हें देखने या हटाने का तरीका।'],
  '/terms': ['नियम और शर्तें', 'पं. रजनीश शर्मा, जयपुर के साथ ज्योतिष, नाड़ी और वास्तु परामर्श तथा यंत्र ऑर्डर की शर्तें: सेवा का स्वरूप, बुकिंग, भुगतान और प्रशंसापत्र।'],
  '/refund-policy': ['रिफंड और कैंसलेशन नीति', 'पं. रजनीश शर्मा के परामर्श, नाड़ी रीडिंग, वास्तु रिपोर्ट और यंत्र ऑर्डर के रिफंड और कैंसलेशन की शर्तें।'],
  '/shipping-policy': ['शिपिंग नीति', 'प्राण-प्रतिष्ठित यंत्र जयपुर से पूरे भारत और दुनिया भर में कैसे पैक और भेजे जाते हैं, और विदेश में कस्टम ड्यूटी कौन देता है।'],
};

const clip = (s, n) => {
  const t = String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return t.length > n ? `${t.slice(0, n - 1).replace(/\s+\S*$/, '')}…` : t;
};

async function lookup(p, hi) {
  if (hi && STATIC_HI[p]) return STATIC_HI[p];
  if (!hi && STATIC[p]) return STATIC[p];
  let m = p.match(/^\/blog\/([a-z0-9-]+)$/);
  if (m) {
    const post = await Post.findOne({ slug: m[1], ...liveFilter() }).select('title titleHi seoTitle excerpt excerptHi metaDescription').lean();
    if (!post) return null;
    return hi && post.titleHi ? [post.titleHi, post.excerptHi || post.excerpt] : [post.seoTitle || post.title, post.metaDescription || post.excerpt];
  }
  m = p.match(/^\/nadi-astrology\/([a-z0-9-]+)$/);
  if (m) {
    const c = await Country.findOne({ slug: m[1], status: 'active' }).select('name nameHi inName seoTitle metaDescription intro').lean();
    if (!c) return null;
    if (hi) return [`${c.nameHi || c.name} में नाड़ी ज्योतिष — ऑनलाइन ताड़-पत्र रीडिंग`, c.intro?.hi || c.intro?.en];
    return [c.seoTitle || `Nadi Astrology in ${c.inName || c.name} — Online Palm Leaf Reading`, c.metaDescription || c.intro?.en];
  }
  m = p.match(/^\/yantra-shop\/([a-z0-9-]+)$/);
  if (m) {
    const y = await Yantra.findOne({ slug: m[1], active: true }).select('name slug description').lean();
    if (!y) return null;
    const content = yantraContent[y.slug];
    if (hi) return [`${yantraNameHi[y.slug] || y.name}, प्राण-प्रतिष्ठित`, content?.description?.hi || y.description];
    return [`${y.name}, Energized`, y.description || content?.description?.en || `${y.name} — energized by Pt. Rajneesh Sharma. Size, metal, installation guide and video. Shipping in India and worldwide.`];
  }
  return null;
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

let template;
let templatePath;

// index.html with the page's own <title>, description, canonical and Open Graph tags.
export async function renderIndex(indexHtml, pathname, origin) {
  if (templatePath !== indexHtml) {
    template = fs.readFileSync(indexHtml, 'utf8');
    templatePath = indexHtml;
  }
  const raw = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  // /hi/… is the Hindi version of the same page.
  const hi = raw === '/hi' || raw.startsWith('/hi/');
  const p = hi ? raw.slice(3) || '/' : raw;
  let found = null;
  try {
    found = p === '/' ? null : await lookup(p, hi);
  } catch { /* fall back to the defaults below */ }
  const title = found?.[0] ? `${found[0]} | ${hi ? NAME_HI : NAME}` : hi ? HOME_TITLE_HI : HOME_TITLE;
  const desc = clip(found?.[1] || (hi ? DEFAULT_DESC_HI : DEFAULT_DESC), 165);
  const enUrl = `${origin}${p}`;
  const hiUrl = `${origin}/hi${p === '/' ? '' : p}`;
  const url = hi ? hiUrl : enUrl;
  const tags = [
    `<link rel="canonical" href="${esc(url)}" />`,
    `<link rel="alternate" hreflang="en" href="${esc(enUrl)}" />`,
    `<link rel="alternate" hreflang="hi" href="${esc(hiUrl)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${esc(enUrl)}" />`,
    // Search Console / Bing ownership check — set the code in the server's environment variables.
    ...(process.env.GOOGLE_SITE_VERIFICATION ? [`<meta name="google-site-verification" content="${esc(process.env.GOOGLE_SITE_VERIFICATION)}" />`] : []),
    ...(process.env.BING_SITE_VERIFICATION ? [`<meta name="msvalidate.01" content="${esc(process.env.BING_SITE_VERIFICATION)}" />`] : []),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${hi ? 'hi_IN' : 'en_US'}" />`,
    `<meta property="og:site_name" content="${esc(hi ? NAME_HI : NAME)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(desc)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
  ].join('\n    ');
  const page = await renderPage(raw, p);
  let out = template;
  if (page) {
    out = out.replace('<div id="root"></div>', () => `<div id="root">${page.html}</div>\n    ${page.script}`);
    const head = [page.preload, page.ld].filter(Boolean).join('\n    ');
    if (head) out = out.replace('</head>', () => `    ${head}\n  </head>`);
  }
  return out
    .replace(/<html lang="[^"]*"/, `<html lang="${hi ? 'hi' : 'en'}"`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(desc)}" />\n    ${tags}`);
}
