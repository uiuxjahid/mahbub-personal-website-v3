/** Services: full-width rows that fill with colour and show a picture on hover. */
const ROWS: Service[] = [
  { to: '/services/webflow-development', name: 'Webflow development', text: 'Custom, scalable Webflow builds with CMS, animations and integrations, structured so your site can grow.', price: 'Design + Build from £4,500', img: 'cables', fill: '#0A1612', ink: '#FFFFFF' },
  { to: '/services/figma-to-webflow', name: 'Figma to Webflow', text: 'Pixel-perfect builds from your Figma file, responsive on every screen, with clean classes your team can follow.', price: 'From £1,800', img: 'wireframes', fill: '#C6F35B', ink: '#0A1612' },
  { to: '/services/wordpress-to-webflow-migration', name: 'WordPress to Webflow', text: 'Move pages, blog posts and SEO safely to Webflow, with 301 redirects so your rankings stay intact.', price: 'From £2,500', img: 'box', fill: '#A8DAFF', ink: '#0A1612' },
  { to: '/services/webflow-seo-aeo', name: 'Webflow SEO & AEO', text: 'Technical SEO, schema and answer-ready content structure so you show up on Google and in AI search.', price: 'Included in every build', img: 'lens', fill: '#D9C6FE', ink: '#0A1612' },
];

export default function Services() {
  return (
    <Shell id="services" tone="light" className="bg-[L] pb-[80px] pt-[88px] text-[#0A1612] md:pb-[160u] md:pt-[150u]">
      <div className="px-[20px] md:grid md:grid-cols-[480u_1fr] md:px-[48u]">
        <p className="num text-[20px] leading-none opacity-30 md:text-[40u]">04</p>
        <div className="mt-[16px] md:mt-0">
          <Chip>Services</Chip>
          <Rise text={'Four ways I help you\n^launch ^on ^Webflow.'} className="mt-[18px] ty-2 md:mt-[24u] " />
          <Fade className="mt-[20px] flex flex-col items-start gap-[24px] md:mt-[36u] md:flex-row md:items-end md:justify-between md:pr-[48u]">
            <p className="max-w-[46ch] text-[17px] leading-[1.55] opacity-70 md:text-[20u]">Every project gets a fixed quote within 24 hours of our call, so you know the price before we start. UI/UX design and white-label work for agencies are available too.</p>
            <Btn label="Get a fixed quote" href="#/contact" />
          </Fade>
        </div>
      </div>
      <div className="mt-[44px] md:mt-[90u]">
        <Rows items={ROWS} />
      </div>
    </Shell>
  );
}
