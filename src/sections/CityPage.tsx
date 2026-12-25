/**
 * Location page: headline, picture under a curve, three panels, projects, price table, areas, questions, other cities.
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

/** Syed's booking page for a 20-minute call. */
const BOOK = 'https://calendar.app.google/1jUvzuLDhT3SssAt7';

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

type City = { name: string; img: string; h1: string; lead: string; why: string[][]; areas: string[]; asked: string[][] };
const CITIES: Record<string, City> = {
  "london": {
    "name": "London",
    "img": "desk",
    "h1": "A London Webflow developer, ^without ^London ^agency ^prices.",
    "lead": "I build Webflow websites for London startups, scale-ups and agencies. You work directly with a Certified Webflow Partner, not an account manager, with sites live in 2–3 weeks.",
    "why": [
      [
        "In London when it matters",
        "80 minutes from Birmingham by train for kick-offs and workshops. Everything else on Slack and Zoom."
      ],
      [
        "UK hours, fast replies",
        "Same time zone, same working week. Replies within the working day."
      ],
      [
        "Agency quality, freelance rate",
        "Certified Webflow Partner standards, typically a third of a London agency quote."
      ]
    ],
    "areas": [
      "Shoreditch",
      "Old Street",
      "Soho",
      "The City",
      "Canary Wharf",
      "King’s Cross",
      "Clerkenwell",
      "Southwark",
      "Camden",
      "Greater London"
    ],
    "asked": [
      [
        "Do you meet London clients in person?",
        "Yes. Kick-offs and workshops can be in London, which is 80 minutes from Birmingham by train. Day-to-day work happens on Slack and Zoom."
      ],
      [
        "Is a freelancer cheaper than a London agency?",
        "Typically, yes: Certified Webflow Partner standards, typically a third of a London agency quote, with no account manager or agency overheads in the price."
      ],
      [
        "Do you work with London design agencies?",
        "Yes. I work as a white-label Webflow developer for design agencies, under your brand and an NDA."
      ],
      [
        "How fast can you start?",
        "Book a free 20-minute call and I’ll confirm availability and a start date with your fixed quote."
      ]
    ]
  },
  "birmingham": {
    "name": "Birmingham",
    "img": "chair",
    "h1": "A Birmingham Webflow developer ^you ^can ^meet ^in ^person.",
    "lead": "I’m based in Birmingham, so we can sit down together for kick-offs, workshops and reviews. You work directly with a Certified Webflow Partner, with sites live in 2–3 weeks.",
    "why": [
      [
        "Based here",
        "Birmingham is home. Meet at your office or over coffee, then carry on by Slack and Zoom."
      ],
      [
        "Local clients, local knowledge",
        "I work with businesses across the West Midlands, from Jewellery Quarter studios to Digbeth start-ups."
      ],
      [
        "Agency quality, freelance rate",
        "Certified Webflow Partner standards, with no account manager or agency overheads in the price."
      ]
    ],
    "areas": [
      "Jewellery Quarter",
      "Digbeth",
      "City Centre",
      "Edgbaston",
      "Moseley",
      "Bournville",
      "Solihull",
      "Sutton Coldfield",
      "West Midlands"
    ],
    "asked": [
      [
        "Do you work with Birmingham businesses remotely?",
        "Yes. Day-to-day work happens on Slack and Zoom, on UK hours, and kick-offs or workshops can be in person where it helps."
      ],
      [
        "How much does a Webflow website cost in Birmingham?",
        "Pricing is the same wherever you are: Figma to Webflow from £1,800, Design + Build from £4,500 and migrations from £2,500. Every project gets a fixed quote within 24 hours of our call."
      ],
      [
        "Can we meet in person?",
        "Yes. I’m based in Birmingham, so meetings at your office or a nearby café are easy to arrange."
      ],
      [
        "How fast can you start?",
        "Book a free 20-minute call and I’ll confirm availability and a start date with your fixed quote."
      ]
    ]
  },
  "manchester": {
    "name": "Manchester",
    "img": "phone",
    "h1": "A Manchester Webflow developer ^for ^tech ^and ^media ^teams.",
    "lead": "I build fast, easy-to-edit Webflow sites for Manchester’s tech and media businesses, from MediaCity to the Northern Quarter. One expert, no account managers, live in 2–3 weeks.",
    "why": [
      [
        "Built for tech and media",
        "Clean structure, CMS and interactions for product and content-led teams."
      ],
      [
        "UK hours, fast replies",
        "Same time zone, same working week. Replies within the working day."
      ],
      [
        "Agency quality, freelance rate",
        "Certified Webflow Partner standards, with no account manager or agency overheads in the price."
      ]
    ],
    "areas": [
      "MediaCity",
      "Northern Quarter",
      "Spinningfields",
      "Ancoats",
      "Deansgate",
      "Salford Quays",
      "Greater Manchester"
    ],
    "asked": [
      [
        "Do you work with Manchester businesses remotely?",
        "Yes. Day-to-day work happens on Slack and Zoom, on UK hours, and kick-offs or workshops can be in person where it helps."
      ],
      [
        "How much does a Webflow website cost in Manchester?",
        "Pricing is the same wherever you are: Figma to Webflow from £1,800, Design + Build from £4,500 and migrations from £2,500. Every project gets a fixed quote within 24 hours of our call."
      ],
      [
        "Do you build sites for tech and media companies?",
        "Yes. That means a clear product story, a CMS your content team can run, and the interactions to make it feel current, all on a structure any Webflow developer can pick up."
      ],
      [
        "How fast can you start?",
        "Book a free 20-minute call and I’ll confirm availability and a start date with your fixed quote."
      ]
    ]
  },
  "leeds": {
    "name": "Leeds",
    "img": "cables",
    "h1": "A Leeds Webflow developer ^for ^fintech ^and ^legal ^firms.",
    "lead": "I build clear, credible Webflow websites for Leeds fintech and legal firms, where trust, speed and easy editing matter most. Live in 2–3 weeks with one expert.",
    "why": [
      [
        "Trust-first design",
        "Clear structure and fast pages that help professional-services buyers decide."
      ],
      [
        "UK hours, fast replies",
        "Same time zone, same working week. Replies within the working day."
      ],
      [
        "Agency quality, freelance rate",
        "Certified Webflow Partner standards, with no account manager or agency overheads in the price."
      ]
    ],
    "areas": [
      "City Centre",
      "Wellington Place",
      "South Bank",
      "Holbeck",
      "Headingley",
      "West Yorkshire"
    ],
    "asked": [
      [
        "Do you work with Leeds businesses remotely?",
        "Yes. Day-to-day work happens on Slack and Zoom, on UK hours, and kick-offs or workshops can be in person where it helps."
      ],
      [
        "How much does a Webflow website cost in Leeds?",
        "Pricing is the same wherever you are: Figma to Webflow from £1,800, Design + Build from £4,500 and migrations from £2,500. Every project gets a fixed quote within 24 hours of our call."
      ],
      [
        "Do you build sites for fintech and legal firms?",
        "Yes. These sites need to be clear, credible and quick to update. I focus on structure, speed and SEO so prospects can find you and understand the offer."
      ],
      [
        "How fast can you start?",
        "Book a free 20-minute call and I’ll confirm availability and a start date with your fixed quote."
      ]
    ]
  },
  "bristol": {
    "name": "Bristol",
    "img": "flower",
    "h1": "A Bristol Webflow developer ^for ^creative ^and ^sustainable ^brands.",
    "lead": "I build expressive, fast Webflow websites for Bristol’s creative and sustainability brands, with the motion and polish your story deserves. One expert from first call to handover.",
    "why": [
      [
        "Room for personality",
        "Custom design and GSAP interactions that carry your brand, without slowing the site."
      ],
      [
        "UK hours, fast replies",
        "Same time zone, same working week. Replies within the working day."
      ],
      [
        "Agency quality, freelance rate",
        "Certified Webflow Partner standards, with no account manager or agency overheads in the price."
      ]
    ],
    "areas": [
      "Harbourside",
      "Clifton",
      "Temple Quarter",
      "Stokes Croft",
      "Southville",
      "Bristol and Bath"
    ],
    "asked": [
      [
        "Do you work with Bristol businesses remotely?",
        "Yes. Day-to-day work happens on Slack and Zoom, on UK hours, and kick-offs or workshops can be in person where it helps."
      ],
      [
        "How much does a Webflow website cost in Bristol?",
        "Pricing is the same wherever you are: Figma to Webflow from £1,800, Design + Build from £4,500 and migrations from £2,500. Every project gets a fixed quote within 24 hours of our call."
      ],
      [
        "Do you work with creative and sustainability brands?",
        "Yes. These projects usually need strong visuals and a clear story, so I pair a custom Figma design with a fast, accessible Webflow build."
      ],
      [
        "How fast can you start?",
        "Book a free 20-minute call and I’ll confirm availability and a start date with your fixed quote."
      ]
    ]
  },
  "glasgow": {
    "name": "Glasgow",
    "img": "box",
    "h1": "A Glasgow Webflow developer ^for ^Scottish ^SMEs.",
    "lead": "I build Webflow websites for Scottish SMEs and hospitality businesses, using a remote-first process that keeps things simple: a call, a fixed quote and weekly progress on a staging link.",
    "why": [
      [
        "Remote-first, by design",
        "Calls, Slack and a staging link from week one, so distance never slows the project."
      ],
      [
        "UK hours, fast replies",
        "Same time zone, same working week. Replies within the working day."
      ],
      [
        "Agency quality, freelance rate",
        "Certified Webflow Partner standards, with no account manager or agency overheads in the price."
      ]
    ],
    "areas": [
      "City Centre",
      "Merchant City",
      "Finnieston",
      "West End",
      "Southside",
      "Central Scotland"
    ],
    "asked": [
      [
        "Do you work with Glasgow businesses remotely?",
        "Yes. Day-to-day work happens on Slack and Zoom, on UK hours, and kick-offs or workshops can be in person where it helps."
      ],
      [
        "How much does a Webflow website cost in Glasgow?",
        "Pricing is the same wherever you are: Figma to Webflow from £1,800, Design + Build from £4,500 and migrations from £2,500. Every project gets a fixed quote within 24 hours of our call."
      ],
      [
        "Do you work with Scottish SMEs and hospitality businesses?",
        "Yes. I build sites that are quick to update, with clear menus, services and enquiry paths, and I work remotely with a staging link from week one."
      ],
      [
        "How fast can you start?",
        "Book a free 20-minute call and I’ll confirm availability and a start date with your fixed quote."
      ]
    ]
  },
  "cambridge": {
    "name": "Cambridge",
    "img": "lens",
    "h1": "A Cambridge Webflow developer ^for ^deep-tech ^and ^biotech.",
    "lead": "I build clear, credible Webflow websites for Cambridge biotech, deep-tech and university spin-outs, turning complex science into a site investors and customers can follow.",
    "why": [
      [
        "Complex ideas, made clear",
        "Page structure and design that explain a hard product simply."
      ],
      [
        "UK hours, fast replies",
        "Same time zone, same working week. Replies within the working day."
      ],
      [
        "Agency quality, freelance rate",
        "Certified Webflow Partner standards, with no account manager or agency overheads in the price."
      ]
    ],
    "areas": [
      "City Centre",
      "Science Park",
      "Biomedical Campus",
      "Mill Road",
      "Cambridgeshire"
    ],
    "asked": [
      [
        "Do you work with Cambridge businesses remotely?",
        "Yes. Day-to-day work happens on Slack and Zoom, on UK hours, and kick-offs or workshops can be in person where it helps."
      ],
      [
        "How much does a Webflow website cost in Cambridge?",
        "Pricing is the same wherever you are: Figma to Webflow from £1,800, Design + Build from £4,500 and migrations from £2,500. Every project gets a fixed quote within 24 hours of our call."
      ],
      [
        "Do you build sites for biotech and university spin-outs?",
        "Yes. The focus is explaining complex work clearly, with a structure that investors, partners and customers can follow, and a CMS so your team can add news and publications."
      ],
      [
        "How fast can you start?",
        "Book a free 20-minute call and I’ll confirm availability and a start date with your fixed quote."
      ]
    ]
  },
  "cardiff": {
    "name": "Cardiff",
    "img": "wireframes",
    "h1": "A Cardiff Webflow developer ^for ^bilingual ^sites.",
    "lead": "I build Webflow websites for Welsh businesses, including bilingual English and Welsh sites using Webflow Localization. One expert, a fixed quote and a site live in 2–3 weeks.",
    "why": [
      [
        "Bilingual-ready",
        "Webflow Localization lets you run English and Welsh versions from one project."
      ],
      [
        "UK hours, fast replies",
        "Same time zone, same working week. Replies within the working day."
      ],
      [
        "Agency quality, freelance rate",
        "Certified Webflow Partner standards, with no account manager or agency overheads in the price."
      ]
    ],
    "areas": [
      "City Centre",
      "Cardiff Bay",
      "Pontcanna",
      "Cathays",
      "Penarth",
      "South Wales"
    ],
    "asked": [
      [
        "Do you work with Cardiff businesses remotely?",
        "Yes. Day-to-day work happens on Slack and Zoom, on UK hours, and kick-offs or workshops can be in person where it helps."
      ],
      [
        "How much does a Webflow website cost in Cardiff?",
        "Pricing is the same wherever you are: Figma to Webflow from £1,800, Design + Build from £4,500 and migrations from £2,500. Every project gets a fixed quote within 24 hours of our call."
      ],
      [
        "Can you build a bilingual English and Welsh website?",
        "Yes. Webflow Localization lets one site serve both languages, with translated pages and a language switcher. Localization is one of the things that affects the price, so I’ll include it in your fixed quote."
      ],
      [
        "How fast can you start?",
        "Book a free 20-minute call and I’ll confirm availability and a start date with your fixed quote."
      ]
    ]
  }
};
const PRICES: [string, string, string][] = [
  ['Landing page', '£3,000–6,000', 'from £1,200'],
  ['5–8 page website', '£8,000–20,000', 'from £3,500'],
  ['Website + CMS + blog', '£15,000+', 'from £5,500'],
  ['WordPress migration', '£6,000+', 'from £2,500'],
];

export default function CityPage({ slug = 'london' }: { slug?: string }) {
  const key = CITIES[slug] ? slug : 'london';
  const c = CITIES[key];
  const london = key === 'london';
  const work = (london ? ['earth-security', 'compound'] : ['rosora', 'e-klaz']).map((w) => PROJECTS.find((p) => p.slug === w) ?? PROJECTS[0]);
  return (
    <Shell id="city" tone="light" className="bg-[#F6F4EF] text-[#0A1612]">
      <div className="px-[20px] pb-[16px] pt-[108px] md:px-[3vw] md:pt-[8.125vw]">
        <Chip>Webflow developer · {c.name}</Chip>
        <Rise as="h1" text={c.h1} gap={80} className="mt-[24px] font-medium leading-[1.02] tracking-[-0.045em] text-[12.6vw] md:text-[8.25vw] md:mt-[2.125vw] md:text-[min(8.25vw,14.4vh)]" />
        <div className="mt-[24px] flex flex-col gap-[26px] md:mt-[2.25vw] md:flex-row md:items-end md:justify-between">
          <Fade delay={260}>
            <p className="max-w-[56ch] text-[17px] leading-[1.55] opacity-75 [text-wrap:pretty] md:text-[max(17px,1.312vw)]">{c.lead}</p>
          </Fade>
          <Fade delay={340} className="flex flex-wrap gap-[10px] md:gap-[0.875vw]">
            <Btn label="Book a 20-min call" href={BOOK} />
            <Btn label={`Get a ${c.name} quote`} href="#/contact" tone="line" />
          </Fade>
        </div>
        <Dome src={`${IMG}${c.img}.webp`} alt="" start={1.1} className="mt-[44px] aspect-[4/5] w-full rounded-[20px] md:mt-[5vw] md:aspect-[1504/760] md:rounded-[1.5vw]" />
      </div>

      <div className="px-[20px] py-[90px] md:px-[3vw] md:py-[10vw]">
        <Chip>Why {c.name} teams hire me</Chip>
        <Rise text="Senior quality. Freelance speed." className="mt-[18px] font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] md:mt-[1.5vw]" />
        <Fade className="mt-[34px] md:mt-[4.375vw]">
          <Panels items={c.why as [string, string][]} />
        </Fade>
      </div>

      <div data-tone="dark" className="bg-[#0A1612] px-[20px] py-[90px] text-white md:px-[3vw] md:py-[10vw]">
        <div className="flex flex-col items-start gap-[22px] md:flex-row md:items-end md:justify-between">
          <div>
            <Chip>{london ? 'Work for London clients' : 'Selected work'}</Chip>
            <Rise text={london ? 'Recent London projects.' : 'Recent Webflow projects.'} className="mt-[18px] font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] md:mt-[1.5vw]" />
            {!london && (
              <Fade delay={120}>
                <p className="mt-[14px] text-[17px] text-white/70 md:mt-[1.25vw] md:text-[max(15px,1.25vw)]">Real projects, built remotely for clients across the UK and beyond.</p>
              </Fade>
            )}
          </div>
          <Btn label="See all projects" href="#/work" tone="glow" />
        </div>
        <div className="mt-[34px] grid gap-[36px] md:mt-[5vw] md:grid-cols-[36.562vw_56.438vw] md:gap-x-[1vw]">
          {work.map((p) => (
            <WorkCard key={p.slug} p={p} />
          ))}
        </div>
      </div>

      <div className="bg-[#F1E9FE] px-[20px] py-[90px] md:px-[3vw] md:py-[10vw]">
        <Chip>{c.name} pricing guide</Chip>
        <Rise text={`What a Webflow site costs${london ? ' in London' : ''}.`} className="mt-[18px] font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] md:mt-[1.5vw]" />
        <Fade delay={120}>
          <p className="mt-[16px] max-w-[60ch] text-[17px] leading-[1.5] opacity-70 md:mt-[1.5vw] md:text-[max(15px,1.25vw)]">{london ? 'Agency ranges are typical market estimates.' : 'Starting prices are the same wherever you are. Every project gets a fixed quote within 24 hours of our call.'}</p>
        </Fade>
        <Versus head={['', london ? 'London agency' : '', 'Working with me']} rows={PRICES.map(([a, b, d]) => [a, london ? b : '', d])} />
      </div>

      <div className="px-[20px] py-[90px] md:px-[3vw] md:py-[10vw]">
        <Chip>Areas I work with</Chip>
        <Rise text={`Across ${c.name} and beyond.`} className="mt-[18px] font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] md:mt-[1.5vw]" />
        <ul className="mt-[34px] flex flex-wrap gap-[8px] md:mt-[3.75vw] md:gap-[0.75vw]">
          {c.areas.map((t, i) => (
            <li key={t}>
              <Fade delay={i * 60} y={50}>
                <span className="group relative block overflow-hidden rounded-full border border-[#0A1612]/15 bg-white px-[20px] py-[11px] font-medium leading-[1.15] tracking-[-0.03em] text-[22px] md:text-[max(20px,2vw)] md:px-[2.125vw] md:py-[1.125vw]">
                  <span aria-hidden="true" className="absolute inset-0 translate-y-[102%] rounded-[50%_50%_0_0/60%_60%_0_0] bg-[#C6F35B] transition-[transform,border-radius] duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:rounded-none" />
                  <span className="relative">{t}</span>
                </span>
              </Fade>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-[#F0EEE7] px-[20px] py-[90px] md:grid md:grid-cols-[40vw_1fr] md:px-[3vw] md:py-[10vw]">
        <div>
          <Chip>FAQ</Chip>
          <Rise text={'Before you\nget in touch.'} className="mt-[18px] font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] md:mt-[1.5vw]" />
        </div>
        <div className="mt-[30px] md:mt-0">
          <Faq items={c.asked as [string, string][]} />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-[8px] px-[20px] py-[44px] md:gap-[0.75vw] md:px-[3vw] md:py-[3.75vw]">
        <span className="mr-[8px] text-[15px] opacity-60 md:text-[max(15px,1.125vw)]">Also working with</span>
        {Object.entries(CITIES)
          .filter(([k]) => k !== key)
          .map(([k, o]) => (
            <a key={k} href={`#/webflow-developer-${k}`} className="rounded-full border border-[#0A1612]/15 bg-white px-[16px] py-[10px] text-[15px] font-medium transition-colors duration-300 hover:bg-[#C6F35B] md:text-[max(15px,1.0625vw)]">
              {o.name}
            </a>
          ))}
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

/** Panels side by side: the one you point at opens, turns yellow and shows its text. Stacked on phones. */
function Panels({ items }: { items: [string, string][] }) {
  const [hot, setHot] = useState(0);
  return (
    <div className="flex flex-col gap-[8px] md:h-[37.5vw] md:flex-row md:gap-[0.75vw]">
      {items.map(([title, text], i) => {
        const on = hot === i;
        return (
          <div
            key={title}
            data-tone="light"
            tabIndex={0}
            onPointerEnter={() => setHot(i)}
            onFocus={() => setHot(i)}
            onClick={() => setHot(i)}
            className={`relative min-w-0 overflow-hidden text-[#0A1612] rounded-[20px] outline-offset-[-6px] transition-[flex-grow,color] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] md:rounded-[1.5vw] md:[flex-basis:0] ${on ? 'md:[flex-grow:2]' : 'md:[flex-grow:1]'}`}
          >
            <span aria-hidden="true" className="absolute inset-0 rounded-[inherit] border border-[#0A1612]/10 bg-white" />
            <span aria-hidden="true" className="absolute inset-0 bg-[#E2FEC3] transition-[transform,border-radius] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ transform: on ? 'none' : 'translateY(102%)', borderRadius: on ? '0' : '50% 50% 0 0 / 40% 40% 0 0' }} />
            <div className="relative flex h-full flex-col justify-between p-[22px] md:absolute md:inset-0 md:p-[2vw]">
              <span className="font-['Archivo',sans-serif] font-[800] tracking-[-0.03em] [font-stretch:112%] text-[17px] opacity-60 md:text-[max(17px,1.5vw)]">0{i + 1}</span>
              <div>
                <h3 className="mt-[26px] font-medium leading-[1.08] tracking-[-0.035em] text-[28px] md:text-[max(26px,3vw)] md:mt-0 md:w-[16vw] ">
                  {title.split(' ').map((w, k) => (
                    <Fragment key={k}>
                      {k > 0 && ' '}
                      <span className="inline-block">{w}</span>
                    </Fragment>
                  ))}
                </h3>
                <div className={`grid transition-[grid-template-rows,opacity] duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[1fr] opacity-70 md:grid-rows-[0fr] md:opacity-0'}`}>
                  <p className="min-h-0 overflow-hidden text-[16px] leading-[1.5] md:w-[31.25vw] md:text-[max(17px,1.312vw)]">
                    <span className="block pt-[10px] md:pt-[1.125vw]">{text}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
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

/** Comparison: the black column opens from the bottom, rows light up under the cursor. */
function Versus({ head, rows }: { head: [string, string, string]; rows: [string, string, string][] }) {
  const [ref, on] = useInView<HTMLDivElement>(0.2);
  const show = on || reduced();
  const cell = 'grid grid-cols-2 items-center gap-x-[14px] md:grid-cols-[1fr_27.5vw_35vw] md:gap-0';
  return (
    <div ref={ref} className="relative mt-[30px] md:mt-[5vw]">
      <span aria-hidden="true" data-tone="dark" className="absolute inset-y-0 right-0 w-[calc(50%-1px)] rounded-[20px] bg-[#0A1612] md:w-[35vw] md:rounded-[1.5vw]" style={{ clipPath: show ? 'inset(0 0 0 0 round 10px)' : 'inset(100% 0 0 0 round 10px)', transition: show ? `clip-path 1200ms ${EASE}` : 'none' }} />
      <div className={`relative ${cell} py-[18px] font-medium leading-[1.15] tracking-[-0.03em] text-[22px] md:text-[max(20px,2vw)] md:py-[1.875vw] `}>
        <span className="hidden md:block" />
        <span className="opacity-60">{head[1]}</span>
        <span className="pl-[14px] text-[#E2FEC3] md:pl-[2.25vw]">{head[2]}</span>
      </div>
      {rows.map(([k, a, b], i) => (
        <div key={k} className="group relative border-t border-[#0A1612]/15">
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[calc(50%-13px)] origin-left scale-x-0 bg-white/60 transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-x-100 md:w-[calc(100%-35vw)]" />
          <div className={`relative ${cell} py-[14px] text-[15px] leading-[1.35] md:h-[6.5vw] md:py-0 md:text-[max(15px,1.25vw)]`}>
            <span className="col-span-2 mb-[6px] w-[46%] font-medium md:col-span-1 md:mb-0 md:w-auto md:pl-[0.5vw] md:text-[max(17px,1.5vw)]">{k}</span>
            <span className="opacity-65">{a}</span>
            <span className="flex items-center gap-[8px] pl-[14px] font-medium text-white md:gap-[1vw] md:pl-[2.25vw]" style={{ opacity: show ? 1 : 0, transition: show ? `opacity 700ms ${500 + i * 90}ms` : 'none' }}>
              <Tick className="hidden h-[1.125vw] w-[1.125vw] text-[#E2FEC3] md:block" />
              {b}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
