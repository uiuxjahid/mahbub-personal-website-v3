/** Service details: headline, picture under a curve, four panels, steps with a line that fills, side-by-side comparison, related work, questions. */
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
    <Shell id="service" tone="light" className="bg-[L] text-[#0A1612]">
      <div className="px-[20px] pb-[16px] pt-[108px] md:px-[48u] md:pt-[130u]">
        <div>
          <Fade y={0}>
            <a href="#/services" className="group -my-[10px] inline-flex items-center gap-[10px] py-[10px] text-[15px] font-medium md:text-[17u]">
              <Arrow className="h-[1.1em] w-[1.1em] rotate-180 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-[6px]" />
              All services
              <span className="opacity-50">/ {s.name}</span>
            </a>
          </Fade>
          <Rise as="h1" text={s.h1} gap={80} className="mt-[24px] ty-1 md:text-[min(132u,14.4vh)] md:mt-[34u] " />
          <div className="mt-[24px] flex flex-col gap-[26px] md:mt-[36u] md:flex-row md:items-end md:justify-between">
            <Fade delay={260}>
              <p className="max-w-[56ch] text-[17px] leading-[1.55] opacity-75 [text-wrap:pretty] md:text-[21u]">{s.lead}</p>
            </Fade>
            <Fade delay={340} className="flex flex-wrap gap-[10px] md:gap-[14u]">
              <Btn label="Book a free 20-min call" href={BOOK} />
              <Btn label={s.price} href="#/contact" tone="line" />
            </Fade>
          </div>
          <div className="mt-[40px] md:mt-[80u]">
            <Rule />
          </div>
          <dl className="grid grid-cols-2 gap-x-[16px] gap-y-[20px] py-[20px] md:grid-cols-4 md:gap-[24u] md:py-[28u]">
            {s.facts.map(([k, v]) => (
              <div key={k}>
                <dt className="text-[13px] opacity-55 md:text-[15u]">{k}</dt>
                <dd className="mt-[4px] text-[16px] font-medium md:mt-[6u] md:text-[20u]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Dome src={`${IMG}${s.img}.webp`} alt="" pos={s.pos} start={1.1} className="mt-[10px] aspect-[4/5] w-full rounded-[20px] md:mt-[16u] md:aspect-[1504/820] md:rounded-[24u]" />
      </div>

      <div data-tone="dark" className="mt-[70px] bg-[#0A1612] px-[20px] py-[90px] text-white md:mt-[140u] md:px-[48u] md:py-[170u]">
        <div className="flex flex-col gap-[20px] md:flex-row md:items-end md:justify-between">
          <div>
              <Chip>{s.whyLabel}</Chip>
              <Rise text={s.why} className="mt-[18px] ty-2 md:mt-[24u] md:max-w-[880u]" />
            </div>
          <Fade className="md:pb-[18u]">
            <p className="max-w-[42ch] text-[17px] leading-[1.5] text-white/70 md:text-[20u]">{s.whyText}</p>
          </Fade>
        </div>
        <Fade className="mt-[34px] md:mt-[80u]">
          <Panels items={s.reasons as [string, string][]} />
        </Fade>
        {s.foot && (
          <Fade className="mt-[12px]">
            <p data-tone="light" className="rounded-[20px] bg-[#EEF9D9] p-[24px] text-[17px] leading-[1.5] text-[K]/80 md:rounded-[24u] md:p-[32u] md:text-[21u]">{s.foot}</p>
          </Fade>
        )}
      </div>

      <div className="px-[20px] py-[90px] md:grid md:grid-cols-[600u_1fr] md:gap-x-[80u] md:px-[48u] md:py-[180u]">
        <div>
              <Chip>What’s included</Chip>
              <Rise text={s.got} className="mt-[18px] ty-2 md:mt-[24u] " />
              <Fade delay={120}>
                <p className="mt-[16px] max-w-[34ch] text-[17px] leading-[1.5] opacity-70 md:mt-[28u] md:text-[20u]">{INCLUDED}</p>
              </Fade>
            </div>
        <ul className="mt-[26px] md:mt-0 md:columns-2 md:gap-[40u]">
          {s.list.map((t, i) => (
            <li key={t} className="break-inside-avoid">
              <Fade delay={i * 60} y={24} className="flex items-center gap-[14px] border-t border-[#0A1612]/15 py-[17px] text-[17px] font-medium md:gap-[18u] md:py-[27u] md:text-[21u]">
                <Tick />
                {t}
              </Fade>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white px-[20px] py-[90px] md:grid md:grid-cols-[600u_1fr] md:gap-x-[80u] md:px-[48u] md:py-[180u]">
        <div>
          <div className="md:sticky md:top-[130u]">
            <div>
              <Chip>Process</Chip>
              <Rise text={s.how} className="mt-[18px] ty-2 md:mt-[24u] " />
            </div>
            <Fade delay={120}>
              <p className="mt-[16px] max-w-[36ch] text-[17px] leading-[1.5] opacity-70 md:mt-[28u] md:text-[20u]">{s.howText}</p>
            </Fade>
          </div>
        </div>
        <Steps items={s.steps as [string, string][]} />
      </div>

      <div className="bg-[V] px-[20px] py-[90px] md:px-[48u] md:py-[180u]">
        <div>
              <Chip>{s.vsLabel}</Chip>
              <Rise text={s.vs[0]} className="mt-[18px] ty-2 md:mt-[24u] md:max-w-[1100u]" />
            </div>
        <Versus head={s.vs as [string, string, string]} rows={s.rows as [string, string, string][]} />
      </div>

      <div data-tone="dark" className="bg-[#0A1612] px-[20px] py-[90px] text-white md:px-[48u] md:py-[170u]">
        <div className="flex flex-col items-start gap-[22px] md:flex-row md:items-end md:justify-between">
          <div>
              <Chip>Selected work</Chip>
              <Rise text={s.proof} className="mt-[18px] ty-2 md:mt-[24u] " />
              <Fade delay={120}>
                <p className="mt-[14px] text-[17px] text-white/70 md:mt-[20u] md:text-[20u]">Real Webflow projects where this service made the difference.</p>
              </Fade>
            </div>
          <Btn label="See all projects" href="#/work" tone="glow" />
        </div>
        <div className="mt-[34px] grid gap-[36px] md:mt-[80u] md:grid-cols-[585u_903u] md:gap-x-[16u]">
          {work.map((p) => (
            <WorkCard key={p.slug} p={p} />
          ))}
        </div>
      </div>

      <div className="px-[20px] py-[90px] md:grid md:grid-cols-[600u_1fr] md:gap-x-[80u] md:px-[48u] md:py-[180u]">
        <div>
          <Chip>FAQ</Chip>
          <Rise text={'Before you\nget in touch.'} className="mt-[18px] ty-2 md:mt-[24u]" />
          <Fade delay={120}>
            <p className="mt-[16px] text-[17px] opacity-70 md:mt-[28u] md:text-[20u]">Can’t see yours? Ask me on a free call.</p>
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
        <li key={t} className="relative pb-[44px] pl-[34px] transition-opacity duration-500 last:pb-0 md:min-h-[270u] md:pb-[60u] md:pl-[90u]">
          <span aria-hidden="true" className="absolute left-[1px] top-[0.6em] block h-[18px] w-[18px] rounded-full border-[2px] border-[#0A1612] bg-[Y2] text-[34px] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:h-[30u] md:w-[30u] md:text-[64u]" />
          <span className="ty-5 opacity-50 ">Step {i + 1}</span>
          <h3 className="mt-[4px] ty-3 md:mt-[8u] ">{t}</h3>
          <p className="mt-[8px] max-w-[44ch] text-[16px] leading-[1.5] opacity-70 md:mt-[14u] md:text-[21u]">{text}</p>
        </li>
      ))}
    </ol>
  );
}

