import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { flushSync } from 'react-dom';
import Loader from './sections/Loader';
import Header from './sections/Header';
import Hero from './sections/Hero';
import HeroBand from './sections/HeroBand';
import AboutMe from './sections/AboutMe';
import Services from './sections/Services';
import InsideBuild from './sections/InsideBuild';
import SelectedWork from './sections/SelectedWork';
import Proof from './sections/Proof';
import Process from './sections/Process';
import LetsWork from './sections/LetsWork';
import Footer from './sections/Footer';
import WorkIndex from './sections/WorkIndex';
import ProjectDetail from './sections/ProjectDetail';
import MoreWork from './sections/MoreWork';
import AboutPage from './sections/AboutPage';
import ContactPage from './sections/ContactPage';
import ServicesPage from './sections/ServicesPage';
import ServiceDetail from './sections/ServiceDetail';
import PricingPage from './sections/PricingPage';
import AgenciesPage from './sections/AgenciesPage';
import BlogIndex from './sections/BlogIndex';
import BlogPost from './sections/BlogPost';
import PrivacyPage from './sections/PrivacyPage';
import CityPage from './sections/CityPage';
import NotFound from './sections/NotFound';
import { CLOSE, MOVED, TITLES } from './meta';

const HOME = (
  <>
    <Hero />
    <HeroBand />
    <SelectedWork />
    <AboutMe />
    <Services />
    <InsideBuild />
    <Proof />
    <Process />
  </>
);

/** Which page belongs to a path like "/work/rosora". `short` = the page ends with the footer only, without the "Let's work" part. */
function pageFor(path: string): { body: ReactNode; short?: boolean } {
  const [, area, slug] = path.split('/');
  if (area === 'work' && slug)
    return {
      body: (
        <>
          <ProjectDetail slug={slug} />
          <MoreWork slug={slug} />
        </>
      ),
      short: true,
    };
  if (area === 'work') return { body: <WorkIndex /> };
  if (area === 'services' && slug) return { body: <ServiceDetail slug={slug} /> };
  if (area === 'services') return { body: <ServicesPage /> };
  if (area === 'pricing') return { body: <PricingPage /> };
  if (area === 'agencies') return { body: <AgenciesPage /> };
  if (area === 'blog' && slug) return { body: <BlogPost slug={slug} />, short: true };
  if (area === 'blog') return { body: <BlogIndex /> };
  if (area === 'privacy') return { body: <PrivacyPage />, short: true };
  if (area === 'about') return { body: <AboutPage /> };
  if (area === 'contact') return { body: <ContactPage />, short: true };
  if (area.startsWith('webflow-developer-')) return { body: <CityPage slug={area.slice(18)} /> };
  if (area) return { body: <NotFound />, short: true };
  return { body: HOME };
}

/* ---------------------------------------------------------------- */
/* Page change: the old page leaves under a rising curve, the new    */
/* page comes in from below under the matching curve.                */
/* ---------------------------------------------------------------- */
const TRANSITION_CSS = `
@property --vt { syntax: '<number>'; inherits: false; initial-value: 0; }
@keyframes page-out { from { transform: none; --vt: 1; } to { transform: translateY(-20%); --vt: 0; } }
@keyframes page-in { from { transform: translateY(20%); --vt: 0; } to { transform: none; --vt: 1; } }
::view-transition { background: #C6F35B; }
::view-transition-group(root) { animation: none; }
::view-transition-image-pair(root) { isolation: auto; }
::view-transition-old(root), ::view-transition-new(root) { mix-blend-mode: normal; backface-visibility: hidden; }
::view-transition-old(root) {
  animation: page-out 1s cubic-bezier(0.76, 0, 0.24, 1) both;
  mask-image: radial-gradient(circle var(--vt-r) at 50% -100%, #000 calc(100% * var(--vt)), transparent calc(100% * var(--vt)));
}
::view-transition-new(root) {
  animation: page-in 1s cubic-bezier(0.76, 0, 0.24, 1) 0.4s both;
  mask-image: radial-gradient(circle var(--vt-r) at 50% 200%, #000 calc(100% * var(--vt)), transparent calc(100% * var(--vt)));
}`;

type VTDocument = Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };

/** Addresses stay short and shareable: "/work/rosora" is written as "#work-rosora", the homepage as "#home". */
const toHash = (path: string) => (path === '/' ? '#home' : `#${path.slice(1).replace('/', '-')}`);
const readPath = () => {
  const h = decodeURIComponent(window.location.hash.slice(1)).replace(/^\/|\/+$/g, '');
  const m = h.match(/^(work|services|blog)[-/](.+)$/);
  if (m) return MOVED[`/${m[1]}/${m[2]}`] ?? `/${m[1]}/${m[2]}`;
  if (!h || h === 'home') return '/';
  return MOVED[`/${h}`] ?? `/${h}`;
};

export default function App() {
  const [path, setPath] = useState(readPath);
  const now = useRef(path);
  const spot = useRef(0);
  const memory = useRef<Record<number, number>>({});
  const scroller = useSmoothScroll();

  const show = useCallback(
    (to: string, y: number) => {
      if (to === now.current) return scroller.current?.to(y);
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const doc = document as VTDocument;
      const root = document.documentElement;
      const swap = () => {
        now.current = to;
        flushSync(() => setPath(to));
        scroller.current?.jump(y);
      };
      if (calm || !doc.startViewTransition) return swap();
      root.style.setProperty('--vt-r', `${Math.hypot(window.innerWidth / 2, window.innerHeight * 2)}px`);
      root.dataset.enter = '620';
      doc.startViewTransition(swap).finished.finally(() => {
        delete root.dataset.enter;
      });
    },
    [scroller],
  );

  // Every "#/…" link goes through the page transition; "#id" links scroll smoothly.
  useEffect(() => {
    const css = document.createElement('style');
    css.textContent = TRANSITION_CSS;
    document.head.appendChild(css);
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    const mark = (n: number) => {
      try {
        window.history.replaceState({ ...window.history.state, spot: n }, '');
      } catch {
        /* history is not available here */
      }
    };
    mark(spot.current);
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.('a[href^="#"]');
      const href = a?.getAttribute('href');
      if (!href) return;
      e.preventDefault();
      if (!href.startsWith('#/')) {
        const el = document.getElementById(href.slice(1));
        scroller.current?.to(el ? el.getBoundingClientRect().top + window.scrollY : 0);
        return;
      }
      const to = href.slice(1).replace(/\/+$/, '') || '/';
      if (to !== now.current) {
        memory.current[spot.current] = window.scrollY;
        spot.current += 1;
        try {
          window.history.pushState({ spot: spot.current }, '', toHash(to));
          window.dispatchEvent(new Event('hashchange'));
        } catch {
          /* address bar is not available here; the page still changes */
        }
      }
      show(to, 0);
    };
    const back = (e: PopStateEvent) => {
      memory.current[spot.current] = window.scrollY;
      const known = typeof e.state?.spot === 'number';
      spot.current = known ? e.state.spot : spot.current + 1;
      if (!known) mark(spot.current);
      show(readPath(), known ? memory.current[spot.current] ?? 0 : 0);
    };
    document.addEventListener('click', click);
    window.addEventListener('popstate', back);
    return () => {
      css.remove();
      document.removeEventListener('click', click);
      window.removeEventListener('popstate', back);
    };
  }, [show, scroller]);

  // Loading screen: once per visit. The page is built when the screen starts to lift, so its first animations are seen.
  const [calm] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [ready, setReady] = useState(calm);
  const [loading, setLoading] = useState(!calm);
  const start = useCallback(() => {
    document.documentElement.dataset.enter = '420';
    window.setTimeout(() => delete document.documentElement.dataset.enter, 900);
    setReady(true);
  }, []);
  const finish = useCallback(() => setLoading(false), []);

  const page = pageFor(path);
  const seen = useRef(false);
  useEffect(() => {
    if (!ready) return;
    const h1 = document.querySelector('main h1');
    const name = h1?.getAttribute('aria-label') || h1?.textContent || '';
    document.title = TITLES[path] ? TITLES[path] : name.includes('Syed Mahbub') ? name : `${name} | Syed Mahbub`;
    // Screen readers and the keyboard continue from the top of the new page.
    if (seen.current) document.getElementById('page')?.focus({ preventScroll: true });
    seen.current = true;
  }, [path, ready]);

  return (
    <>
      {loading && <Loader onReady={start} onDone={finish} />}
      <a href="#page" className="sr-only z-[60] rounded-full bg-white px-5 py-3 font-semibold text-[#0A1612] focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      {ready && <Header key={`h${path}`} path={path} />}
      {ready && <main id="page" key={path} tabIndex={-1} className="relative z-10 bg-[#F6F4EF] outline-none">
        {page.body}
        {!page.short && <LetsWork title={CLOSE[path]?.[0]} text={CLOSE[path]?.[1]} cta={CLOSE[path]?.[2]} />}
        <Footer />
      </main>}
    </>
  );
}

/** Eased wheel scrolling for mouse and trackpad. Touch and keyboard keep the native behaviour. */
function useSmoothScroll() {
  const api = useRef<{ to: (y: number) => void; jump: (y: number) => void } | null>(null);
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let goal = window.scrollY;
    let cur = goal;
    let moving = false;
    let native = false;
    let last = 0;
    let wheelAt = 0;
    let rate = 0.0088;
    const max = () => document.documentElement.scrollHeight - window.innerHeight;

    // One loop for the whole visit. It starts before the sections do, so the page moves first and
    // everything tied to the scroll position is drawn from the same position in the same frame.
    let raf = requestAnimationFrame(function tick(t) {
      const dt = Math.min(48, t - last);
      last = t;
      if (moving) {
        cur += (goal - cur) * (1 - Math.exp(-dt * rate));
        if (Math.abs(goal - cur) < 0.4) {
          cur = goal;
          moving = false;
        }
        window.scrollTo(0, cur);
      }
      raf = requestAnimationFrame(tick);
    });
    const go = (y: number, speed: number) => {
      if (!moving) goal = cur = window.scrollY;
      goal = Math.min(max(), Math.max(0, y));
      rate = speed;
      moving = true;
    };
    const wheel = (e: WheelEvent) => {
      if (e.defaultPrevented || e.ctrlKey || document.documentElement.dataset.lock) return;
      if ((e.target as Element).closest?.('textarea,[data-native-scroll]')) return;
      // A trackpad gesture belongs either to the browser (sideways swipes) or to this function, from its
      // first event to its last. Mixing the two makes the page shake.
      if (e.timeStamp - wheelAt > 140) native = Math.abs(e.deltaX) > 2 * Math.abs(e.deltaY);
      wheelAt = e.timeStamp;
      if (native || !e.cancelable) {
        moving = false;
        return;
      }
      e.preventDefault();
      if (e.deltaY) go((moving ? goal : window.scrollY) + e.deltaY * (e.deltaMode === 1 ? 32 : 1), 0.0088);
    };
    const halt = (e: Event) => {
      if (e.type !== 'keydown' || ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes((e as KeyboardEvent).key)) moving = false;
    };
    api.current = {
      to: (y) => (calm ? window.scrollTo(0, y) : go(y, 0.0042)),
      jump: (y) => {
        moving = false;
        window.scrollTo(0, y);
      },
    };
    // The browser must not move the page by itself when something above changes its height.
    document.documentElement.style.overflowAnchor = 'none';
    if (!calm && window.matchMedia('(pointer: fine)').matches) window.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('keydown', halt);
    window.addEventListener('pointerdown', halt);
    window.addEventListener('touchstart', halt, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('keydown', halt);
      window.removeEventListener('pointerdown', halt);
      window.removeEventListener('touchstart', halt);
    };
  }, []);
  return api;
}
