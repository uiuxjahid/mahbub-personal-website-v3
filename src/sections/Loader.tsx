/**
 * Loading screen: shows once when the site opens. A work log, picture window, big counter on a growing lime marker, with the big rolling word of a project step. Then the screen lifts off with a lime edge.
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useEffect, useRef } from 'react';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,500..900&family=Inter+Tight:ital,wght@0,400;0,500;0,600;1,500&family=JetBrains+Mono:wght@500&display=swap';

/** Folder (or CDN address) the pictures load from. Change this one line to move them. */
const IMG = './images/';

const STEPS = [
  { word: 'Plan', log: 'Project call', image: 'wireframes', pos: '50% 50%' },
  { word: 'Design', log: 'Figma design', image: 'rosora-cover', pos: '50% 50%' },
  { word: 'Build', log: 'Webflow build', image: 'tableside-cover', pos: '50% 50%' },
  { word: 'Launch', log: 'SEO and go live', image: 'syed', pos: '50% 22%' },
];
const DOTS = ['bg-[#C6F35B]', 'bg-[#A8DAFF]', 'bg-[#D9C6FE]', 'bg-[#C6F35B]'];
/** Shortest and longest time on screen, and how long it takes to leave (ms). */
const MIN = 2700;
const MAX = 4800;
const LEAVE = 950;
/** The lime edge leaves this much later (ms). */
const EDGE = 130;

export default function Loader({ onReady, onDone }: { onReady: () => void; onDone: () => void }) {
  useGoogleFonts();
  const root = useRef<HTMLDivElement>(null);
  const edge = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const calls = useRef({ onReady, onDone });
  calls.current = { onReady, onDone };
  useEffect(() => {
    let raf = 0;
    let loaded = false;
    let p = 0;
    let left = 0;
    let last = 0;
    let now = 0;
    const t0 = performance.now();
    const r = root.current;
    const find = (name: string) => r?.querySelector<HTMLElement>(`[data-${name}]`);
    const fonts = ['500 100px "Inter Tight"', '800 100px Archivo'].map((f) => document.fonts?.load(f));
    const pics = Array.from(r?.querySelectorAll('img') ?? []).map((i) => i.decode().catch(() => undefined));
    Promise.all([...fonts, ...pics]).then(
      () => (loaded = true),
      () => (loaded = true),
    );
    const ease = 'cubic-bezier(0.16,1,0.3,1)';
    find('word')?.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 900, easing: ease, fill: 'both' });
    find('view')?.animate([{ clipPath: 'inset(100% 0 0 0 round 24px)' }, { clipPath: 'inset(0 0 0 0 round 24px)' }], { duration: 900, delay: 80, easing: ease, fill: 'both' });
    /** Log lines: each comes up when its step starts and gets its "Ready" when the step is done. */
    const log = (n: number, done: number) => {
      r?.querySelectorAll<HTMLElement>('[data-line]').forEach((e, i) => (e.style.transform = i <= n ? 'none' : 'translateY(110%)'));
      r?.querySelectorAll<HTMLElement>('[data-ready]').forEach((e, i) => (e.style.opacity = i < done ? '1' : '0'));
    };
    /** The new picture is uncovered in place over the old one, which stays still. Odd steps open from below, even steps from above. */
    const swap = (to: number) => {
      const b = find('view')?.children[to] as HTMLElement | undefined;
      if (!b) return;
      b.style.visibility = 'visible';
      b.firstElementChild?.animate([{ transform: 'scale(1.12)' }, { transform: 'none' }], { duration: 900, easing: ease, fill: 'both' });
      b.animate([{ clipPath: to % 2 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 620, easing: 'cubic-bezier(0.76,0,0.24,1)', fill: 'both' });
    };
    /** Lifts a sheet off the page under a curve. */
    const lift = (el: HTMLElement | null, q: number) => {
      if (!el) return;
      const W = window.innerWidth;
      const H = window.innerHeight;
      const y = H * (1 - q);
      el.style.clipPath = `path("M 0 0 H ${W} V ${y.toFixed(1)} Q ${W / 2} ${(y + Math.sin(Math.PI * q) * H * 0.22).toFixed(1)} 0 ${y.toFixed(1)} Z")`;
    };
    const tick = (t: number) => {
      const dt = Math.min(50, t - (last || t));
      last = t;
      const time = clamp((t - t0) / MIN);
      // Waits at 90% until the fonts and pictures are here, so the page never opens with the wrong letters.
      const goal = loaded || t - t0 > MAX ? time : Math.min(0.9, time);
      p += (goal - p) * (1 - Math.exp(-dt * 0.012));
      if (goal === 1 && p > 0.994) p = 1;
      const step = Math.min(STEPS.length - 1, Math.floor(p * STEPS.length));
      if (step > now) {
        for (let i = now + 1; i <= step; i++) swap(i);
        now = step;
      }
      const roll = find('roll');
      const bar = find('bar');
      const n = find('n');
      log(step, p === 1 ? STEPS.length : step);
      const at = find('at');
      if (at) at.textContent = `0${step + 1}`;
      if (roll) roll.style.transform = `translateY(${-step * 1.24}em)`;
      if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;
      if (n) n.textContent = `${Math.round(p * 100)}`;
      if (p === 1) {
        if (!left) {
          left = t;
          calls.current.onReady();
        }
        const go = t - left - 200;
        lift(sheet.current, inOut(clamp(go / LEAVE)));
        lift(edge.current, inOut(clamp((go - EDGE) / LEAVE)));
        const body = find('lift');
        if (body) body.style.transform = `translateY(${(-inOut(clamp(go / LEAVE)) * window.innerHeight * 0.05).toFixed(1)}px)`;
        if (go >= LEAVE + EDGE) return calls.current.onDone();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div ref={root} role="status" aria-label="Loading" className="fixed inset-0 z-[90] overflow-hidden font-['Inter_Tight',sans-serif] text-[#0A1612] antialiased">
      <div ref={edge} className="absolute inset-0 bg-[#C6F35B]" />
      <div ref={sheet} aria-hidden="true" className="absolute inset-0 bg-[#F6F4EF]">
        <span className="absolute left-[20px] top-0 flex h-[68px] items-center gap-[5px] font-['Archivo',sans-serif] text-[17px] font-[800] uppercase leading-none tracking-[-0.01em] [font-stretch:125%] md:left-[3vw] md:h-[5.5vw] md:text-[max(16px,1.3125vw)]">
          <span>Syed</span>
          <span className="bg-[#E2FEC3] px-[5px] py-[3px]">Mahbub</span>
        </span>
        <div data-lift className="absolute inset-0">
          {/* big word of the step */}
          <span className="absolute left-[20px] top-[92px] block h-[1.24em] text-[25vw] font-medium leading-[1.24] tracking-[-0.055em] [clip-path:inset(0_-0.2em)] md:left-[3vw] md:top-[13vh] md:ml-[-0.04em] md:text-[min(17vw,34vh)]">
            <span data-word className="block">
              <span data-roll className="block transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]">
                {STEPS.map((s) => (
                  <span key={s.word} className="block h-[1.24em]">
                    {s.word}
                  </span>
                ))}
              </span>
            </span>
          </span>
          {/* work log */}
          <ul className="absolute left-[20px] right-[20px] top-[calc(92px+32vw)] space-y-[8px] text-[14px] md:left-auto md:right-[3vw] md:top-[18vh] md:w-[min(30vw,54vh)] md:space-y-[max(8px,0.625vw)] md:text-[max(14px,1vw)]">
            {STEPS.map((s, i) => (
              <li key={s.log} className="overflow-hidden">
                <span data-line className="flex items-center gap-[10px] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ transform: 'translateY(110%)' }}>
                  <span className={`h-[9px] w-[9px] rounded-full border border-[#0A1612]/30 ${DOTS[i]}`} />
                  <span>{s.log}</span>
                  <span className="flex-1 border-b border-dashed border-[#0A1612]/20" />
                  <span data-ready className="opacity-0 transition-opacity duration-300">Ready</span>
                </span>
              </li>
            ))}
          </ul>
          {/* picture window */}
          <div className="absolute bottom-[24px] right-[20px] w-[min(44vw,26vh)] md:bottom-[3vw] md:right-[3vw] md:w-[min(30vw,54vh)]">
            <div className="mb-[8px] text-[13px] tabular-nums opacity-60 md:text-[max(13px,0.9375vw)]">
              <span data-at>01</span> / 0{STEPS.length}
            </div>
            <div data-view className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[#F0EEE7] md:aspect-[4/3] md:rounded-[1.5vw]">
              {STEPS.map((s, i) => (
                <span key={s.image} className="absolute inset-0 block overflow-hidden" style={{ visibility: i ? 'hidden' : 'visible' }}>
                  <img src={`${IMG}${s.image}.webp`} alt="" className="block h-full w-full object-cover" style={{ objectPosition: s.pos }} />
                </span>
              ))}
            </div>
          </div>
          {/* counter on the marker */}
          <span className="absolute bottom-[24px] left-[20px] block font-['Archivo',sans-serif] font-[800] tracking-[-0.03em] [font-stretch:112%] text-[14vw] leading-[0.86] tabular-nums md:bottom-[3vw] md:left-[3vw] md:text-[min(13.5vw,28vh)]">
            <span data-bar className="absolute bottom-[4%] left-[-0.04em] right-[-0.04em] top-[8%] origin-left bg-[#C6F35B]" style={{ transform: 'scaleX(0)' }} />
            <span className="relative"><span data-n>0</span>%</span>
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section-local helpers — kept in this file so it is 100% self-contained */
/* ------------------------------------------------------------------ */

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

const inOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

function useGoogleFonts() {
  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_URL}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONT_URL;
    document.head.appendChild(link);
  }, []);
}
