/**
 * Article: headline, picture under a curve, contents that follow the reading position, quick answer, next article.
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

type Part = { h: string; p?: string[]; list?: string[]; table?: [string, string, string][] };
type Post = { cat: string; time: string; title: string; img: string; pos?: string; answer: string; parts: Part[] };
const POSTS: Record<string, Post> = {
  'webflow-website-cost-uk': {
    cat: 'Pricing', time: '8 min', title: 'How much does a Webflow website cost in the UK? (2026)', img: 'blocks',
    answer: 'In the UK, a Webflow website usually costs £1,800–£4,500 for a Figma build or small site, and £4,500–£12,000+ for a fully designed site with CMS. The main factors are page count, design, CMS and integrations.',
    parts: [
      { h: 'Typical price ranges', p: ['Most of my projects fall between £1,800 and £12,000. A simple Figma to Webflow build starts at £1,800; a fully designed 10-page site with CMS usually lands between £4,500 and £8,000.'], table: [['Figma to Webflow', 'Up to 6 pages', 'from £1,800'], ['Design + build', 'Up to 10 pages', 'from £4,500'], ['Migration', 'Content, 301s, SEO audit', 'from £2,500']] },
      { h: 'What drives the cost', p: ['No hidden extras. These are the things that move the number:'], list: ['Number of unique page layouts', 'CMS collections and filtering', 'Complex animations', 'Integrations such as HubSpot or Memberstack', 'Copywriting', 'Multi-language (Localization)', 'Migration volume'] },
      { h: 'Freelancer vs agency', p: ['Working with one expert means no account managers and no agency overheads in the price. You talk to the person building the site, and you get one fixed price instead of two invoices.'] },
      { h: 'How to get an accurate quote', p: ['Tell me your pages, goals and a link to your Figma file or current site. Every project gets a fixed quote within 24 hours of our call, so you know what you’re paying before we start.'] },
    ],
  },
  'figma-to-webflow-process': {
    cat: 'Process', time: '6 min', title: 'Figma to Webflow: my step-by-step process', img: 'wireframes',
    answer: 'A good Figma to Webflow build runs in five steps: audit the Figma file, set up the style guide, build every page responsively, connect the CMS, then test and launch. Most builds take 2–3 weeks.',
    parts: [
      { h: 'Audit the Figma file', p: ['Before I build anything I review the file: layers organised, components named, assets exported and optimised. It is the cheapest time to catch gaps, such as a missing mobile layout or a state that was never designed.', 'The audit ends with a list of questions for you, so nothing is guessed during the build.'] },
      { h: 'Set up the style guide', p: ['Type, colours and sizing are built from your design system as Webflow variables and classes. Fluid sizing means pages look intentional on every screen, not squeezed from one breakpoint to the next.'] },
      { h: 'Build responsively', p: ['Pages are built on desktop, tablet and mobile together, with clean class names your team can follow. You get a staging link early, so you review real pages instead of screenshots.'] },
      { h: 'Connect the CMS', p: ['Blog posts, case studies and other repeating content move into CMS collections, so your team can add and edit without touching the layout.'] },
      { h: 'Test and launch', p: ['Cross-browser checks, speed tuning, SEO basics and tracking come last, followed by a recorded walkthrough so your team knows how to edit the site.'] },
    ],
  },
  'wordpress-to-webflow-rankings': {
    cat: 'Migration', time: '9 min', title: 'WordPress to Webflow: migrate without losing rankings', img: 'box',
    answer: 'You can migrate from WordPress to Webflow without losing rankings if you benchmark first, redirect every URL one-to-one, keep on-page SEO intact and monitor traffic after launch.',
    parts: [
      { h: 'Benchmark before you touch anything', p: ['Record current rankings, the sitemap URLs and your backlinks, and flag the pages that bring in the most traffic and enquiries. Without a baseline you cannot tell whether a dip is normal or a problem.'] },
      { h: 'Redirect every URL, one to one', p: ['One missed URL can undo years of SEO work. Build a 1:1 301 redirect map for every old URL, not just the important ones, and test it on staging.'] },
      { h: 'Keep on-page SEO intact', p: ['Headings, meta titles and descriptions and image alt text should carry over, ideally cleaned up on the way. Move content into the Webflow CMS without shortcodes or bloated HTML.'] },
      { h: 'Launch on your terms', p: ['Build and test on staging and leave the live site up until you approve the switch, so there is no planned downtime. After launch, set up GA4 and Search Console and watch traffic closely.'] },
      { h: 'Expect some movement', p: ['Short-term movement is normal after any migration. Benchmarking, redirects and faster pages protect rankings, and many sites improve once things settle.'] },
    ],
  },
  'aeo-ai-search': {
    cat: 'SEO & AEO', time: '7 min', title: 'AEO: how to get recommended by ChatGPT and AI search', img: 'lens',
    answer: 'AEO (answer engine optimisation) is making your content easy for AI tools like ChatGPT, Perplexity and Google AI Overviews to understand and quote. It builds on SEO: clean structure, schema and direct answers.',
    parts: [
      { h: 'How AEO differs from SEO', p: ['SEO helps your pages rank in Google. AEO helps AI tools understand your content and use it as the answer. Both rely on clean structure, schema and helpful content, so good SEO is the foundation.'] },
      { h: 'Answer the question first', p: ['Write headings as the questions customers actually ask, and answer each one directly in the first lines. Short, clear answers are easier for AI tools and featured snippets to quote.'] },
      { h: 'Use schema to define who you are', p: ['JSON-LD for your business, services, FAQs and articles helps search engines and AI tools recognise you as a clear entity, so they know what you do and for whom.'] },
      { h: 'Fix the technical basics', p: ['Semantic HTML, indexing, sitemaps, canonicals and fast pages mean every key page can be crawled and understood. A site that is slow or hard to crawl is hard to recommend.'] },
      { h: 'Track what changes', p: ['Set up Search Console and GA4 so you can see traffic and enquiries, and measure from a baseline so you know which changes helped.'] },
    ],
  },
  'freelancer-or-agency-london': {
    cat: 'Hiring', time: '5 min', title: 'Freelancer or agency? Hiring a Webflow developer in London', img: 'chair', pos: '50% 74%',
    answer: 'Hire a freelance Webflow developer when you want direct communication, a faster start and no agency overheads. Choose an agency when you need a larger team across strategy, content and ongoing campaigns.',
    parts: [
      { h: 'What you get from a freelancer', p: ['You talk to the person writing the code, with no account manager in between. Timelines are shorter and the price has no agency overheads in it.'] },
      { h: 'When an agency makes sense', p: ['If you need brand strategy, content production and a campaign team under one roof, an agency can cover more ground. For a website build alone, that extra layer often adds cost and handovers.'] },
      { h: 'What to check either way', p: ['Ask for a fixed quote, look for Webflow certification, and ask to see real projects with live links. Check who will actually build your site and how handover works.'] },
      { h: 'Working with London from Birmingham', p: ['I work with London teams remotely on UK hours, and travel in for kick-offs and workshops, which is 80 minutes from Birmingham by train.'] },
    ],
  },
  'slow-website-clients': {
    cat: 'Performance', time: '4 min', title: 'Why a slow website is losing you clients', img: 'cables',
    answer: 'A slow website loses visitors before they read a word, and search engines favour faster pages. The usual causes are heavy images, bloated code and slow hosting, and all three are fixable.',
    parts: [
      { h: 'Why speed affects enquiries', p: ['People leave pages that take too long to load, and Core Web Vitals are part of how search engines judge a page. A slow site costs you both traffic and conversions.'] },
      { h: 'The common causes', p: ['Uncompressed images, unnecessary plugins and scripts, and heavy page builders. On WordPress, constant plugin updates and weaker hosting add to the problem.'] },
      { h: 'What fixes it', p: ['Compress and lazy-load images, keep code lean, and host on a fast global CDN. Webflow includes a global CDN, which helps Core Web Vitals out of the box.'] },
      { h: 'Check where you stand', p: ['Run your key pages through a speed test, note the slowest, and fix those first. If you want a second opinion, an SEO audit includes Core Web Vitals and speed tuning.'] },
    ],
  },
};
const ORDER = Object.keys(POSTS);

export default function BlogPost({ slug = ORDER[0] }: { slug?: string }) {
  const key = POSTS[slug] ? slug : ORDER[0];
  const a = POSTS[key];
  const nextKey = ORDER[(ORDER.indexOf(key) + 1) % ORDER.length];
  const next = POSTS[nextKey];
  const [here, setHere] = useState(0);
  const text = useRef<HTMLDivElement>(null);
  useFrame(text, (el) => {
    const marks = el.querySelectorAll<HTMLElement>('[data-part]');
    let i = 0;
    marks.forEach((m, k) => m.getBoundingClientRect().top < window.innerHeight * 0.42 && (i = k));
    if (i !== here) setHere(i);
  });
  const toc = ['Quick answer', ...a.parts.map((p) => p.h)];
  return (
    <Shell id="article" tone="light" className="bg-white text-[#0A1612]">
      <div className="px-[20px] pt-[108px] md:px-[3vw] md:pt-[8.125vw]">
        <Fade y={0}>
          <p className="flex items-center gap-[10px] text-[15px] font-medium md:text-[max(15px,1.062vw)]">
            <a href="#/blog" className="group -my-[10px] inline-flex items-center gap-[10px] py-[10px]">
              <Arrow className="h-[1.1em] w-[1.1em] rotate-180 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-[6px]" />
              Journal
            </a>
            <span className="opacity-50">
              / {a.cat}, {a.time} read
            </span>
          </p>
        </Fade>
        <Rise as="h1" text={a.title} gap={50} className="mt-[22px] max-w-[87.5vw] font-medium leading-[1.02] tracking-[-0.045em] text-[12.6vw] md:text-[8.25vw] md:mt-[2.125vw] " />
        <Fade delay={300} className="mt-[20px] flex items-center gap-[12px] text-[15px] font-medium md:mt-[2.25vw] md:gap-[1vw] md:text-[max(15px,1.125vw)]">
          <img src={`${IMG}syed.webp`} alt="" className="h-[44px] w-[44px] rounded-full object-cover md:h-[3.5vw] md:w-[3.5vw]" style={{ objectPosition: '50% 14%' }} />
          <span>
            Syed Mahbub<span className="block font-medium opacity-60">Certified Webflow Partner</span>
          </span>
        </Fade>
      </div>
      <div className="mt-[30px] px-[20px] md:mt-[3.75vw] md:px-[3vw]">
        <Dome src={`${IMG}${a.img}.webp`} alt="" pos={a.pos} start={1.06} className="aspect-[4/3] w-full rounded-[20px] md:aspect-[1504/750] md:rounded-[1.5vw]" />
      </div>

      <div className="px-[20px] py-[70px] md:grid md:grid-cols-[27.5vw_53.75vw] md:gap-[3.75vw] md:px-[3vw] md:py-[9.375vw]">
        <nav aria-label="On this page" className="hidden md:block">
          <div className="sticky top-[8.125vw]">
            <p className="text-[max(15px,1vw)] font-medium opacity-50">On this page</p>
            <ol className="mt-[1.125vw]">
              {toc.map((t, i) => (
                <li key={t}>
                  <a href={`#part-${i}`} className={`flex items-center gap-[0.75vw] py-[0.5vw] text-[max(15px,1.188vw)] font-medium leading-[1.3] transition-opacity duration-300 ${here === i ? '' : 'opacity-40 hover:opacity-80'}`}>
                    <span aria-hidden="true" className="h-[2px] bg-[#0A1612] transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ width: here === i ? '2.2em' : '0em' }} />
                    {t}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>
        <div ref={text}>
          <div id="part-0" data-part className="scroll-mt-[110px] rounded-[20px] bg-[#E2FEC3] p-[24px] md:rounded-[1.5vw] md:p-[2.5vw]">
            <h2 className="font-medium leading-[1.3] tracking-[-0.02em] text-[17px] md:text-[max(15px,1.375vw)] ">Quick answer</h2>
            <p className="mt-[10px] text-[19px] font-medium leading-[1.45] md:mt-[0.875vw] md:text-[1.688vw]">{a.answer}</p>
          </div>
          {a.parts.map((s, i) => (
            <div key={s.h} id={`part-${i + 1}`} data-part className="scroll-mt-[110px] pt-[48px] md:pt-[5.375vw]">
              <Rise text={s.h} gap={40} className="font-medium leading-[1.08] tracking-[-0.035em] text-[28px] md:text-[max(26px,3vw)] " />
              {s.p?.map((t) => (
                <Fade key={t} y={24}>
                  <p className="mt-[14px] text-[18px] leading-[1.65] opacity-80 md:mt-[1.5vw] md:text-[max(17px,1.375vw)]">{t}</p>
                </Fade>
              ))}
              {s.table && (
                <div className="mt-[22px] border-b border-[#0A1612]/15 md:mt-[2.25vw]">
                  {s.table.map(([n, d, c]) => (
                    <div key={n} className="grid grid-cols-[1fr_auto] items-baseline gap-x-[16px] border-t border-[#0A1612]/15 py-[16px] md:grid-cols-[1.1fr_1fr_auto] md:py-[1.5vw]">
                      <span className="font-medium leading-[1.15] tracking-[-0.03em] text-[22px] md:text-[max(20px,2vw)] ">{n}</span>
                      <span className="order-3 col-span-2 text-[15px] opacity-60 md:order-none md:col-span-1 md:text-[max(15px,1.188vw)]">{d}</span>
                      <span className="font-medium leading-[1.15] tracking-[-0.03em] text-[22px] md:text-[max(20px,2vw)] ">{c}</span>
                    </div>
                  ))}
                </div>
              )}
              {s.list && (
                <ul className="mt-[18px] md:mt-[1.75vw]">
                  {s.list.map((t) => (
                    <li key={t} className="flex items-center gap-[14px] border-t border-[#0A1612]/15 py-[13px] text-[17px] font-medium md:gap-[1.125vw] md:py-[1.125vw] md:text-[max(17px,1.312vw)]">
                      <Tick />
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <div data-tone="dark" className="mt-[56px] flex flex-col items-start justify-between gap-[20px] rounded-[20px] bg-[#0A1612] p-[26px] text-white md:mt-[6.25vw] md:flex-row md:items-center md:rounded-[1.5vw] md:p-[2.5vw]">
            <p className="font-medium leading-[1.08] tracking-[-0.035em] text-[28px] md:text-[max(26px,3vw)] ">
              Want an exact price?<span className="block text-[#E2FEC3]">Fixed quote within 24 hours</span>
            </p>
            <Btn label="Get a fixed quote" href="#/contact" tone="glow" />
          </div>
        </div>
      </div>

      <a href={`#/blog/${nextKey}`} className="group relative block overflow-hidden border-t border-[#0A1612]/15 bg-[#F6F4EF] px-[20px] py-[60px] md:px-[3vw] md:py-[6.875vw]">
        <span className="text-[15px] font-medium opacity-60 md:text-[max(15px,1.125vw)]">Read next</span>
        <Rise as="h2" text={next.title} gap={36} className="mt-[12px] max-w-[73.75vw] font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:mt-[1.25vw] md:group-hover:translate-x-[1vw]" />
        <span aria-hidden="true" className="absolute right-[1.5vw] top-1/2 hidden h-[18.75vw] w-[15vw] -translate-y-1/2 overflow-hidden transition-[clip-path] duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] [clip-path:inset(100%_0_0_0_round_6px)] group-hover:[clip-path:inset(0_0_0_0_round_6px)] md:block">
          <img src={`${IMG}${next.img}.webp`} alt="" className="h-full w-full scale-[1.15] object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100" />
        </span>
      </a>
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

function Tick({ className = 'h-[14px] w-[14px] md:h-[1.125vw] md:w-[1.125vw]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="m2.5 9.5 4.2 4.2L15.5 4.5" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}
