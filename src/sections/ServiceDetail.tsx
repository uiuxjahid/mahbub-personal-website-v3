/**
 * Service details: headline, picture under a curve, four panels, steps with a line that fills, side-by-side comparison, related work, questions.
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

type Info = {
  name: string; img: string; pos: string; label: string; h1: string; lead: string; price: string;
  facts: string[][];
  whyLabel: string; why: string; whyText: string; reasons: string[][]; foot: string;
  got: string; list: string[];
  how: string; howText: string; steps: string[][];
  vsLabel: string; vs: string[]; rows: string[][];
  proof: string; work: string[];
  asked: string[][];
};
const INFO: Record<string, Info> = {
  "webflow-development": {
    "name": "Webflow development",
    "img": "cables",
    "pos": "50% 60%",
    "price": "Get a fixed quote",
    "label": "Webflow development · Lumos framework",
    "h1": "Webflow sites that stay fast, ^clean ^and ^easy ^to ^grow.",
    "lead": "Custom Webflow development on the Lumos framework, from SaaS sites to advanced GSAP interactions. You work one-to-one with a Certified Webflow Partner, and your team gets a site they can edit without breaking it.",
    "facts": [
      [
        "Typical timeline",
        "2–3 weeks"
      ],
      [
        "Pricing",
        "Fixed quote"
      ],
      [
        "Toolkit",
        "Webflow · Lumos · GSAP"
      ],
      [
        "Rating",
        "Upwork Top Rated"
      ]
    ],
    "whyLabel": "Why Lumos",
    "why": "Messy classes and slow pages cost you leads.",
    "whyText": "Many Webflow sites end up with tangled classes, awkward breakpoints and slow load times. Lumos fixes that at the foundation.",
    "reasons": [
      [
        "Truly fluid responsive",
        "Fluid sizing with clamp() so every screen size looks intentional, not squeezed."
      ],
      [
        "Clean, scalable structure",
        "A modular global system with clear classes, so new pages take hours, not days."
      ],
      [
        "Fast Core Web Vitals",
        "Lightweight native CSS with no redundant classes. Faster pages rank and convert better."
      ],
      [
        "Easy team handoff",
        "A standard framework any modern Webflow developer can pick up. No lock-in."
      ]
    ],
    "foot": "",
    "got": "Everything your build needs.",
    "list": [
      "Lumos global styles & variables",
      "Responsive build on every breakpoint",
      "CMS, integrations & custom code",
      "GSAP & Webflow interactions",
      "SEO, AEO & launch checklist",
      "Video walkthrough for your team"
    ],
    "how": "Five steps from blueprint to launch.",
    "howText": "You get a staging link from week one, so you see progress, not promises.",
    "steps": [
      [
        "Architecture & CMS blueprint",
        "CMS relationships, templates and page structure mapped first."
      ],
      [
        "Lumos style setup",
        "Fluid type, colour variables, spacing tokens and utilities."
      ],
      [
        "Responsive build",
        "Every page built accurately on desktop, tablet and mobile."
      ],
      [
        "Code & interactions",
        "GSAP, CMS filters, webhooks and custom JavaScript."
      ],
      [
        "SEO, AEO & launch",
        "Schema, redirects, Search Console and a managed launch."
      ]
    ],
    "vsLabel": "The difference",
    "vs": [
      "A typical build vs a Lumos build.",
      "Typical Webflow build",
      "My Lumos build"
    ],
    "rows": [
      [
        "Class structure",
        "Tangled, hard to edit",
        "Modular & documented"
      ],
      [
        "Responsive",
        "Fixed breakpoints",
        "Fluid on every screen"
      ],
      [
        "Page speed",
        "Heavy & slow",
        "Lean Core Web Vitals"
      ],
      [
        "Integrations",
        "Plugins & hacks",
        "HubSpot, Zapier, Make, Finsweet"
      ],
      [
        "Hand-off",
        "Locked to one dev",
        "Any developer can take over"
      ]
    ],
    "proof": "Recent Webflow builds.",
    "work": [
      "actuways",
      "tableside"
    ],
    "asked": [
      [
        "How long does a custom Webflow site take?",
        "A 5–10 page site usually takes 2–3 weeks. Larger SaaS or enterprise builds take 3–5 weeks."
      ],
      [
        "What is the Lumos framework and why use it?",
        "Lumos is a modular global system for Webflow with clear classes and fluid sizing. It keeps pages fast, makes new pages quicker to build and means any modern Webflow developer can pick the site up later."
      ],
      [
        "Will my team be able to edit the site?",
        "Yes. The CMS is set up for your team to edit, the structure is clean, and you get a video walkthrough at handover."
      ],
      [
        "Can you handle custom code and API integrations?",
        "Yes. That includes GSAP, CMS filters, webhooks and custom JavaScript, plus integrations such as HubSpot, Zapier, Make and Finsweet."
      ],
      [
        "Why Webflow over WordPress?",
        "No plugin updates to keep on top of, a global CDN for faster pages, and a visual editor your team can use without breaking layouts."
      ]
    ]
  },
  "figma-to-webflow": {
    "name": "Figma to Webflow",
    "img": "wireframes",
    "pos": "50% 50%",
    "price": "From £1,800",
    "label": "Figma to Webflow",
    "h1": "Your Figma design, ^live ^in ^Webflow. ^Exactly.",
    "lead": "I turn your Figma files into pixel-perfect, fast Webflow websites. No agency account managers, no telephone games: you work directly with the Certified Webflow Partner building your site.",
    "facts": [
      [
        "Typical timeline",
        "2–3 weeks"
      ],
      [
        "Pricing",
        "Fixed quote"
      ],
      [
        "Toolkit",
        "Figma · Webflow · GSAP"
      ],
      [
        "Rating",
        "Upwork Top Rated"
      ]
    ],
    "whyLabel": "Why hire me",
    "why": "Your approved design is exactly what goes live.",
    "whyText": "Most Figma builds lose detail in development. Spacing drifts, animations get dropped and the CMS is an afterthought.",
    "reasons": [
      [
        "Pixel-perfect precision",
        "Type, spacing and layout matched to your Figma file on every breakpoint."
      ],
      [
        "Direct communication",
        "No agency layers. You message the person writing the code."
      ],
      [
        "SEO & AEO built in",
        "Semantic HTML, clean structure and schema for Google and AI search."
      ],
      [
        "White-label for agencies",
        "A quiet, reliable Webflow team for UK design agencies, under your brand."
      ]
    ],
    "foot": "",
    "got": "From Figma file to live site.",
    "list": [
      "Pixel-perfect, responsive Webflow build",
      "Style guide built from your design system",
      "CMS collections your team can edit",
      "GSAP & Webflow interactions",
      "SEO & AEO foundations",
      "Cross-browser QA, launch & video handover"
    ],
    "how": "Five clear steps to launch.",
    "howText": "You get a staging link early and review real pages, not screenshots.",
    "steps": [
      [
        "Asset audit & export",
        "Figma file reviewed, layers organised, assets optimised."
      ],
      [
        "Style guide setup",
        "Type, colours and sizing built from your design system."
      ],
      [
        "Responsive build",
        "Fluid CSS so pages look sharp on every screen."
      ],
      [
        "CMS integration",
        "Blog, portfolio or dynamic pages your team can manage."
      ],
      [
        "QA & launch",
        "Cross-browser testing, speed tuning and handover."
      ]
    ],
    "vsLabel": "The difference",
    "vs": [
      "Agency handoff vs working with me.",
      "Typical agency",
      "Working with me"
    ],
    "rows": [
      [
        "Who you talk to",
        "Account manager",
        "The developer"
      ],
      [
        "Matches the design",
        "Close enough",
        "Pixel-perfect"
      ],
      [
        "Timeline",
        "6–8 weeks",
        "2–3 weeks"
      ],
      [
        "SEO & schema",
        "Extra cost",
        "Included"
      ],
      [
        "Overheads in price",
        "Yes",
        "None"
      ]
    ],
    "proof": "Figma files, brought to life.",
    "work": [
      "rosora",
      "tableside"
    ],
    "asked": [
      [
        "How long does Figma to Webflow take?",
        "Most builds take 2–3 weeks. Complex GSAP animation or large CMS builds take 4–5 weeks."
      ],
      [
        "Will it look exactly like my Figma design?",
        "That is the aim. Type, spacing and layout are matched to your Figma file on every breakpoint, and you review real pages on a staging link before launch."
      ],
      [
        "Is SEO included?",
        "Yes. Semantic HTML, clean structure, schema and SEO & AEO foundations are part of the build."
      ],
      [
        "Can you add complex animations?",
        "Yes. GSAP and Webflow interactions are part of the build. Complex animation can take a build to 4–5 weeks."
      ],
      [
        "Do you offer white-label for agencies?",
        "Yes. I work as a quiet Webflow team for UK design agencies, under your brand. See the For agencies page."
      ],
      [
        "What do you need to start?",
        "Your Figma file. Share the link on a free 20-minute call and you get a clear price and timeline within 24 hours."
      ]
    ]
  },
  "wordpress-to-webflow-migration": {
    "name": "WordPress to Webflow migration",
    "img": "box",
    "pos": "50% 60%",
    "price": "From £2,500",
    "label": "SEO-safe Webflow migration",
    "h1": "Move to Webflow. ^Keep ^every ^ranking.",
    "lead": "I move UK businesses, agencies and scale-ups from WordPress (or Wix and Squarespace) to Webflow. Every post, page and CMS entry transferred cleanly, with rankings, backlinks and organic traffic protected.",
    "facts": [
      [
        "Typical timeline",
        "2–4 weeks"
      ],
      [
        "Pricing",
        "Fixed quote"
      ],
      [
        "Toolkit",
        "Webflow · GA4 · Search Console"
      ],
      [
        "Downtime",
        "None planned"
      ]
    ],
    "whyLabel": "Why UK businesses switch",
    "why": "Less maintenance. Faster pages. More leads.",
    "whyText": "Stop paying for plugin updates, security fixes and a site your marketing team is scared to touch.",
    "reasons": [
      [
        "No plugin headaches",
        "No fragile updates that break your layout or leave security holes open."
      ],
      [
        "Faster performance",
        "A global CDN improves Core Web Vitals and page speed out of the box."
      ],
      [
        "Visual editing",
        "Publish blogs and landing pages yourself, without waiting on a developer."
      ],
      [
        "SEO carried over",
        "Rankings benchmarked, every URL redirected, traffic monitored after launch."
      ]
    ],
    "foot": "One missed URL can undo years of SEO work. That’s why every migration follows the same checklist, from first audit to post-launch monitoring.",
    "got": "A migration that protects your SEO.",
    "list": [
      "SEO benchmark & site audit",
      "Clean content & CMS transfer",
      "1:1 301 redirect map",
      "On-page SEO clean-up (headings, meta, alt text)",
      "Staging QA, GA4 & Search Console",
      "Post-launch traffic monitoring"
    ],
    "how": "My SEO-safe migration framework.",
    "howText": "Built and tested on staging. Your live site stays up until you approve the switch.",
    "steps": [
      [
        "Benchmark & audit",
        "Rankings, sitemap URLs and backlinks recorded; high-value pages flagged."
      ],
      [
        "Clean CMS transfer",
        "Content mapped into Webflow CMS without shortcodes or bloated HTML."
      ],
      [
        "On-page SEO & redirects",
        "Headings, meta and alt text optimised; 1:1 redirect map built."
      ],
      [
        "QA, launch & monitor",
        "Staging checks, tracking set up, traffic watched after launch."
      ]
    ],
    "vsLabel": "Before vs after",
    "vs": [
      "WordPress vs Webflow.",
      "WordPress",
      "Webflow"
    ],
    "rows": [
      [
        "Plugin updates",
        "Constant",
        "None needed"
      ],
      [
        "Security",
        "Your problem",
        "Managed"
      ],
      [
        "Page speed",
        "Often slow",
        "Global CDN"
      ],
      [
        "Editing",
        "Breaks layouts",
        "Safe visual editor"
      ],
      [
        "Hosting, SSL, backups",
        "Separate",
        "Included"
      ]
    ],
    "proof": "Sites moved without losing ground.",
    "work": [
      "rapid-retail",
      "day-one-clinic"
    ],
    "asked": [
      [
        "Will migrating affect my Google rankings?",
        "Some short-term movement is normal. Benchmarking, 1:1 redirects and faster pages protect rankings, and many sites improve once settled."
      ],
      [
        "Can you transfer all my blog posts and images?",
        "Yes. Every post, page and CMS entry is transferred cleanly into the Webflow CMS, without shortcodes or bloated HTML."
      ],
      [
        "Will there be downtime?",
        "None planned. The site is built and tested on staging, and your live site stays up until you approve the switch."
      ],
      [
        "Do you migrate from Wix or Squarespace?",
        "Yes. I move sites from WordPress, Wix and Squarespace to Webflow."
      ]
    ]
  },
  "webflow-seo-aeo": {
    "name": "Webflow SEO & AEO",
    "img": "lens",
    "pos": "50% 45%",
    "price": "Audit from £750",
    "label": "Webflow SEO & AEO",
    "h1": "SEO gets you ranked. ^AEO ^gets ^you ^quoted.",
    "lead": "People still use Google, but more are asking ChatGPT, Perplexity and AI Overviews and trusting the answer. I optimise Webflow sites to rank on Google and become the source those AI answers draw from.",
    "facts": [
      [
        "Typical timeline",
        "2–3 weeks"
      ],
      [
        "Pricing",
        "Fixed quote"
      ],
      [
        "Toolkit",
        "Search Console · GA4 · Schema"
      ],
      [
        "Rating",
        "Upwork Top Rated"
      ]
    ],
    "whyLabel": "Core pillars",
    "why": "Visibility is engineered, not accidental.",
    "whyText": "A beautiful Webflow site won’t sell if Google and AI tools can’t understand it. I start with the foundations.",
    "reasons": [
      [
        "Technical SEO",
        "Semantic HTML, indexing, sitemaps, canonicals and redirects so every key page is crawled."
      ],
      [
        "Schema & entities",
        "JSON-LD for your business, services, FAQs and articles, so you’re recognised as a clear entity."
      ],
      [
        "Answer formatting",
        "Questions with direct answers that AI tools and featured snippets can quote."
      ],
      [
        "Speed & Core Web Vitals",
        "Compressed images, lean code and fast hosting for better rankings and conversions."
      ]
    ],
    "foot": "",
    "got": "From one-off audit to full overhaul.",
    "list": [
      "Technical SEO audit & prioritised fixes",
      "Core Web Vitals & speed tuning",
      "On-page SEO: titles, meta, headings, links",
      "Schema markup (JSON-LD)",
      "Local SEO & location pages",
      "AI search visibility (FAQ, entities)",
      "Search Console & GA4 set-up and reporting"
    ],
    "how": "Find the gaps. Fix them. Track results.",
    "howText": "A baseline first, so you can see exactly what changed.",
    "steps": [
      [
        "Audit & benchmark",
        "Rankings, traffic, crawl errors and Core Web Vitals recorded."
      ],
      [
        "Keyword & question research",
        "What customers search on Google and ask AI tools, mapped to pages."
      ],
      [
        "Technical fixes",
        "Speed, indexing, redirects, canonicals and sitemaps fixed."
      ],
      [
        "Schema & structure",
        "JSON-LD, headings, FAQs and internal links set up."
      ],
      [
        "Track & report",
        "Search Console and GA4 report with next steps."
      ]
    ],
    "vsLabel": "SEO vs AEO",
    "vs": [
      "Rank on Google and get cited by AI.",
      "SEO only",
      "SEO + AEO with me"
    ],
    "rows": [
      [
        "Google rankings",
        "Yes",
        "Yes"
      ],
      [
        "ChatGPT & Perplexity answers",
        "Rarely",
        "Optimised"
      ],
      [
        "Google AI Overviews",
        "Not targeted",
        "Targeted"
      ],
      [
        "FAQ & entity schema",
        "Basic",
        "Full"
      ],
      [
        "Reporting",
        "Traffic only",
        "Traffic + enquiries"
      ]
    ],
    "proof": "Webflow sites built to be found.",
    "work": [
      "actuways",
      "earth-security"
    ],
    "asked": [
      [
        "What is AEO and how is it different from SEO?",
        "SEO helps your pages rank in Google. AEO helps AI tools understand your content and quote it as the answer. Both rely on clean structure, schema and helpful content."
      ],
      [
        "Can you guarantee first-page rankings?",
        "No honest SEO can. What you get is a baseline first, prioritised fixes and reporting, so you can see exactly what changed."
      ],
      [
        "Isn’t SEO included in your builds?",
        "On-page SEO and schema are part of every build. This service is for audits and overhauls, including sites that were not built by me."
      ],
      [
        "What is schema markup?",
        "Schema is JSON-LD code that tells Google and AI tools what your business, services, FAQs and articles are, so you’re recognised as a clear entity."
      ]
    ]
  },
  "webflow-design": {
    "name": "UI/UX & web design",
    "img": "blocks",
    "pos": "50% 50%",
    "price": "Design + build from £4,500",
    "label": "UI/UX & Webflow web design",
    "h1": "Design that turns visitors ^into ^customers.",
    "lead": "Great design isn’t just about looks. As a UK-based UI/UX designer, I design intuitive, accessible websites and products around your users and your bottom line, then build them in Webflow so nothing gets lost.",
    "facts": [
      [
        "Typical timeline",
        "2–4 weeks design"
      ],
      [
        "Pricing",
        "Fixed quote"
      ],
      [
        "Toolkit",
        "Figma · Webflow"
      ],
      [
        "Rating",
        "Upwork Top Rated"
      ]
    ],
    "whyLabel": "My approach",
    "why": "Every screen should earn its place.",
    "whyText": "Every design decision serves a purpose: build trust, remove friction, or move people to the action that matters to your business.",
    "reasons": [
      [
        "User-centric UX",
        "Audience research, clear user flows and wireframes that guide people to convert."
      ],
      [
        "Visual UI design",
        "On-brand interfaces where type, colour and micro-interactions build trust."
      ],
      [
        "Prototype first",
        "Click through an interactive Figma prototype and give feedback before any build."
      ],
      [
        "Design systems",
        "Component libraries that keep your brand consistent and make future pages faster."
      ]
    ],
    "foot": "",
    "got": "From research to developer-ready.",
    "list": [
      "Research & competitor review",
      "User flows & wireframes",
      "High-fidelity UI design in Figma",
      "Interactive prototype",
      "Design system & handoff",
      "Optional: Webflow build by me"
    ],
    "how": "A clear path from users to launch.",
    "howText": "You see wireframes before visuals and a prototype before any build.",
    "steps": [
      [
        "Discovery & research",
        "Goals, competitors and user needs, so we solve the right problem."
      ],
      [
        "Flows & wireframes",
        "Page structure and journeys mapped before visual design."
      ],
      [
        "Visual design",
        "High-fidelity Figma screens with your brand applied."
      ],
      [
        "Prototype & handoff",
        "Interactive prototype, then organised files and a design system."
      ]
    ],
    "vsLabel": "Why one person",
    "vs": [
      "Agency or freelancer vs designer who builds.",
      "Separate designer & developer",
      "Design + build with me"
    ],
    "rows": [
      [
        "Live site matches design",
        "Often drifts",
        "Pixel-perfect"
      ],
      [
        "Communication",
        "Two people, handovers",
        "One point of contact"
      ],
      [
        "Designed for Webflow",
        "Not always",
        "From day one"
      ],
      [
        "Agency overheads",
        "Included in price",
        "None"
      ],
      [
        "Invoices",
        "Two",
        "One fixed price"
      ]
    ],
    "proof": "Designed around real users.",
    "work": [
      "day-one-clinic",
      "compound"
    ],
    "asked": [
      [
        "What’s the difference between UI and UX design?",
        "UX is how it works: the structure and flow. UI is how it looks: colour, type and buttons. You need both to convert."
      ],
      [
        "Can you design without building?",
        "Yes. The Webflow build is optional, and you get organised files and a design system for handoff."
      ],
      [
        "Do you do research before designing?",
        "Yes. Every project starts with discovery: goals, competitors and user needs, so we solve the right problem."
      ],
      [
        "Will it work on mobile?",
        "Yes. Designs are built to be developer-ready, and the Webflow build is responsive on every device."
      ]
    ]
  }
};
const INCLUDED = 'Fixed quote after a free call. No hourly billing, no surprises.';

export default function ServiceDetail({ slug = 'figma-to-webflow' }: { slug?: string }) {
  const s = INFO[slug] ?? INFO['figma-to-webflow'];
  const work = s.work.map((w) => PROJECTS.find((p) => p.slug === w) ?? PROJECTS[0]);
  return (
    <Shell id="service" tone="light" className="bg-[#F6F4EF] text-[#0A1612]">
      <div className="px-[20px] pb-[16px] pt-[108px] md:px-[3vw] md:pt-[8.125vw]">
        <div>
          <Fade y={0}>
            <a href="#/services" className="group -my-[10px] inline-flex items-center gap-[10px] py-[10px] text-[15px] font-medium md:text-[max(15px,1.062vw)]">
              <Arrow className="h-[1.1em] w-[1.1em] rotate-180 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-[6px]" />
              All services
              <span className="opacity-50">/ {s.name}</span>
            </a>
          </Fade>
          <Rise as="h1" text={s.h1} gap={80} className="mt-[24px] font-medium leading-[1.02] tracking-[-0.045em] text-[12.6vw] md:text-[8.25vw] md:text-[min(8.25vw,14.4vh)] md:mt-[2.125vw] " />
          <div className="mt-[24px] flex flex-col gap-[26px] md:mt-[2.25vw] md:flex-row md:items-end md:justify-between">
            <Fade delay={260}>
              <p className="max-w-[56ch] text-[17px] leading-[1.55] opacity-75 [text-wrap:pretty] md:text-[max(17px,1.312vw)]">{s.lead}</p>
            </Fade>
            <Fade delay={340} className="flex flex-wrap gap-[10px] md:gap-[0.875vw]">
              <Btn label="Book a free 20-min call" href={BOOK} />
              <Btn label={s.price} href="#/contact" tone="line" />
            </Fade>
          </div>
          <div className="mt-[40px] md:mt-[5vw]">
            <Rule />
          </div>
          <dl className="grid grid-cols-2 gap-x-[16px] gap-y-[20px] py-[20px] md:grid-cols-4 md:gap-[1.5vw] md:py-[1.75vw]">
            {s.facts.map(([k, v]) => (
              <div key={k}>
                <dt className="text-[13px] opacity-55 md:text-[max(13px,0.9375vw)]">{k}</dt>
                <dd className="mt-[4px] text-[16px] font-medium md:mt-[0.375vw] md:text-[max(15px,1.25vw)]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Dome src={`${IMG}${s.img}.webp`} alt="" pos={s.pos} start={1.1} className="mt-[10px] aspect-[4/5] w-full rounded-[20px] md:mt-[1vw] md:aspect-[1504/820] md:rounded-[1.5vw]" />
      </div>

      <div data-tone="dark" className="mt-[70px] bg-[#0A1612] px-[20px] py-[90px] text-white md:mt-[8.75vw] md:px-[3vw] md:py-[10.625vw]">
        <div className="flex flex-col gap-[20px] md:flex-row md:items-end md:justify-between">
          <div>
              <Chip>{s.whyLabel}</Chip>
              <Rise text={s.why} className="mt-[18px] font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] md:mt-[1.5vw] md:max-w-[55vw]" />
            </div>
          <Fade className="md:pb-[1.125vw]">
            <p className="max-w-[42ch] text-[17px] leading-[1.5] text-white/70 md:text-[max(15px,1.25vw)]">{s.whyText}</p>
          </Fade>
        </div>
        <Fade className="mt-[34px] md:mt-[5vw]">
          <Panels items={s.reasons as [string, string][]} />
        </Fade>
        {s.foot && (
          <Fade className="mt-[12px]">
            <p data-tone="light" className="rounded-[20px] bg-[#EEF9D9] p-[24px] text-[17px] leading-[1.5] text-[#0A1612]/80 md:rounded-[1.5vw] md:p-[2vw] md:text-[max(17px,1.312vw)]">{s.foot}</p>
          </Fade>
        )}
      </div>

      <div className="px-[20px] py-[90px] md:grid md:grid-cols-[37.5vw_1fr] md:gap-x-[5vw] md:px-[3vw] md:py-[11.25vw]">
        <div>
              <Chip>What’s included</Chip>
              <Rise text={s.got} className="mt-[18px] font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] md:mt-[1.5vw] " />
              <Fade delay={120}>
                <p className="mt-[16px] max-w-[34ch] text-[17px] leading-[1.5] opacity-70 md:mt-[1.75vw] md:text-[max(15px,1.25vw)]">{INCLUDED}</p>
              </Fade>
            </div>
        <ul className="mt-[26px] md:mt-0 md:columns-2 md:gap-[2.5vw]">
          {s.list.map((t, i) => (
            <li key={t} className="break-inside-avoid">
              <Fade delay={i * 60} y={24} className="flex items-center gap-[14px] border-t border-[#0A1612]/15 py-[17px] text-[17px] font-medium md:gap-[1.125vw] md:py-[1.6875vw] md:text-[max(17px,1.312vw)]">
                <Tick />
                {t}
              </Fade>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white px-[20px] py-[90px] md:grid md:grid-cols-[37.5vw_1fr] md:gap-x-[5vw] md:px-[3vw] md:py-[11.25vw]">
        <div>
          <div className="md:sticky md:top-[8.125vw]">
            <div>
              <Chip>Process</Chip>
              <Rise text={s.how} className="mt-[18px] font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] md:mt-[1.5vw] " />
            </div>
            <Fade delay={120}>
              <p className="mt-[16px] max-w-[36ch] text-[17px] leading-[1.5] opacity-70 md:mt-[1.75vw] md:text-[max(15px,1.25vw)]">{s.howText}</p>
            </Fade>
          </div>
        </div>
        <Steps items={s.steps as [string, string][]} />
      </div>

      <div className="bg-[#F1E9FE] px-[20px] py-[90px] md:px-[3vw] md:py-[11.25vw]">
        <div>
              <Chip>{s.vsLabel}</Chip>
              <Rise text={s.vs[0]} className="mt-[18px] font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] md:mt-[1.5vw] md:max-w-[68.75vw]" />
            </div>
        <Versus head={s.vs as [string, string, string]} rows={s.rows as [string, string, string][]} />
      </div>

      <div data-tone="dark" className="bg-[#0A1612] px-[20px] py-[90px] text-white md:px-[3vw] md:py-[10.625vw]">
        <div className="flex flex-col items-start gap-[22px] md:flex-row md:items-end md:justify-between">
          <div>
              <Chip>Selected work</Chip>
              <Rise text={s.proof} className="mt-[18px] font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] md:mt-[1.5vw] " />
              <Fade delay={120}>
                <p className="mt-[14px] text-[17px] text-white/70 md:mt-[1.25vw] md:text-[max(15px,1.25vw)]">Real Webflow projects where this service made the difference.</p>
              </Fade>
            </div>
          <Btn label="See all projects" href="#/work" tone="glow" />
        </div>
        <div className="mt-[34px] grid gap-[36px] md:mt-[5vw] md:grid-cols-[36.562vw_56.438vw] md:gap-x-[1vw]">
          {work.map((p) => (
            <WorkCard key={p.slug} p={p} />
          ))}
        </div>
      </div>

      <div className="px-[20px] py-[90px] md:grid md:grid-cols-[37.5vw_1fr] md:gap-x-[5vw] md:px-[3vw] md:py-[11.25vw]">
        <div>
          <Chip>FAQ</Chip>
          <Rise text={'Before you\nget in touch.'} className="mt-[18px] font-medium leading-[1.04] tracking-[-0.04em] text-[40px] md:text-[max(40px,5.25vw)] md:mt-[1.5vw]" />
          <Fade delay={120}>
            <p className="mt-[16px] text-[17px] opacity-70 md:mt-[1.75vw] md:text-[max(15px,1.25vw)]">Can’t see yours? Ask me on a free call.</p>
          </Fade>
        </div>
        <div className="mt-[30px] md:mt-0">
          <Faq items={s.asked as [string, string][]} />
        </div>
      </div>
    </Shell>
  );
}

/** Steps on a line that fills with the scroll; every step wakes up when the line reaches it. */
function Steps({ items }: { items: [string, string][] }) {
  const ref = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  useFrame(ref, (el) => {
    const r = el.getBoundingClientRect();
    const y = window.innerHeight * 0.62;
    const p = reduced() ? 1 : clamp((y - r.top) / r.height);
    if (bar.current) bar.current.style.transform = `scaleY(${p.toFixed(4)})`;
    el.querySelectorAll<HTMLElement>('li').forEach((li) => {
      const on = reduced() || li.getBoundingClientRect().top + li.offsetHeight * 0.2 < y;
      li.style.opacity = on ? '1' : '0.22';
      (li.firstElementChild as HTMLElement).style.transform = `translate(-50%,-50%) scale(${on ? 1 : 0.4})`;
    });
  });
  return (
    <ol ref={ref} className="relative ml-[8px] mt-[34px] md:ml-0 md:mt-0">
      <span aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-[2px] bg-[#0A1612]/15" />
      <span ref={bar} aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-[2px] origin-top bg-[#0A1612]" />
      {items.map(([t, text], i) => (
        <li key={t} className="relative pb-[44px] pl-[34px] transition-opacity duration-500 last:pb-0 md:min-h-[16.875vw] md:pb-[3.75vw] md:pl-[5.625vw]">
          <span aria-hidden="true" className="absolute left-[1px] top-[0.6em] block h-[18px] w-[18px] rounded-full border-[2px] border-[#0A1612] bg-[#C6F35B] text-[34px] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:h-[1.875vw] md:w-[1.875vw] md:text-[4vw]" />
          <span className="font-medium leading-[1.3] tracking-[-0.02em] text-[17px] md:text-[max(15px,1.375vw)] opacity-50 ">Step {i + 1}</span>
          <h3 className="mt-[4px] font-medium leading-[1.08] tracking-[-0.035em] text-[28px] md:text-[max(26px,3vw)] md:mt-[0.5vw] ">{t}</h3>
          <p className="mt-[8px] max-w-[44ch] text-[16px] leading-[1.5] opacity-70 md:mt-[0.875vw] md:text-[max(17px,1.312vw)]">{text}</p>
        </li>
      ))}
    </ol>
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

/** Hairline that draws itself from the left. */
function Rule({ className = 'bg-current opacity-30' }: { className?: string }) {
  const [ref, on] = useInView<HTMLDivElement>(0);
  const base = useWait();
  return (
    <div ref={ref}>
      <div className={`h-px w-full origin-left ${className}`} style={{ transform: on || reduced() ? 'none' : 'scaleX(0)', transition: on ? `transform 1500ms ${EASE} ${base + 200}ms` : 'none' }} />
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
