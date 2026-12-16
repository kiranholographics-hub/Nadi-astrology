import { Suspense, lazy, useEffect, useRef } from 'react';
import { Route, Routes, matchRoutes, useLocation, useNavigate, useRoutes } from 'react-router-dom';
import { useApp } from './context/AppContext.jsx';
import { langOfPath, withLang } from './components/lang.js';
import { FESTIVAL_PAGES } from './data/festivalContent.js';

// Each page is its own file, downloaded only when that page is opened, so the first visit stays light.
// page() makes a component that renders straight away once its file is in (preloadPage / preloadAll),
// so the server render and the first browser render never show an empty fallback.
const ALL = [];
// After a new deploy, an open tab may ask for a page file that no longer exists: load the page afresh
// (once per URL, so a real fault cannot loop).
function reloadOnce(err) {
  if (typeof window === 'undefined') throw err;
  const key = `reload:${window.location.pathname}`;
  try {
    if (sessionStorage.getItem(key)) throw err;
    sessionStorage.setItem(key, '1');
  } catch {
    throw err;
  }
  window.location.reload();
  return new Promise(() => {});
}
function page(file, load, name = 'default') {
  let Comp;
  const get = () => load().then((m) => { Comp = m[name]; });
  const Lazy = lazy(() => load().then((m) => ({ default: m[name] }), reloadOnce));
  function Page(props) {
    return Comp ? <Comp {...props} /> : <Suspense fallback={null}><Lazy {...props} /></Suspense>;
  }
  Page.preload = get;
  Page.file = `src/${file}`; // key in Vite's build manifest
  ALL.push(Page);
  return Page;
}

const Home = page('pages/Home.jsx', () => import('./pages/Home.jsx'));
const Nadi = page('pages/Nadi.jsx', () => import('./pages/Nadi.jsx'));
const Vedic = page('pages/Vedic.jsx', () => import('./pages/Vedic.jsx'));
const KPPrashna = page('pages/KPPrashna.jsx', () => import('./pages/KPPrashna.jsx'));
const Vastu = page('pages/Vastu.jsx', () => import('./pages/Vastu.jsx'));
const YantraShop = page('pages/YantraShop.jsx', () => import('./pages/YantraShop.jsx'));
const YantraDetail = page('pages/YantraDetail.jsx', () => import('./pages/YantraDetail.jsx'));
const Videos = page('pages/Videos.jsx', () => import('./pages/Videos.jsx'));
const About = page('pages/About.jsx', () => import('./pages/About.jsx'));
const Cart = page('pages/Cart.jsx', () => import('./pages/Cart.jsx'));
const NotFound = page('pages/NotFound.jsx', () => import('./pages/NotFound.jsx'));
const Book = page('pages/Book.jsx', () => import('./pages/Book.jsx'));
const KundliMilan = page('pages/KundliMilan.jsx', () => import('./pages/KundliMilan.jsx'));
const OnlineVastu = page('pages/OnlineVastu.jsx', () => import('./pages/OnlineVastu.jsx'));
const Contact = page('pages/Contact.jsx', () => import('./pages/Contact.jsx'));
const FaqPage = page('pages/FaqPage.jsx', () => import('./pages/FaqPage.jsx'));
const BlogList = page('pages/Blog.jsx', () => import('./pages/Blog.jsx'), 'BlogList');
const BlogPost = page('pages/Blog.jsx', () => import('./pages/Blog.jsx'), 'BlogPost');
const Legal = page('pages/Legal.jsx', () => import('./pages/Legal.jsx'));
const Gallery = page('pages/Gallery.jsx', () => import('./pages/Gallery.jsx'));
const CountryPage = page('pages/CountryPage.jsx', () => import('./pages/CountryPage.jsx'));
const RahuKaal = page('pages/RahuKaal.jsx', () => import('./pages/RahuKaal.jsx'));
const RashiCalculator = page('pages/RashiCalculator.jsx', () => import('./pages/RashiCalculator.jsx'));
const AajKaPanchang = page('pages/AajKaPanchang.jsx', () => import('./pages/AajKaPanchang.jsx'));
const TithiYear = page('pages/TithiYear.jsx', () => import('./pages/TithiYear.jsx'));
const Nakshatra = page('pages/Nakshatra.jsx', () => import('./pages/Nakshatra.jsx'));
const SadeSati = page('pages/SadeSati.jsx', () => import('./pages/SadeSati.jsx'));
const Rashifal = page('pages/Rashifal.jsx', () => import('./pages/Rashifal.jsx'));
const NumerologyCalculator = page('pages/Numerology.jsx', () => import('./pages/Numerology.jsx'));
const NumerologyRoute = page('pages/Numerology.jsx', () => import('./pages/Numerology.jsx'), 'NumerologyRoute');
const FreeKundli = page('pages/FreeKundli.jsx', () => import('./pages/FreeKundli.jsx'));
const VivahMuhurat = page('pages/VivahMuhurat.jsx', () => import('./pages/VivahMuhurat.jsx'));
const GrihaPravesh = page('pages/GrihaPravesh.jsx', () => import('./pages/GrihaPravesh.jsx'));
const VahanMuhurat = page('pages/VahanMuhurat.jsx', () => import('./pages/VahanMuhurat.jsx'));
const AnnaprashanMuhurat = page('pages/AnnaprashanMuhurat.jsx', () => import('./pages/AnnaprashanMuhurat.jsx'));
const ShubhMuhurat = page('pages/ShubhMuhurat.jsx', () => import('./pages/ShubhMuhurat.jsx'));
const Gochar = page('pages/Gochar.jsx', () => import('./pages/Gochar.jsx'));
const VratYear = page('pages/VratYear.jsx', () => import('./pages/VratYear.jsx'));
const MundanMuhurat = page('pages/MundanMuhurat.jsx', () => import('./pages/MundanMuhurat.jsx'));
const FestivalHub = page('pages/Festivals.jsx', () => import('./pages/Festivals.jsx'), 'FestivalHub');
const FestivalPage = page('pages/Festivals.jsx', () => import('./pages/Festivals.jsx'), 'FestivalPage');
const Manglik = page('pages/Manglik.jsx', () => import('./pages/Manglik.jsx'));
const GunaMilan = page('pages/GunaMilan.jsx', () => import('./pages/GunaMilan.jsx'));
const HinduCalendar = page('pages/HinduCalendar.jsx', () => import('./pages/HinduCalendar.jsx'));

// Admin is loaded only when someone opens /admin, so the public site stays light.
const AdminApp = lazy(() => import('./admin/AdminApp.jsx'));

const SITE_ROUTES = [
  { index: true, element: <Home />, page: Home },
  { path: 'nadi-astrology', element: <Nadi />, page: Nadi },
  { path: 'nadi-astrology/:slug', element: <CountryPage />, page: CountryPage },
  { path: 'vedic-astrology', element: <Vedic />, page: Vedic },
  { path: 'kp-prashna', element: <KPPrashna />, page: KPPrashna },
  { path: 'vastu-consultant-jaipur', element: <Vastu />, page: Vastu },
  { path: 'yantra-shop', element: <YantraShop />, page: YantraShop },
  { path: 'yantra-shop/:slug', element: <YantraDetail />, page: YantraDetail },
  { path: 'videos', element: <Videos />, page: Videos },
  { path: 'gallery', element: <Gallery />, page: Gallery },
  { path: 'about', element: <About />, page: About },
  { path: 'cart', element: <Cart />, page: Cart },
  { path: 'book', element: <Book />, page: Book },
  { path: 'kundli-milan', element: <KundliMilan />, page: KundliMilan },
  { path: 'online-vastu-consultation', element: <OnlineVastu />, page: OnlineVastu },
  { path: 'contact', element: <Contact />, page: Contact },
  { path: 'faq', element: <FaqPage />, page: FaqPage },
  { path: 'rahu-kaal-jaipur', element: <RahuKaal />, page: RahuKaal },
  { path: 'rahu-kaal/:city', element: <RahuKaal />, page: RahuKaal },
  { path: 'nakshatra', element: <Nakshatra />, page: Nakshatra },
  { path: 'nakshatra/:slug', element: <Nakshatra />, page: Nakshatra },
  { path: 'sade-sati-calculator', element: <SadeSati />, page: SadeSati },
  { path: 'rashifal-2027', element: <Rashifal />, page: Rashifal },
  { path: 'rashifal-2027/:rashi', element: <Rashifal />, page: Rashifal },
  { path: 'festivals-2027', element: <FestivalHub />, page: FestivalHub },
  ...FESTIVAL_PAGES.map((p) => ({ path: p.slug, element: <FestivalPage slug={p.slug} />, page: FestivalPage })),
  { path: 'free-kundli', element: <FreeKundli />, page: FreeKundli },
  { path: 'vivah-muhurat-2027', element: <VivahMuhurat />, page: VivahMuhurat },
  { path: 'griha-pravesh-muhurat-2027', element: <GrihaPravesh />, page: GrihaPravesh },
  { path: 'vahan-kharid-muhurat-2027', element: <VahanMuhurat />, page: VahanMuhurat },
  { path: 'mundan-muhurat-2027', element: <MundanMuhurat />, page: MundanMuhurat },
  { path: 'annaprashan-muhurat-2027', element: <AnnaprashanMuhurat />, page: AnnaprashanMuhurat },
  { path: 'shubh-muhurat-2027', element: <ShubhMuhurat />, page: ShubhMuhurat },
  ...['pradosh-vrat-2027', 'masik-shivratri-2027'].map((slug) => ({ path: slug, element: <VratYear slug={slug} />, page: VratYear })),
  ...['shani-gochar-2027', 'guru-gochar-2027', 'rahu-ketu-gochar-2027'].map((slug) => ({ path: slug, element: <Gochar slug={slug} />, page: Gochar })),
  { path: 'numerology-calculator', element: <NumerologyCalculator />, page: NumerologyCalculator },
  { path: 'numerology/:slug', element: <NumerologyRoute />, page: NumerologyRoute },
  { path: 'manglik-dosha-calculator', element: <Manglik />, page: Manglik },
  { path: 'guna-milan-calculator', element: <GunaMilan />, page: GunaMilan },
  { path: 'rashi-nakshatra-calculator', element: <RashiCalculator />, page: RashiCalculator },
  { path: 'aaj-ka-panchang', element: <AajKaPanchang />, page: AajKaPanchang },
  { path: 'ekadashi-2027', element: <TithiYear kind="ekadashi" year={2027} />, page: TithiYear },
  { path: 'purnima-amavasya-2027', element: <TithiYear kind="purnima-amavasya" year={2027} />, page: TithiYear },
  { path: 'hindu-calendar-2027', element: <HinduCalendar />, page: HinduCalendar },
  { path: 'hindu-calendar-2027/:month', element: <HinduCalendar />, page: HinduCalendar },
  { path: 'blog', element: <BlogList />, page: BlogList },
  { path: 'blog/:slug', element: <BlogPost />, page: BlogPost },
  { path: 'privacy-policy', element: <Legal page="privacy-policy" />, page: Legal },
  { path: 'terms', element: <Legal page="terms" />, page: Legal },
  { path: 'refund-policy', element: <Legal page="refund-policy" />, page: Legal },
  { path: 'shipping-policy', element: <Legal page="shipping-policy" />, page: Legal },
  { path: '*', element: <NotFound />, page: NotFound },
];

// Fetches the page file for a URL, so the first render shows the page at once. Never rejects.
function pageOf(pathname) {
  const rest = pathname === '/hi' || pathname.startsWith('/hi/') ? pathname.slice(3) || '/' : pathname;
  const hit = matchRoutes(SITE_ROUTES, rest);
  return hit ? hit[hit.length - 1].route.page : null;
}

export function preloadPage(pathname) {
  const pg = pageOf(pathname);
  return pg ? pg.preload().catch(() => {}) : Promise.resolve();
}

// Source file of the page shown at a URL (the server adds <link rel="modulepreload"> for it).
export const pageFile = (pathname) => pageOf(pathname)?.file || null;

// For the server render: load every page file once at start-up.
export const preloadAll = () => Promise.all(ALL.map((p) => p.preload()));

// The public site, mounted twice: at / (English) and at /hi (Hindi) — see components/lang.js.
function SiteRoutes() {
  return useRoutes(SITE_ROUTES);
}

// Keeps the language in step with the URL: /hi/… is Hindi, everything else English.
// A visitor who chose Hindi earlier and opens an English URL is taken to the Hindi one.
function LangSync() {
  const { lang, setLang } = useApp();
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const first = useRef(true);
  const admin = pathname === '/admin' || pathname.startsWith('/admin/');
  const urlLang = langOfPath(pathname);

  useEffect(() => {
    if (admin) return;
    if (first.current && urlLang === 'en' && lang === 'hi') {
      navigate(withLang(pathname, 'hi') + search + hash, { replace: true });
      return;
    }
    if (lang !== urlLang) setLang(urlLang);
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  // The language switcher only calls setLang; move to the matching URL.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!admin && lang !== urlLang) navigate(withLang(pathname, lang) + search + hash);
  }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}

export default function App() {
  return (
    <>
      <LangSync />
      <Routes>
        <Route path="/admin/*" element={<Suspense fallback={null}><AdminApp /></Suspense>} />
        <Route path="/hi/*" element={<SiteRoutes />} />
        <Route path="/*" element={<SiteRoutes />} />
      </Routes>
    </>
  );
}
