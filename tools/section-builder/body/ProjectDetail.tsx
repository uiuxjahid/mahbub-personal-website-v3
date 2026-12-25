/** Project details: centred name, cover that grows to full width, pinned facts beside the story, pictures that open under a curve. */
type Case = { client: string; live: string; url?: string; fonts: string; work: string; palette: string[]; lead: string; text: string; need: string[]; approach: string[]; result: string };
const CASES: Record<string, Case> = {
  rosora: {
    client: 'Rosora', live: 'October 2026', url: 'rosorahealth.co.uk', fonts: 'Recoleta, Manrope', work: 'Design, Webflow build, CMS',
    palette: ['#052C63', '#0A959C', '#E94F4F', '#FFFFFF'],
    lead: 'A calm, clear platform for a UK neurodiversity practice.',
    text: 'Rosora offers adult and child ADHD, autism and combined assessments, alongside individual, workplace and Access to Work coaching.',
    need: ['Turn complex clinical pathways and funding options into one clear journey.', 'Keep adult and child pathways, coaching packages and Access to Work apart, without clutter.', 'Make every tier, payment option and clinical boundary easy to scan.'],
    approach: ['A clean, readable interface with calm clinical authority.', 'Category tabs and session toggles that make the pricing interactive.', 'Dedicated blocks for payments and funding guidelines.'],
    result: 'One organised base for assessments, coaching and Access to Work. Clear pricing and direct pathways take the friction out of booking.',
  },
  tableside: {
    client: 'Tableside Creatives', live: 'March 2026', url: 'tableside.com.au', fonts: 'PP Neue Montreal', work: 'Design, Webflow build, CMS',
    palette: ['#FF3000', '#1A1A1A', '#F2F3F3'],
    lead: 'The energy of a busy service, with the polish of a high-end brand.',
    text: 'Tableside are hospitality people who help venues grow. Their site had to carry video and photography without slowing down.',
    need: ['Tell the brand story with animation and video.', 'Lead venues to “Talk to the team” and the case studies.', 'Let the team publish a new venue case study in minutes.'],
    approach: ['A Figma design system with warm tones and sharp type.', 'Every key page within two clicks.', 'A custom CMS for the team and the case studies.', 'Local Business and Agency schema for search.'],
    result: 'More authority, less friction for new leads, and a modular build that gives the team full control of their content.',
  },
  'e-klaz': {
    client: 'E-Klaz Profit Ltd', live: 'August 2026', url: 'eklaz.com', fonts: 'Lexend, Urbanist', work: 'Design, Webflow build, CMS',
    palette: ['#0E1F3A', '#FF604C', '#FFFFFF'],
    lead: 'Studying abroad, explained one clear step at a time.',
    text: 'E-Klaz connects students with accredited study pathways in eight countries, and with the advisors who manage applications and visas.',
    need: ['Explain multi-country admissions without overwhelming anyone.', 'Build trust without exaggerated claims.', 'Lead every visitor to a consultation.'],
    approach: ['A deep navy and coral design system.', 'Modular country pages with a step-by-step process.', 'FAQs and consultation prompts right where questions come up.'],
    result: 'A credible, scalable site that turns interest into qualified consultation requests. The team can update countries and institutions on their own.',
  },
  actuways: {
    client: 'Actuways AG', live: 'September 2025', url: 'actuways.com', fonts: 'Plus Jakarta Sans, Figtree', work: 'UX, design, Webflow build, animation',
    palette: ['#092DD8', '#05186A', '#FF6F00', '#21263C'],
    lead: 'Advanced engineering that still feels human.',
    text: 'Actuways uses AI to connect machine builders with manufacturers. The platform had to look technically advanced and stay easy to use.',
    need: ['Replace a template that felt restrictive.', 'Speak to a technical audience.', 'Run in several languages.', 'Set up solid SEO from the start.'],
    approach: ['UX research with engineers and manufacturers.', 'A Client-First style guide.', '3D imagery and GSAP animation.', 'A custom multi-language system.'],
    result: 'An intuitive, modern platform with global reach, ready to grow with the business.',
  },
  'day-one-clinic': {
    client: 'Day One Ltd.', live: 'August 2025', url: 'dayoneclinic.co.uk', fonts: 'NewYork, General Sans', work: 'UX audit, design, Webflow build',
    palette: ['#112925', '#00E97F', '#F8E4C6'],
    lead: 'A calm, professional front door for a private clinic.',
    text: 'The previous site failed to engage and left visitors with a confusing journey. So the project began with a UX audit.',
    need: ['A modern, clean look.', 'Clearer routes to the main services.', 'Full support for every screen size.', 'Solid SEO foundations.'],
    approach: ['A UX audit of the old site.', 'A clean layout planned around bookings.', 'On-page SEO with alt text, meta data and Open Graph.'],
    result: 'A more intuitive experience and a stronger brand, with every page focused on the next step.',
  },
  'earth-security': {
    client: 'Earth Security', live: 'September 2025', fonts: 'Arnhem Blond, Schibsted Grotesk', work: 'UX, design, Webflow build, animation',
    palette: ['#506B33', '#090A08', '#ECEFEA', '#F8F8F7'],
    lead: 'Strategic intelligence for investors, leaders and governments.',
    text: 'Earth Security has advised on systemic risk and sustainable investment for over a decade. It needed one hub for its research and blueprints.',
    need: ['Replace a template that could not carry the urgency of the work.', 'Turn dense research into something people can read.', 'Custom sliders and a Client-First build.'],
    approach: ['UX research on how leaders read financial and environmental intelligence.', 'Subtle 3D imagery and GSAP motion.', 'A custom multi-language setup.', 'A Client-First style guide.'],
    result: 'Clearer communication of complex data, a stronger voice in its field and a platform ready for future research.',
  },
  compound: {
    client: 'Compound Digital Ltd.', live: 'February 2025', fonts: 'Inter', work: 'Figma to Webflow, CMS, animation',
    palette: ['#5D21FD', '#C400D7', '#000000', '#FFFFFF'],
    lead: 'Pensions, without the jargon.',
    text: 'A fast, mobile-first site for a pension challenger, built from Figma in Webflow to inform visitors and fill a waitlist.',
    need: ['Simplify complex financial concepts.', 'A structure that search engines can follow.', 'Easy editing with the Client-First system.', 'Secure, fast and compliant pages.'],
    approach: ['A clean interface that takes the mystery out of pension data.', 'A custom CMS and secure waitlist tools.', 'Rich animation that explains instead of decorating.'],
    result: 'A pixel-perfect, mobile-first build with a CMS and a waitlist the team runs without a developer.',
  },
  'rapid-retail': {
    client: 'Rapid Retail', live: 'March 2025', url: 'rapidretail.co.uk', fonts: 'Seitu Variable', work: 'Audit, Webflow build, interactions',
    palette: ['#2D5FFE', '#1E2833', '#EFEFEF'],
    lead: 'From working template to finished brand.',
    text: 'The existing Webflow template did its job but lacked polish and custom functionality. It became a scalable, search-friendly site.',
    need: ['A product slider beyond the native tools.', 'Professional interactions.', 'Full support for every screen size.', 'An audit of accessibility, speed and SEO.'],
    approach: ['A custom slider built with Splide.js.', 'A full technical audit.', 'New page sections inside the brand guidelines.'],
    result: 'A more engaging site with one consistent look, better accessibility and room to grow.',
  },
};

export default function ProjectDetail({ slug = 'rosora' }: { slug?: string }) {
  const p = PROJECTS.find((x) => x.slug === slug) ?? PROJECTS[0];
  const c = CASES[p.slug];
  const n = p.name.length;
  const long = Math.max(...p.name.split(' ').map((w) => w.length));
  const size = { '--d': `${Math.min(21, 88 / (0.5 * n)).toFixed(2)}vw`, '--m': `${Math.min(27, 86 / (0.52 * long)).toFixed(2)}vw` } as CSSProperties;
  const facts: [string, ReactNode][] = [
    ['Client', c.client],
    ['Went live', c.live],
    ['Work', c.work],
    ['Type', c.fonts],
  ];
  return (
    <Shell id="project" tone="light" className="bg-[L] text-[K]">
      {/* Name + facts */}
      <div className="flex flex-col justify-between px-[20px] pb-[34px] pt-[104px] md:min-h-[86vh] md:px-[48u] md:pb-[40u] md:pt-[120u]">
        <Fade y={0}>
          <a href="#/work" className="group -my-[10px] inline-flex items-center gap-[10px] py-[10px] text-[15px] font-medium md:text-[17u]">
            <Arrow className="h-[1.1em] w-[1.1em] rotate-180 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-[6px]" />
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">All work</span>
          </a>
        </Fade>
        <div style={size}>
          <Rise as="h1" by="char" gap={38} text={p.name} className="hidden whitespace-nowrap text-center font-medium text-[length:var(--d)] leading-[1.06] tracking-[-0.05em] md:block" />
          <Rise as="h1" by="char" gap={38} text={p.name.replace(/ /g, '\n')} className="py-[70px] text-center font-medium text-[length:var(--m)] leading-[1.06] tracking-[-0.05em] md:hidden" />
        </div>
        <div>
          <Rule className="bg-[K]/20" />
          <dl className="grid grid-cols-2 gap-x-[16px] gap-y-[22px] pt-[20px] md:grid-cols-4 md:gap-[24u] md:pt-[26u]">
            {facts.map(([k, v], i) => (
              <Fade key={k} delay={260 + i * 90} y={24}>
                <dt className="text-[13px] opacity-50 md:text-[15u]">{k}</dt>
                <dd className="mt-[5px] text-[15px] font-medium leading-[1.35] md:mt-[8u] md:text-[18u]">{v}</dd>
              </Fade>
            ))}
          </dl>
        </div>
      </div>

      <Grow src={`${IMG}${p.slug}-cover.webp`} alt={`${p.name} website on a laptop and phone`} />

      {/* Overview: facts stay, story scrolls */}
      <div data-tone="light" className="bg-[L] px-[20px] py-[88px] text-[#0A1612] md:px-[48u] md:py-[170u]">
        <div className="md:grid md:grid-cols-[600u_800u] md:justify-between">
          <div>
            <div className="md:sticky md:top-[130u] md:flex md:h-[calc(100vh-200u)] md:max-h-[820u] md:min-h-[520u] md:flex-col md:justify-between">
              <div>
                <Fade>
                  <p className="text-[15px] font-medium opacity-60 md:text-[18u]">Overview</p>
                </Fade>
                <Rise text={c.lead} className="mt-[14px] ty-3 md:mt-[20u] " />
                <Fade delay={150}>
                  <p className="mt-[20px] max-w-[46ch] text-[17px] leading-[1.55] opacity-70 md:mt-[28u] md:text-[20u]">{c.text}</p>
                </Fade>
              </div>
              <Fade delay={220} className="mt-[30px] md:mt-0">
                {c.url ? <Btn label={`Visit ${c.url}`} href={`https://${c.url}`} /> : <Btn label="Start a similar project" href="#/contact" />}
              </Fade>
            </div>
          </div>
          <div className="mt-[64px] md:mt-0">
            <Dome src={`${IMG}${p.slug}-page.webp`} alt={`Full pages from the ${p.name} website, desktop and mobile`} className="aspect-[800/1060] w-full rounded-[20px] md:rounded-[24u]" pos="50% 0%" />
            <List title="The need" items={c.need} />
            <List title="The approach" items={c.approach} />
          </div>
        </div>
      </div>

      {/* Gallery: one wide picture, then two that sit at different heights */}
      <div data-tone="light" className="bg-[L] px-[20px] pb-[96px] text-[#0A1612] md:px-[48u] md:pb-[190u]">
        <Dome src={`${IMG}${p.slug}-mood.webp`} alt="" className="mx-auto aspect-[5/4] w-full rounded-[20px] md:w-[70%] md:rounded-[24u]" />
        <div className="mt-[16px] grid gap-[16px] md:mt-[170u] md:grid-cols-[680u_760u] md:justify-between md:gap-0">
          <Dome src={`${IMG}${p.slug}-type.webp`} alt={`${p.name} typefaces: ${c.fonts}`} className="aspect-[680/850] w-full rounded-[20px] md:rounded-[24u]" pos={['rosora', 'e-klaz'].includes(p.slug) ? '0% 100%' : '100% 100%'} />
          <Palette colours={c.palette} />
        </div>
      </div>

      <div data-tone="dark" className="bg-[K] px-[20px] py-[110px] text-center text-white md:py-[210u]">
        <p className="text-[15px] font-medium opacity-60 md:text-[18u]">The result</p>
        <LitText text={c.result} className="mx-auto mt-[22px] max-w-[24ch] text-[28px] font-medium leading-[1.16] tracking-[-0.035em] md:mt-[34u] md:text-[60u]" />
      </div>
    </Shell>
  );
}

/** The cover shows 62% of its width, stays on screen and opens to the full width while you scroll. */
function Grow({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  const pic = useRef<HTMLImageElement>(null);
  const [zoom, setZoom] = useState(1.5);
  useEffect(() => {
    const id = window.setTimeout(() => setZoom(1.12), enterDelay() + 60);
    return () => window.clearTimeout(id);
  }, []);
  useFrame(ref, (el) => {
    if (!box.current || !mark.current || !pic.current) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const desk = window.innerWidth >= 768;
    const p = reduced() ? 1 : inOut(clamp((vh * 0.86 - r.top) / (vh * 0.86 + (r.height - vh) * 0.82)));
    const side = ((desk ? 19 : 7) * (1 - p)).toFixed(3);
    mark.current.style.left = mark.current.style.right = `${side}%`;
    box.current.style.clipPath = `inset(0 ${side}% round ${desk ? window.innerWidth * 0.0075 : 10}px)`;
    // The picture keeps drifting for as long as the frame is on screen, so the scroll never feels stuck.
    const way = clamp((vh * 0.86 - r.top) / (vh * 0.86 + r.height));
    pic.current.style.transform = `translateY(${(way * 11 - 5).toFixed(2)}%)`;
  });
  return (
    <div ref={ref} className="h-[110svh] md:h-[175vh]">
      <div className="sticky top-0 flex h-[60svh] items-center justify-center px-[10px] md:h-screen md:px-[16u]">
        <div className="relative w-full">
          <div ref={box} data-tone={toneOf(src)} className="aspect-[4/3] max-h-full w-full overflow-hidden md:aspect-auto md:h-[calc(100vh-32u)]" style={{ clipPath: 'inset(0 19% round 12px)' }}>
            <div className="h-full w-full" style={{ transform: `scale(${reduced() ? 1.12 : zoom})`, transition: `transform 2200ms ${EASE}` }}>
              <img ref={pic} src={src} alt={alt} className="h-full w-full object-cover" />
            </div>
          </div>
          {/* Tells the bar at the top where the visible part of the picture begins and ends. */}
          <span ref={mark} aria-hidden="true" data-tone={toneOf(src)} className="absolute inset-y-0" style={{ left: '19%', right: '19%' }} />
        </div>
      </div>
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-[64px] md:mt-[120u]">
      <Rise as="h3" text={title} className="ty-3 " />
      <ul className="mt-[18px] md:mt-[30u]">
        {items.map((t, i) => (
          <li key={t} className="border-t border-[#0A1612]/15 last:border-b">
            <Fade delay={i * 80} y={26} className="grid grid-cols-[40px_1fr] py-[18px] text-[17px] leading-[1.5] md:grid-cols-[90u_1fr] md:py-[26u] md:text-[22u]">
              <span className="num opacity-40">0{i + 1}</span>
              <span>{t}</span>
            </Fade>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Brand colours as tall bands. They rise with the scroll; pointing at one gives it more room. */
function Palette({ colours }: { colours: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hot, setHot] = useState(-1);
  useFrame(ref, (el) => {
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = reduced() ? 1 : clamp((vh * 0.92 - r.top) / (vh * 0.62));
    for (let i = 0; i < el.children.length; i++) (el.children[i] as HTMLElement).style.transform = `translateY(${((1 - inOut(clamp(p * 1.5 - i * 0.16))) * 130).toFixed(2)}%)`;
  });
  return (
    <div ref={ref} onPointerLeave={() => setHot(-1)} className="flex aspect-[760/950] w-full gap-[6px] overflow-hidden rounded-[20px] md:mt-[230u] md:gap-[8u] md:rounded-[24u]">
      {colours.map((hex, i) => {
        const [r, g, b] = [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16));
        const ink = r * 0.299 + g * 0.587 + b * 0.114 > 150 ? '#0A1612' : '#FFFFFF';
        return (
          <div key={hex} data-tone={ink === '#0A1612' ? 'light' : 'dark'} onPointerEnter={() => setHot(i)} className="relative min-w-0 rounded-[14px] md:rounded-[24u]" style={{ background: hex, color: ink, flexGrow: hot === i ? 2.4 : 1, flexBasis: 0, transition: `flex-grow 800ms ${EASE}` }}>
            <span className="absolute bottom-[18px] left-[14px] origin-bottom-left whitespace-nowrap num text-[22px] leading-none [writing-mode:vertical-rl] md:bottom-[24u] md:left-[20u] md:text-[34u]">{hex}</span>
          </div>
        );
      })}
    </div>
  );
}
