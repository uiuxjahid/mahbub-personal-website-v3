/** Process: every week rises over the last one under the same curved edge as the page transition. */
const STEPS = [
  { when: 'Day 1', title: 'Discovery call', text: 'We talk through your goals, pages and timeline. You get a fixed quote within 24 hours, so there are no surprises on price.', get: ['Fixed quote', 'Page plan'], img: 'desk', bg: '#FFFFFF', ink: '#0A1612', tone: 'light' },
  { when: 'Week 1', title: 'Design or Figma review', text: 'I design the site in Figma, or review your existing file and plan the Webflow build around it.', get: ['Figma file', 'Build plan'], img: 'wireframes', bg: '#E2FEC3', ink: '#0A1612', tone: 'light' },
  { when: 'Week 2', title: 'Build in Webflow', text: 'A responsive build with CMS, interactions and on-page SEO, using clean classes so your team can follow it.', get: ['Staging site', 'Revisions'], img: 'blocks', bg: '#A8DAFF', ink: '#0A1612', tone: 'light' },
  { when: 'Week 3', title: 'Launch & handover', text: 'Testing, 301 redirects, analytics and form tracking, then launch. A recorded walkthrough shows your team how to edit.', get: ['Live site', 'Recorded walkthrough'], img: 'phone', bg: '#0A1612', ink: '#FFFFFF', tone: 'dark' },
];
/** Scroll length of one step, in screens. */
const LEN = 1.15;

export default function Process() {
  const wrap = useRef<HTMLDivElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  useFrame(wrap, (el) => {
    const vh = window.innerHeight;
    const W = el.offsetWidth;
    const y = -el.getBoundingClientRect().top / (vh * LEN);
    const open = STEPS.map((_, i) => inOut(clamp((y - i - 0.1) / 0.78)));
    layers.current.forEach((l, i) => {
      if (!l) return;
      const p = i === 0 ? 1 : open[i - 1];
      const next = open[i] ?? 0;
      l.style.clipPath = domePath(W, vh, p, vh * 0.4, 0);
      l.style.visibility = p < 0.001 || next > 0.999 ? 'hidden' : 'visible';
      (l.firstElementChild as HTMLElement).style.transform = `translateY(${((1 - p) * 80 - next * 18).toFixed(2)}%)`;
      const pic = l.querySelector('img');
      if (pic && !reduced()) pic.style.transform = `translateY(${(6 - 12 * clamp((y - i + 0.9) / 1.8)).toFixed(2)}%) scale(1.14)`;
    });
  });
  const layer = (i: number) => (n: HTMLDivElement | null) => {
    layers.current[i] = n;
  };
  return (
    <Shell id="process" tone="light" className="bg-[L] text-[#0A1612]">
      <div ref={wrap} style={{ height: `${(STEPS.length * LEN + 1) * 100}vh` }}>
        <div className="sticky top-0 h-screen overflow-hidden">
          <div ref={layer(0)} data-tone="light" className="absolute inset-0 bg-[L]">
            <div className="flex h-full flex-col justify-center px-[20px] md:px-[48u]">
              <Chip>Process</Chip>
              <Rise text={'A short call. Then a\nsite that ^wins ^enquiries.'} className="mt-[18px] md:mt-[24u] ty-1 md:text-[min(132u,15vh)] " />
              <Fade delay={250} className="mt-[24px] flex flex-col items-start gap-[24px] md:mt-[44u] md:flex-row md:items-end md:justify-between">
                <p className="max-w-[44ch] text-[17px] leading-[1.5] opacity-70 md:text-[22u]">Four steps and about three weeks from the first call to a live site your team can edit. You see real progress every week.</p>
                <Btn label="Get a fixed quote" href="#/contact" tone="black" />
              </Fade>
            </div>
          </div>
          {STEPS.map((s, i) => (
            <div key={s.when} ref={layer(i + 1)} data-tone={s.tone} className="absolute inset-0" style={{ background: s.bg, color: s.ink, clipPath: 'inset(100% 0 0 0)' }}>
              <div className="grid h-full content-between gap-[20px] px-[20px] pb-[28px] pt-[84px] md:grid-cols-[1fr_520u] md:grid-rows-[1fr_auto] md:gap-0 md:px-[48u] md:pb-[24u] md:pt-[120u]">
                <div className="order-2 max-w-[640px] md:order-none md:max-w-[700u] md:pt-[10u]">
                  <h3 className="ty-3 ">{s.title}</h3>
                  <p className="mt-[12px] text-[16px] leading-[1.55] opacity-75 md:mt-[24u] md:text-[22u]">{s.text}</p>
                  <p className="mt-[16px] flex flex-wrap items-center gap-[8px] text-[14px] font-medium md:mt-[34u] md:gap-[10u] md:text-[17u]">
                    <span className="mr-[6px] opacity-60">You get</span>
                    {s.get.map((g) => (
                      <span key={g} className="rounded-full border border-current px-[14px] py-[6px] md:px-[20u] md:py-[9u]">
                        {g}
                      </span>
                    ))}
                  </p>
                </div>
                <div data-tone={toneOf(`${s.img}.webp`)} className="order-1 h-[30svh] w-full overflow-hidden rounded-[20px] md:order-none md:row-span-2 md:h-full md:max-h-[calc(100vh-150u)] md:rounded-[24u]">
                  <img src={`${IMG}${s.img}.webp`} alt="" className="h-full w-full object-cover will-change-transform" />
                </div>
                <p aria-hidden="true" className="order-3 whitespace-nowrap num text-[19vw] leading-[0.86] md:order-none md:self-end md:text-[min(220u,34vh)]">
                  {s.when}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}
