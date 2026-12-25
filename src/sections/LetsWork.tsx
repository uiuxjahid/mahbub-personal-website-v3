/**
 * Call to action: "LET'S WORK" with a portrait that floats after the cursor.
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useState, useEffect, useRef, Fragment } from 'react';
import type { ReactNode, RefObject, CSSProperties, PointerEvent } from 'react';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,500..900&family=Inter+Tight:ital,wght@0,400;0,500;0,600;1,500&family=JetBrains+Mono:wght@500&display=swap';

/** Folder (or CDN address) the pictures load from. Change this one line to move them. */
const IMG = './images/';

const EASE = 'cubic-bezier(0.16,1,0.3,1)';

const MARKER = '#C6F35B';

export default function LetsWork({ title = 'Got a site that needs to win more enquiries?', text = 'Let’s find the first page to fix. You get a fixed quote within 24 hours of our call.', cta = 'Start a project' }: { title?: string; text?: string; cta?: string }) {
  const area = useRef<HTMLAnchorElement>(null);
  const pic = useRef<HTMLSpanElement>(null);
  const m = useRef({ x: 0, y: 0, tx: 0, ty: 0, r: 0 });
  useFrame(area, (el, dt) => {
    const s = m.current;
    const k = 1 - Math.exp(-dt * 0.0052);
    const r = el.getBoundingClientRect();
    const drift = clamp((window.innerHeight - r.top) / (window.innerHeight + r.height)) - 0.5;
    const dx = (s.tx - s.x) * k;
    s.x += dx;
    s.y += (s.ty - s.y) * k;
    s.r += (clamp(dx * 0.9, -9, 9) - s.r) * 0.12;
    if (pic.current && !reduced()) pic.current.style.transform = `translate(-50%,-50%) translate(${s.x.toFixed(1)}px,${(s.y - drift * 90).toFixed(1)}px) rotate(${s.r.toFixed(2)}deg)`;
  });
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    m.current.tx = (e.clientX - r.left - r.width / 2) * 0.72;
    m.current.ty = (e.clientY - r.top - r.height / 2) * 0.42;
  };
  return (
    <Shell id="lets-work" tone="light" className="overflow-hidden bg-[#F1E9FE] text-[#0A1612]">
      <a ref={area} href="#/contact" onPointerMove={move} onPointerLeave={() => Object.assign(m.current, { tx: 0, ty: 0 })} className="group relative flex h-[92svh] items-center pb-[130px] md:pb-[5.625vw] justify-center md:h-[max(45vw,96vh)]">
        <h2 className="sr-only">Let’s work together</h2>
        <span aria-hidden="true" className="flex w-full flex-col items-center justify-center gap-[32vw] text-[34vw] font-medium leading-[0.92] tracking-[-0.05em] md:w-[94vw] md:flex-row md:justify-between md:gap-0 md:text-[18.12vw]">
          <Rise as="span" by="char" text="Let’s" className="block" />
          <Rise as="span" by="char" delay={180} text="work" className="block" />
        </span>
        <span ref={pic} className="absolute left-1/2 top-[42%] h-[44vw] w-[44vw] will-change-transform md:top-[45%] md:h-[24.375vw] md:w-[24.375vw]" style={{ transform: 'translate(-50%,-50%)' }}>
          <img src={`${IMG}syed-bw.webp`} alt="Syed Mahbub at his laptop" draggable={false} className="h-full w-full rounded-[20px] object-cover md:rounded-[1.5vw]" />
          <span className="absolute bottom-[14px] left-[14px] flex items-center gap-[10px] whitespace-nowrap rounded-full bg-[#E2FEC3] py-[6px] pl-[18px] pr-[6px] text-[15px] font-semibold text-[#0A1612] md:bottom-[1.125vw] md:left-[1.125vw] md:pl-[1.5vw] md:text-[max(15px,1.0625vw)]">
            {cta}
            <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-[#0A1612] text-[#E2FEC3] md:h-[max(34px,2.625vw)] md:w-[max(34px,2.625vw)]">
              <Arrow className="h-[15px] w-[15px] transition-transform duration-500 group-hover:-rotate-45" />
            </span>
          </span>
        </span>
        <span className="absolute inset-x-[20px] bottom-[26px] flex flex-col items-center gap-[8px] text-center md:text-left md:inset-x-[3vw] md:bottom-[2.75vw] md:flex-row md:items-end md:justify-between md:gap-[3.75vw]">
          <span className="font-medium leading-[1.08] tracking-[-0.035em] text-[28px] md:text-[max(26px,3vw)] [text-wrap:balance] md:max-w-[43.75vw]">{title}</span>
          <span className="max-w-[44ch] text-[16px] leading-[1.5] text-[#0A1612]/70 md:text-[max(16px,1.1875vw)]">{text}</span>
        </span>
      </a>
    </Shell>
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

function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M4 12h15M13 5.5 19.5 12 13 18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  );
}
