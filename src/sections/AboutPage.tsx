/**
 * About page: photo wall that slides sideways with the scroll, lit statement, numbers, how I work, story, ticker, credentials.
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

/** Hand-drawn circle and wavy line behind important words. */
const DRAW = {
  ring: { box: '0 0 200 110', d: 'M182 38C160 8 60 2 22 32-10 60 18 100 88 103c74 3 112-28 104-58C184 18 120 6 66 14', cls: 'left-[-7%] top-[-12%] h-[126%] w-[114%]' },
  wave: { box: '0 0 200 24', d: 'M3 15c14-14 24-14 34 0s22 12 32 0 22-13 33 0 21 12 32 0 22-13 32 0 20 9 31-3', cls: 'left-0 -bottom-[13%] h-[0.22em] w-full' },
};

const WALL: { x: number; y: number; w: number; h: number; img?: string; pos?: string; alt?: string }[] = [
  { x: 0, y: 420, w: 150, h: 270, img: 'chair', pos: '35% 70%' },
  { x: 170, y: 0, w: 700, h: 690, img: 'syed-bw', pos: '50% 40%', alt: 'Syed Mahbub working on his laptop' },
  { x: 890, y: 0, w: 340, h: 480, img: 'rosora-page', pos: '20% 0%' },
  { x: 890, y: 500, w: 340, h: 400 },
  { x: 1250, y: 0, w: 640, h: 420, img: 'desk', pos: '30% 50%' },
  { x: 1250, y: 440, w: 340, h: 340, img: 'phone', pos: '50% 55%' },
  { x: 1610, y: 440, w: 460, h: 460, img: 'syed', pos: '50% 12%', alt: 'Portrait of Syed Mahbub' },
  { x: 1910, y: 0, w: 380, h: 420, img: 'flower', pos: '60% 30%' },
  { x: 2090, y: 440, w: 520, h: 340, img: 'wireframes', pos: '40% 40%' },
  { x: 2310, y: 0, w: 300, h: 420, img: 'tableside-type', pos: '100% 100%' },
];
const FACTS: [number, string, string][] = [
  [200, '+', 'projects launched'],
  [8, '+', 'years in Webflow'],
  [100, '%', 'Upwork Job Success'],
];
const HOW: [string, string, string, string][] = [
  ['One point of contact', 'You talk to the person building your site, every time.', 'phone', '50% 45%'],
  ['Honest timelines', 'I give you dates I can keep, and I tell you early if anything changes.', 'wireframes', '30% 40%'],
  ['Built to last', 'Clean structure, documented CMS and a handover your team can follow.', 'blocks', '50% 50%'],
];
const STORY: [string, string, string][] = [
  ['Sylhet', 'Business first', 'I started out with a business degree from Metropolitan University in Sylhet, then fell in love with building for the web.'],
  ['University of Birmingham', 'Then the craft', 'A diploma in Front-End Web Development and UX turned that into a career.'],
  ['Agency years', 'Learning the pace', 'I worked as a web developer at a Birmingham marketing agency before going independent and founding Devflow, my small studio.'],
  ['Devflow', 'My own studio', 'Today I work directly with clients, and as a white-label partner for agencies.'],
];
const CREDITS: [string, string][] = [
  ['Certified Webflow Partner', 'Webflow'],
  ['Top Rated, 100% Job Success', 'Upwork'],
  ['Diploma, Front-End Development & UX', 'University of Birmingham'],
  ['BBA', 'Metropolitan University, Sylhet'],
  ['Founder', 'Devflow Ltd'],
];

export default function AboutPage() {
  const dark = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLDivElement>(null);
  const [pin, setPin] = useState(0);
  // The dark part stops with its last screen in view and shrinks a little while the light part slides over it.
  useEffect(() => {
    const el = dark.current;
    if (!el) return;
    const f = () => setPin(Math.min(0, window.innerHeight - el.offsetHeight));
    f();
    const ro = new ResizeObserver(f);
    ro.observe(el);
    window.addEventListener('resize', f);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', f);
    };
  }, []);
  useFrame(next, (el) => {
    const p = clamp(1 - el.getBoundingClientRect().top / window.innerHeight);
    if (dark.current && !reduced()) dark.current.style.transform = p > 0 && p < 1 ? `scale(${(1 - p * 0.05).toFixed(4)})` : 'none';
  });
  return (
    <Shell id="about-syed" tone="light" className="bg-[#F6F4EF] text-[#0A1612]">
      <div ref={dark} className="sticky origin-bottom overflow-hidden pt-[96px] md:pt-[9.375vw]" style={{ top: pin }}>
        <Wall />
        <div className="mx-auto px-[20px] pb-[90px] pt-[110px] text-center md:w-[70vw] md:px-0 md:pb-[8.125vw] md:pt-[16.25vw]">
          <h1 className="sr-only">About Syed Mahbub</h1>
          <FocusText text="Hi, I’m Syed. I build {wave|Webflow websites} that {ring|work.}" className={LINE} />
          <FocusText text="I’m a {ring|Certified Webflow} Partner based in Birmingham. For over {mark|8 years} I’ve helped *founders, *clinics, *agencies *and *B2B *teams launch websites that {wave|look sharp,} {wave|load fast} and {mark|bring in enquiries.}" className={`${LINE} mt-[44px] md:mt-[5vw]`} />
          <FocusText text="What I care about is simple: websites that are {ring|fast,} {wave|easy to edit} and actually {mark|bring in business.}" className={`${LINE} mt-[44px] md:mt-[5vw]`} />
          <dl className="mt-[70px] grid grid-cols-3 gap-[10px] md:mt-[8.125vw]">
            {FACTS.map(([n, s, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="mt-[6px] text-[12px] leading-[1.3] text-[#0A1612]/60 md:mt-[0.875vw] md:text-[max(15px,1.188vw)]">{label}</dt>
                <dd className="font-['Archivo',sans-serif] font-[800] tracking-[-0.03em] [font-stretch:112%] text-[9.5vw] leading-[1] md:text-[6.5vw]">
                  <Count to={n} suffix={s} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div ref={next} data-tone="light" className="relative z-10 bg-white text-[#0A1612]">
        <div className="px-[20px] pb-[90px] pt-[96px] md:px-[3vw] md:pb-[10.625vw] md:pt-[11.875vw]">
          <Split />
          <div className="mt-[50px] grid gap-[40px] md:mt-[6.875vw] md:grid-cols-3 md:gap-[1vw]">
            {HOW.map(([t, text, img, pos], i) => (
              <div key={t} className="group">
                <Dome src={`${IMG}${img}.webp`} alt="" pos={pos} start={1 - i * 0.07} className="aspect-[506/480] w-full rounded-[20px] md:rounded-[1.5vw]" zoom="transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]" />
                <h3 className="mt-[18px] text-center font-medium leading-[1.08] tracking-[-0.035em] text-[28px] md:text-[max(26px,3vw)] md:mt-[1.625vw] ">{t}</h3>
                <p className="mx-auto mt-[8px] max-w-[34ch] text-center text-[16px] leading-[1.5] opacity-65 md:mt-[0.75vw] md:text-[max(15px,1.188vw)]">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <Band speed={170} className="border-y border-[#0A1612]/15 py-[22px] md:py-[2.5vw]">
          {['Webflow', 'Figma', 'CMS', 'SEO', 'AEO', 'Migration'].map((w, i) => (
            <span key={w} className="flex items-center font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] ">
              {w}
              <Sign i={i} className="mx-[24px] md:mx-[3.75vw]" />
            </span>
          ))}
        </Band>

        <div data-tone="light" className="bg-[#F6F4EF] px-[20px] py-[90px] md:grid md:grid-cols-[40vw_47.5vw] md:justify-between md:px-[3vw] md:py-[11.25vw]">
          <div>
            <div className="md:sticky md:top-[8.125vw]">
              <Rise text={'From Sylhet\nto ^Birmingham.'} className="font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] " />
            </div>
          </div>
          <Journey />
        </div>

        <div className="bg-[#E2FEC3] px-[20px] py-[90px] md:px-[3vw] md:py-[10.625vw]">
          <Rise text={'Recognised by\nWebflow and clients.'} className="font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] " />
          <Credits />
        </div>
      </div>
    </Shell>
  );
}

/** Credentials: rows that turn like a box and show their name on a dark top side. */
function Credits() {
  const [hot, setHot, list] = useHot();
  return (
    <ul ref={list as RefObject<HTMLUListElement>} className="mt-[36px] [--d:60px] md:mt-[5.625vw] md:[--d:5.375vw]" onPointerLeave={() => setHot(-1)}>
      {CREDITS.map(([t, by], i) => (
        <li key={t} onPointerEnter={(e) => e.pointerType === 'mouse' && setHot(i)} className={`relative border-t border-[#0A1612]/15 transition-opacity duration-300 last:border-b ${hot === i ? 'z-10' : ''}`} style={{ opacity: hot < 0 || hot === i ? 1 : 0.4 }}>
          <Flip on={hot === i} name={t} fill="#0A1612" ink="#E2FEC3" front="#F6F4EF">
            <span className={`flex flex-col gap-[4px] py-[18px] transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:flex-row md:items-center md:justify-between md:py-[1.875vw] ${hot === i ? 'px-[16px] md:px-[1.75vw]' : ''}`}>
              <span className="font-medium leading-[1.08] tracking-[-0.035em] text-[28px] md:text-[max(26px,3vw)]">{t}</span>
              <span className="text-[15px] font-medium opacity-70 md:text-[max(15px,1.25vw)]">{by}</span>
            </span>
          </Flip>
        </li>
      ))}
    </ul>
  );
}

/** Paragraph whose words light up with the scroll. {ring|…}, {wave|…} and {mark|…} draw a lime circle, line or marker behind the important words. *word stays grey. */
function FocusText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useFrame(ref, (el) => {
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = reduced() ? 1 : clamp((0.88 * vh - r.top) / (0.24 * vh + r.height));
    const words = el.querySelectorAll<HTMLElement>('[data-w]');
    const n = words.length;
    words.forEach((w, i) => {
      const top = w.dataset.dim ? 0.45 : 1;
      w.style.opacity = (0.16 + (top - 0.16) * clamp((p * (n + 5) - i) / 5)).toFixed(3);
    });
    // The drawing follows its own words: it starts when the first one is lit.
    el.querySelectorAll<HTMLElement>('[data-focus]').forEach((f) => {
      const k = inOut(clamp((p * (n + 5) - Number(f.dataset.focus) - 2) / 6));
      const path = f.querySelector('path');
      if (path) {
        path.style.strokeDashoffset = `${4 - 4 * k}`;
        path.style.opacity = k > 0.01 ? '1' : '0';
      } else (f.firstElementChild as HTMLElement).style.transform = `scaleX(${k.toFixed(4)})`;
    });
  });
  let n = 0;
  const word = (w: string) => (
    <span key={n} data-w={n++} data-dim={w.startsWith('*') ? 1 : undefined} style={{ opacity: 0.16 }}>
      {w.replace('*', '')}
    </span>
  );
  return (
    <p ref={ref} className={className}>
      {(text.match(/\{[^}]+\}|\S+/g) || []).map((part, i) => {
        const m = part.match(/^\{(\w+)\|(.+)\}$/);
        if (!m) return <Fragment key={i}>{word(part)} </Fragment>;
        const draw = DRAW[m[1] as keyof typeof DRAW];
        const first = n;
        return (
          <Fragment key={i}>
            <span data-focus={first} className="relative isolate inline-block whitespace-nowrap">
              {draw ? (
                <svg viewBox={draw.box} preserveAspectRatio="none" fill="none" aria-hidden="true" className={`pointer-events-none absolute -z-10 overflow-visible ${draw.cls}`}>
                  <path d={draw.d} pathLength={1} stroke="#C6F35B" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeDasharray="4 4" strokeDashoffset="4" className="[stroke-width:4px] md:[stroke-width:max(5px,0.4375vw)]" />
                </svg>
              ) : (
                <span aria-hidden="true" className="absolute -inset-x-[0.1em] bottom-[0.02em] top-[0.12em] -z-10 origin-left bg-[#C6F35B]" style={{ transform: 'scaleX(0)' }} />
              )}
              {m[2].split(' ').map((w, k) => (
                <Fragment key={k}>
                  {k > 0 && ' '}
                  {word(w)}
                </Fragment>
              ))}
            </span>{' '}
          </Fragment>
        );
      })}
    </p>
  );
}

/** The way from Sylhet to Birmingham: a lime line runs down with the scroll, each stop lights up when the line arrives. */
function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const head = useRef<HTMLSpanElement>(null);
  const [at, setAt] = useState(-1);
  useFrame(ref, (el) => {
    const r = el.getBoundingClientRect();
    const y = window.innerHeight * 0.58;
    const p = reduced() ? 1 : clamp((y - r.top) / r.height);
    if (bar.current) bar.current.style.transform = `scaleY(${p.toFixed(4)})`;
    if (head.current) {
      head.current.style.transform = `translate(-50%,-50%) translateY(${(p * r.height).toFixed(1)}px)`;
      head.current.style.opacity = p > 0.002 && p < 0.998 ? '1' : '0';
    }
    let now = -1;
    el.querySelectorAll('li').forEach((li, i) => {
      if (li.getBoundingClientRect().top + 24 < y) now = i;
    });
    if (now !== at) setAt(now);
  });
  return (
    <ol ref={ref} className="relative mt-[40px] md:mt-0">
      <span aria-hidden="true" className="absolute bottom-0 left-[22px] top-0 w-[4px] -translate-x-1/2 rounded-full bg-[#0A1612]/10 md:left-[max(22px,2vw)] md:w-[max(4px,0.375vw)]" />
      <span ref={bar} aria-hidden="true" className="absolute bottom-0 left-[22px] top-0 ml-[-2px] w-[4px] origin-top rounded-full bg-[#C6F35B] md:left-[max(22px,2vw)] md:ml-[max(-0.1875vw,-3px)] md:w-[max(4px,0.375vw)]" />
      <span ref={head} aria-hidden="true" className="absolute left-[22px] top-0 z-10 h-[16px] w-[16px] rounded-full border-[2px] border-[#0A1612] bg-[#C6F35B] shadow-[0_0_0_7px_rgba(198,243,91,0.4)] md:left-[max(22px,2vw)]" />
      {STORY.map(([place, t, text], i) => {
        const past = i <= at || reduced();
        const now = i === at || reduced();
        return (
          <li key={place} className="relative pb-[44px] pl-[66px] last:pb-0 md:min-h-[18.75vw] md:pl-[7.25vw] md:last:min-h-0">
            <span className={`absolute left-0 font-['Archivo',sans-serif] font-[800] top-0 grid h-[44px] w-[44px] place-items-center rounded-full border-[2px] text-[14px] transition-[background-color,border-color,color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:h-[max(44px,4vw)] md:w-[max(44px,4vw)] md:text-[max(14px,1.25vw)] ${past ? 'border-[#0A1612] bg-[#C6F35B] text-[#0A1612]' : 'border-[#0A1612]/20 bg-[#F6F4EF] text-[#0A1612]/40'} ${now ? 'scale-110' : ''}`}>0{i + 1}</span>
            <div className="transition-opacity duration-500" style={{ opacity: now ? 1 : past ? 0.55 : 0.28 }}>
              <span className={`inline-block rounded-full border px-[14px] py-[7px] text-[14px] font-medium leading-none transition-colors duration-500 md:text-[max(14px,1.0625vw)] ${now ? 'border-[#0A1612] bg-[#C6F35B]' : 'border-[#0A1612]/20 bg-white'}`}>{place}</span>
              <h3 className="mt-[14px] font-medium leading-[1.08] tracking-[-0.035em] text-[28px] md:text-[max(26px,3vw)] md:mt-[1.375vw]">{t}</h3>
              <p className="mt-[8px] max-w-[44ch] text-[17px] leading-[1.55] text-[#0A1612]/75 md:mt-[0.875vw] md:text-[max(17px,1.312vw)]">{text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

const LINE = '[text-wrap:balance] mx-auto text-[28px] font-medium leading-[1.16] tracking-[-0.035em] md:text-[3.75vw]';

/** The photo wall. It comes in from the right on load, then moves left as the page goes down. */
function Wall() {
  const ref = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setOn(true), enterDelay() * 0.6 + 60);
    return () => window.clearTimeout(id);
  }, []);
  useFrame(ref, (el) => {
    const r = el.getBoundingClientRect();
    if (!row.current) return;
    row.current.style.transform = `translate3d(${(-window.scrollY * 0.73).toFixed(1)}px,0,0)`;
    const p = clamp((window.innerHeight - r.top) / (window.innerHeight + r.height));
    row.current.querySelectorAll('img').forEach((im) => (im.style.transform = `translateY(${(p * 14 - 7).toFixed(2)}%) scale(1.16)`));
  });
  const k = (n: number) => `calc(${n} * var(--k))`;
  return (
    <div ref={ref} className="[--k:0.118vw] md:[--k:0.0625vw]" style={{ height: k(900) }}>
      <div style={{ transform: on || reduced() ? 'none' : 'translateX(42vw)', opacity: on || reduced() ? 1 : 0, transition: `transform 1900ms ${EASE}, opacity 900ms ease` }}>
        <div ref={row} className="relative will-change-transform">
          {WALL.map((t, i) => (
            <div key={i} data-tone={t.img ? toneOf(`${t.img}.webp`) : 'light'} className="absolute overflow-hidden" style={{ left: k(t.x), top: k(t.y), width: k(t.w), height: k(t.h) }}>
              {t.img ? (
                <img src={`${IMG}${t.img}.webp`} alt={t.alt ?? ''} draggable={false} className="h-full w-full object-cover" style={{ objectPosition: t.pos }} />
              ) : (
                <span aria-hidden="true" className="flex h-full w-full flex-col items-center justify-center bg-[#E2FEC3] font-medium leading-[1.02] tracking-[-0.045em] text-[#0A1612]" style={{ fontSize: k(92) }}>
                  <span>Syed</span>
                  <span className="opacity-40" style={{ fontSize: k(68) }}>Mahbub</span>
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** "How — I work": the grey dash pushes the words apart when it comes into view. */
function Split() {
  const [ref, on] = useInView<HTMLDivElement>(0.5);
  const show = on || reduced();
  return (
    <div ref={ref} className="flex flex-wrap items-center justify-center font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] md:flex-nowrap ">
      <h2 className="sr-only">How I work</h2>
      <Rise as="span" text="How" className="block" />
      <span aria-hidden="true" className="mx-[14px] h-[6px] bg-[#F6F4EF]/25 md:mx-[2.125vw] md:h-[0.875vw]" style={{ width: show ? '1.05em' : '0em', transition: show ? `width 1300ms ${EASE} 200ms` : 'none' }} />
      <Rise as="span" text="I work" delay={180} className="block" />
    </div>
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

function Count({ to, suffix = '' }: { to: number; suffix?: string }) {
  const [ref, on] = useInView<HTMLSpanElement>(0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) return setN(0);
    if (reduced()) return setN(to);
    let raf = 0;
    const t0 = performance.now();
    const f = (t: number) => {
      const p = clamp((t - t0) / 1500);
      setN(Math.round(to * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [on, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      <span className="ml-[0.03em] text-[#C6F35B] [-webkit-text-stroke:max(2px,0.036em)_#0A1612] [paint-order:stroke_fill]">{suffix}</span>
    </span>
  );
}

function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M4 12h15M13 5.5 19.5 12 13 18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  );
}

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
