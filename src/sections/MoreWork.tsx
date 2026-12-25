/**
 * More work: two empty halves. Pointing at one brings up its picture, which leans and drifts after the cursor.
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

const PROJECTS: WorkItem[] = [
  { slug: 'rosora', name: 'Rosora', line: 'Neurodiversity assessment & coaching platform', cat: 'Healthcare', year: '26' },
  { slug: 'tableside', name: 'Tableside', line: 'Creative agency website', cat: 'Agencies', year: '26' },
  { slug: 'e-klaz', name: 'E-Klaz', line: 'Global education consultancy', cat: 'Education', year: '26' },
  { slug: 'actuways', name: 'Actuways', line: 'AI-powered matchmaking platform', cat: 'SaaS & tech', year: '25' },
  { slug: 'day-one-clinic', name: 'Day One Clinic', line: 'Private clinic website', cat: 'Healthcare', year: '25' },
  { slug: 'earth-security', name: 'Earth Security', line: 'Sustainability intelligence for global investors', cat: 'SaaS & tech', year: '25' },
  { slug: 'compound', name: 'Compound', line: 'Pension app website redesign', cat: 'SaaS & tech', year: '25' },
  { slug: 'rapid-retail', name: 'Rapid Retail', line: 'Retail website refinement', cat: 'Migration', year: '25' },
];

export default function MoreWork({ slug = 'rosora' }: { slug?: string }) {
  const i = Math.max(0, PROJECTS.findIndex((p) => p.slug === slug));
  const pair = [PROJECTS[(i + PROJECTS.length - 1) % PROJECTS.length], PROJECTS[(i + 1) % PROJECTS.length]];
  const pill = useRef<HTMLSpanElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const at = useRef({ tx: 0, ty: 0, x: 0, y: 0 });
  const [over, setOver] = useState(false);
  useFrame(area, (_, dt) => {
    const s = at.current;
    const k = 1 - Math.exp(-dt * 0.016);
    s.x += (s.tx - s.x) * k;
    s.y += (s.ty - s.y) * k;
    if (pill.current) pill.current.style.transform = `translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px) translate(14px,14px)`;
  });
  const track = (e: PointerEvent) => {
    if (!area.current || e.pointerType !== 'mouse') return;
    const r = area.current.getBoundingClientRect();
    const s = at.current;
    s.tx = e.clientX - r.left;
    s.ty = e.clientY - r.top;
    if (!over) {
      s.x = s.tx;
      s.y = s.ty;
      setOver(true);
    }
  };
  return (
    <Shell id="more-work" tone="light" className="overflow-hidden bg-white text-[#0A1612]">
      <div ref={area} onPointerMove={track} onPointerLeave={() => setOver(false)} className="relative py-[84px] md:h-[max(40vw,100vh)] md:cursor-none md:py-0">
        <div className="pointer-events-none px-[20px] text-center md:absolute md:inset-0 md:flex md:items-center md:justify-center md:px-0">
          <Rise text="More work" by="char" className="font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] " />
        </div>
        <div className="mt-[34px] grid gap-[40px] px-[20px] md:absolute md:inset-0 md:mt-0 md:grid-cols-2 md:gap-0 md:px-0">
          {pair.map((p, k) => (
            <Half key={p.slug} p={p} side={k} />
          ))}
        </div>
        <span ref={pill} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block">
          <span className="flex items-center gap-[0.5vw] whitespace-nowrap rounded-full bg-[#E2FEC3] px-[1.25vw] py-[0.75vw] font-medium tracking-[-0.03em] text-[max(15px,1.062vw)] leading-none transition-[opacity,scale] duration-300" style={{ opacity: over ? 1 : 0, scale: over ? '1' : '0.6' }}>
            Open <span className="text-[1.2em] leading-[0.7]">+</span>
          </span>
        </span>
      </div>
    </Shell>
  );
}

function Half({ p, side }: { p: WorkItem; side: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const card = useRef<HTMLSpanElement>(null);
  const s = useRef({ tx: 0, ty: 0, x: 0, y: 0, rx: 0, ry: 0 });
  const [on, setOn] = useState(false);
  // The picture follows at a fifth of the cursor distance and tilts with its own speed.
  useFrame(ref, (_, dt) => {
    if (!card.current || window.innerWidth < 768) return;
    const m = s.current;
    const k = 1 - Math.exp(-dt * 0.0037);
    const dx = (m.tx - m.x) * k;
    const dy = (m.ty - m.y) * k;
    m.x += dx;
    m.y += dy;
    m.ry += (clamp(dx * 5.5, -26, 26) - m.ry) * k;
    m.rx += (clamp(-dy * 8, -26, 26) - m.rx) * k;
    card.current.style.transform = reduced() ? 'translate(-50%,-50%)' : `translate(-50%,-50%) translate(${m.x.toFixed(1)}px,${m.y.toFixed(1)}px) perspective(900px) rotateX(${m.rx.toFixed(2)}deg) rotateY(${m.ry.toFixed(2)}deg)`;
  });
  const move = (e: PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    s.current.tx = (e.clientX - r.left - r.width / 2) * 0.32;
    s.current.ty = (e.clientY - r.top - r.height / 2) * 0.32;
  };
  return (
    <a
      ref={ref}
      href={`#/work/${p.slug}`}
      onPointerMove={move}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(true)}
      onPointerLeave={() => setOn(false)}
      onFocus={() => setOn(true)}
      onBlur={() => setOn(false)}
      className="group relative block md:h-full md:cursor-none"
    >
      <span ref={card} className={`relative block aspect-square w-full overflow-hidden rounded-[20px] transition-opacity duration-300 md:absolute md:left-1/2 md:top-1/2 md:w-[26.875vw] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-[1.5vw] ${on ? 'md:opacity-100' : 'md:opacity-0'}`}>
        <img src={`${IMG}${p.slug}-cover.webp`} alt={`${p.name} website`} className="h-full w-full object-cover" />
        <span className="absolute left-[12px] top-[12px] flex flex-col items-start gap-[4px] text-[13px] font-medium text-white md:left-[0.875vw] md:top-[0.875vw] md:text-[max(13px,0.9375vw)]">
          <span className="rounded-[4px] bg-[#0A1612] px-[9px] py-[4px]">{p.name}</span>
          <span className="rounded-[4px] bg-[#0A1612]/80 px-[9px] py-[4px] text-white/80">{p.line}</span>
        </span>
      </span>
      <span className={`mt-[14px] flex items-center gap-[10px] font-medium leading-[1.15] tracking-[-0.03em] text-[22px] md:text-[max(20px,2vw)] md:absolute md:bottom-[2.125vw] md:mt-0 ${side ? 'md:right-[3vw]' : 'md:left-[3vw]'}`}>
        <Arrow className={`h-[0.8em] w-[0.8em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${side ? 'order-2 group-hover:translate-x-[6px]' : 'rotate-180 group-hover:-translate-x-[6px]'}`} />
        {p.name}
      </span>
    </a>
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

type WorkItem = { slug: string; name: string; line: string; cat: string; year: string };
