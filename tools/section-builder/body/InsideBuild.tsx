/** Inside every build: the chart on the left stays pinned and morphs while the steps scroll past on the right. */
const STEPS = [
  { name: 'Layout', title: 'Fits every\nscreen', text: 'Every page is built for desktop, tablet and phone, with clean class names your team can follow. Images are compressed and lazy-loaded.' },
  { name: 'CMS', title: 'Your team\ncan edit it', text: 'Blog posts, case studies and other repeating content live in the Webflow CMS, so you can add a post, edit a page and publish without a developer.' },
  { name: 'SEO', title: 'Ready for Google\nand AI search', text: 'Page titles, meta descriptions, headings and schema are set on each page before launch, so you show up on Google and in AI search.' },
  { name: 'Handover', title: 'Yours from\nday one', text: 'Testing, 301 redirects, analytics and form tracking are done, then you get a recorded walkthrough. A care plan is there if you want one, from £350 a month.' },
];
/** Position of the four blocks (left, top, width, height in %) for each step. */
const SHAPE = [
  [[0, 0, 22, 100], [26, 11, 22, 89], [52, 46.7, 22, 53.3], [78, 72.9, 22, 27.1]],
  [[0, 0, 100, 22], [0, 26, 100, 22], [0, 52, 100, 22], [0, 78, 100, 22]],
  [[0, 0, 48.5, 48], [51.5, 0, 48.5, 48], [0, 52, 48.5, 48], [51.5, 52, 48.5, 48]],
  [[0, 0, 100, 46], [0, 50, 100, 14], [0, 68, 100, 14], [0, 86, 100, 14]],
];
const TEXT = [
  [['1440 px', 'Desktop'], ['1280 px', 'Laptop'], ['768 px', 'Tablet'], ['390 px', 'Mobile']],
  [['Title and slug', 'Field'], ['Image and summary', 'Field'], ['Add a post', 'Editable by you'], ['Publish', 'Editable by you']],
  [['Page titles', 'Set up'], ['Meta text', 'Set up'], ['Schema', 'Set up'], ['Sitemap', 'Set up']],
  [['Live', 'Your site, your control'], ['Testing and 301 redirects', '✓'], ['Analytics and form tracking', '✓'], ['Recorded walkthrough', '✓']],
];

const MOVE = '480ms cubic-bezier(0.65,0,0.35,1)';

export default function InsideBuild() {
  const right = useRef<HTMLDivElement>(null);
  const [{ step, from }, setStep] = useState({ step: 0, from: 0 });
  // Boxes change in two moves, first up and down, then sideways (or the other way round), so they never cross.
  const upFirst = (Math.min(step, from) % 2 === 0) === step > from;
  const [tx, ty] = upFirst ? [380, 0] : [0, 380];
  useFrame(right, (el) => {
    const mid = window.innerHeight * (window.innerWidth < 768 ? 0.72 : 0.55);
    let best = 0;
    Array.from(el.children).forEach((c, i) => {
      if (c.getBoundingClientRect().top < mid) best = i;
    });
    if (best !== step) setStep({ step: best, from: step });
  });
  return (
    <Shell id="inside" tone="light" className="bg-[V] text-[#0A1612]">
      <div className="px-[20px] pb-[44px] pt-[88px] md:grid md:grid-cols-[480u_1fr] md:px-[48u] md:pb-[90u] md:pt-[140u]">
        <p className="num text-[20px] leading-none opacity-30 md:text-[40u]">05</p>
        <div className="mt-[16px] md:mt-0">
          <Chip>Inside every build</Chip>
          <Rise text={'Every site is\n^built ^to ^last.'} className="mt-[18px] ty-2 md:mt-[24u] " />
        </div>
      </div>
      <div className="md:grid md:grid-cols-[760u_1fr]">
        <div className="sticky top-0 z-10 h-[50svh] md:h-screen">
          <div data-tone="dark" className="flex h-full flex-col justify-end overflow-x-clip bg-[K] px-[20px] pb-[26px] pt-[76px] text-white md:px-[64u] md:pb-[9vh] md:pt-[150u]">
            <div className="relative min-h-0 flex-1 border-b border-white/25 md:max-h-[max(600u,56vh)]">
              {[0, 1, 2, 3].map((b) => {
                const [l, t, w, h] = SHAPE[step][b];
                const solid = step === 3 && b === 0;
                return (
                  <div key={b} data-tone={solid ? 'light' : undefined} className="absolute" style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%`, transition: `left ${MOVE} ${tx}ms, width ${MOVE} ${tx}ms, top ${MOVE} ${ty}ms, height ${MOVE} ${ty}ms` }}>
                    <div className="absolute inset-0 bg-gradient-to-b from-[#E2FEC3]/80 to-[#E2FEC3]/0 transition-opacity duration-700" style={{ opacity: step === 0 ? 1 : 0 }} />
                    <div className="absolute inset-0 transition-colors duration-700" style={{ background: solid ? '#E2FEC3' : step === 0 ? 'rgba(255,255,255,0)' : 'rgba(255,255,255,0.07)' }} />
                    <div className="absolute inset-x-0 top-0 h-[2px] bg-[Y]" />
                    {TEXT.map((row, s) => (
                      <Label key={s} step={s} on={s === step} big={row[b][0]} small={row[b][1]} solid={s === 3 && b === 0} />
                    ))}
                  </div>
                );
              })}
            </div>
            <ol className="mt-[18px] flex gap-[18px] text-[13px] font-medium md:mt-[30u] md:gap-[34u] md:text-[16u]">
              {STEPS.map((s, i) => (
                <li key={s.name} className="transition-opacity duration-500" style={{ opacity: i === step ? 1 : 0.35 }}>
                  {s.name}
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div ref={right} className="px-[20px] md:px-[90u]">
          {STEPS.map((s) => (
            <div key={s.name} className="flex min-h-[56svh] flex-col justify-center py-[36px] md:h-screen md:min-h-0 md:py-0">
              <Rise as="h3" text={s.title} className="ty-2 " />
              <Fade>
                <p className="mt-[16px] max-w-[46ch] text-[17px] leading-[1.55] md:mt-[28u] md:text-[22u]">{s.text}</p>
              </Fade>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

function Label({ step, on, big, small, solid }: { step: number; on: boolean; big: string; small: string; solid: boolean }) {
  const fade = { opacity: on ? 1 : 0, transition: on ? 'opacity 420ms 640ms' : 'opacity 140ms' };
  if (step === 0)
    return (
      <div className="absolute inset-x-0 bottom-full flex flex-col items-center whitespace-nowrap pb-[6px] text-center" style={fade}>
        <span className="ty-5 text-[Y] ">{big}</span>
        <span className="text-[11px] opacity-60 md:text-[15u]">{small}</span>
      </div>
    );
  if (solid)
    return (
      <div className="absolute inset-0 flex items-end justify-between p-[14px] text-[#0A1612] md:p-[28u]" style={fade}>
        <span className="ty-2 ">{big}</span>
        <span className="text-[13px] font-medium md:text-[17u]">{small}</span>
      </div>
    );
  return (
    <div className={`absolute inset-0 flex justify-between gap-[10px] px-[14px] md:px-[26u] ${step === 2 ? 'flex-col py-[12px] md:py-[24u]' : 'items-center'}`} style={fade}>
      <span className={`ff-a leading-[1.05] ${step === 2 ? 'text-[24px] md:text-[46u]' : 'text-[17px] md:text-[30u]'}`}>{big}</span>
      <span className="text-[12px] font-medium text-[Y] md:text-[16u]">{small}</span>
    </div>
  );
}
