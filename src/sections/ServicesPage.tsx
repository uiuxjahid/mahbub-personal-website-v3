/**
 * Services page: giant title, six rows with colour and picture, what every project includes.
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

/** Syed's booking page for a 20-minute call. */
const BOOK = 'https://calendar.app.google/1jUvzuLDhT3SssAt7';

const ROWS: Service[] = [
  { to: '/services/webflow-development', name: 'Webflow development', text: 'Custom Webflow builds with CMS, interactions and integrations, structured so your site can grow.', price: 'From £4,500', img: 'cables', fill: '#0A1612', ink: '#FFFFFF' },
  { to: '/services/figma-to-webflow', name: 'Figma to Webflow', text: 'Your Figma design, built pixel-perfect and fully responsive, with clean classes your team can follow.', price: 'From £1,800', img: 'wireframes', fill: '#C6F35B', ink: '#0A1612' },
  { to: '/services/wordpress-to-webflow-migration', name: 'WordPress to Webflow migration', text: 'Move pages, blog posts and SEO safely to Webflow, with 301 redirects so rankings stay intact.', price: 'From £2,500', img: 'box', fill: '#A8DAFF', ink: '#0A1612' },
  { to: '/services/webflow-seo-aeo', name: 'Webflow SEO & AEO', text: 'Technical SEO, schema and answer-ready content so you show up on Google and in AI search.', price: 'Audit from £750', img: 'lens', fill: '#D9C6FE', ink: '#0A1612' },
  { to: '/services/webflow-design', name: 'UI/UX & web design', text: 'Conversion-focused website design in Figma, from wireframes to final UI.', price: 'With build, from £4,500', img: 'blocks', fill: '#0A1612', ink: '#FFFFFF' },
  { to: '/agencies', name: 'White-label for agencies', text: 'Your overflow Webflow developer, working under your brand and NDA.', price: 'From £2,400 a month', img: 'chair', fill: '#C6F35B', ink: '#0A1612' },
];
const INCLUDED = ['Responsive on every device', 'Clean, scalable class naming', 'CMS your team can edit', 'On-page SEO & schema', 'Speed optimisation', '301 redirects', 'Analytics & form tracking', 'Recorded Loom handover', '30 days of free fixes'];

export default function ServicesPage() {
  return (
    <Shell id="all-services" tone="light" className="bg-[#F6F4EF] text-[#0A1612]">
      <div data-tone="light" className="bg-[#E2FEC3] px-[20px] pb-[40px] pt-[110px] md:px-[3vw] md:pb-[3.75vw] md:pt-[9.375vw]">
        <Rise as="h1" gap={70} text={'One expert for your\nwhole Webflow project.'} className="font-medium leading-[1.02] tracking-[-0.045em] text-[12.6vw] md:text-[8.25vw]" />
        <div className="mt-[20px] flex flex-col gap-[24px] md:mt-[1.875vw] md:flex-row md:items-end md:justify-between">
          <Fade delay={260}>
            <p className="max-w-[44ch] text-[17px] leading-[1.5] opacity-80 md:text-[max(17px,1.312vw)]">Design, development, migration and SEO from one certified Webflow Partner. No handoffs, no account managers, no surprises.</p>
          </Fade>
          <Fade delay={340}>
            <Btn label="Book a 20-min project call" href={BOOK} tone="ink" />
          </Fade>
        </div>
      </div>
      <div className="py-[60px] md:py-[7.5vw]">
        <Rows items={ROWS} />
      </div>
      <div data-tone="dark" className="bg-[#0A1612] px-[20px] py-[96px] text-white md:grid md:grid-cols-[43.75vw_1fr] md:px-[3vw] md:py-[12.5vw]">
        <div>
          <div className="md:sticky md:top-[calc(50vh-11.875vw)]">
            <Chip>Included in every project</Chip>
            <Rise text={'The details\nagencies charge\nextra for.'} className="mt-[12px] font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] md:mt-[1.125vw] " />
          </div>
        </div>
        <FocusList items={INCLUDED} className="mt-[40px] md:mt-0 md:py-[18vh]" />
      </div>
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

type Service = { to: string; name: string; text: string; price: string; img: string; fill: string; ink: string };

/** Which child of the list is active: the one under the mouse, or on touch screens the one in the middle of the screen. */
function useHot() {
  const [hot, setHot] = useState(-1);
  const list = useRef<HTMLElement>(null);
  useFrame(list, (el) => {
    if (!window.matchMedia('(hover: none)').matches) return;
    const mid = window.innerHeight * 0.5;
    const i = Array.from(el.children).findIndex((c) => {
      const r = c.getBoundingClientRect();
      return r.top <= mid && r.bottom > mid;
    });
    if (i !== hot) setHot(i);
  });
  return [hot, setHot, list] as const;
}

/** A row that turns like a box: the front tips back and a coloured top side with the moving name comes up. `--d` = depth of the box. */
function Flip({ on, name, fill, ink, front, children, className = '' }: { on: boolean; name: string; fill: string; ink: string; front: string; children: ReactNode; className?: string }) {
  return (
    <span className="pointer-events-none block [perspective:900px] md:[perspective:87.5vw]">
      <span
        className={`relative block [transform-style:preserve-3d] ${className}`}
        style={{ transform: on ? 'translateY(calc(var(--d) * 0.38)) scale(0.955) rotateX(-50deg)' : 'none', transition: reduced() ? 'none' : on ? 'transform 520ms cubic-bezier(0.3,1.5,0.5,1)' : 'transform 480ms cubic-bezier(0.3,0.9,0.4,1)' }}
      >
        <span className="absolute inset-0 transition-opacity duration-200" style={{ background: front, opacity: on ? 1 : 0 }} />
        <span className="relative block">{children}</span>
        <span aria-hidden="true" className="absolute bottom-full left-0 flex h-[var(--d)] w-full origin-bottom items-center overflow-hidden [backface-visibility:hidden] [transform:rotateX(90deg)]" style={{ background: fill, color: ink }}>
          <Band speed={90} copies={2} className="w-full">
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i} className="flex items-center whitespace-nowrap font-medium leading-[1.08] tracking-[-0.035em] text-[28px] md:text-[max(26px,3vw)]">
                {name}
                <Arrow className="mx-[18px] h-[0.62em] w-[0.62em] -rotate-45 md:mx-[2.5vw]" />
              </span>
            ))}
          </Band>
        </span>
      </span>
    </span>
  );
}

/** Full-width service rows; the one you point at turns like a box (see Flip) and shows its picture at the right end. */
function Rows({ items, line = 'border-[#0A1612]/15' }: { items: Service[]; line?: string }) {
  const [hot, setHot, list] = useHot();
  return (
    <div ref={list as RefObject<HTMLDivElement>} className="overflow-x-clip md:px-[1.5vw] [--d:92px] md:[--d:7vw]" onPointerLeave={() => setHot(-1)}>
      {items.map((r, i) => {
        const on = hot === i;
        return (
          <a
            key={r.to}
            href={`#${r.to}`}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setHot(i)}
            onFocus={() => setHot(i)}
            onBlur={() => setHot(-1)}
            className={`relative block border-t text-[#0A1612] transition-opacity duration-300 last:border-b ${line} ${on ? 'z-10' : ''}`}
            style={{ opacity: hot < 0 || on ? 1 : 0.4 }}
          >
            <Flip on={on} name={r.name} fill={r.fill} ink={r.ink} front="#FFFFFF">
              <span className="relative grid grid-cols-[34px_1fr] gap-x-[12px] px-[20px] py-[26px] md:min-h-[11.5vw] md:grid-cols-[30vw_40vw_1fr] md:items-center md:gap-0 md:py-[1.375vw] md:pl-[1.5vw] md:pr-[14.375vw]">
                <span className="font-['Archivo',sans-serif] font-[800] tracking-[-0.03em] [font-stretch:112%] pt-[6px] text-[16px] md:pt-0 md:text-[max(17px,1.375vw)]">0{i + 1}</span>
                <span>
                  <span className="block font-medium leading-[1.08] tracking-[-0.035em] text-[28px] md:text-[max(26px,3vw)]">{r.name}</span>
                  <span className="mt-[8px] block text-[15px] leading-[1.5] opacity-70 md:mt-[0.625vw] md:text-[max(15px,1.062vw)]">{r.text}</span>
                </span>
                <span className="col-start-2 mt-[12px] block text-[15px] font-medium md:col-start-auto md:mt-0 md:text-right md:text-[max(15px,1.125vw)]">{r.price}</span>
              </span>
              <span className="absolute inset-y-0 right-0 hidden w-[12.5vw] overflow-hidden transition-opacity duration-300 md:block" style={{ opacity: on ? 1 : 0 }}>
                <img src={`${IMG}${r.img}.webp`} alt="" className="h-full w-full object-cover" />
              </span>
            </Flip>
          </a>
        );
      })}
    </div>
  );
}

/** Big lines: the one crossing the middle of the screen is fully lit, the rest stay grey. */
function FocusList({ items, className = '' }: { items: string[]; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);
  useFrame(ref, (el) => {
    const mid = window.innerHeight * 0.52;
    for (const li of Array.from(el.children) as HTMLElement[]) {
      const r = li.getBoundingClientRect();
      const near = reduced() ? 1 : clamp(1.25 - Math.abs(r.top + r.height / 2 - mid) / (r.height * 1.15));
      li.style.opacity = (0.22 + near * 0.78).toFixed(3);
      li.style.transform = `translateX(${(near * 1.6).toFixed(3)}vw)`;
    }
  });
  return (
    <ul ref={ref} className={`pr-[1.7vw] ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-[14px] py-[7px] font-medium leading-[1.08] tracking-[-0.035em] text-[28px] md:text-[max(26px,3vw)] md:gap-[1.5vw] md:py-[0.875vw] ">
          <Tick className="h-[0.5em] w-[0.5em] text-[#E2FEC3]" />
          {t}
        </li>
      ))}
    </ul>
  );
}

function Tick({ className = 'h-[14px] w-[14px] md:h-[1.125vw] md:w-[1.125vw]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="m2.5 9.5 4.2 4.2L15.5 4.5" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}
