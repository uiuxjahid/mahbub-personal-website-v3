/** Location page: headline, picture under a curve, three panels, projects, price table, areas, questions, other cities. */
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
    <Shell id="city" tone="light" className="bg-[L] text-[K]">
      <div className="px-[20px] pb-[16px] pt-[108px] md:px-[48u] md:pt-[130u]">
        <Chip>Webflow developer · {c.name}</Chip>
        <Rise as="h1" text={c.h1} gap={80} className="mt-[24px] ty-1 md:mt-[34u] md:text-[min(132u,14.4vh)]" />
        <div className="mt-[24px] flex flex-col gap-[26px] md:mt-[36u] md:flex-row md:items-end md:justify-between">
          <Fade delay={260}>
            <p className="max-w-[56ch] text-[17px] leading-[1.55] opacity-75 [text-wrap:pretty] md:text-[21u]">{c.lead}</p>
          </Fade>
          <Fade delay={340} className="flex flex-wrap gap-[10px] md:gap-[14u]">
            <Btn label="Book a 20-min call" href={BOOK} />
            <Btn label={`Get a ${c.name} quote`} href="#/contact" tone="line" />
          </Fade>
        </div>
        <Dome src={`${IMG}${c.img}.webp`} alt="" start={1.1} className="mt-[44px] aspect-[4/5] w-full rounded-[20px] md:mt-[80u] md:aspect-[1504/760] md:rounded-[24u]" />
      </div>

      <div className="px-[20px] py-[90px] md:px-[48u] md:py-[160u]">
        <Chip>Why {c.name} teams hire me</Chip>
        <Rise text="Senior quality. Freelance speed." className="mt-[18px] ty-2 md:mt-[24u]" />
        <Fade className="mt-[34px] md:mt-[70u]">
          <Panels items={c.why as [string, string][]} />
        </Fade>
      </div>

      <div data-tone="dark" className="bg-[K] px-[20px] py-[90px] text-white md:px-[48u] md:py-[160u]">
        <div className="flex flex-col items-start gap-[22px] md:flex-row md:items-end md:justify-between">
          <div>
            <Chip>{london ? 'Work for London clients' : 'Selected work'}</Chip>
            <Rise text={london ? 'Recent London projects.' : 'Recent Webflow projects.'} className="mt-[18px] ty-2 md:mt-[24u]" />
            {!london && (
              <Fade delay={120}>
                <p className="mt-[14px] text-[17px] text-white/70 md:mt-[20u] md:text-[20u]">Real projects, built remotely for clients across the UK and beyond.</p>
              </Fade>
            )}
          </div>
          <Btn label="See all projects" href="#/work" tone="glow" />
        </div>
        <div className="mt-[34px] grid gap-[36px] md:mt-[80u] md:grid-cols-[585u_903u] md:gap-x-[16u]">
          {work.map((p) => (
            <WorkCard key={p.slug} p={p} />
          ))}
        </div>
      </div>

      <div className="bg-[V] px-[20px] py-[90px] md:px-[48u] md:py-[160u]">
        <Chip>{c.name} pricing guide</Chip>
        <Rise text={`What a Webflow site costs${london ? ' in London' : ''}.`} className="mt-[18px] ty-2 md:mt-[24u]" />
        <Fade delay={120}>
          <p className="mt-[16px] max-w-[60ch] text-[17px] leading-[1.5] opacity-70 md:mt-[24u] md:text-[20u]">{london ? 'Agency ranges are typical market estimates.' : 'Starting prices are the same wherever you are. Every project gets a fixed quote within 24 hours of our call.'}</p>
        </Fade>
        <Versus head={['', london ? 'London agency' : '', 'Working with me']} rows={PRICES.map(([a, b, d]) => [a, london ? b : '', d])} />
      </div>

      <div className="px-[20px] py-[90px] md:px-[48u] md:py-[160u]">
        <Chip>Areas I work with</Chip>
        <Rise text={`Across ${c.name} and beyond.`} className="mt-[18px] ty-2 md:mt-[24u]" />
        <ul className="mt-[34px] flex flex-wrap gap-[8px] md:mt-[60u] md:gap-[12u]">
          {c.areas.map((t, i) => (
            <li key={t}>
              <Fade delay={i * 60} y={50}>
                <span className="group relative block overflow-hidden rounded-full border border-[K]/15 bg-white px-[20px] py-[11px] ty-4 md:px-[34u] md:py-[18u]">
                  <span aria-hidden="true" className="absolute inset-0 translate-y-[102%] rounded-[50%_50%_0_0/60%_60%_0_0] bg-[Y2] transition-[transform,border-radius] duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:rounded-none" />
                  <span className="relative">{t}</span>
                </span>
              </Fade>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-[S] px-[20px] py-[90px] md:grid md:grid-cols-[640u_1fr] md:px-[48u] md:py-[160u]">
        <div>
          <Chip>FAQ</Chip>
          <Rise text={'Before you\nget in touch.'} className="mt-[18px] ty-2 md:mt-[24u]" />
        </div>
        <div className="mt-[30px] md:mt-0">
          <Faq items={c.asked as [string, string][]} />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-[8px] px-[20px] py-[44px] md:gap-[12u] md:px-[48u] md:py-[60u]">
        <span className="mr-[8px] text-[15px] opacity-60 md:text-[18u]">Also working with</span>
        {Object.entries(CITIES)
          .filter(([k]) => k !== key)
          .map(([k, o]) => (
            <a key={k} href={`#/webflow-developer-${k}`} className="rounded-full border border-[K]/15 bg-white px-[16px] py-[10px] text-[15px] font-medium transition-colors duration-300 hover:bg-[Y2] md:text-[max(15px,17u)]">
              {o.name}
            </a>
          ))}
      </div>
    </Shell>
  );
}
