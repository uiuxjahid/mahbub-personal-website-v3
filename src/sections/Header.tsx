/**
 * Header + menu. The bar is always readable: white over dark areas, black over yellow and light ones, cut along the exact edge. Opening the menu shrinks the page to the right.
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import type { RefObject, FocusEvent } from 'react';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,500..900&family=Inter+Tight:ital,wght@0,400;0,500;0,600;1,500&family=JetBrains+Mono:wght@500&display=swap';

const LINKS: [string, string, 'ring' | 'wave' | 'dart'][] = [
  ['Work', '/work', 'ring'],
  ['Services', '/services', 'wave'],
  ['For agencies', '/agencies', 'wave'],
  ['Pricing', '/pricing', 'dart'],
  ['About', '/about', 'ring'],
  ['Blog', '/blog', 'dart'],
  ['Contact', '/contact', 'wave'],
];
const SCRIBBLE = {
  ring: { box: '0 0 200 110', d: 'M182 38C160 8 60 2 22 32-10 60 18 100 88 103c74 3 112-28 104-58C184 18 120 6 66 14', cls: '-inset-x-[14%] -inset-y-[16%]' },
  wave: { box: '0 0 200 24', d: 'M3 15c14-14 24-14 34 0s22 12 32 0 22-13 33 0 21 12 32 0 22-13 32 0 20 9 31-3', cls: '-inset-x-[2%] -bottom-[14%] h-[0.24em]' },
  dart: { box: '0 0 110 60', d: 'M4 40c22-34 50-32 48-12-2 18-26 12-16-4C46 8 78 12 100 26M84 12l18 14-20 14', cls: 'left-[106%] top-[14%] h-[0.62em] w-[1.15em]' },
};
/** Page container the menu shrinks. In the full site this is <main id="page">. */
const PAGE_ID = 'page';

export default function Header({ path = '/' }: { path?: string }) {
  useGoogleFonts();
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const [time, setTime] = useState('');
  const [away, setAway] = useState(false);
  const [hot, setHot] = useState('');
  const [ring, setRing] = useState('');
  const anim = useRef<Animation | null>(null);
  const timer = useRef(0);
  const white = useRef<HTMLDivElement>(null);
  const black = useRef<HTMLDivElement>(null);
  const veil = useRef<HTMLSpanElement>(null);
  useSplitInk(white, black, veil);

  // Local time in Birmingham.
  useEffect(() => {
    const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const t = () => setTime(f.format(new Date()));
    t();
    const id = window.setInterval(t, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Hides on the way down, comes back on the way up.
  useEffect(() => {
    let y = window.scrollY;
    let run = 0;
    const f = () => {
      const d = window.scrollY - y;
      y = window.scrollY;
      // A big jump is a page change or a restored position, not scrolling.
      run = Math.abs(d) > 500 ? 0 : d * run > 0 ? run + d : d;
      if (!run) return setAway(false);
      if (y < 90 || run < -24) setAway(false);
      else if (run > 60) setAway(true);
    };
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  const toggle = (to: boolean) => {
    if (to === open) return;
    setOpen(to);
    setShown(true);
    const page = document.getElementById(PAGE_ID);
    if (!page) return void (!to && setShown(false));
    if (anim.current) {
      anim.current.reverse();
      return;
    }
    // Phones: the menu opens over the page and the page stays exactly where it is.
    if (window.innerWidth < 768) {
      window.clearTimeout(timer.current);
      if (!to) timer.current = window.setTimeout(() => setShown(false), reduced() ? 0 : 700);
      return;
    }
    const y = window.scrollY;
    const vh = window.innerHeight;
    const rest = page.offsetHeight - y - vh;
    page.style.transformOrigin = `100% ${y + vh / 2}px`;
    const a = page.animate(
      [
        { transform: 'translateY(0px) scale(1)', clipPath: `inset(${y}px 0px ${rest}px 0px round 0px 0px 0px 0px)` },
        { transform: 'translateY(0px) scale(0.72)', clipPath: `inset(${y}px 0px ${rest}px 0px round 28px 0px 0px 28px)` },
      ],
      { duration: reduced() ? 1 : 1080, easing: 'cubic-bezier(0.87,0,0.13,1)', fill: 'both' },
    );
    anim.current = a;
    a.onfinish = () => {
      if (a.playbackRate < 0) {
        a.cancel();
        anim.current = null;
        page.style.transformOrigin = '';
        setShown(false);
      }
    };
  };

  // While the menu is open the page stays where it is.
  useLayoutEffect(() => {
    if (!open) return;
    const stop = (e: Event) => e.preventDefault();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') toggle(false);
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End'].includes(e.key)) e.preventDefault();
    };
    document.documentElement.dataset.lock = '1';
    window.addEventListener('wheel', stop, { passive: false });
    window.addEventListener('touchmove', stop, { passive: false });
    window.addEventListener('keydown', key);
    return () => {
      delete document.documentElement.dataset.lock;
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchmove', stop);
      window.removeEventListener('keydown', key);
    };
  });

  // Leaving the page with the menu open resets everything at once.
  useLayoutEffect(
    () => () => {
      anim.current?.cancel();
      const page = document.getElementById(PAGE_ID);
      if (page) page.style.transformOrigin = '';
    },
    [],
  );

  // The same bar twice: a white copy for dark areas, a black one for light areas. Only the white copy holds the real links.
  const bar = (real: boolean) => {
    const on = (name: string) =>
      real
        ? {
            onPointerEnter: () => setHot(name),
            onPointerLeave: () => setHot(''),
            onFocus: (e: FocusEvent) => setRing(e.currentTarget.matches(':focus-visible') ? name : ''),
            onBlur: () => setRing(''),
          }
        : { tabIndex: -1 };
    const edge = (name: string) => ({ outline: ring === name ? '2px solid currentColor' : 'none', outlineOffset: '4px' });
    const catches = real ? 'pointer-events-auto' : '';
    const face = open ? (real ? 'border-white bg-white text-[#0A1612]' : 'border-[#0A1612] bg-[#0A1612] text-[#E2FEC3]') : hot !== 'menu' ? 'border-current' : real ? 'border-[#C6F35B] bg-[#C6F35B] text-[#0A1612]' : 'border-[#0A1612] bg-[#0A1612] text-[#E2FEC3]';
    return (
      <div ref={real ? white : black} aria-hidden={!real} className={`absolute inset-0 flex items-center justify-between px-[20px] md:px-[3vw] ${real ? 'text-white' : 'text-[#0A1612] opacity-0'}`}>
        <a data-cut href="#/" {...on('home')} style={edge('home')} onClick={(e) => path === '/' && open && (e.preventDefault(), toggle(false))} className={`${catches} flex items-center gap-[5px] font-['Archivo',sans-serif] text-[17px] font-[800] uppercase leading-none tracking-[-0.01em] [font-stretch:125%] md:text-[max(16px,1.3125vw)]`}>
          <span>Syed</span>
          <span className="bg-[#E2FEC3] px-[5px] py-[3px] text-[#0A1612]">Mahbub</span>
        </a>
        <p data-cut className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-[0.625vw] whitespace-nowrap text-[max(13px,0.875vw)] font-medium md:flex">
          <span className="relative flex h-[8px] w-[8px]">
            <span className="absolute inset-0 animate-ping rounded-full bg-current opacity-60" />
            <span className="relative h-full w-full rounded-full bg-current" />
          </span>
          Available for new projects
          <span className="tabular-nums opacity-70">Birmingham {time}</span>
        </p>
        <div data-cut className="flex items-center gap-[14px] md:gap-[1.25vw]">
          <a href="#/contact" {...on('talk')} style={edge('talk')} className={`${open ? 'opacity-0' : catches} hidden font-medium tracking-[-0.03em] text-[max(15px,1.062vw)] transition-opacity duration-300 md:block`}>
            <span className="relative block h-[1.4em] leading-[1.4] [clip-path:inset(0_-4px)]">
              <span className={`block transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${hot === 'talk' ? '-translate-y-full' : ''}`}>Let’s talk</span>
              <span aria-hidden="true" className={`absolute left-0 top-full transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${hot === 'talk' ? '-translate-y-full' : ''}`}>Let’s talk</span>
            </span>
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="site-menu"
            {...on('menu')}
            style={edge('menu')}
            onClick={() => toggle(!open)}
            className={`${catches} relative h-[46px] w-[46px] rounded-full border transition-[background-color,color,border-color] duration-500 md:h-[max(46px,3.5vw)] md:w-[max(46px,3.5vw)] ${face}`}
          >
            {[0, 1].map((k) => (
              <span
                key={k}
                className="absolute left-1/2 top-1/2 h-[2px] w-[18px] bg-current"
                style={{ transform: `translate(-50%,-50%) ${open ? `rotate(${k ? -45 : 45}deg)` : `translateY(${k ? 3.5 : -3.5}px)`}`, transition: 'transform 520ms cubic-bezier(0.215,0.61,0.355,1) 120ms' }}
              />
            ))}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="font-['Inter_Tight',sans-serif] antialiased">
      <div id="site-menu" data-tone="light" className={`fixed inset-0 z-[45] bg-[#E2FEC3] text-[#0A1612] transition-[clip-path] duration-[700ms] ease-[cubic-bezier(0.76,0,0.24,1)] md:z-0 md:transition-none md:[clip-path:none] ${open ? '[clip-path:inset(0_0_0_0)]' : '[clip-path:inset(0_0_100%_0)]'}`} style={{ visibility: shown ? 'visible' : 'hidden' }}>
        <nav aria-label="Main" className="absolute left-[20px] top-[88px] flex h-[calc(100svh-190px)] max-h-[560px] flex-col justify-between md:left-[3vw] md:top-1/2 md:h-auto md:-translate-y-1/2 md:justify-start md:gap-[min(0.75vw,1.4vh)]">
          {LINKS.map(([label, to, kind], i) => (
            <a
              key={to}
              href={`#${to}`}
              onClick={(e) => {
                if (to !== path) return;
                e.preventDefault();
                toggle(false);
              }}
              className="group relative w-max font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] md:text-[min(4.125vw,8vh)] "
              style={{ transform: open ? 'none' : 'translateY(68px)', opacity: open ? 1 : 0, transition: open ? `transform 900ms cubic-bezier(0.215,0.61,0.355,1) ${350 + i * 62}ms, opacity 900ms cubic-bezier(0.215,0.61,0.355,1) ${350 + i * 62}ms` : 'opacity 160ms, transform 0ms 200ms' }}
            >
              <span className="sr-only">{label}</span>
              <span aria-hidden="true" className="flex h-[1.12em] [clip-path:inset(0_-0.2em)]">
                {label.split('').map((c, k) => (
                  <span key={k} className="relative block whitespace-pre transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:-translate-y-full" style={{ transitionDelay: `${k * 16}ms` }}>
                    {c}
                    <span className="absolute left-0 top-full">{c}</span>
                  </span>
                ))}
              </span>
              <svg viewBox={SCRIBBLE[kind].box} preserveAspectRatio="none" fill="none" aria-hidden="true" className={`pointer-events-none absolute ${SCRIBBLE[kind].cls} ${kind === 'dart' ? '' : kind === 'ring' ? 'h-[132%] w-[128%]' : 'w-[104%]'} overflow-visible`}>
                <path d={SCRIBBLE[kind].d} pathLength={1} stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinecap="round" className="opacity-0 transition-[stroke-dashoffset,opacity] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] [stroke-dasharray:1] [stroke-dashoffset:1] group-hover:opacity-100 group-hover:[stroke-dashoffset:0]" />
              </svg>
            </a>
          ))}
        </nav>
        <div className="absolute bottom-[26px] left-[20px] flex gap-[18px] text-[13px] font-medium md:bottom-[1.75vw] md:left-[3vw] md:gap-[1.625vw] md:text-[max(13px,0.9375vw)]" style={{ opacity: open ? 1 : 0, transition: open ? 'opacity 900ms 820ms' : 'opacity 160ms' }}>
          <a href="mailto:hello@syeduix.co.uk" className="underline-offset-4 hover:underline">hello@syeduix.co.uk</a>
          <a href="https://wa.me/447731705315" target="_blank" rel="noopener" className="underline-offset-4 hover:underline">WhatsApp</a>
        </div>
      </div>

      {open && <button type="button" aria-label="Close menu" onClick={() => toggle(false)} className="fixed bottom-0 right-0 z-40 hidden cursor-pointer md:block md:h-full md:w-[72%]" />}

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[68px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:h-[5.5vw]" style={{ transform: away && !open ? 'translateY(-140%)' : 'none' }}>
        <span aria-hidden="true" className={`absolute inset-x-0 -top-px h-[125%] backdrop-blur-[10px] transition-opacity duration-500 [mask-image:linear-gradient(#000_35%,transparent)] ${open ? 'opacity-0' : ''}`} />
        <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-[135%] overflow-hidden transition-opacity duration-300 [mask-image:linear-gradient(#000_38%,transparent)] ${open ? 'opacity-0' : ''}`}>
          <span ref={veil} className="absolute -inset-[24px] bg-no-repeat blur-[5px]" />
        </span>
        {bar(true)}
        {bar(false)}
      </header>
    </div>
  );
}

type Box = [number, number, number, number];

/**
 * Keeps the bar readable. It reads which areas below are dark or light, shows each copy of the bar only over its own
 * areas, and lays a veil in the colour of the section behind it, so headings and pictures fade out as they pass under.
 */
function useSplitInk(white: RefObject<HTMLElement>, black: RefObject<HTMLElement>, veil: RefObject<HTMLElement>) {
  useLayoutEffect(() => {
    const rgb = (e: Element) => {
      const look = getComputedStyle(e);
      return Number(look.opacity) < 0.5 ? [] : (look.backgroundColor.match(/[\d.]+/g) || []).map(Number);
    };
    const below = (x: number, y: number) => (document.elementsFromPoint(x, y) as HTMLElement[]).filter((e) => !white.current?.contains(e));
    // Areas say what they are with data-tone="dark" or "light". Without any mark, the background colour decides.
    const isLight = (x: number, y: number) => {
      const stack = below(x, y);
      for (const e of stack) if (e.dataset?.tone) return e.dataset.tone === 'light';
      for (const e of stack) {
        const [r, g, b, a = 1] = rgb(e);
        if (a > 0.5 && b !== undefined) return r * 0.299 + g * 0.587 + b * 0.114 > 140;
      }
      return true;
    };
    const colourAt = (x: number, y: number) => {
      for (const e of below(x, y)) {
        if (e.tagName === 'IMG') return e.closest<HTMLElement>('[data-tone]')?.dataset.tone === 'light' ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.55)';
        const [r, g, b, a = 1] = rgb(e);
        if (a > 0.9 && b !== undefined) return `rgba(${r},${g},${b},0.92)`;
      }
      return 'transparent';
    };

    /** Cuts a box into pieces that are all dark or all light. Curved edges are followed in narrow columns. */
    const split = (box: Box, areas: DOMRect[], step: number, add: (b: Box, light: boolean) => void) => {
      const cuts = (from: number, to: number, at: number[]) => [from, ...at.filter((n) => n > from + 1 && n < to - 1).sort((a, b) => a - b), to];
      const xs = cuts(box[0], box[2], areas.flatMap((q) => [q.left, q.right]));
      const ys = cuts(box[1], box[3], areas.flatMap((q) => [q.top, q.bottom]));
      for (let i = 1; i < xs.length; i++) {
        for (let j = 1; j < ys.length; j++) {
          const [x0, y0, x1, y1] = [xs[i - 1], ys[j - 1], xs[i], ys[j]];
          if (x1 - x0 < 0.5 || y1 - y0 < 0.5) continue;
          const a = Math.min(1, (x1 - x0) / 2);
          const b = Math.min(1, (y1 - y0) / 2);
          const lit = isLight(x0 + a, y0 + b);
          if (lit === isLight(x1 - a, y0 + b) && lit === isLight(x0 + a, y1 - b) && lit === isLight(x1 - a, y1 - b) && lit === isLight((x0 + x1) / 2, (y0 + y1) / 2)) {
            add([x0, y0, x1, y1], lit);
            continue;
          }
          const n = Math.ceil((x1 - x0) / step);
          for (let c = 0; c < n; c++) {
            const xa = x0 + ((x1 - x0) * c) / n;
            const xb = x0 + ((x1 - x0) * (c + 1)) / n;
            const x = (xa + xb) / 2;
            const top = isLight(x, y0 + b);
            if (top === isLight(x, y1 - b)) {
              add([xa, y0, xb, y1], top);
              continue;
            }
            let u = y0;
            let v = y1;
            while (v - u > 1.5) {
              const m = (u + v) / 2;
              if (isLight(x, m) === top) u = m;
              else v = m;
            }
            add([xa, y0, xb, v], top);
            add([xa, v, xb, y1], !top);
          }
        }
      }
    };

    const last = new Map<HTMLElement, string>();
    const fresh = (el: HTMLElement, key: string) => last.get(el) !== key && !!last.set(el, key);
    const places = (boxes: Box[], x: number, y: number) => [
      boxes.map((b) => `${(b[0] - x - 0.5).toFixed(1)}px ${(b[1] - y - 0.5).toFixed(1)}px`).join(),
      boxes.map((b) => `${(b[2] - b[0] + 1).toFixed(1)}px ${(b[3] - b[1] + 1).toFixed(1)}px`).join(),
    ];
    const cut = (el: HTMLElement, boxes: Box[], all: boolean, bar: DOMRect) => {
      const [at, size] = places(boxes, bar.left, bar.top);
      if (!fresh(el, all ? 'all' : at + size)) return;
      el.style.opacity = boxes.length ? '1' : '0';
      el.style.maskImage = all || !boxes.length ? 'none' : boxes.map(() => 'linear-gradient(#000 0 0)').join();
      el.style.maskRepeat = 'no-repeat';
      el.style.maskPosition = at;
      el.style.maskSize = size;
    };

    const read = () => {
      if (!white.current || !black.current || !veil.current) return;
      const bar = white.current.getBoundingClientRect();
      if (bar.bottom < 8) return;
      const low = bar.top + bar.height * 1.35;
      const areas = Array.from(document.querySelectorAll('[data-tone]'), (e) => e.getBoundingClientRect()).filter((r) => r.height && r.top < low && r.bottom > 0);

      const light: Box[] = [];
      const dark: Box[] = [];
      white.current.querySelectorAll('[data-cut]').forEach((part) => {
        const r = part.getBoundingClientRect();
        if (r.width && r.bottom > 0) split([Math.max(0, r.left - 8), Math.max(0, r.top - 8), Math.min(bar.right, r.right + 8), r.bottom + 8], areas, 12, (b, lit) => (lit ? light : dark).push(b));
      });
      cut(white.current, dark, !light.length, bar);
      cut(black.current, light, !dark.length, bar);

      if (document.documentElement.dataset.lock) return;
      const parts: Box[] = [];
      const colours: string[] = [];
      split([0, 0, bar.right, low], areas, 40, (b) => {
        const c = colourAt((b[0] + b[2]) / 2, (b[1] + b[3]) / 2);
        colours.push(`linear-gradient(${c},${c})`);
        // The veil is softened, so pieces at the rim reach a little further out.
        parts.push([b[0] < 1 ? -40 : b[0], b[1] < 1 ? -40 : b[1], b[2] > bar.right - 1 ? b[2] + 40 : b[2], b[3]]);
      });
      const [at, size] = places(parts, bar.left - 24, bar.top - 24);
      if (!fresh(veil.current, at + size + colours.join())) return;
      veil.current.style.backgroundImage = colours.join();
      veil.current.style.backgroundPosition = at;
      veil.current.style.backgroundSize = size;
    };

    const line = new MessageChannel();
    let live = true;
    let raf = 0;
    let y = -1;
    let busy = performance.now();
    let done = 0;
    const tick = (t: number) => {
      if (window.scrollY !== y || document.documentElement.dataset.lock) busy = t;
      y = window.scrollY;
      if (t - busy < 1300 || t - done > 160) {
        done = t;
        read();
      }
      line.port2.postMessage(0);
    };
    // Lines up again after each frame, so it always reads the page after all scroll animations have moved.
    line.port1.onmessage = () => {
      if (live) raf = requestAnimationFrame(tick);
    };
    read();
    line.port2.postMessage(0);
    return () => {
      live = false;
      cancelAnimationFrame(raf);
      line.port1.close();
    };
  }, [white, black, veil]);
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
