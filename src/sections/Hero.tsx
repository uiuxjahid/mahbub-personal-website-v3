/**
 * Hero: the headline fills one screen; its last line is a liquid lime marker, pictures follow the cursor in 3D.
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useState, useEffect, useRef, Fragment } from 'react';
import type { ReactNode, RefObject, CSSProperties } from 'react';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,500..900&family=Inter+Tight:ital,wght@0,400;0,500;0,600;1,500&family=JetBrains+Mono:wght@500&display=swap';

/** Folder (or CDN address) the pictures load from. Change this one line to move them. */
const IMG = './images/';

const EASE = 'cubic-bezier(0.16,1,0.3,1)';

const MARKER = '#C6F35B';

const TRAIL = ['rosora-cover', 'flower', 'tableside-cover', 'lens', 'compound-cover', 'chair', 'e-klaz-cover', 'blocks', 'day-one-clinic-cover', 'phone', 'actuways-cover', 'wireframes'];

/** Height of the moving row below (HeroBand). Hero + row fill exactly one screen. */
const BAND = '[--band:60px] md:[--band:max(54px,5.6vw)]';

export default function Hero() {
  const area = useRef<HTMLDivElement>(null);
  return (
    <Shell id="top" tone="light" className="bg-[#F6F4EF] text-[#0A1612]">
      <div ref={area} className={`relative flex h-[calc(100svh-var(--band))] min-h-[540px] flex-col justify-between overflow-hidden px-[20px] pb-[26px] pt-[88px] md:min-h-[440px] md:px-[3vw] md:pb-[min(3vw,5vh)] md:pt-[max(84px,6.5vw)] ${BAND}`}>
        <div className="flex flex-col items-center gap-y-[4px] font-['JetBrains_Mono',monospace] text-[11px] font-medium uppercase tracking-[0.02em] text-[#0A1612]/60 md:text-[max(12px,0.875vw)] lg:flex-row lg:justify-between">
          <Fade y={16} delay={700} className="flex items-center gap-[10px]">
            <span className="h-[9px] w-[9px] rounded-full border border-[#0A1612] bg-[#C6F35B]" />
            Certified Webflow Partner · Birmingham, UK
          </Fade>
          <Fade y={16} delay={800}>Serving UK · US · EU</Fade>
        </div>
        <h1 className="flex flex-col items-center text-[11.9vw] font-medium leading-[1] tracking-[-0.05em] md:mb-[3vh] md:text-[min(10.6vw,15vh)]">
          <span className="sr-only">Webflow websites that win you more enquiries.</span>
          <span aria-hidden="true" className="text-center">
            <Rise as="span" gap={90} text="Webflow websites" className="block whitespace-nowrap" />
            <Rise as="span" gap={90} delay={180} text="that win you" className="block whitespace-nowrap" />
          </span>
          <LiquidWord text="more enquiries." />
        </h1>
        <Trail area={area} />
        <div className="relative flex flex-col items-center gap-[20px] text-center lg:flex-row lg:items-end lg:justify-between lg:gap-[3.75vw] lg:text-left">
          <Fade y={24} delay={900}>
            <p className="max-w-[44ch] [text-wrap:balance] text-[16px] lg:[text-wrap:wrap] leading-[1.5] text-[#0A1612]/70 md:max-w-[52ch] md:text-[max(16px,1.3125vw)]">
              I’m Syed, a Webflow developer for UK businesses and agencies. I design, build and launch fast, SEO-ready sites your team can edit, in 2–3 weeks, with one expert from first call to launch.
            </p>
          </Fade>
          <Fade y={24} delay={1000} className="flex shrink-0 flex-wrap justify-center gap-[8px] [zoom:0.9] min-[431px]:[zoom:1] md:gap-[max(10px,0.75vw)]">
            <Btn label="Get a fixed quote" href="#/contact" />
            <Btn label="See the work" href="#/work" tone="line" />
          </Fade>
        </div>
      </div>
    </Shell>
  );
}

/** Draws the marked words row by row; every row is pushed sideways by a moving wave, stronger near the cursor. */
function LiquidWord({ text }: { text: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const art = useRef<HTMLCanvasElement | null>(null);
  const m = useRef({ y: 0.5, force: 0, t: 0, born: 0 });
  const [base] = useState(enterDelay);

  useEffect(() => {
    let live = true;
    const paint = () => {
      const b = box.current;
      const c = cv.current;
      if (!live || !b || !c) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const px = parseFloat(getComputedStyle(b).fontSize) * dpr;
      const W = Math.round(b.offsetWidth * dpr);
      const H = Math.round(px * 1.26);
      c.width = Math.round(W * 1.16);
      c.height = H;
      const a = document.createElement('canvas');
      a.width = W;
      a.height = H;
      const x = a.getContext('2d');
      if (!x) return;
      x.fillStyle = MARKER;
      x.fillRect(0, px * 0.16, W, px * 0.98);
      x.fillStyle = '#0A1612';
      x.textBaseline = 'alphabetic';
      // Letters are placed one by one, so the spacing is the same in every browser.
      x.font = `500 ${px}px "Inter Tight", sans-serif`;
      const gap = -0.05 * px;
      for (let i = 0; i < text.length; i++) x.fillText(text[i], px * 0.05 + x.measureText(text.slice(0, i)).width + gap * i, px * 0.95);
      art.current = a;
    };
    paint();
    document.fonts?.load('500 100px "Inter Tight"', text).then(paint, paint);
    const again = window.setTimeout(paint, 1500);
    const move = (e: globalThis.PointerEvent) => {
      const r = box.current?.getBoundingClientRect();
      if (!r) return;
      m.current.y = (e.clientY - r.top) / r.height;
      m.current.force = Math.min(1, m.current.force + (Math.abs(e.movementX) + Math.abs(e.movementY)) / 260);
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('resize', paint);
    return () => {
      live = false;
      window.clearTimeout(again);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('resize', paint);
    };
  }, [text]);

  useFrame(box, (_, dt) => {
    const c = cv.current;
    const a = art.current;
    const x = c?.getContext('2d');
    if (!c || !a || !x) return;
    const s = m.current;
    s.t += reduced() ? 0 : dt * 0.0011 * (1 + s.force * 2.2);
    s.born += dt;
    s.force *= Math.pow(0.965, dt / 16);
    const intro = clamp((s.born - base - 260) / 1500);
    const settle = 1 + 7 * Math.pow(1 - intro, 3);
    const pad = (c.width - a.width) / 2;
    const amp = a.width * 0.0055 * settle;
    x.clearRect(0, 0, c.width, c.height);
    x.globalAlpha = Math.min(1, intro * 2.4);
    for (let y = 0; y < a.height; y += 2) {
      const v = y / a.height;
      const near = Math.exp(-Math.pow((v - s.y) / 0.2, 2)) * s.force;
      const off = Math.sin(v * Math.PI * 5.2 + s.t) * amp * (1 + near * 3.2) + Math.sin(v * 21 - s.t * 2.3) * amp * near * 1.4;
      x.drawImage(a, 0, y, a.width, 2, pad + off, y, a.width, 2);
    }
  });

  return (
    <span ref={box} aria-hidden="true" className="relative block whitespace-nowrap px-[0.05em]">
      <span className="opacity-0">{text}</span>
      <canvas ref={cv} className="absolute left-[-8%] top-[-0.09em] h-[1.26em] w-[116%] max-w-none" />
    </span>
  );
}

/** Pictures fly from the last cursor position to the new one, tilt towards the middle of the screen, then sink away. */
function Trail({ area }: { area: RefObject<HTMLDivElement> }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = area.current;
    const b = box.current;
    if (!el || !b || reduced()) return;
    const items = Array.from(b.children) as HTMLElement[];
    const p = { x: 0, y: 0, lx: 0, ly: 0, cx: 0, cy: 0, mx: 0, my: 0, has: false };
    let n = 0;
    let z = 1;
    let raf = 0;
    const spin = (x: number, y: number, k: number) => {
      const s = items[0].offsetWidth;
      const nx = (x - el.offsetWidth / 2) / (el.offsetWidth / 2);
      const ny = (y - el.offsetHeight / 2) / (el.offsetHeight / 2);
      return `translate3d(${x - s / 2}px,${y - s / 2}px,0) rotateX(${(-ny * 32).toFixed(1)}deg) rotateY(${(nx * 30).toFixed(1)}deg) scale(${k.toFixed(3)})`;
    };
    const drop = (x0: number, y0: number, x1: number, y1: number) => {
      const it = items[n++ % items.length];
      const pic = it.firstElementChild as HTMLElement;
      [it, pic].forEach((e) => e.getAnimations().forEach((a) => a.cancel()));
      it.style.zIndex = String(++z);
      const far = Math.hypot(x1 - el.offsetWidth / 2, y1 - el.offsetHeight / 2) / (el.offsetWidth / 2);
      const k = 0.42 + 1.08 * Math.min(1.05, far);
      it.animate([{ transform: spin(x0, y0, k) }, { transform: spin(x1, y1, k) }], { duration: 1000, easing: 'cubic-bezier(0.16,1,0.3,1)', fill: 'forwards' });
      pic.animate([{ opacity: 1, transform: 'translateZ(0px)' }, { opacity: 0, transform: 'translateZ(-800px)' }], { duration: 420, delay: 300, easing: 'cubic-bezier(0.215,0.61,0.355,1)', fill: 'both' });
    };
    const reach = () => Math.max(46, el.offsetWidth * 0.052);
    const loop = () => {
      p.cx += (p.x - p.cx) * 0.12;
      p.cy += (p.y - p.cy) * 0.12;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const go = (mx: number, my: number) => {
      const r = el.getBoundingClientRect();
      p.x = mx - r.left;
      p.y = my - r.top;
      // Scrolling under a still cursor also sends move events; those must not show pictures.
      if (p.has && mx === p.mx && my === p.my) Object.assign(p, { lx: p.x, ly: p.y, cx: p.x, cy: p.y });
      p.mx = mx;
      p.my = my;
      if (!p.has) Object.assign(p, { has: true, lx: p.x, ly: p.y, cx: p.x, cy: p.y });
      if (Math.hypot(p.x - p.lx, p.y - p.ly) < reach()) return;
      drop(p.cx, p.cy, p.x, p.y);
      p.lx = p.x;
      p.ly = p.y;
    };
    // Touch screens have no cursor: the pictures follow the finger instead. Nothing shows by itself.
    const touch = (e: globalThis.TouchEvent) => e.touches[0] && go(e.touches[0].clientX, e.touches[0].clientY);
    const mouse = (e: globalThis.PointerEvent) => e.pointerType !== 'touch' && go(e.clientX, e.clientY);
    const out = () => (p.has = false);
    el.addEventListener('pointermove', mouse, { passive: true });
    el.addEventListener('pointerleave', out);
    el.addEventListener('touchmove', touch, { passive: true });
    el.addEventListener('touchend', out);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', mouse);
      el.removeEventListener('pointerleave', out);
      el.removeEventListener('touchmove', touch);
      el.removeEventListener('touchend', out);
    };
  }, [area]);
  return (
    <div ref={box} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden [perspective:1000px]">
      {TRAIL.map((name) => (
        <div key={name} className="absolute left-0 top-0 h-[112px] w-[112px] [transform-style:preserve-3d] md:h-[11.625vw] md:w-[11.625vw]">
          <img src={`${IMG}${name}.webp`} alt="" draggable={false} className="h-full w-full rounded-[16px] object-cover opacity-0 md:rounded-[1.5vw]" />
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section-local helpers — kept in this file so it is 100% self-contained */
/* ------------------------------------------------------------------ */

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Extra wait (ms) while a page transition is still running; 0 on a normal load. */
const enterDelay = () => Number(document.documentElement.dataset.enter || 0);

/** The part of enterDelay that is still left. Things further down the page, reached later, do not wait at all. */
function useWait() {
  const [base] = useState(enterDelay);
  const born = useRef(performance.now());
  return Math.max(0, Math.round(base - (performance.now() - born.current)));
}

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

/** True once 15% shows; false only when the element is well off screen, so nothing flickers at the edge. */
function useInView<T extends HTMLElement>(amount = 0.15): [RefObject<T>, boolean] {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { root: document, threshold: amount });
    const hide = new IntersectionObserver(([e]) => !e.isIntersecting && setOn(false), { root: document, rootMargin: '160px 0px' });
    show.observe(el);
    hide.observe(el);
    return () => {
      show.disconnect();
      hide.disconnect();
    };
  }, [amount]);
  return [ref, on];
}

/** Heading motion: every word (or letter) rises out of a mask, one after the other. "\n" starts a new line on desktop (phones wrap on their own), *word is dimmed, ^word gets the lime marker. */
function Rise({ text, by = 'word', as: Tag = 'h2', className = '', delay = 0, gap, dim = 'opacity-40' }: { text: string; by?: 'word' | 'char'; as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div'; className?: string; delay?: number; gap?: number; dim?: string }) {
  const [ref, on] = useInView<HTMLElement>();
  const base = useWait();
  const step = gap ?? (by === 'char' ? 34 : 62);
  let n = 0;
  return (
    <Tag ref={ref as never} aria-label={text.replace(/[*^]/g, '').replace(/\n/g, ' ')} className={`[text-wrap:balance] ${className}`}>
      {text.split('\n').map((line, l) => (
        <span key={l} aria-hidden="true" className="md:block">
          {l > 0 && ' '}
          {line.split(' ').map((raw, w, all) => {
            const soft = raw.startsWith('*');
            const lit = raw.startsWith('^');
            const word = raw.replace(/[*^]/g, '');
            const joins = lit && all[w + 1]?.startsWith('^');
            const first = !all[w - 1]?.startsWith('^');
            const show = on || reduced();
            const wait = base + delay + n * step + 420;
            const band: CSSProperties = {
              backgroundImage: `linear-gradient(${MARKER},${MARKER})`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: '0 58%',
              backgroundSize: `${show ? 100 : 0}% 0.88em`,
              // Dark letters on the marker, also where the section text is white.
              color: show ? '#0A1612' : undefined,
              transition: on ? `background-size 700ms cubic-bezier(0.65,0,0.35,1) ${wait}ms, color 300ms linear ${wait + 80}ms` : 'none',
              paddingLeft: first ? '0.05em' : 0,
              marginLeft: first ? '-0.05em' : 0,
              paddingRight: joins ? '0.3em' : '0.1em',
              marginRight: joins ? '-0.3em' : '-0.1em',
            };
            return (
              <Fragment key={w}>
                {w > 0 && ' '}
                <span className={`-my-[0.12em] inline-flex py-[0.12em] [clip-path:inset(0_-0.2em)] align-baseline ${soft ? dim : ''}`} style={lit ? band : undefined}>
                  {(by === 'char' ? word.split('') : [word]).map((bit, b) => (
                    <span key={b} className="inline-block" style={{ transform: show ? 'none' : 'translateY(125%)', transition: on ? `transform 1100ms ${EASE} ${base + delay + n++ * step}ms` : 'none' }}>
                      {bit}
                    </span>
                  ))}
                </span>
              </Fragment>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

function Fade({ children, delay = 0, y = 40, className = '' }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const [ref, on] = useInView<HTMLDivElement>();
  const base = useWait();
  const show = on || reduced();
  const at = (ms: number) => `${ms}ms ${EASE} ${base + delay}ms`;
  return (
    <div
      ref={ref}
      className={className}
      style={{ opacity: show ? 1 : 0, transform: show ? 'none' : `translateY(${y}px)`, filter: show ? 'none' : 'blur(8px)', transition: on ? `opacity ${at(1000)}, transform ${at(1100)}, filter ${at(900)}` : 'none' }}
    >
      {children}
    </div>
  );
}

function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M4 12h15M13 5.5 19.5 12 13 18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  );
}

/** The one button of the site: a pill with a round arrow. yellow = main action (dark, turns deep lime), glow = main action on a dark area (light lime, turns deep lime), line = second action (white, turns ink), paper = second action on a dark area (white, turns deep lime), black = on lime (dark, turns white). The fill sweeps in, the label rolls, the arrow turns. Without href it submits the form. */
function Btn({ label, href, tone = 'yellow', className = '' }: { label: string; href?: string; tone?: 'yellow' | 'glow' | 'black' | 'ink' | 'line' | 'paper'; className?: string }) {
  const main = tone === 'yellow';
  const dark = main || tone === 'black' || tone === 'ink';
  // The ground changes only after the sweep has covered it, so no dark rim is left at the edge.
  const late = '[transition:transform_500ms_cubic-bezier(0.16,1,0.3,1),box-shadow_500ms,color_500ms] hover:[transition:transform_500ms_cubic-bezier(0.16,1,0.3,1),box-shadow_500ms,color_500ms,background-color_100ms_430ms,border-color_100ms_430ms]';
  const look = main ? 'border-[#0A1612] bg-[#0A1612] text-white hover:border-[#C6F35B] hover:bg-[#C6F35B] hover:text-[#0A1612]' : dark ? 'border-[#0A1612] bg-[#0A1612] text-white hover:border-white hover:bg-white hover:text-[#0A1612]' : tone === 'line' ? 'border-[#0A1612]/15 bg-white text-[#0A1612] hover:border-[#0A1612] hover:text-white' : tone === 'paper' ? 'border-white bg-white text-[#0A1612] hover:border-[#C6F35B]' : 'border-[#E2FEC3] bg-[#E2FEC3] text-[#0A1612] hover:border-[#C6F35B]';
  const dot = main ? 'bg-[#E2FEC3] text-[#0A1612] group-hover/btn:bg-[#0A1612] group-hover/btn:text-[#E2FEC3]' : dark ? 'bg-[#E2FEC3] text-[#0A1612] group-hover/btn:bg-[#0A1612] group-hover/btn:text-white' : tone === 'glow' || tone === 'paper' ? 'bg-[#0A1612] text-[#E2FEC3] group-hover/btn:text-white' : 'bg-[#0A1612] text-[#E2FEC3] group-hover/btn:bg-white group-hover/btn:text-[#0A1612]';
  const cls = `group/btn relative inline-flex h-[50px] shrink-0 items-center overflow-hidden whitespace-nowrap rounded-full border pl-[22px] pr-[6px] text-[15px] font-semibold tracking-[-0.01em] ${dark ? late : "transition-[transform,box-shadow,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"} hover:-translate-y-[3px] hover:shadow-[0_16px_28px_-14px_rgba(10,22,18,0.35)] active:scale-[0.96] md:h-[max(48px,3.5vw)] md:pl-[max(20px,1.5625vw)] md:pr-[max(5px,0.4375vw)] md:text-[max(15px,1.0625vw)] ${look} ${className}`;
  const inner = (
    <>
      <span className={`absolute -inset-px origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/btn:scale-x-100 ${main || tone === 'paper' || tone === 'glow' ? 'bg-[#C6F35B]' : dark ? 'bg-white' : 'bg-[#0A1612]'}`} />
      <span className="relative mr-[14px] block leading-[1.4] [clip-path:inset(0_-4px)] md:mr-[max(12px,1vw)]">
        <span className="block transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/btn:-translate-y-full">{label}</span>
        <span aria-hidden="true" className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/btn:-translate-y-full">
          {label}
        </span>
      </span>
      <span className={`relative grid h-[36px] w-[36px] place-items-center rounded-full transition-colors duration-300 md:h-[max(36px,2.625vw)] md:w-[max(36px,2.625vw)] ${dot}`}>
        <Arrow className="h-[15px] w-[15px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:-rotate-45" />
      </span>
    </>
  );
  if (!href)
    return (
      <button type="submit" data-tone={dark ? 'dark' : 'light'} className={cls}>
        {inner}
      </button>
    );
  const out = /^https?:/.test(href);
  return (
    <a href={href} target={out ? '_blank' : undefined} rel={out ? 'noopener' : undefined} data-tone={dark ? 'dark' : 'light'} className={cls}>
      {inner}
    </a>
  );
}
