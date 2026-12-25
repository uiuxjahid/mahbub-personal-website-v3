/**
 * Client words: a pinned stack of cards; each scroll step lifts the front card away. In `text`, {ring|…}, {wave|…} and {mark|…} are the important words; they are drawn when the card comes to the front.
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useState, useEffect, useRef, Fragment } from 'react';
import type { ReactNode, RefObject, CSSProperties } from 'react';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,500..900&family=Inter+Tight:ital,wght@0,400;0,500;0,600;1,500&family=JetBrains+Mono:wght@500&display=swap';

const EASE = 'cubic-bezier(0.16,1,0.3,1)';

const MARKER = '#C6F35B';

/** Hand-drawn circle and wavy line behind important words. */
const DRAW = {
  ring: { box: '0 0 200 110', d: 'M182 38C160 8 60 2 22 32-10 60 18 100 88 103c74 3 112-28 104-58C184 18 120 6 66 14', cls: 'left-[-7%] top-[-12%] h-[126%] w-[114%]' },
  wave: { box: '0 0 200 24', d: 'M3 15c14-14 24-14 34 0s22 12 32 0 22-13 33 0 21 12 32 0 22-13 32 0 20 9 31-3', cls: 'left-0 -bottom-[13%] h-[0.22em] w-full' },
};

const CARDS = [
  { org: 'Earth Security', big: 'Responsive, professional, high quality', text: 'Working with Syed and Devflow was {ring|awesome}. They were responsive, professional, and delivered a {mark|high-quality,} {wave|easy-to-maintain} website.', who: 'Simon Cottee', role: 'Director of Operations', bg: '#FFFFFF', ink: '#0A1612' },
  { org: 'Horizon Collective', big: 'Transformed my vision', text: 'They were professional, creative, and {wave|transformed my vision} into a {mark|stunning,} high-performing website.', who: 'Bonny John', role: 'Creative Consultant', bg: '#E2FEC3', ink: '#0A1612' },
  { org: 'Compound', big: 'Above and beyond', text: 'He redesigned our site to match our new direction, delivering {mark|high-quality work} quickly and going {ring|above and beyond}.', who: 'Dan Klin', role: 'CEO and co-founder', bg: '#0A1612', ink: '#FFFFFF' },
  { org: 'Esario', big: 'Clean, modern, usable', text: 'Their designs are {mark|clean, modern,} and {wave|perfectly balance} aesthetics with functionality.', who: 'Simone Cossu', role: 'CEO', bg: '#A8DAFF', ink: '#0A1612' },
  { org: 'Actuways', big: 'Captured my needs perfectly', text: 'Syed’s team created an amazing, modern, and {wave|conversion-oriented} design. They captured my needs {ring|perfectly}.', who: 'Fionn Kientzler', role: 'Founder', bg: '#D9C6FE', ink: '#0A1612' },
];
const TEAMS = ['Earth Security', 'Compound', 'Actuways', 'Esario', 'Horizon Collective', 'Rosora', 'E-Klaz', 'Day One', 'Tableside', 'Rapid Retail'];

export default function Proof() {
  const wrap = useRef<HTMLDivElement>(null);
  const deck = useRef<HTMLDivElement>(null);
  const ink = useRef<SVGSVGElement>(null);
  useFrame(wrap, (el) => {
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = clamp(-r.top / (r.height - vh));
    // Every card rests for a moment, straight and readable, before the next step lifts it away.
    const raw = clamp(p * 1.05) * (CARDS.length - 1);
    const whole = Math.floor(raw);
    const at = whole + 0.5 - Math.cos(Math.PI * clamp((raw - whole - 0.2) / 0.74)) / 2;
    const peek = window.innerWidth < 768 ? 34 : window.innerWidth * 0.0288;
    Array.from(deck.current?.children || []).forEach((c, i) => {
      const d = i - at;
      const s = (c as HTMLElement).style;
      if (d < 0) {
        const o = Math.min(1, -d);
        s.transform = `translateY(${(-o * o * 1.25 * vh).toFixed(1)}px) rotate(${(-o * 14).toFixed(2)}deg)`;
      } else s.transform = `translateY(${(-d * peek).toFixed(1)}px) scale(${(1 - d * 0.035).toFixed(4)})`;
      s.visibility = d <= -1 ? 'hidden' : 'visible';
      // The important words are drawn one after another; on the first card while the section arrives.
      const k = i ? clamp((0.6 - d) / 0.6) : clamp((vh * 0.4 - r.top) / (vh * 0.6));
      c.querySelectorAll<HTMLElement>('[data-focus]').forEach((f, n) => {
        const q = reduced() ? (d < 0.6 ? 1 : 0) : inOut(clamp(k * 1.5 - n * 0.25));
        const path = f.querySelector('path');
        if (path) {
          path.style.strokeDashoffset = `${4 - 4 * q}`;
          path.style.opacity = q > 0.01 ? '1' : '0';
        } else (f.firstElementChild as HTMLElement).style.transform = `scaleX(${q.toFixed(4)})`;
      });
    });
    const draw = inOut(clamp((vh * 0.45 - r.top) / (vh * 0.75)));
    ink.current?.querySelectorAll('path').forEach((x) => (x.style.strokeDashoffset = String(1 - draw)));
  });
  return (
    <Shell id="proof" tone="light" className="bg-[#F6F4EF] text-[#0A1612]">
      <div ref={wrap} className="h-[330vh]">
        <div className="sticky top-0 flex h-screen flex-col items-center overflow-hidden pt-[84px] md:pt-[min(6.5vw,11vh)]">
          <div className="relative">
            <Rise text={'The proof\nbehind ^the ^work.'} className="relative text-center font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] md:text-[min(5.25vw,9.3vh)] " />
            <svg ref={ink} viewBox="0 0 200 110" fill="none" aria-hidden="true" preserveAspectRatio="none" className="pointer-events-none absolute left-[17%] -top-[4%] h-[56%] w-[66%] overflow-visible">
              <path d="M182 38C160 8 60 2 22 32-10 60 18 100 88 103c74 3 112-28 104-58C184 18 120 6 66 14" pathLength={1} stroke="currentColor" strokeWidth="4" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeDasharray="1" strokeDashoffset="1" />
            </svg>
          </div>
          <div ref={deck} className="relative mt-[calc(4*34px+20px)] h-[min(430px,56svh)] w-[min(350px,88vw)] md:mt-[calc(4*2.875vw+2.8vh)] md:h-[max(262px,min(26.25vw,42vh))] md:w-[max(560px,51.25vw)]">
            {CARDS.map((c, i) => (
              <Card key={c.org} c={c} z={CARDS.length - i} />
            ))}
          </div>
        </div>
      </div>
      <p className="px-[20px] pb-[16px] text-center text-[15px] opacity-60 md:pb-[1.5vw] md:text-[max(15px,1.125vw)]">Teams I’ve worked with</p>
      <Band speed={70} copies={2} className="border-y border-[#0A1612]/15 py-[18px] md:py-[1.875vw]">
        {TEAMS.map((t, i) => (
          <span key={t} className="flex items-center whitespace-nowrap font-medium leading-[1.08] tracking-[-0.035em] text-[28px] md:text-[max(26px,3vw)]">
            {t}
            <Sign i={i} className="mx-[20px] md:mx-[2.75vw]" />
          </span>
        ))}
      </Band>
    </Shell>
  );
}

const first = (n: string) => n.split(' ').map((w) => w[0]).join('');

/** Round badge with a quotation mark. */
function Quote({ dark, className = '' }: { dark: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full ${dark ? 'bg-[#E2FEC3] text-[#0A1612]' : 'bg-[#0A1612] text-[#E2FEC3]'} ${className}`}>
      <svg viewBox="0 0 32 24" className="w-[46%]" fill="currentColor">
        <path d="M0 24V13.5C0 6 4.2 1.4 12 0l1.4 3.6C9.3 4.8 7.2 7 7 10.4h6.4V24H0Zm18.2 0V13.5C18.2 6 22.4 1.4 30.2 0l1.4 3.6c-4.1 1.2-6.2 3.4-6.4 6.8h6.4V24H18.2Z" />
      </svg>
    </span>
  );
}

/** One client: quote first, then who said it. The top strip stays visible while the card waits in the stack. */
function Card({ c, z }: { c: (typeof CARDS)[number]; z: number }) {
  const dark = c.ink !== '#0A1612';
  return (
    <figure data-tone={dark ? 'dark' : 'light'} className="absolute inset-0 flex origin-top flex-col rounded-[20px] px-[20px] py-[16px] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.5)] will-change-transform md:rounded-[1.5vw] md:px-[2.25vw] md:py-[1.375vw]" style={{ zIndex: z, background: c.bg, color: c.ink }}>
      <p className="shrink-0 text-[13px] font-medium leading-none md:text-[max(12px,1vw)]">{c.org}</p>
      <div className="mt-[16px] flex flex-col gap-[14px] md:mt-[min(1.625vw,2.6vh)] md:flex-row md:gap-[max(18px,1.75vw)]">
        <Quote dark={dark} className="h-[44px] w-[44px] md:h-[max(48px,min(4.5vw,8vh))] md:w-[max(48px,min(4.5vw,8vh))]" />
        <blockquote className="text-[20px] font-medium italic leading-[1.28] tracking-[-0.02em] md:text-[max(20px,min(2.1875vw,3.9vh))] md:leading-[1.25]">
          <Words text={c.text} bg={c.bg} />
        </blockquote>
      </div>
      <figcaption className={`mt-auto flex items-center gap-[12px] border-t pt-[14px] md:gap-[max(12px,1vw)] md:pt-[min(1.375vw,2.4vh)] ${dark ? 'border-white/15' : 'border-[#0A1612]/15'}`}>
        <span aria-hidden="true" className={`grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full text-[14px] font-semibold md:h-[max(42px,min(3.5vw,6vh))] md:w-[max(42px,min(3.5vw,6vh))] md:text-[max(14px,1.125vw)] ${dark ? 'bg-white/15 text-white' : 'bg-[#0A1612]/10'}`}>{first(c.who)}</span>
        <span className="leading-[1.3]">
          <span className="block text-[15px] font-semibold md:text-[max(15px,1.1875vw)]">{c.who}</span>
          <span className="block text-[13px] opacity-60 md:text-[max(13px,1vw)]">{c.role}, {c.org}</span>
        </span>
        <span className={`ml-auto hidden rounded-full border px-[max(12px,1vw)] py-[max(6px,0.5vw)] text-[max(13px,0.9375vw)] font-medium md:block ${dark ? 'border-white/25' : 'border-[#0A1612]/25'}`}>{c.big}</span>
      </figcaption>
    </figure>
  );
}

/** The quote in quotation marks, with the important words circled, underlined or marked in a colour that stands out on the card. */
function Words({ text, bg }: { text: string; bg: string }) {
  const lime = bg === '#FFFFFF' || bg === '#0A1612';
  const line = lime ? '#C6F35B' : '#0A1612';
  const parts = text.match(/\{[^}]+\}|[^{}]+/g) || [];
  return (
    <>
      “
      {parts.map((part, i) => {
        const m = part.match(/^\{(\w+)\|(.+)\}$/);
        if (!m) return <Fragment key={i}>{part}</Fragment>;
        const draw = DRAW[m[1] as keyof typeof DRAW];
        return (
          <span key={i} data-focus="" className={`relative isolate inline-block whitespace-nowrap ${m[1] === 'ring' ? 'mx-[0.14em]' : ''}`} style={draw ? undefined : { color: '#0A1612' }}>
            {draw ? (
              <svg viewBox={draw.box} preserveAspectRatio="none" fill="none" aria-hidden="true" className={`pointer-events-none absolute -z-10 overflow-visible ${draw.cls}`}>
                <path d={draw.d} pathLength={1} stroke={line} vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeDasharray="4 4" strokeDashoffset="4" className="[stroke-width:2.5px] md:[stroke-width:max(2.5px,0.25vw)]" />
              </svg>
            ) : (
              <span aria-hidden="true" className="absolute -inset-x-[0.12em] bottom-[0.02em] top-[0.08em] -z-10 origin-left" style={{ background: lime || bg === '#E2FEC3' ? '#C6F35B' : '#FFFFFF', transform: 'scaleX(0)' }} />
            )}
            {m[2]}
          </span>
        );
      })}
      ”
    </>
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

/** Small drawn signs between the words of a moving row. */
function Sign({ i, className = '' }: { i: number; className?: string }) {
  const c = `h-[0.52em] w-[0.52em] shrink-0 ${className}`;
  if (i % 3 === 0)
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true" className={c}>
        <circle cx="50" cy="50" r="50" fill="#C6F35B" />
        <path d="m34 26 38 22-17 5-8 17z" fill="#000" />
      </svg>
    );
  if (i % 3 === 1)
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true" className={c}>
        <path d="M50 4v92M4 50h92M17.5 17.5l65 65M82.5 17.5l-65 65" stroke="currentColor" strokeWidth="13" />
      </svg>
    );
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={c}>
      <path d="M0 0h60v40H0zM68 0h32v100H68zM0 48h60v52H0z" fill="currentColor" />
    </svg>
  );
}
