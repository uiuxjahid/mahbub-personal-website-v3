/** More work: two empty halves. Pointing at one brings up its picture, which leans and drifts after the cursor. */
export default function MoreWork({ slug = 'rosora' }: { slug?: string }) {
  const i = Math.max(0, PROJECTS.findIndex((p) => p.slug === slug));
  const pair = [PROJECTS[(i + PROJECTS.length - 1) % PROJECTS.length], PROJECTS[(i + 1) % PROJECTS.length]];
  const pill = useRef<HTMLSpanElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const at = useRef({ tx: 0, ty: 0, x: 0, y: 0 });
  const [over, setOver] = useState(false);
  useFrame(area, (_, dt) => {
    const s = at.current;
    const k = 1 - Math.exp(-dt * 0.016);
    s.x += (s.tx - s.x) * k;
    s.y += (s.ty - s.y) * k;
    if (pill.current) pill.current.style.transform = `translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px) translate(14px,14px)`;
  });
  const track = (e: PointerEvent) => {
    if (!area.current || e.pointerType !== 'mouse') return;
    const r = area.current.getBoundingClientRect();
    const s = at.current;
    s.tx = e.clientX - r.left;
    s.ty = e.clientY - r.top;
    if (!over) {
      s.x = s.tx;
      s.y = s.ty;
      setOver(true);
    }
  };
  return (
    <Shell id="more-work" tone="light" className="overflow-hidden bg-white text-[#0A1612]">
      <div ref={area} onPointerMove={track} onPointerLeave={() => setOver(false)} className="relative py-[84px] md:h-[max(640u,100vh)] md:cursor-none md:py-0">
        <div className="pointer-events-none px-[20px] text-center md:absolute md:inset-0 md:flex md:items-center md:justify-center md:px-0">
          <Rise text="More work" by="char" className="ty-2 " />
        </div>
        <div className="mt-[34px] grid gap-[40px] px-[20px] md:absolute md:inset-0 md:mt-0 md:grid-cols-2 md:gap-0 md:px-0">
          {pair.map((p, k) => (
            <Half key={p.slug} p={p} side={k} />
          ))}
        </div>
        <span ref={pill} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block">
          <span className="flex items-center gap-[8u] whitespace-nowrap rounded-full bg-[Y] px-[20u] py-[12u] ff-a text-[17u] leading-none transition-[opacity,scale] duration-300" style={{ opacity: over ? 1 : 0, scale: over ? '1' : '0.6' }}>
            Open <span className="text-[1.2em] leading-[0.7]">+</span>
          </span>
        </span>
      </div>
    </Shell>
  );
}

function Half({ p, side }: { p: WorkItem; side: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const card = useRef<HTMLSpanElement>(null);
  const s = useRef({ tx: 0, ty: 0, x: 0, y: 0, rx: 0, ry: 0 });
  const [on, setOn] = useState(false);
  // The picture follows at a fifth of the cursor distance and tilts with its own speed.
  useFrame(ref, (_, dt) => {
    if (!card.current || window.innerWidth < 768) return;
    const m = s.current;
    const k = 1 - Math.exp(-dt * 0.0037);
    const dx = (m.tx - m.x) * k;
    const dy = (m.ty - m.y) * k;
    m.x += dx;
    m.y += dy;
    m.ry += (clamp(dx * 5.5, -26, 26) - m.ry) * k;
    m.rx += (clamp(-dy * 8, -26, 26) - m.rx) * k;
    card.current.style.transform = reduced() ? 'translate(-50%,-50%)' : `translate(-50%,-50%) translate(${m.x.toFixed(1)}px,${m.y.toFixed(1)}px) perspective(900px) rotateX(${m.rx.toFixed(2)}deg) rotateY(${m.ry.toFixed(2)}deg)`;
  });
  const move = (e: PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    s.current.tx = (e.clientX - r.left - r.width / 2) * 0.32;
    s.current.ty = (e.clientY - r.top - r.height / 2) * 0.32;
  };
  return (
    <a
      ref={ref}
      href={`#/work/${p.slug}`}
      onPointerMove={move}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(true)}
      onPointerLeave={() => setOn(false)}
      onFocus={() => setOn(true)}
      onBlur={() => setOn(false)}
      className="group relative block md:h-full md:cursor-none"
    >
      <span ref={card} className={`relative block aspect-square w-full overflow-hidden rounded-[20px] transition-opacity duration-300 md:absolute md:left-1/2 md:top-1/2 md:w-[430u] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-[24u] ${on ? 'md:opacity-100' : 'md:opacity-0'}`}>
        <img src={`${IMG}${p.slug}-cover.webp`} alt={`${p.name} website`} className="h-full w-full object-cover" />
        <span className="absolute left-[12px] top-[12px] flex flex-col items-start gap-[4px] text-[13px] font-medium text-white md:left-[14u] md:top-[14u] md:text-[15u]">
          <span className="rounded-[4px] bg-[#0A1612] px-[9px] py-[4px]">{p.name}</span>
          <span className="rounded-[4px] bg-[#0A1612]/80 px-[9px] py-[4px] text-white/80">{p.line}</span>
        </span>
      </span>
      <span className={`mt-[14px] flex items-center gap-[10px] ty-4 md:absolute md:bottom-[34u] md:mt-0 ${side ? 'md:right-[48u]' : 'md:left-[48u]'}`}>
        <Arrow className={`h-[0.8em] w-[0.8em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${side ? 'order-2 group-hover:translate-x-[6px]' : 'rotate-180 group-hover:-translate-x-[6px]'}`} />
        {p.name}
      </span>
    </a>
  );
}
