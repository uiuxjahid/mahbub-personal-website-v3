/** About me: words light up while you scroll, portrait opens under a curved edge, numbers count up. */
const STATEMENT = 'Most small sites look fine and bring in nothing. I plan the pages around what your visitors need, design it in Figma or review your file, build it properly in Webflow and set up SEO and tracking, so it keeps working after launch. You deal with one person from first call to handover.';
const FACTS: [number, string, string][] = [
  [100, '%', 'Job Success Score, Top Rated profile'],
  [200, '+', 'websites launched, mostly in Webflow'],
  [8, '+', 'years building in Webflow'],
  [24, 'h', 'fixed quote after our call'],
];

/** Three small notes on the portrait: what is going on in a project right now. */
const TAGS: [string, string, string, string][] = [
  ['figma-file', 'design reviewed', 'left-[6%] top-[9%]', 'bg-[Y]'],
  ['seo-check', 'schema added', 'right-[6%] top-[46%]', 'bg-white'],
  ['webflow', 'ready to publish', 'bottom-[7%] left-[9%]', 'bg-[B]'],
];

export default function AboutMe() {
  return (
    <Shell id="about" tone="dark" className="bg-[#0A1612] px-[20px] pb-[80px] pt-[88px] text-white md:px-[48u] md:pb-[150u] md:pt-[150u]">
      <div className="grid gap-[44px] md:grid-cols-[880u_560u] md:justify-between md:gap-0">
        <div className="flex flex-col justify-between gap-[40px]">
          <div>
            <Chip>About me</Chip>
            <Rise text="I build Webflow sites that ^win ^enquiries — and launch them in ^weeks, ^not ^months." className="mt-[18px] ty-2 md:mt-[24u]" />
            <LitText text={STATEMENT} className="mt-[24px] ty-4 md:mt-[40u] md:max-w-[800u]" />
          </div>
          <Fade className="flex flex-wrap items-center gap-[12px] md:gap-[16u]">
            <Btn label="More about me" href="#/about" tone="glow" />
            <Btn label="See the work" href="#/work" tone="paper" />
          </Fade>
        </div>
        <figure>
          <Dome src={`${IMG}syed.webp`} alt="Portrait of Syed Mahbub" className="aspect-[56/74] w-full rounded-[20px] md:rounded-[24u]" pos="50% 20%">
            {TAGS.map(([who, what, look, colour], i) => (
              <Fade key={who} delay={300 + i * 220} y={50} className={`absolute ${look}`}>
                <span className={`flex items-center gap-[8px] rounded-full border border-[K] py-[7px] pl-[10px] pr-[14px] text-[12px] font-medium leading-none text-[K] md:text-[max(12px,14u)] ${colour}`}>
                  <span className="h-[7px] w-[7px] rounded-full bg-[K]" />
                  {who} · {what}
                </span>
              </Fade>
            ))}
          </Dome>
          <figcaption className="mt-[12px] flex flex-col justify-between gap-x-[16px] text-[14px] md:flex-row font-medium md:mt-[16u] md:text-[16u]">
            <span>Syed Mahbub</span>
            <span className="opacity-60">Certified Webflow Partner, Birmingham</span>
          </figcaption>
        </figure>
      </div>
      <Fade className="mt-[64px] md:mt-[110u]">
        <p className="text-[15px] opacity-60 md:text-[18u]">From my Upwork profile and project history</p>
      </Fade>
      <dl className="mt-[16px] grid grid-cols-2 gap-[34px] border-t border-white/20 pt-[30px] md:mt-[20u] md:grid-cols-4 md:gap-[24u] md:pt-[40u]">
        {FACTS.map(([n, s, label], i) => (
          <Fade key={label} delay={i * 110} className="flex flex-col-reverse justify-end">
            <dt className="mt-[8px] text-[16px] opacity-70 md:mt-[18u] md:text-[20u]">{label}</dt>
            <dd className="num text-[52px] leading-[1] md:text-[100u]">
              <Count to={n} suffix={s} />
            </dd>
          </Fade>
        ))}
      </dl>
    </Shell>
  );
}
