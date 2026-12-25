/**
 * Inside every build: the chart on the left stays pinned and morphs while the steps scroll past on the right.
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useState, useEffect, useRef, Fragment } from 'react';
import type { ReactNode, RefObject, CSSProperties } from 'react';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,500..900&family=Inter+Tight:ital,wght@0,400;0,500;0,600;1,500&family=JetBrains+Mono:wght@500&display=swap';

const EASE = 'cubic-bezier(0.16,1,0.3,1)';

const MARKER = '#C6F35B';

const STEPS = [
  { name: 'Layout', title: 'Fits every\nscreen', text: 'Every page is built for desktop, tablet and phone, with clean class names your team can follow. Images are compressed and lazy-loaded.' },
  { name: 'CMS', title: 'Your team\ncan edit it', text: 'Blog posts, case studies and other repeating content live in the Webflow CMS, so you can add a post, edit a page and publish without a developer.' },
  { name: 'SEO', title: 'Ready for Google\nand AI search', text: 'Page titles, meta descriptions, headings and schema are set on each page before launch, so you show up on Google and in AI search.' },
  { name: 'Handover', title: 'Yours from\nday one', text: 'Testing, 301 redirects, analytics and form tracking are done, then you get a recorded walkthrough. A care plan is there if you want one, from £350 a month.' },
];
/** Position of the four blocks (left, top, width, height in %) for each step. */
const SHAPE = [
  [[0, 0, 22, 100], [26, 11, 22, 89], [52, 46.7, 22, 53.3], [78, 72.9, 22, 27.1]],
  [[0, 0, 100, 22], [0, 26, 100, 22], [0, 52, 100, 22], [0, 78, 100, 22]],
  [[0, 0, 48.5, 48], [51.5, 0, 48.5, 48], [0, 52, 48.5, 48], [51.5, 52, 48.5, 48]],
  [[0, 0, 100, 46], [0, 50, 100, 14], [0, 68, 100, 14], [0, 86, 100, 14]],
];
const TEXT = [
  [['1440 px', 'Desktop'], ['1280 px', 'Laptop'], ['768 px', 'Tablet'], ['390 px', 'Mobile']],
  [['Title and slug', 'Field'], ['Image and summary', 'Field'], ['Add a post', 'Editable by you'], ['Publish', 'Editable by you']],
  [['Page titles', 'Set up'], ['Meta text', 'Set up'], ['Schema', 'Set up'], ['Sitemap', 'Set up']],
  [['Live', 'Your site, your control'], ['Testing and 301 redirects', '✓'], ['Analytics and form tracking', '✓'], ['Recorded walkthrough', '✓']],
];

const MOVE = '480ms cubic-bezier(0.65,0,0.35,1)';

export default function InsideBuild() {
  const right = useRef<HTMLDivElement>(null);
  const [{ step, from }, setStep] = useState({ step: 0, from: 0 });
  // Boxes change in two moves, first up and down, then sideways (or the other way round), so they never cross.
  const upFirst = (Math.min(step, from) % 2 === 0) === step > from;
  const [tx, ty] = upFirst ? [380, 0] : [0, 380];
  useFrame(right, (el) => {
    const mid = window.innerHeight * (window.innerWidth < 768 ? 0.72 : 0.55);
    let best = 0;
    Array.from(el.children).forEach((c, i) => {
      if (c.getBoundingClientRect().top < mid) best = i;
    });
    if (best !== step) setStep({ step: best, from: step });
  });
  return (
    <Shell id="inside" tone="light" className="bg-[#F1E9FE] text-[#0A1612]">
      <div className="px-[20px] pb-[44px] pt-[88px] md:grid md:grid-cols-[30vw_1fr] md:px-[3vw] md:pb-[5.625vw] md:pt-[8.75vw]">
        <p className="font-['Archivo',sans-serif] font-[800] tracking-[-0.03em] [font-stretch:112%] text-[20px] leading-none opacity-30 md:text-[2.5vw]">05</p>
        <div className="mt-[16px] md:mt-0">
          <Chip>Inside every build</Chip>
          <Rise text={'Every site is\n^built ^to ^last.'} className="mt-[18px] font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] md:mt-[1.5vw] " />
        </div>
      </div>
      <div className="md:grid md:grid-cols-[47.5vw_1fr]">
        <div className="sticky top-0 z-10 h-[50svh] md:h-screen">
          <div data-tone="dark" className="flex h-full flex-col justify-end overflow-x-clip bg-[#0A1612] px-[20px] pb-[26px] pt-[76px] text-white md:px-[4vw] md:pb-[9vh] md:pt-[9.375vw]">
            <div className="relative min-h-0 flex-1 border-b border-white/25 md:max-h-[max(37.5vw,56vh)]">
              {[0, 1, 2, 3].map((b) => {
                const [l, t, w, h] = SHAPE[step][b];
                const solid = step === 3 && b === 0;
                return (
                  <div key={b} data-tone={solid ? 'light' : undefined} className="absolute" style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%`, transition: `left ${MOVE} ${tx}ms, width ${MOVE} ${tx}ms, top ${MOVE} ${ty}ms, height ${MOVE} ${ty}ms` }}>
                    <div className="absolute inset-0 bg-gradient-to-b from-[#E2FEC3]/80 to-[#E2FEC3]/0 transition-opacity duration-700" style={{ opacity: step === 0 ? 1 : 0 }} />
                    <div className="absolute inset-0 transition-colors duration-700" style={{ background: solid ? '#E2FEC3' : step === 0 ? 'rgba(255,255,255,0)' : 'rgba(255,255,255,0.07)' }} />
                    <div className="absolute inset-x-0 top-0 h-[2px] bg-[#E2FEC3]" />
                    {TEXT.map((row, s) => (
                      <Label key={s} step={s} on={s === step} big={row[b][0]} small={row[b][1]} solid={s === 3 && b === 0} />
                    ))}
                  </div>
                );
              })}
            </div>
            <ol className="mt-[18px] flex gap-[18px] text-[13px] font-medium md:mt-[1.875vw] md:gap-[2.125vw] md:text-[max(15px,1vw)]">
              {STEPS.map((s, i) => (
                <li key={s.name} className="transition-opacity duration-500" style={{ opacity: i === step ? 1 : 0.35 }}>
                  {s.name}
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div ref={right} className="px-[20px] md:px-[5.625vw]">
          {STEPS.map((s) => (
            <div key={s.name} className="flex min-h-[56svh] flex-col justify-center py-[36px] md:h-screen md:min-h-0 md:py-0">
              <Rise as="h3" text={s.title} className="font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] " />
              <Fade>
                <p className="mt-[16px] max-w-[46ch] text-[17px] leading-[1.55] md:mt-[1.75vw] md:text-[max(17px,1.375vw)]">{s.text}</p>
              </Fade>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

function Label({ step, on, big, small, solid }: { step: number; on: boolean; big: string; small: string; solid: boolean }) {
  const fade = { opacity: on ? 1 : 0, transition: on ? 'opacity 420ms 640ms' : 'opacity 140ms' };
  if (step === 0)
    return (
      <div className="absolute inset-x-0 bottom-full flex flex-col items-center whitespace-nowrap pb-[6px] text-center" style={fade}>
        <span className="font-medium leading-[1.3] tracking-[-0.02em] text-[17px] md:text-[max(15px,1.375vw)] text-[#E2FEC3] ">{big}</span>
        <span className="text-[11px] opacity-60 md:text-[max(13px,0.9375vw)]">{small}</span>
      </div>
    );
  if (solid)
    return (
      <div className="absolute inset-0 flex items-end justify-between p-[14px] text-[#0A1612] md:p-[1.75vw]" style={fade}>
        <span className="font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] ">{big}</span>
        <span className="text-[13px] font-medium md:text-[max(15px,1.062vw)]">{small}</span>
      </div>
    );
  return (
    <div className={`absolute inset-0 flex justify-between gap-[10px] px-[14px] md:px-[1.625vw] ${step === 2 ? 'flex-col py-[12px] md:py-[1.5vw]' : 'items-center'}`} style={fade}>
      <span className={`font-medium tracking-[-0.03em] leading-[1.05] ${step === 2 ? 'text-[24px] md:text-[2.875vw]' : 'text-[17px] md:text-[1.875vw]'}`}>{big}</span>
      <span className="text-[12px] font-medium text-[#E2FEC3] md:text-[max(15px,1vw)]">{small}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section-local helpers — kept in this file so it is 100% self-contained */
/* ------------------------------------------------------------------ */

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
