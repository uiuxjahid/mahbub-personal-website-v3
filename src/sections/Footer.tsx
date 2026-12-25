/**
 * Footer: big line, link columns, and a full-width name whose letters stretch under the cursor.
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useState, useEffect, useRef, Fragment } from 'react';
import type { ReactNode, RefObject, CSSProperties, PointerEvent } from 'react';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,500..900&family=Inter+Tight:ital,wght@0,400;0,500;0,600;1,500&family=JetBrains+Mono:wght@500&display=swap';

const EASE = 'cubic-bezier(0.16,1,0.3,1)';

const MARKER = '#C6F35B';

const COLS: { head: string; links: [string, string][] }[] = [
  { head: 'Navigate', links: [['Work', '#/work'], ['Services', '#/services'], ['For agencies', '#/agencies'], ['Pricing', '#/pricing'], ['About', '#/about'], ['Blog', '#/blog'], ['Contact', '#/contact']] },
  { head: 'Social', links: [['LinkedIn', 'https://www.linkedin.com/in/syed-mahbub-814689a6'], ['Webflow', 'https://webflow.com/@syed-mahbub'], ['Instagram', 'https://www.instagram.com/syeduix/'], ['Dribbble', 'https://dribbble.com/syedmahbub'], ['Devflow LTD', 'https://devflow.co.uk']] },
  { head: 'Say hello', links: [['hello@syeduix.co.uk', 'mailto:hello@syeduix.co.uk'], ['WhatsApp +44 7731 705315', 'https://wa.me/447731705315'], ['Book a 20-min call', 'https://calendar.app.google/1jUvzuLDhT3SssAt7']] },
  { head: 'Locations', links: [['London', '#/webflow-developer-london'], ['Birmingham', '#/webflow-developer-birmingham'], ['Manchester', '#/webflow-developer-manchester'], ['Leeds', '#/webflow-developer-leeds'], ['Bristol', '#/webflow-developer-bristol'], ['Glasgow', '#/webflow-developer-glasgow'], ['Cambridge', '#/webflow-developer-cambridge'], ['Cardiff', '#/webflow-developer-cardiff']] },
];

export default function Footer() {
  return (
    <Shell id="contact" tone="light" className="flex flex-col justify-between overflow-hidden bg-[#E2FEC3] px-[20px] pb-[22px] pt-[36px] text-[#0A1612] max-md:min-h-[calc(100svh-56px)] md:h-[100svh] md:min-h-[500px] md:px-[3vw] md:pb-[min(1.5vw,2.6vh)] md:pt-[max(84px,11vh)]">
      <div className="flex flex-col items-start gap-[14px] md:flex-row md:items-end md:justify-between">
        <Rise text={'Let’s find the\nfirst page to fix.'} className="font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] " />
        <Fade className="md:pb-[1.125vw]">
          <Btn label="Get a fixed quote" href="#/contact" tone="ink" />
        </Fade>
      </div>
      <div className="mt-[18px] grid grid-cols-2 gap-x-[16px] gap-y-[14px] md:mt-0 md:grid-cols-[27.5vw_18.75vw_27.5vw_1fr] md:gap-0">
        {COLS.map((c, i) => (
          <Fade key={c.head} delay={i * 80} className={['order-1', 'order-3', 'order-4', 'order-2'][i] + ' md:order-none'}>
            <p className="text-[14px] opacity-50 md:text-[max(15px,1vw)]">{c.head}</p>
            <ul className={`mt-[6px] space-y-[1px] md:mt-[min(1.25vw,2vh)] md:space-y-[min(0.5625vw,1vh)] ${c.links.length > 6 ? 'md:w-[20.25vw] md:columns-2 md:gap-[1vw]' : ''}`}>
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener" className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-[position:0_100%] bg-no-repeat text-[14px] font-medium leading-[1.45] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[length:100%_2px] tracking-[-0.02em] md:text-[max(13px,1.28vw)]">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Fade>
        ))}
      </div>
      <StretchName text="SYED MAHBUB" />
      <div className="mt-[10px] flex flex-wrap justify-between gap-x-[24px] gap-y-[2px] text-[12px] font-medium md:mt-0 md:text-[max(12px,0.9375vw)]">
        <p>© 2026 Devflow LTD. Company No. 16455327</p>
        <p className="flex gap-[24px] md:gap-[2vw]">
          <a href="#/privacy" className="underline-offset-4 hover:underline">Privacy</a>
          <a href="#top" className="underline-offset-4 hover:underline">Back to top</a>
        </p>
      </div>
    </Shell>
  );
}

/** The letter under the cursor gets wider, the others give up room, so the line always keeps its full width. */
function StretchName({ text }: { text: string }) {
  const box = useRef<HTMLDivElement>(null);
  const s = useRef({ x: -1, on: 0, w: [] as number[], f: [] as number[], wide: 0 });
  useEffect(() => {
    const fit = () => {
      const el = box.current;
      if (!el) return;
      const cells = Array.from(el.children) as HTMLElement[];
      cells.forEach((c) => (c.style.width = 'auto'));
      el.style.fontSize = '200px';
      const sum = cells.reduce((a, c) => a + (c.firstElementChild as HTMLElement).offsetWidth, 0);
      const size = (200 * el.clientWidth) / sum;
      el.style.fontSize = `${size}px`;
      s.current.w = cells.map((c) => ((c.firstElementChild as HTMLElement).offsetWidth));
      s.current.wide = s.current.w.reduce((a, b) => a + b, 0);
      s.current.f = cells.map(() => 1);
    };
    fit();
    document.fonts?.load('800 200px Archivo', text).then(fit, fit);
    const late = window.setTimeout(fit, 1500);
    window.addEventListener('resize', fit);
    return () => {
      window.clearTimeout(late);
      window.removeEventListener('resize', fit);
    };
  }, [text]);
  useFrame(box, (el, dt) => {
    const q = s.current;
    if (!q.w.length) return;
    const k = 1 - Math.exp(-dt * 0.009);
    q.on += ((q.x >= 0 ? 1 : 0) - q.on) * k;
    let at = 0;
    const g = q.w.map((w) => {
      const c = at + w / 2;
      at += w;
      return 1 + 0.95 * q.on * Math.exp(-Math.pow((q.x - c) / (q.wide * 0.075), 2));
    });
    const a = q.wide / g.reduce((t, v, i) => t + v * q.w[i], 0);
    Array.from(el.children).forEach((c, i) => {
      q.f[i] += (g[i] * a - q.f[i]) * k;
      (c as HTMLElement).style.width = `${(q.w[i] * q.f[i]).toFixed(2)}px`;
      (c.firstElementChild as HTMLElement).style.transform = `scale(${q.f[i].toFixed(4)},${(1 - 0.12 * Math.max(0, q.f[i] - 1)).toFixed(4)})`;
    });
  });
  const move = (e: PointerEvent) => {
    s.current.x = e.clientX - e.currentTarget.getBoundingClientRect().left;
  };
  return (
    <div ref={box} role="img" aria-label="Syed Mahbub" onPointerMove={move} onPointerLeave={() => (s.current.x = -1)} className="mt-[14px] flex cursor-default select-none font-['Archivo',sans-serif] font-[800] leading-[0.8] tracking-[-0.03em] [font-stretch:112%] md:mt-0" style={{ fontSize: '12vw' }}>
      {text.split('').map((c, i) => (
        <span key={i} aria-hidden="true" className="block shrink-0">
          <span className="inline-block origin-bottom-left whitespace-pre will-change-transform">{c}</span>
        </span>
      ))}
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
