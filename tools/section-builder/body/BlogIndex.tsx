/** Journal: giant title, filters, featured article, list whose pictures follow the cursor, checklist. */
const POSTS: { to: string; cat: string; time: string; title: string; img: string; pos?: string }[] = [
  { to: 'webflow-website-cost-uk', cat: 'Pricing', time: '8 min', title: 'How much does a Webflow website cost in the UK? (2026)', img: 'blocks' },
  { to: 'figma-to-webflow-process', cat: 'Process', time: '6 min', title: 'Figma to Webflow: my step-by-step process', img: 'wireframes' },
  { to: 'wordpress-to-webflow-rankings', cat: 'Migration', time: '9 min', title: 'WordPress to Webflow: migrate without losing rankings', img: 'box' },
  { to: 'aeo-ai-search', cat: 'SEO & AEO', time: '7 min', title: 'AEO: how to get recommended by ChatGPT and AI search', img: 'lens' },
  { to: 'freelancer-or-agency-london', cat: 'Hiring', time: '5 min', title: 'Freelancer or agency? Hiring a Webflow developer in London', img: 'chair', pos: '40% 70%' },
  { to: 'slow-website-clients', cat: 'Performance', time: '4 min', title: 'Why a slow website is losing you clients', img: 'cables' },
];
const CATS = ['All', 'Pricing', 'Process', 'Migration', 'SEO & AEO', 'Hiring', 'Performance'];
const CHECKLIST = `mailto:hello@syeduix.co.uk?subject=${encodeURIComponent('Webflow launch checklist')}&body=${encodeURIComponent('Hi Syed, please send me the 42-point Webflow launch checklist.')}`;

export default function BlogIndex() {
  const [cat, setCat] = useState('All');
  const [hot, setHot] = useState(-1);
  const list = useRef<HTMLDivElement>(null);
  const pic = useRef<HTMLDivElement>(null);
  const s = useRef({ tx: 0, ty: 0, x: 0, y: 0, r: 0 });
  const shown = POSTS.slice(1).filter((p) => cat === 'All' || p.cat === cat);
  const lead = POSTS[0];

  // The picture trails the cursor and leans into the direction it moves.
  useFrame(list, (_, dt) => {
    const m = s.current;
    const k = 1 - Math.exp(-dt * 0.008);
    const dx = (m.tx - m.x) * k;
    m.x += dx;
    m.y += (m.ty - m.y) * k;
    m.r += (clamp(dx * 0.6, -14, 14) - m.r) * 0.12;
    if (pic.current) pic.current.style.transform = `translate(${m.x.toFixed(1)}px,${m.y.toFixed(1)}px) translate(-50%,-50%) rotate(${reduced() ? 0 : m.r.toFixed(2)}deg)`;
  });
  const move = (e: PointerEvent) => {
    if (!list.current) return;
    const r = list.current.getBoundingClientRect();
    const m = s.current;
    m.tx = e.clientX - r.left;
    m.ty = e.clientY - r.top;
    if (hot < 0) {
      m.x = m.tx;
      m.y = m.ty;
    }
  };

  return (
    <Shell id="journal" tone="light" className="bg-[L] text-[#0A1612]">
      <div className="px-[20px] pt-[110px] md:px-[48u] md:pt-[150u]">
        <div className="flex flex-col gap-[18px] md:flex-row md:items-end md:justify-between">
          <Rise as="h1" gap={60} text={'Notes on Webflow, SEO\nand ^better ^websites.'} className="ty-1" />
        </div>
        <a href={`#/blog/${lead.to}`} className="group mt-[30px] grid gap-[22px] md:mt-[50u] md:grid-cols-[932u_1fr] md:gap-[40u]">
          <Dome src={`${IMG}${lead.img}.webp`} alt="" start={1.04} early className="aspect-[932/620] w-full rounded-[20px] md:rounded-[24u]" pos="50% 55%" zoom="transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.1]" />
          <div className="flex flex-col justify-between gap-[22px] md:py-[6u]">
            <p className="flex justify-between text-[14px] font-medium md:text-[18u]">
              <span>Featured</span>
              <span className="opacity-60">
                {lead.cat}, {lead.time} read
              </span>
            </p>
            <div>
              <h2 className="ty-3 ">{lead.title}</h2>
              <p className="mt-[14px] max-w-[44ch] text-[16px] leading-[1.55] opacity-70 md:mt-[24u] md:text-[20u]">Real price ranges for Webflow websites in the UK, what drives the cost, and how to avoid paying for things you don’t need.</p>
              <span className="mt-[18px] inline-flex items-center gap-[10px] ty-5 md:mt-[30u] md:gap-[12u] ">
                Read article
                <Arrow className="h-[1em] w-[1em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[6px] group-hover:-rotate-45" />
              </span>
            </div>
          </div>
        </a>
      </div>

      <div className="px-[20px] pb-[90px] pt-[70px] md:px-[48u] md:pb-[170u] md:pt-[130u]">
        <Tabs items={CATS} value={cat} onPick={setCat} label="Filter articles" className="-mx-[20px] px-[20px] md:mx-0 md:px-0" />
        <div ref={list} onPointerMove={move} onPointerLeave={() => setHot(-1)} className="relative mt-[20px] border-b border-[#0A1612]/15 md:mt-[34u]">
          {(cat === 'Pricing' ? [lead] : shown).map((p, i) => (
            <a key={p.to} href={`#/blog/${p.to}`} onPointerEnter={() => setHot(POSTS.indexOf(p))} className="group block border-t border-[#0A1612]/15">
              <Fade delay={i * 50} y={30} className="grid gap-[8px] py-[24px] md:grid-cols-[220u_1fr_180u] md:items-center md:gap-0 md:py-[44u]">
                <span className="text-[14px] font-medium opacity-60 md:text-[18u]">{p.cat}</span>
                <span className="ty-3 [text-wrap:balance] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:translate-x-[24u]">{p.title}</span>
                <span className="flex items-center gap-[10px] text-[14px] font-medium md:justify-end md:gap-[18u] md:text-[18u]">
                  <span className="opacity-60">{p.time} read</span>
                  <Arrow className="h-[18px] w-[18px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-45 md:h-[28u] md:w-[28u]" />
                </span>
              </Fade>
            </a>
          ))}
          <div ref={pic} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-10 hidden h-[320u] w-[260u] md:block">
            <div className="relative h-full w-full overflow-hidden rounded-[24u] transition-[clip-path] duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ clipPath: hot >= 0 ? 'inset(0 0 0 0 round 10px)' : 'inset(100% 0 0 0 round 10px)' }}>
              {POSTS.map((p, i) => (
                <img key={p.to} src={`${IMG}${p.img}.webp`} alt="" className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-500" style={{ objectPosition: p.pos, opacity: hot === i ? 1 : 0, transform: hot === i ? 'scale(1)' : 'scale(1.2)' }} />
              ))}
            </div>
          </div>
        </div>

        <Fade className="mt-[60px] md:mt-[120u]">
          <div className="flex flex-col gap-[24px] rounded-[20px] bg-[Y] p-[26px] md:flex-row md:items-end md:justify-between md:rounded-[24u] md:p-[48u]">
            <div>
              <p className="text-[14px] font-medium opacity-60 md:text-[18u]">Free</p>
              <h2 className="mt-[8px] ty-2 md:mt-[14u] ">Webflow launch checklist</h2>
              <p className="mt-[10px] max-w-[52ch] text-[16px] leading-[1.5] opacity-75 md:mt-[18u] md:text-[20u]">The 42-point checklist I use before every launch: SEO, speed, forms and handover.</p>
            </div>
            <Btn label="Email me for a copy" href={CHECKLIST} tone="ink" className="self-start md:self-auto" />
          </div>
        </Fade>
      </div>
    </Shell>
  );
}
