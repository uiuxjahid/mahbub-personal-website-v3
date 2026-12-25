/** Call to action: "LET'S WORK" with a portrait that floats after the cursor. */
export default function LetsWork({ title = 'Got a site that needs to win more enquiries?', text = 'Let’s find the first page to fix. You get a fixed quote within 24 hours of our call.', cta = 'Start a project' }: { title?: string; text?: string; cta?: string }) {
  const area = useRef<HTMLAnchorElement>(null);
  const pic = useRef<HTMLSpanElement>(null);
  const m = useRef({ x: 0, y: 0, tx: 0, ty: 0, r: 0 });
  useFrame(area, (el, dt) => {
    const s = m.current;
    const k = 1 - Math.exp(-dt * 0.0052);
    const r = el.getBoundingClientRect();
    const drift = clamp((window.innerHeight - r.top) / (window.innerHeight + r.height)) - 0.5;
    const dx = (s.tx - s.x) * k;
    s.x += dx;
    s.y += (s.ty - s.y) * k;
    s.r += (clamp(dx * 0.9, -9, 9) - s.r) * 0.12;
    if (pic.current && !reduced()) pic.current.style.transform = `translate(-50%,-50%) translate(${s.x.toFixed(1)}px,${(s.y - drift * 90).toFixed(1)}px) rotate(${s.r.toFixed(2)}deg)`;
  });
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    m.current.tx = (e.clientX - r.left - r.width / 2) * 0.72;
    m.current.ty = (e.clientY - r.top - r.height / 2) * 0.42;
  };
  return (
    <Shell id="lets-work" tone="light" className="overflow-hidden bg-[V] text-[K]">
      <a ref={area} href="#/contact" onPointerMove={move} onPointerLeave={() => Object.assign(m.current, { tx: 0, ty: 0 })} className="group relative flex h-[92svh] items-center pb-[130px] md:pb-[90u] justify-center md:h-[max(720u,96vh)]">
        <h2 className="sr-only">Let’s work together</h2>
        <span aria-hidden="true" className="flex w-full flex-col items-center justify-center gap-[32vw] text-[34vw] font-medium leading-[0.92] tracking-[-0.05em] md:w-[1504u] md:flex-row md:justify-between md:gap-0 md:text-[290u]">
          <Rise as="span" by="char" text="Let’s" className="block" />
          <Rise as="span" by="char" delay={180} text="work" className="block" />
        </span>
        <span ref={pic} className="absolute left-1/2 top-[42%] h-[44vw] w-[44vw] will-change-transform md:top-[45%] md:h-[390u] md:w-[390u]" style={{ transform: 'translate(-50%,-50%)' }}>
          <img src={`${IMG}syed-bw.webp`} alt="Syed Mahbub at his laptop" draggable={false} className="h-full w-full rounded-[20px] object-cover md:rounded-[24u]" />
          <span className="absolute bottom-[14px] left-[14px] flex items-center gap-[10px] whitespace-nowrap rounded-full bg-[Y] py-[6px] pl-[18px] pr-[6px] text-[15px] font-semibold text-[K] md:bottom-[18u] md:left-[18u] md:pl-[24u] md:text-[max(15px,17u)]">
            {cta}
            <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-[K] text-[Y] md:h-[max(34px,42u)] md:w-[max(34px,42u)]">
              <Arrow className="h-[15px] w-[15px] transition-transform duration-500 group-hover:-rotate-45" />
            </span>
          </span>
        </span>
        <span className="absolute inset-x-[20px] bottom-[26px] flex flex-col items-center gap-[8px] text-center md:text-left md:inset-x-[48u] md:bottom-[44u] md:flex-row md:items-end md:justify-between md:gap-[60u]">
          <span className="ty-3 [text-wrap:balance] md:max-w-[700u]">{title}</span>
          <span className="max-w-[44ch] text-[16px] leading-[1.5] text-[K]/70 md:text-[max(16px,19u)]">{text}</span>
        </span>
      </a>
    </Shell>
  );
}
