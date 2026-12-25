/** Pricing page: giant title, three price cards with a rising fill, care plan, what changes the price, questions. */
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
    <Shell id="pricing" tone="light" className="bg-[L] text-[#0A1612]">
      <div className="px-[20px] pb-[80px] pt-[110px] md:px-[48u] md:pb-[150u] md:pt-[150u]">
        <div className="flex flex-col gap-[18px] md:flex-row md:items-end md:justify-between">
          <Rise as="h1" gap={70} text={'Clear prices for\n^serious ^websites.'} className="ty-1" />
          <Fade delay={280} className="md:pb-[46u]">
            <p className="max-w-[36ch] text-[17px] leading-[1.5] opacity-75 md:text-[21u]">Starting prices for my most common projects. Every project gets a fixed quote within 24 hours of our call, so you know exactly what you’re paying before we start.</p>
          </Fade>
        </div>
        <Fade delay={160} className="mt-[34px] md:mt-[50u]">
          <Plans items={PLANS} />
        </Fade>
        <Fade className="mt-[10px] md:mt-[12u]">
          <div className="flex flex-col gap-[20px] rounded-[20px] bg-white p-[24px] md:flex-row md:items-center md:justify-between md:gap-[40u] md:rounded-[24u] md:p-[36u]">
            <h2 className="shrink-0 ty-3 ">Care plan · from £350/mo</h2>
            <p className="max-w-[48ch] text-[16px] leading-[1.5] opacity-70 md:text-[19u]">Monthly updates, new pages, speed and SEO checks, and priority support. Cancel any time.</p>
            <Btn label="Ask about care plans" href="#/contact" tone="black" className="self-start md:self-auto" />
          </div>
        </Fade>
      </div>
      <div data-tone="dark" className="bg-[#0A1612] px-[20px] py-[90px] text-white md:px-[48u] md:py-[180u]">
        <Chip>What affects the price</Chip>
        <Rise text={'No hidden extras.\n*Here’s *what *moves *the *number.'} className="mt-[18px] ty-2 md:mt-[24u]" />
        <ul className="mt-[34px] flex flex-wrap gap-[8px] md:mt-[80u] md:gap-[12u]">
          {MOVES.map((t, i) => (
            <li key={t}>
              <Fade delay={i * 60} y={50}>
                <span className="group relative block overflow-hidden rounded-full border border-white/30 px-[22px] py-[13px] ty-3 transition-colors duration-500 hover:border-[Y2] hover:text-[#0A1612] md:px-[44u] md:py-[26u] ">
                  <span aria-hidden="true" className="absolute inset-0 translate-y-[102%] rounded-[50%_50%_0_0/60%_60%_0_0] bg-[Y2] transition-[transform,border-radius] duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:rounded-none" />
                  <span className="relative">{t}</span>
                </span>
              </Fade>
            </li>
          ))}
        </ul>
      </div>
      <div className="px-[20px] py-[90px] md:grid md:grid-cols-[600u_1fr] md:px-[48u] md:py-[180u]">
        <div>
          <Chip>FAQ</Chip>
          <Rise text={'Before you\nget in touch.'} className="mt-[18px] ty-2 md:mt-[24u]" />
        </div>
        <div className="mt-[30px] md:mt-0">
          <Faq items={ASKED} />
        </div>
      </div>
    </Shell>
  );
}
