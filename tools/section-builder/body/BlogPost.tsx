/** Article: headline, picture under a curve, contents that follow the reading position, quick answer, next article. */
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
      <div className="px-[20px] pt-[108px] md:px-[48u] md:pt-[130u]">
        <Fade y={0}>
          <p className="flex items-center gap-[10px] text-[15px] font-medium md:text-[17u]">
            <a href="#/blog" className="group -my-[10px] inline-flex items-center gap-[10px] py-[10px]">
              <Arrow className="h-[1.1em] w-[1.1em] rotate-180 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-[6px]" />
              Journal
            </a>
            <span className="opacity-50">
              / {a.cat}, {a.time} read
            </span>
          </p>
        </Fade>
        <Rise as="h1" text={a.title} gap={50} className="mt-[22px] max-w-[1400u] ty-1 md:mt-[34u] " />
        <Fade delay={300} className="mt-[20px] flex items-center gap-[12px] text-[15px] font-medium md:mt-[36u] md:gap-[16u] md:text-[18u]">
          <img src={`${IMG}syed.webp`} alt="" className="h-[44px] w-[44px] rounded-full object-cover md:h-[56u] md:w-[56u]" style={{ objectPosition: '50% 14%' }} />
          <span>
            Syed Mahbub<span className="block font-medium opacity-60">Certified Webflow Partner</span>
          </span>
        </Fade>
      </div>
      <div className="mt-[30px] px-[20px] md:mt-[60u] md:px-[48u]">
        <Dome src={`${IMG}${a.img}.webp`} alt="" pos={a.pos} start={1.06} className="aspect-[4/3] w-full rounded-[20px] md:aspect-[1504/750] md:rounded-[24u]" />
      </div>

      <div className="px-[20px] py-[70px] md:grid md:grid-cols-[440u_860u] md:gap-[60u] md:px-[48u] md:py-[150u]">
        <nav aria-label="On this page" className="hidden md:block">
          <div className="sticky top-[130u]">
            <p className="text-[16u] font-medium opacity-50">On this page</p>
            <ol className="mt-[18u]">
              {toc.map((t, i) => (
                <li key={t}>
                  <a href={`#part-${i}`} className={`flex items-center gap-[12u] py-[8u] text-[19u] font-medium leading-[1.3] transition-opacity duration-300 ${here === i ? '' : 'opacity-40 hover:opacity-80'}`}>
                    <span aria-hidden="true" className="h-[2px] bg-[#0A1612] transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ width: here === i ? '2.2em' : '0em' }} />
                    {t}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>
        <div ref={text}>
          <div id="part-0" data-part className="scroll-mt-[110px] rounded-[20px] bg-[Y] p-[24px] md:rounded-[24u] md:p-[40u]">
            <h2 className="ty-5 ">Quick answer</h2>
            <p className="mt-[10px] text-[19px] font-medium leading-[1.45] md:mt-[14u] md:text-[27u]">{a.answer}</p>
          </div>
          {a.parts.map((s, i) => (
            <div key={s.h} id={`part-${i + 1}`} data-part className="scroll-mt-[110px] pt-[48px] md:pt-[86u]">
              <Rise text={s.h} gap={40} className="ty-3 " />
              {s.p?.map((t) => (
                <Fade key={t} y={24}>
                  <p className="mt-[14px] text-[18px] leading-[1.65] opacity-80 md:mt-[24u] md:text-[22u]">{t}</p>
                </Fade>
              ))}
              {s.table && (
                <div className="mt-[22px] border-b border-[#0A1612]/15 md:mt-[36u]">
                  {s.table.map(([n, d, c]) => (
                    <div key={n} className="grid grid-cols-[1fr_auto] items-baseline gap-x-[16px] border-t border-[#0A1612]/15 py-[16px] md:grid-cols-[1.1fr_1fr_auto] md:py-[24u]">
                      <span className="ty-4 ">{n}</span>
                      <span className="order-3 col-span-2 text-[15px] opacity-60 md:order-none md:col-span-1 md:text-[19u]">{d}</span>
                      <span className="ty-4 ">{c}</span>
                    </div>
                  ))}
                </div>
              )}
              {s.list && (
                <ul className="mt-[18px] md:mt-[28u]">
                  {s.list.map((t) => (
                    <li key={t} className="flex items-center gap-[14px] border-t border-[#0A1612]/15 py-[13px] text-[17px] font-medium md:gap-[18u] md:py-[18u] md:text-[21u]">
                      <Tick />
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <div data-tone="dark" className="mt-[56px] flex flex-col items-start justify-between gap-[20px] rounded-[20px] bg-[#0A1612] p-[26px] text-white md:mt-[100u] md:flex-row md:items-center md:rounded-[24u] md:p-[40u]">
            <p className="ty-3 ">
              Want an exact price?<span className="block text-[Y]">Fixed quote within 24 hours</span>
            </p>
            <Btn label="Get a fixed quote" href="#/contact" tone="glow" />
          </div>
        </div>
      </div>

      <a href={`#/blog/${nextKey}`} className="group relative block overflow-hidden border-t border-[#0A1612]/15 bg-[L] px-[20px] py-[60px] md:px-[48u] md:py-[110u]">
        <span className="text-[15px] font-medium opacity-60 md:text-[18u]">Read next</span>
        <Rise as="h2" text={next.title} gap={36} className="mt-[12px] max-w-[1180u] ty-2 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:mt-[20u] md:group-hover:translate-x-[16u]" />
        <span aria-hidden="true" className="absolute right-[24u] top-1/2 hidden h-[300u] w-[240u] -translate-y-1/2 overflow-hidden transition-[clip-path] duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] [clip-path:inset(100%_0_0_0_round_6px)] group-hover:[clip-path:inset(0_0_0_0_round_6px)] md:block">
          <img src={`${IMG}${next.img}.webp`} alt="" className="h-full w-full scale-[1.15] object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100" />
        </span>
      </a>
    </Shell>
  );
}
