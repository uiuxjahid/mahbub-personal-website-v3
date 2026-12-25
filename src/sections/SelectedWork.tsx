/**
 * Selected work: uneven project grid. Clicking a card plays the curved page transition into the project.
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

/** Bright pictures. The bar at the top of the site turns black over these and white over all others. */
const LIGHT = /((blocks|box|lens|tableside-cover)|(compound|day-one-clinic|rosora|tableside)-mood|(compound|earth-security|rapid-retail|tableside)-type|-page)\.webp$/;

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

const PICK = [0, 1, 2, 3, 4];

export default function SelectedWork() {
  const c = PICK.map((i) => PROJECTS[i]);
  return (
    <Shell id="work" tone="light" className="bg-[#F6F4EF] px-[20px] pb-[80px] pt-[88px] text-[#0A1612] md:px-[3vw] md:pb-[9.375vw] md:pt-[9.375vw]">
      <div className="flex flex-col gap-[20px] md:flex-row md:items-end md:justify-between">
        <div>
          <Chip>Selected work</Chip>
          <Rise text={'Websites that went live\nand ^earn ^their ^keep.'} className="mt-[18px] font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] md:mt-[1.5vw]" />
        </div>
        <Fade className="md:pb-[1.875vw]">
          <p className="max-w-[30ch] text-[17px] leading-[1.5] text-[#0A1612]/70 md:text-[max(17px,1.375vw)]">Websites for founders, clinics, agencies and B2B teams. Every one built in Webflow, fast and easy to edit.</p>
        </Fade>
      </div>
      <div className="mt-[44px] grid gap-[36px] md:mt-[5.625vw] md:grid-cols-[36.562vw_56.438vw] md:gap-x-[1vw] md:gap-y-[4.375vw]">
        <WorkCard p={c[0]} />
        <WorkCard p={c[1]} />
      </div>
      <div className="mt-[36px] grid gap-[36px] md:mt-[4.375vw] md:grid-cols-[56.438vw_36.562vw] md:gap-x-[1vw]">
        <WorkCard p={c[2]} />
        <WorkCard p={c[3]} />
      </div>
      <div className="mt-[36px] grid gap-[40px] md:mt-[4.375vw] md:grid-cols-[36.562vw_56.438vw] md:gap-x-[1vw]">
        <Fade className="order-2 flex flex-col items-start justify-end gap-[20px] md:order-none md:gap-[1.875vw] md:pb-[5.375vw]">
          <p className="font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] ">Three more<br />in the archive</p>
          <Btn label="See all projects" href="#/work" />
        </Fade>
        <WorkCard p={c[4]} />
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

/** Scroll-linked picture: it grows out of its bottom edge under a curved dome while it drifts inside the frame. */
function Dome({ src, alt, className = '', pos = '50% 50%', start = 0.94, early = false, zoom = '', children }: { src: string; alt: string; className?: string; pos?: string; start?: number; early?: boolean; zoom?: string; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const clip = useRef<HTMLDivElement>(null);
  const pic = useRef<HTMLImageElement>(null);
  useFrame(ref, (el) => {
    if (!clip.current || !pic.current) return;
    const top = el.getBoundingClientRect().top;
    const vh = window.innerHeight;
    const W = el.offsetWidth;
    const H = el.offsetHeight;
    // Fully open when the picture is centred. `early`: as soon as its lower edge is on screen.
    const done = early ? vh - H * 0.96 : Math.max(vh * 0.16, (vh - H) / 2);
    const p = reduced() ? 1 : inOut(clamp((start * vh - top) / (start * vh - done)));
    clip.current.style.clipPath = domePath(W, H, p, Math.min(0.55 * vh, 0.72 * W));
    pic.current.style.transform = `translateY(${(clamp((vh - top) / (vh + H)) * 12 - 6).toFixed(2)}%) scale(1.12)`;
  });
  return (
    <div ref={ref} className={`relative ${className}`}>
      <div ref={clip} data-tone={toneOf(src)} className="absolute inset-0 overflow-hidden rounded-[inherit]" style={{ clipPath: 'inset(100% 0 0 0)' }}>
        <div className={`h-full w-full ${zoom}`}>
          <img ref={pic} src={src} alt={alt} loading="lazy" decoding="async" draggable={false} className="h-full w-full object-cover" style={{ objectPosition: pos }} />
        </div>
        {children}
      </div>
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

/** Project card: the picture zooms on hover. The round arrow trails the cursor at a small distance and settles on it when the cursor stops. Touch screens show the arrow in the corner. */
function WorkCard({ p, className = '', ratio = 'aspect-[3/2]' }: { p: WorkItem; className?: string; ratio?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const m = useRef({ x: 0, y: 0, tx: 0, ty: 0, dx: 0, dy: 0, away: 0, at: 0 });
  const [on, setOn] = useState(false);
  useFrame(box, (_, dt) => {
    const s = m.current;
    if (!dot.current) return;
    // While the cursor moves the arrow keeps its distance behind it; 90 ms after the last move the distance closes.
    const moving = performance.now() - s.at < 90;
    s.away += ((moving ? 1 : 0) - s.away) * (1 - Math.exp(-dt * (moving ? 0.014 : 0.007)));
    const gap = dot.current.offsetWidth * 1.15 * s.away;
    const k = reduced() ? 1 : 1 - Math.exp(-dt * 0.0095);
    s.x += (s.tx - s.dx * gap - s.x) * k;
    s.y += (s.ty - s.dy * gap - s.y) * k;
    dot.current.style.transform = `translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px) translate(-50%,-50%)`;
  });
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const s = m.current;
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const d = Math.hypot(x - s.tx, y - s.ty);
    if (!on) {
      Object.assign(s, { x, y, tx: x, ty: y, dx: 0, dy: 0, away: 0 });
      setOn(true);
      return;
    }
    if (d > 0.5) {
      // The direction turns softly, so the arrow swings around the cursor instead of jumping.
      s.dx += ((x - s.tx) / d - s.dx) * 0.22;
      s.dy += ((y - s.ty) / d - s.dy) * 0.22;
      s.at = performance.now();
    }
    s.tx = x;
    s.ty = y;
  };
  return (
    <a href={`#/work/${p.slug}`} className={`group block ${className}`}>
      <div ref={box} className="relative" onPointerMove={move} onPointerLeave={() => setOn(false)}>
        <Dome src={`${IMG}${p.slug}-cover.webp`} alt={`${p.name} website`} start={1.04} early className={`${ratio} w-full rounded-[20px] md:rounded-[1.5vw]`} zoom="transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.13]">
          <span className="absolute right-[10px] top-[10px] flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#E2FEC3] text-[#0A1612] md:right-[0.75vw] md:top-[0.75vw] md:h-[4.5vw] md:w-[4.5vw] [@media(hover:hover)]:hidden">
            <Arrow className="h-[38%] w-[38%] -rotate-45" />
          </span>
        </Dome>
        <span ref={dot} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-10 hidden h-[max(56px,5vw)] w-[max(56px,5vw)] [@media(hover:hover)]:block">
          <span className="flex h-full w-full items-center justify-center rounded-full bg-[#E2FEC3] text-[#0A1612] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ opacity: on ? 1 : 0, transform: on ? 'none' : 'scale(0.3)' }}>
            <Arrow className="h-[38%] w-[38%] -rotate-45" />
          </span>
        </span>
      </div>
      <span className="flex items-baseline justify-between gap-[16px] pt-[14px] md:pt-[1.125vw]">
        <span className="font-medium leading-[1.15] tracking-[-0.03em] text-[22px] md:text-[max(20px,2vw)] ">{p.name}</span>
        <span className="font-medium leading-[1.3] tracking-[-0.02em] text-[17px] md:text-[max(15px,1.375vw)] shrink-0 opacity-60 ">© {p.year}</span>
      </span>
      <span className="block text-[14px] opacity-60 md:text-[max(15px,1vw)]">{p.line}</span>
    </a>
  );
}

type WorkItem = { slug: string; name: string; line: string; cat: string; year: string };
