/**
 * Journal: giant title, filters, featured article, list whose pictures follow the cursor, checklist.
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

const POSTS: { to: string; cat: string; time: string; title: string; img: string; pos?: string }[] = [
  { to: 'webflow-website-cost-uk', cat: 'Pricing', time: '8 min', title: 'How much does a Webflow website cost in the UK? (2026)', img: 'blocks' },
  { to: 'figma-to-webflow-process', cat: 'Process', time: '6 min', title: 'Figma to Webflow: my step-by-step process', img: 'wireframes' },
  { to: 'wordpress-to-webflow-rankings', cat: 'Migration', time: '9 min', title: 'WordPress to Webflow: migrate without losing rankings', img: 'box' },
  { to: 'aeo-ai-search', cat: 'SEO & AEO', time: '7 min', title: 'AEO: how to get recommended by ChatGPT and AI search', img: 'lens' },
  { to: 'freelancer-or-agency-london', cat: 'Hiring', time: '5 min', title: 'Freelancer or agency? Hiring a Webflow developer in London', img: 'chair', pos: '40% 70%' },
  { to: 'slow-website-clients', cat: 'Performance', time: '4 min', title: 'Why a slow website is losing you clients', img: 'cables' },
];
const CATS = ['All', 'Pricing', 'Process', 'Migration', 'SEO & AEO', 'Hiring', 'Performance'];
const CHECKLIST = `mailto:hello@syeduix.co.uk?subject=${encodeURIComponent('Webflow launch checklist')}&body=${encodeURIComponent('Hi Syed, please send me the 42-point Webflow launch checklist.')}`;

export default function BlogIndex() {
  const [cat, setCat] = useState('All');
  const [hot, setHot] = useState(-1);
  const list = useRef<HTMLDivElement>(null);
  const pic = useRef<HTMLDivElement>(null);
  const s = useRef({ tx: 0, ty: 0, x: 0, y: 0, r: 0 });
  const shown = POSTS.slice(1).filter((p) => cat === 'All' || p.cat === cat);
  const lead = POSTS[0];

  // The picture trails the cursor and leans into the direction it moves.
  useFrame(list, (_, dt) => {
    const m = s.current;
    const k = 1 - Math.exp(-dt * 0.008);
    const dx = (m.tx - m.x) * k;
    m.x += dx;
    m.y += (m.ty - m.y) * k;
    m.r += (clamp(dx * 0.6, -14, 14) - m.r) * 0.12;
    if (pic.current) pic.current.style.transform = `translate(${m.x.toFixed(1)}px,${m.y.toFixed(1)}px) translate(-50%,-50%) rotate(${reduced() ? 0 : m.r.toFixed(2)}deg)`;
  });
  const move = (e: PointerEvent) => {
    if (!list.current) return;
    const r = list.current.getBoundingClientRect();
    const m = s.current;
    m.tx = e.clientX - r.left;
    m.ty = e.clientY - r.top;
    if (hot < 0) {
      m.x = m.tx;
      m.y = m.ty;
    }
  };

  return (
    <Shell id="journal" tone="light" className="bg-[#F6F4EF] text-[#0A1612]">
      <div className="px-[20px] pt-[110px] md:px-[3vw] md:pt-[9.375vw]">
        <div className="flex flex-col gap-[18px] md:flex-row md:items-end md:justify-between">
          <Rise as="h1" gap={60} text={'Notes on Webflow, SEO\nand ^better ^websites.'} className="font-medium leading-[1.02] tracking-[-0.045em] text-[12.6vw] md:text-[8.25vw]" />
        </div>
        <a href={`#/blog/${lead.to}`} className="group mt-[30px] grid gap-[22px] md:mt-[3.125vw] md:grid-cols-[58.25vw_1fr] md:gap-[2.5vw]">
          <Dome src={`${IMG}${lead.img}.webp`} alt="" start={1.04} early className="aspect-[932/620] w-full rounded-[20px] md:rounded-[1.5vw]" pos="50% 55%" zoom="transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.1]" />
          <div className="flex flex-col justify-between gap-[22px] md:py-[0.375vw]">
            <p className="flex justify-between text-[14px] font-medium md:text-[max(15px,1.125vw)]">
              <span>Featured</span>
              <span className="opacity-60">
                {lead.cat}, {lead.time} read
              </span>
            </p>
            <div>
              <h2 className="font-medium leading-[1.08] tracking-[-0.035em] text-[28px] md:text-[max(26px,3vw)] ">{lead.title}</h2>
              <p className="mt-[14px] max-w-[44ch] text-[16px] leading-[1.55] opacity-70 md:mt-[1.5vw] md:text-[max(15px,1.25vw)]">Real price ranges for Webflow websites in the UK, what drives the cost, and how to avoid paying for things you don’t need.</p>
              <span className="mt-[18px] inline-flex items-center gap-[10px] font-medium leading-[1.3] tracking-[-0.02em] text-[17px] md:text-[max(15px,1.375vw)] md:mt-[1.875vw] md:gap-[0.75vw] ">
                Read article
                <Arrow className="h-[1em] w-[1em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[6px] group-hover:-rotate-45" />
              </span>
            </div>
          </div>
        </a>
      </div>

      <div className="px-[20px] pb-[90px] pt-[70px] md:px-[3vw] md:pb-[10.625vw] md:pt-[8.125vw]">
        <Tabs items={CATS} value={cat} onPick={setCat} label="Filter articles" className="-mx-[20px] px-[20px] md:mx-0 md:px-0" />
        <div ref={list} onPointerMove={move} onPointerLeave={() => setHot(-1)} className="relative mt-[20px] border-b border-[#0A1612]/15 md:mt-[2.125vw]">
          {(cat === 'Pricing' ? [lead] : shown).map((p, i) => (
            <a key={p.to} href={`#/blog/${p.to}`} onPointerEnter={() => setHot(POSTS.indexOf(p))} className="group block border-t border-[#0A1612]/15">
              <Fade delay={i * 50} y={30} className="grid gap-[8px] py-[24px] md:grid-cols-[13.75vw_1fr_11.25vw] md:items-center md:gap-0 md:py-[2.75vw]">
                <span className="text-[14px] font-medium opacity-60 md:text-[max(15px,1.125vw)]">{p.cat}</span>
                <span className="font-medium leading-[1.08] tracking-[-0.035em] text-[28px] md:text-[max(26px,3vw)] [text-wrap:balance] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:translate-x-[1.5vw]">{p.title}</span>
                <span className="flex items-center gap-[10px] text-[14px] font-medium md:justify-end md:gap-[1.125vw] md:text-[max(15px,1.125vw)]">
                  <span className="opacity-60">{p.time} read</span>
                  <Arrow className="h-[18px] w-[18px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-45 md:h-[1.75vw] md:w-[1.75vw]" />
                </span>
              </Fade>
            </a>
          ))}
          <div ref={pic} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-10 hidden h-[20vw] w-[16.25vw] md:block">
            <div className="relative h-full w-full overflow-hidden rounded-[1.5vw] transition-[clip-path] duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ clipPath: hot >= 0 ? 'inset(0 0 0 0 round 10px)' : 'inset(100% 0 0 0 round 10px)' }}>
              {POSTS.map((p, i) => (
                <img key={p.to} src={`${IMG}${p.img}.webp`} alt="" className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-500" style={{ objectPosition: p.pos, opacity: hot === i ? 1 : 0, transform: hot === i ? 'scale(1)' : 'scale(1.2)' }} />
              ))}
            </div>
          </div>
        </div>

        <Fade className="mt-[60px] md:mt-[7.5vw]">
          <div className="flex flex-col gap-[24px] rounded-[20px] bg-[#E2FEC3] p-[26px] md:flex-row md:items-end md:justify-between md:rounded-[1.5vw] md:p-[3vw]">
            <div>
              <p className="text-[14px] font-medium opacity-60 md:text-[max(15px,1.125vw)]">Free</p>
              <h2 className="mt-[8px] font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] md:mt-[0.875vw] ">Webflow launch checklist</h2>
              <p className="mt-[10px] max-w-[52ch] text-[16px] leading-[1.5] opacity-75 md:mt-[1.125vw] md:text-[max(15px,1.25vw)]">The 42-point checklist I use before every launch: SEO, speed, forms and handover.</p>
            </div>
            <Btn label="Email me for a copy" href={CHECKLIST} tone="ink" className="self-start md:self-auto" />
          </div>
        </Fade>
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

/** Filter tabs with one pill that slides to the active label. */
function Tabs({ items, value, onPick, label, className = '' }: { items: string[]; value: string; onPick: (v: string) => void; label: string; className?: string }) {
  const row = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ x: 0, w: 0 });
  useEffect(() => {
    const place = () => {
      const b = row.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (b) setBox({ x: b.offsetLeft, w: b.offsetWidth });
    };
    place();
    const ro = new ResizeObserver(place);
    if (row.current) ro.observe(row.current);
    document.fonts?.ready.then(place);
    return () => ro.disconnect();
  }, [value]);
  return (
    <div className={`overflow-x-auto [scrollbar-width:none] ${className}`}>
      <div ref={row} role="group" aria-label={label} className="relative flex w-max gap-[2px] md:gap-[0.25vw]">
        <span aria-hidden="true" data-tone="light" className="absolute inset-y-0 left-0 rounded-full bg-[#C6F35B] transition-[transform,width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ width: box.w, transform: `translateX(${box.x}px)` }} />
        {items.map((t) => (
          <button key={t} type="button" aria-pressed={t === value} onClick={() => onPick(t)} className={`relative h-[44px] whitespace-nowrap rounded-full px-[18px] font-medium leading-[1.3] tracking-[-0.02em] text-[17px] md:text-[max(15px,1.375vw)] transition-[color,opacity] duration-300 md:h-[max(44px,3.375vw)] md:px-[1.625vw] ${t === value ? 'text-[#0A1612]' : 'opacity-55 hover:opacity-100'}`}>
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
