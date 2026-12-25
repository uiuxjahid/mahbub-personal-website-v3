/**
 * Pricing page: giant title, three price cards with a rising fill, care plan, what changes the price, questions.
 * 100% self-contained.
 * Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).
 */
import { useState, useEffect, useRef, Fragment } from 'react';
import type { ReactNode, RefObject, CSSProperties } from 'react';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,500..900&family=Inter+Tight:ital,wght@0,400;0,500;0,600;1,500&family=JetBrains+Mono:wght@500&display=swap';

const EASE = 'cubic-bezier(0.16,1,0.3,1)';

const MARKER = '#C6F35B';

const PLANS: PlanCard[] = [
  { name: 'Figma to Webflow', pre: 'From', price: '£1,800', note: 'You have the design. I build it properly in Webflow.', points: ['Up to 6 pages', 'Responsive on every device', 'CMS & interactions', 'On-page SEO & schema', '30 days of fixes'], cta: 'Get a fixed quote' },
  { name: 'Design + Build', pre: 'From', price: '£4,500', note: 'Strategy, design and Webflow build from one expert.', points: ['Up to 10 pages', 'Custom Figma design', 'Copy & SEO structure', 'CMS & blog set-up', '2 rounds of revisions', 'Recorded handover'], cta: 'Get a fixed quote', best: true },
  { name: 'Migration', pre: 'From', price: '£2,500', note: 'Move from WordPress or Wix without losing rankings.', points: ['Content & blog migration', 'URL mapping & 301s', 'SEO audit before & after', 'CMS rebuild'], cta: 'Get a fixed quote' },
];
const MOVES = ['Number of unique page layouts', 'CMS collections & filtering', 'Complex animations', 'Integrations (HubSpot, Memberstack…)', 'Copywriting', 'Multi-language (Localization)', 'Migration volume'];
const ASKED: [string, string][] = [
  ['How much does a Webflow website cost in the UK?', 'Most of my projects fall between £1,800 and £12,000. A simple Figma to Webflow build starts at £1,800. A fully designed 10-page site with CMS usually lands between £4,500 and £8,000.'],
  ['When do I know the final price?', 'Within 24 hours of our call. You get a fixed quote, so you know exactly what you’re paying before we start.'],
  ['Do you offer care plans?', 'Yes. The care plan starts from £350/mo and covers monthly updates, new pages, speed and SEO checks, and priority support. You can cancel any time.'],
];

export default function PricingPage() {
  return (
    <Shell id="pricing" tone="light" className="bg-[#F6F4EF] text-[#0A1612]">
      <div className="px-[20px] pb-[80px] pt-[110px] md:px-[3vw] md:pb-[9.375vw] md:pt-[9.375vw]">
        <div className="flex flex-col gap-[18px] md:flex-row md:items-end md:justify-between">
          <Rise as="h1" gap={70} text={'Clear prices for\n^serious ^websites.'} className="font-medium leading-[1.02] tracking-[-0.045em] text-[12.6vw] md:text-[8.25vw]" />
          <Fade delay={280} className="md:pb-[2.875vw]">
            <p className="max-w-[36ch] text-[17px] leading-[1.5] opacity-75 md:text-[max(17px,1.312vw)]">Starting prices for my most common projects. Every project gets a fixed quote within 24 hours of our call, so you know exactly what you’re paying before we start.</p>
          </Fade>
        </div>
        <Fade delay={160} className="mt-[34px] md:mt-[3.125vw]">
          <Plans items={PLANS} />
        </Fade>
        <Fade className="mt-[10px] md:mt-[0.75vw]">
          <div className="flex flex-col gap-[20px] rounded-[20px] bg-white p-[24px] md:flex-row md:items-center md:justify-between md:gap-[2.5vw] md:rounded-[1.5vw] md:p-[2.25vw]">
            <h2 className="shrink-0 font-medium leading-[1.08] tracking-[-0.035em] text-[28px] md:text-[max(26px,3vw)] ">Care plan · from £350/mo</h2>
            <p className="max-w-[48ch] text-[16px] leading-[1.5] opacity-70 md:text-[max(15px,1.188vw)]">Monthly updates, new pages, speed and SEO checks, and priority support. Cancel any time.</p>
            <Btn label="Ask about care plans" href="#/contact" tone="black" className="self-start md:self-auto" />
          </div>
        </Fade>
      </div>
      <div data-tone="dark" className="bg-[#0A1612] px-[20px] py-[90px] text-white md:px-[3vw] md:py-[11.25vw]">
        <Chip>What affects the price</Chip>
        <Rise text={'No hidden extras.\n*Here’s *what *moves *the *number.'} className="mt-[18px] font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] md:mt-[1.5vw]" />
        <ul className="mt-[34px] flex flex-wrap gap-[8px] md:mt-[5vw] md:gap-[0.75vw]">
          {MOVES.map((t, i) => (
            <li key={t}>
              <Fade delay={i * 60} y={50}>
                <span className="group relative block overflow-hidden rounded-full border border-white/30 px-[22px] py-[13px] font-medium leading-[1.08] tracking-[-0.035em] text-[28px] md:text-[max(26px,3vw)] transition-colors duration-500 hover:border-[#C6F35B] hover:text-[#0A1612] md:px-[2.75vw] md:py-[1.625vw] ">
                  <span aria-hidden="true" className="absolute inset-0 translate-y-[102%] rounded-[50%_50%_0_0/60%_60%_0_0] bg-[#C6F35B] transition-[transform,border-radius] duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:rounded-none" />
                  <span className="relative">{t}</span>
                </span>
              </Fade>
            </li>
          ))}
        </ul>
      </div>
      <div className="px-[20px] py-[90px] md:grid md:grid-cols-[37.5vw_1fr] md:px-[3vw] md:py-[11.25vw]">
        <div>
          <Chip>FAQ</Chip>
          <Rise text={'Before you\nget in touch.'} className="mt-[18px] font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] md:mt-[1.5vw]" />
        </div>
        <div className="mt-[30px] md:mt-0">
          <Faq items={ASKED} />
        </div>
      </div>
    </Shell>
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

function Faq({ items, line = 'border-[#0A1612]/15' }: { items: [string, string][]; line?: string }) {
  const [open, setOpen] = useState(0);
  return (
    <div className={`border-t ${line}`}>
      {items.map(([q, a], i) => (
        <div key={q} className={`border-b ${line}`}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="group flex w-full items-center justify-between gap-[20px] py-[22px] text-left md:py-[1.875vw]">
            <span className="font-medium leading-[1.15] tracking-[-0.03em] text-[22px] md:text-[max(20px,2vw)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[10px] ">{q}</span>
            <span className="relative h-[18px] w-[18px] shrink-0 md:h-[1.5vw] md:w-[1.5vw]">
              <span className="absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 bg-current" />
              <span className={`absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 bg-current transition-transform duration-500 ${open === i ? 'rotate-0' : 'rotate-90'}`} />
            </span>
          </button>
          <div className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]" style={{ gridTemplateRows: open === i ? '1fr' : '0fr' }}>
            <div className="overflow-hidden">
              <p className="max-w-[60ch] pb-[26px] text-[16px] leading-[1.6] opacity-70 md:pb-[2.25vw] md:text-[max(15px,1.188vw)]">{a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

type PlanCard = { name: string; pre: string; price: string; note: string; points: string[]; cta: string; best?: boolean };

/** The whole row always fits one screen: on low screens the gaps get smaller. Price cards: the yellow fill rises into whichever card you point at. */
function Plans({ items }: { items: PlanCard[] }) {
  const best = Math.max(0, items.findIndex((p) => p.best));
  const [hot, setHot] = useState(best);
  return (
    <div onPointerLeave={() => setHot(best)} className="grid gap-[10px] md:grid-cols-3 md:gap-[0.75vw]">
      {items.map((p, i) => {
        const on = hot === i;
        return (
          <article key={p.name} data-tone="light" onPointerEnter={(e) => e.pointerType === 'mouse' && setHot(i)} className={`relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#0A1612]/10 bg-white p-[24px] text-[#0A1612] transition-colors duration-500 md:rounded-[1.5vw] md:px-[2.25vw] md:py-[min(2.125vw,3.4vh)] `}>
            <span aria-hidden="true" className="absolute inset-0 bg-[#E2FEC3] transition-[transform,border-radius] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ transform: on ? 'none' : 'translateY(102%)', borderRadius: on ? '0' : '50% 50% 0 0 / 30% 30% 0 0' }} />
            <div className="relative">
              <div className="flex items-center justify-between gap-[12px]">
                <h3 className="font-medium leading-[1.15] tracking-[-0.03em] text-[22px] md:text-[max(20px,2vw)] ">{p.name}</h3>
                {p.best && <span className="shrink-0 rounded-full border border-current px-[12px] py-[5px] text-[12px] font-medium md:text-[max(13px,0.875vw)]">Most chosen</span>}
              </div>
              <p className="mt-[40px] text-[15px] font-medium opacity-70 md:mt-[min(2.75vw,3.6vh)] md:text-[max(15px,1.125vw)]">{p.pre}</p>
              <p className="mt-[4px] font-['Archivo',sans-serif] font-[800] tracking-[-0.03em] [font-stretch:112%] text-[38px] leading-[1.1] md:mt-[0.25vw] md:text-[min(3.75vw,7.4vh)]">{p.price}</p>
              <p className="mt-[12px] text-[16px] leading-[1.5] opacity-70 md:mt-[min(0.875vw,1.2vh)] md:min-h-[2.9em] md:text-[max(15px,1.188vw)] md:leading-[1.45]">{p.note}</p>
              <ul className="mt-[24px] md:mt-[min(1.5vw,2vh)]">
                {p.points.map((t) => (
                  <li key={t} className="flex items-center gap-[12px] border-t border-current/20 py-[11px] text-[15px] md:gap-[0.875vw] md:py-[min(0.71875vw,1.15vh)] md:text-[max(15px,1.125vw)] md:leading-[1.4]" style={{ borderColor: 'color-mix(in srgb, currentColor 22%, transparent)' }}>
                    <Tick />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <Btn label={p.cta} href="#/contact" tone={on ? 'ink' : 'yellow'} className="relative mt-[28px] self-start md:mt-[min(1.75vw,2.6vh)]" />
          </article>
        );
      })}
    </div>
  );
}

function Tick({ className = 'h-[14px] w-[14px] md:h-[1.125vw] md:w-[1.125vw]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="m2.5 9.5 4.2 4.2L15.5 4.5" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}
