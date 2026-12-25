/** Services page: giant title, six rows with colour and picture, what every project includes. */
const ROWS: Service[] = [
  { to: '/services/webflow-development', name: 'Webflow development', text: 'Custom Webflow builds with CMS, interactions and integrations, structured so your site can grow.', price: 'From £4,500', img: 'cables', fill: '#0A1612', ink: '#FFFFFF' },
  { to: '/services/figma-to-webflow', name: 'Figma to Webflow', text: 'Your Figma design, built pixel-perfect and fully responsive, with clean classes your team can follow.', price: 'From £1,800', img: 'wireframes', fill: '#C6F35B', ink: '#0A1612' },
  { to: '/services/wordpress-to-webflow-migration', name: 'WordPress to Webflow migration', text: 'Move pages, blog posts and SEO safely to Webflow, with 301 redirects so rankings stay intact.', price: 'From £2,500', img: 'box', fill: '#A8DAFF', ink: '#0A1612' },
  { to: '/services/webflow-seo-aeo', name: 'Webflow SEO & AEO', text: 'Technical SEO, schema and answer-ready content so you show up on Google and in AI search.', price: 'Audit from £750', img: 'lens', fill: '#D9C6FE', ink: '#0A1612' },
  { to: '/services/webflow-design', name: 'UI/UX & web design', text: 'Conversion-focused website design in Figma, from wireframes to final UI.', price: 'With build, from £4,500', img: 'blocks', fill: '#0A1612', ink: '#FFFFFF' },
  { to: '/agencies', name: 'White-label for agencies', text: 'Your overflow Webflow developer, working under your brand and NDA.', price: 'From £2,400 a month', img: 'chair', fill: '#C6F35B', ink: '#0A1612' },
];
const INCLUDED = ['Responsive on every device', 'Clean, scalable class naming', 'CMS your team can edit', 'On-page SEO & schema', 'Speed optimisation', '301 redirects', 'Analytics & form tracking', 'Recorded Loom handover', '30 days of free fixes'];

export default function ServicesPage() {
  return (
    <Shell id="all-services" tone="light" className="bg-[L] text-[#0A1612]">
      <div data-tone="light" className="bg-[Y] px-[20px] pb-[40px] pt-[110px] md:px-[48u] md:pb-[60u] md:pt-[150u]">
        <Rise as="h1" gap={70} text={'One expert for your\nwhole Webflow project.'} className="ty-1" />
        <div className="mt-[20px] flex flex-col gap-[24px] md:mt-[30u] md:flex-row md:items-end md:justify-between">
          <Fade delay={260}>
            <p className="max-w-[44ch] text-[17px] leading-[1.5] opacity-80 md:text-[21u]">Design, development, migration and SEO from one certified Webflow Partner. No handoffs, no account managers, no surprises.</p>
          </Fade>
          <Fade delay={340}>
            <Btn label="Book a 20-min project call" href={BOOK} tone="ink" />
          </Fade>
        </div>
      </div>
      <div className="py-[60px] md:py-[120u]">
        <Rows items={ROWS} />
      </div>
      <div data-tone="dark" className="bg-[#0A1612] px-[20px] py-[96px] text-white md:grid md:grid-cols-[700u_1fr] md:px-[48u] md:py-[200u]">
        <div>
          <div className="md:sticky md:top-[calc(50vh-190u)]">
            <Chip>Included in every project</Chip>
            <Rise text={'The details\nagencies charge\nextra for.'} className="mt-[12px] ty-2 md:mt-[18u] " />
          </div>
        </div>
        <FocusList items={INCLUDED} className="mt-[40px] md:mt-0 md:py-[18vh]" />
      </div>
    </Shell>
  );
}
