/**
 * Moving row under the hero: services and pictures, right to left. Scrolling pushes it faster.
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useEffect, useRef } from 'react';
import type { ReactNode, RefObject } from 'react';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,500..900&family=Inter+Tight:ital,wght@0,400;0,500;0,600;1,500&family=JetBrains+Mono:wght@500&display=swap';

/** Folder (or CDN address) the pictures load from. Change this one line to move them. */
const IMG = './images/';

/** Bright pictures. The bar at the top of the site turns black over these and white over all others. */
const LIGHT = /((blocks|box|lens|tableside-cover)|(compound|day-one-clinic|rosora|tableside)-mood|(compound|earth-security|rapid-retail|tableside)-type|-page)\.webp$/;

const ROW: (string | [string])[] = ['Webflow development', ['desk'], 'Figma to Webflow', ['tableside-cover'], 'WordPress to Webflow', ['lens'], 'Webflow SEO & AEO', ['rosora-cover'], 'UI/UX design', ['chair']];

export default function HeroBand() {
  return (
    <Shell tone="light" className="border-y border-[#0A1612]/10 bg-[#F1E9FE] text-[#0A1612]">
      <Band speed={120} copies={2} className="flex h-[58px] items-center md:h-[calc(max(54px,5.6vw)-2px)]">
        {ROW.map((w, i) =>
          Array.isArray(w) ? (
            <img key={i} src={`${IMG}${w[0]}.webp`} alt="" data-tone={toneOf(`${w[0]}.webp`)} draggable={false} className="mr-[22px] h-[38px] w-[38px] rounded-[10px] object-cover md:mr-[2.5vw] md:h-[3.75vw] md:w-[3.75vw] md:rounded-[0.75vw]" />
          ) : (
            <span key={i} className={`mr-[22px] whitespace-nowrap font-['Archivo',sans-serif] text-[26px] font-[800] uppercase leading-none tracking-[-0.02em] [font-stretch:120%] md:mr-[2.5vw] md:text-[2.75vw] ${i % 4 ? 'text-transparent [-webkit-text-stroke:1.5px_#0A1612]' : ''}`}>
              {w}
            </span>
          ),
        )}
      </Band>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* Section-local helpers — kept in this file so it is 100% self-contained */
/* ------------------------------------------------------------------ */

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useGoogleFonts() {
  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_URL}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONT_URL;
    document.head.appendChild(link);
  }, []);
}

function Shell({ id, tone, className = '', children }: { id?: string; tone: 'dark' | 'light'; className?: string; children: ReactNode }) {
  useGoogleFonts();
  return (
    <section id={id} data-tone={tone} className={`relative font-['Inter_Tight',sans-serif] font-normal antialiased ${className}`}>
      {children}
    </section>
  );
}

/** Runs the callback on every frame while the element is on (or close to) the screen. */
function useFrame(ref: RefObject<HTMLElement>, cb: (el: HTMLElement, dt: number) => void) {
  const fn = useRef(cb);
  fn.current = cb;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let last = 0;
    let on = false;
    const tick = (t: number) => {
      fn.current(el, last ? Math.min(50, t - last) : 16);
      last = t;
      raf = on ? requestAnimationFrame(tick) : 0;
    };
    const io = new IntersectionObserver(
      ([e]) => {
        on = e.isIntersecting;
        if (on && !raf) {
          last = 0;
          raf = requestAnimationFrame(tick);
        }
      },
      { root: document, rootMargin: '30% 0px' },
    );
    io.observe(el);
    return () => {
      on = false;
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [ref]);
}

const toneOf = (src: string) => (LIGHT.test(src) ? 'light' : 'dark');

/** Endless row, right to left (dir -1). Scrolling gives it an extra push. speed = design px per second. */
function Band({ children, speed = 110, dir = -1, copies = 3, className = '' }: { children: ReactNode; speed?: number; dir?: 1 | -1; copies?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const s = useRef({ x: 0, y: 0, push: 0 });
  useFrame(ref, (_, dt) => {
    const t = track.current;
    if (!t || reduced()) return;
    const w = (t.firstElementChild as HTMLElement).offsetWidth;
    if (!w) return;
    const gone = Math.abs(window.scrollY - s.current.y);
    const v = gone > 400 ? 0 : gone / dt;
    s.current.y = window.scrollY;
    s.current.push += (Math.min(1.2, v * 0.45) - s.current.push) * 0.05;
    const k = Math.max(0.6, window.innerWidth / 1600);
    s.current.x = (s.current.x + (dt / 1000) * speed * k * (1 + s.current.push)) % w;
    t.style.transform = `translate3d(${dir < 0 ? -s.current.x : s.current.x - w}px,0,0)`;
  });
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div ref={track} className="flex w-max will-change-transform">
        {Array.from({ length: copies }, (_, i) => (
          <div key={i} aria-hidden={i > 0} className="flex shrink-0 items-center">
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
