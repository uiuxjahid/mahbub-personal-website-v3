/**
 * Process: every week rises over the last one under the same curved edge as the page transition.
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

/** Bright pictures. The bar at the top of the site turns black over these and white over all others. */
const LIGHT = /((blocks|box|lens|tableside-cover)|(compound|day-one-clinic|rosora|tableside)-mood|(compound|earth-security|rapid-retail|tableside)-type|-page)\.webp$/;

const STEPS = [
  { when: 'Day 1', title: 'Discovery call', text: 'We talk through your goals, pages and timeline. You get a fixed quote within 24 hours, so there are no surprises on price.', get: ['Fixed quote', 'Page plan'], img: 'desk', bg: '#FFFFFF', ink: '#0A1612', tone: 'light' },
  { when: 'Week 1', title: 'Design or Figma review', text: 'I design the site in Figma, or review your existing file and plan the Webflow build around it.', get: ['Figma file', 'Build plan'], img: 'wireframes', bg: '#E2FEC3', ink: '#0A1612', tone: 'light' },
  { when: 'Week 2', title: 'Build in Webflow', text: 'A responsive build with CMS, interactions and on-page SEO, using clean classes so your team can follow it.', get: ['Staging site', 'Revisions'], img: 'blocks', bg: '#A8DAFF', ink: '#0A1612', tone: 'light' },
  { when: 'Week 3', title: 'Launch & handover', text: 'Testing, 301 redirects, analytics and form tracking, then launch. A recorded walkthrough shows your team how to edit.', get: ['Live site', 'Recorded walkthrough'], img: 'phone', bg: '#0A1612', ink: '#FFFFFF', tone: 'dark' },
];
/** Scroll length of one step, in screens. */
const LEN = 1.15;

export default function Process() {
  const wrap = useRef<HTMLDivElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  useFrame(wrap, (el) => {
    const vh = window.innerHeight;
    const W = el.offsetWidth;
    const y = -el.getBoundingClientRect().top / (vh * LEN);
    const open = STEPS.map((_, i) => inOut(clamp((y - i - 0.1) / 0.78)));
    layers.current.forEach((l, i) => {
      if (!l) return;
      const p = i === 0 ? 1 : open[i - 1];
      const next = open[i] ?? 0;
      l.style.clipPath = domePath(W, vh, p, vh * 0.4, 0);
      l.style.visibility = p < 0.001 || next > 0.999 ? 'hidden' : 'visible';
      (l.firstElementChild as HTMLElement).style.transform = `translateY(${((1 - p) * 80 - next * 18).toFixed(2)}%)`;
      const pic = l.querySelector('img');
      if (pic && !reduced()) pic.style.transform = `translateY(${(6 - 12 * clamp((y - i + 0.9) / 1.8)).toFixed(2)}%) scale(1.14)`;
    });
  });
  const layer = (i: number) => (n: HTMLDivElement | null) => {
    layers.current[i] = n;
  };
  return (
    <Shell id="process" tone="light" className="bg-[#F6F4EF] text-[#0A1612]">
      <div ref={wrap} style={{ height: `${(STEPS.length * LEN + 1) * 100}vh` }}>
        <div className="sticky top-0 h-screen overflow-hidden">
          <div ref={layer(0)} data-tone="light" className="absolute inset-0 bg-[#F6F4EF]">
            <div className="flex h-full flex-col justify-center px-[20px] md:px-[3vw]">
              <Chip>Process</Chip>
              <Rise text={'A short call. Then a\nsite that ^wins ^enquiries.'} className="mt-[18px] md:mt-[1.5vw] font-medium leading-[1.02] tracking-[-0.045em] text-[12.6vw] md:text-[8.25vw] md:text-[min(8.25vw,15vh)] " />
              <Fade delay={250} className="mt-[24px] flex flex-col items-start gap-[24px] md:mt-[2.75vw] md:flex-row md:items-end md:justify-between">
                <p className="max-w-[44ch] text-[17px] leading-[1.5] opacity-70 md:text-[max(17px,1.375vw)]">Four steps and about three weeks from the first call to a live site your team can edit. You see real progress every week.</p>
                <Btn label="Get a fixed quote" href="#/contact" tone="black" />
              </Fade>
            </div>
          </div>
          {STEPS.map((s, i) => (
            <div key={s.when} ref={layer(i + 1)} data-tone={s.tone} className="absolute inset-0" style={{ background: s.bg, color: s.ink, clipPath: 'inset(100% 0 0 0)' }}>
              <div className="grid h-full content-between gap-[20px] px-[20px] pb-[28px] pt-[84px] md:grid-cols-[1fr_32.5vw] md:grid-rows-[1fr_auto] md:gap-0 md:px-[3vw] md:pb-[1.5vw] md:pt-[7.5vw]">
                <div className="order-2 max-w-[640px] md:order-none md:max-w-[43.75vw] md:pt-[0.625vw]">
                  <h3 className="font-medium leading-[1.08] tracking-[-0.035em] text-[28px] md:text-[max(26px,3vw)] ">{s.title}</h3>
                  <p className="mt-[12px] text-[16px] leading-[1.55] opacity-75 md:mt-[1.5vw] md:text-[max(17px,1.375vw)]">{s.text}</p>
                  <p className="mt-[16px] flex flex-wrap items-center gap-[8px] text-[14px] font-medium md:mt-[2.125vw] md:gap-[0.625vw] md:text-[max(15px,1.062vw)]">
                    <span className="mr-[6px] opacity-60">You get</span>
                    {s.get.map((g) => (
                      <span key={g} className="rounded-full border border-current px-[14px] py-[6px] md:px-[1.25vw] md:py-[0.5625vw]">
                        {g}
                      </span>
                    ))}
                  </p>
                </div>
                <div data-tone={toneOf(`${s.img}.webp`)} className="order-1 h-[30svh] w-full overflow-hidden rounded-[20px] md:order-none md:row-span-2 md:h-full md:max-h-[calc(100vh-9.375vw)] md:rounded-[1.5vw]">
                  <img src={`${IMG}${s.img}.webp`} alt="" className="h-full w-full object-cover will-change-transform" />
                </div>
                <p aria-hidden="true" className="order-3 whitespace-nowrap font-['Archivo',sans-serif] font-[800] tracking-[-0.03em] [font-stretch:112%] text-[19vw] leading-[0.86] md:order-none md:self-end md:text-[min(13.75vw,34vh)]">
                  {s.when}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* Section-local helpers — kept in this file so it is 100% self-contained */
/* ------------------------------------------------------------------ */

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

const inOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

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

/** Small label above a heading: a pill with a lime diamond. */
function Chip({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <Fade y={18} className={className}>
      <span className="inline-flex items-center gap-[8px] whitespace-nowrap rounded-full border-[1.5px] border-[#0A1612] bg-white py-[7px] pl-[11px] pr-[15px] text-[14px] font-medium leading-none text-[#0A1612] md:text-[max(14px,1vw)]">
        <span className="h-[9px] w-[9px] rotate-45 rounded-[2px] border-[1.5px] border-[#0A1612] bg-[#C6F35B]" />
        {children}
      </span>
    </Fade>
  );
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

/** The curved edge used for picture reveals: p 0 = closed at the bottom, 1 = fully open. */
function domePath(W: number, H: number, p: number, bulge: number, side = Math.min(70, W * 0.08)) {
  if (p >= 0.999) return 'none';
  const s = Math.sin(Math.PI * p);
  const y = H * (1 - p);
  const m = (H + y) / 2;
  const e = side * s;
  const f = (n: number) => n.toFixed(1);
  return `path("M 0 ${f(H)} Q ${f(e)} ${f(m)} 0 ${f(y)} Q ${f(W / 2)} ${f(y - bulge * s)} ${f(W)} ${f(y)} Q ${f(W - e)} ${f(m)} ${f(W)} ${f(H)} Z")`;
}

const toneOf = (src: string) => (LIGHT.test(src) ? 'light' : 'dark');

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
