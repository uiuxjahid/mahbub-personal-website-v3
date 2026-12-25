/** Hero: the headline fills one screen; its last line is a liquid lime marker, pictures follow the cursor in 3D. */
const TRAIL = ['rosora-cover', 'flower', 'tableside-cover', 'lens', 'compound-cover', 'chair', 'e-klaz-cover', 'blocks', 'day-one-clinic-cover', 'phone', 'actuways-cover', 'wireframes'];

/** Height of the moving row below (HeroBand). Hero + row fill exactly one screen. */
const BAND = '[--band:60px] md:[--band:max(54px,5.6vw)]';

export default function Hero() {
  const area = useRef<HTMLDivElement>(null);
  return (
    <Shell id="top" tone="light" className="bg-[L] text-[K]">
      <div ref={area} className={`relative flex h-[calc(100svh-var(--band))] min-h-[540px] flex-col justify-between overflow-hidden px-[20px] pb-[26px] pt-[88px] md:min-h-[440px] md:px-[48u] md:pb-[min(48u,5vh)] md:pt-[max(84px,104u)] ${BAND}`}>
        <div className="flex flex-col items-center gap-y-[4px] font-['JetBrains_Mono',monospace] text-[11px] font-medium uppercase tracking-[0.02em] text-[K]/60 md:text-[max(12px,14u)] lg:flex-row lg:justify-between">
          <Fade y={16} delay={700} className="flex items-center gap-[10px]">
            <span className="h-[9px] w-[9px] rounded-full border border-[K] bg-[Y2]" />
            Certified Webflow Partner · Birmingham, UK
          </Fade>
          <Fade y={16} delay={800}>Serving UK · US · EU</Fade>
        </div>
        <h1 className="flex flex-col items-center text-[11.9vw] font-medium leading-[1] tracking-[-0.05em] md:mb-[3vh] md:text-[min(10.6vw,15vh)]">
          <span className="sr-only">Webflow websites that win you more enquiries.</span>
          <span aria-hidden="true" className="text-center">
            <Rise as="span" gap={90} text="Webflow websites" className="block whitespace-nowrap" />
            <Rise as="span" gap={90} delay={180} text="that win you" className="block whitespace-nowrap" />
          </span>
          <LiquidWord text="more enquiries." />
        </h1>
        <Trail area={area} />
        <div className="relative flex flex-col items-center gap-[20px] text-center lg:flex-row lg:items-end lg:justify-between lg:gap-[60u] lg:text-left">
          <Fade y={24} delay={900}>
            <p className="max-w-[44ch] [text-wrap:balance] text-[16px] lg:[text-wrap:wrap] leading-[1.5] text-[K]/70 md:max-w-[52ch] md:text-[max(16px,21u)]">
              I’m Syed, a Webflow developer for UK businesses and agencies. I design, build and launch fast, SEO-ready sites your team can edit, in 2–3 weeks, with one expert from first call to launch.
            </p>
          </Fade>
          <Fade y={24} delay={1000} className="flex shrink-0 flex-wrap justify-center gap-[8px] [zoom:0.9] min-[431px]:[zoom:1] md:gap-[max(10px,12u)]">
            <Btn label="Get a fixed quote" href="#/contact" />
            <Btn label="See the work" href="#/work" tone="line" />
          </Fade>
        </div>
      </div>
    </Shell>
  );
}

/** Draws the marked words row by row; every row is pushed sideways by a moving wave, stronger near the cursor. */
function LiquidWord({ text }: { text: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const art = useRef<HTMLCanvasElement | null>(null);
  const m = useRef({ y: 0.5, force: 0, t: 0, born: 0 });
  const [base] = useState(enterDelay);

  useEffect(() => {
    let live = true;
    const paint = () => {
      const b = box.current;
      const c = cv.current;
      if (!live || !b || !c) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const px = parseFloat(getComputedStyle(b).fontSize) * dpr;
      const W = Math.round(b.offsetWidth * dpr);
      const H = Math.round(px * 1.26);
      c.width = Math.round(W * 1.16);
      c.height = H;
      const a = document.createElement('canvas');
      a.width = W;
      a.height = H;
      const x = a.getContext('2d');
      if (!x) return;
      x.fillStyle = MARKER;
      x.fillRect(0, px * 0.16, W, px * 0.98);
      x.fillStyle = '#0A1612';
      x.textBaseline = 'alphabetic';
      // Letters are placed one by one, so the spacing is the same in every browser.
      x.font = `500 ${px}px "Inter Tight", sans-serif`;
      const gap = -0.05 * px;
      for (let i = 0; i < text.length; i++) x.fillText(text[i], px * 0.05 + x.measureText(text.slice(0, i)).width + gap * i, px * 0.95);
      art.current = a;
    };
    paint();
    document.fonts?.load('500 100px "Inter Tight"', text).then(paint, paint);
    const again = window.setTimeout(paint, 1500);
    const move = (e: globalThis.PointerEvent) => {
      const r = box.current?.getBoundingClientRect();
      if (!r) return;
      m.current.y = (e.clientY - r.top) / r.height;
      m.current.force = Math.min(1, m.current.force + (Math.abs(e.movementX) + Math.abs(e.movementY)) / 260);
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('resize', paint);
    return () => {
      live = false;
      window.clearTimeout(again);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('resize', paint);
    };
  }, [text]);

  useFrame(box, (_, dt) => {
    const c = cv.current;
    const a = art.current;
    const x = c?.getContext('2d');
    if (!c || !a || !x) return;
    const s = m.current;
    s.t += reduced() ? 0 : dt * 0.0011 * (1 + s.force * 2.2);
    s.born += dt;
    s.force *= Math.pow(0.965, dt / 16);
    const intro = clamp((s.born - base - 260) / 1500);
    const settle = 1 + 7 * Math.pow(1 - intro, 3);
    const pad = (c.width - a.width) / 2;
    const amp = a.width * 0.0055 * settle;
    x.clearRect(0, 0, c.width, c.height);
    x.globalAlpha = Math.min(1, intro * 2.4);
    for (let y = 0; y < a.height; y += 2) {
      const v = y / a.height;
      const near = Math.exp(-Math.pow((v - s.y) / 0.2, 2)) * s.force;
      const off = Math.sin(v * Math.PI * 5.2 + s.t) * amp * (1 + near * 3.2) + Math.sin(v * 21 - s.t * 2.3) * amp * near * 1.4;
      x.drawImage(a, 0, y, a.width, 2, pad + off, y, a.width, 2);
    }
  });

  return (
    <span ref={box} aria-hidden="true" className="relative block whitespace-nowrap px-[0.05em]">
      <span className="opacity-0">{text}</span>
      <canvas ref={cv} className="absolute left-[-8%] top-[-0.09em] h-[1.26em] w-[116%] max-w-none" />
    </span>
  );
}

/** Pictures fly from the last cursor position to the new one, tilt towards the middle of the screen, then sink away. */
function Trail({ area }: { area: RefObject<HTMLDivElement> }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = area.current;
    const b = box.current;
    if (!el || !b || reduced()) return;
    const items = Array.from(b.children) as HTMLElement[];
    const p = { x: 0, y: 0, lx: 0, ly: 0, cx: 0, cy: 0, mx: 0, my: 0, has: false };
    let n = 0;
    let z = 1;
    let raf = 0;
    const spin = (x: number, y: number, k: number) => {
      const s = items[0].offsetWidth;
      const nx = (x - el.offsetWidth / 2) / (el.offsetWidth / 2);
      const ny = (y - el.offsetHeight / 2) / (el.offsetHeight / 2);
      return `translate3d(${x - s / 2}px,${y - s / 2}px,0) rotateX(${(-ny * 32).toFixed(1)}deg) rotateY(${(nx * 30).toFixed(1)}deg) scale(${k.toFixed(3)})`;
    };
    const drop = (x0: number, y0: number, x1: number, y1: number) => {
      const it = items[n++ % items.length];
      const pic = it.firstElementChild as HTMLElement;
      [it, pic].forEach((e) => e.getAnimations().forEach((a) => a.cancel()));
      it.style.zIndex = String(++z);
      const far = Math.hypot(x1 - el.offsetWidth / 2, y1 - el.offsetHeight / 2) / (el.offsetWidth / 2);
      const k = 0.42 + 1.08 * Math.min(1.05, far);
      it.animate([{ transform: spin(x0, y0, k) }, { transform: spin(x1, y1, k) }], { duration: 1000, easing: 'cubic-bezier(0.16,1,0.3,1)', fill: 'forwards' });
      pic.animate([{ opacity: 1, transform: 'translateZ(0px)' }, { opacity: 0, transform: 'translateZ(-800px)' }], { duration: 420, delay: 300, easing: 'cubic-bezier(0.215,0.61,0.355,1)', fill: 'both' });
    };
    const reach = () => Math.max(46, el.offsetWidth * 0.052);
    const loop = () => {
      p.cx += (p.x - p.cx) * 0.12;
      p.cy += (p.y - p.cy) * 0.12;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const go = (mx: number, my: number) => {
      const r = el.getBoundingClientRect();
      p.x = mx - r.left;
      p.y = my - r.top;
      // Scrolling under a still cursor also sends move events; those must not show pictures.
      if (p.has && mx === p.mx && my === p.my) Object.assign(p, { lx: p.x, ly: p.y, cx: p.x, cy: p.y });
      p.mx = mx;
      p.my = my;
      if (!p.has) Object.assign(p, { has: true, lx: p.x, ly: p.y, cx: p.x, cy: p.y });
      if (Math.hypot(p.x - p.lx, p.y - p.ly) < reach()) return;
      drop(p.cx, p.cy, p.x, p.y);
      p.lx = p.x;
      p.ly = p.y;
    };
    // Touch screens have no cursor: the pictures follow the finger instead. Nothing shows by itself.
    const touch = (e: globalThis.TouchEvent) => e.touches[0] && go(e.touches[0].clientX, e.touches[0].clientY);
    const mouse = (e: globalThis.PointerEvent) => e.pointerType !== 'touch' && go(e.clientX, e.clientY);
    const out = () => (p.has = false);
    el.addEventListener('pointermove', mouse, { passive: true });
    el.addEventListener('pointerleave', out);
    el.addEventListener('touchmove', touch, { passive: true });
    el.addEventListener('touchend', out);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', mouse);
      el.removeEventListener('pointerleave', out);
      el.removeEventListener('touchmove', touch);
      el.removeEventListener('touchend', out);
    };
  }, [area]);
  return (
    <div ref={box} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden [perspective:1000px]">
      {TRAIL.map((name) => (
        <div key={name} className="absolute left-0 top-0 h-[112px] w-[112px] [transform-style:preserve-3d] md:h-[186u] md:w-[186u]">
          <img src={`${IMG}${name}.webp`} alt="" draggable={false} className="h-full w-full rounded-[16px] object-cover opacity-0 md:rounded-[24u]" />
        </div>
      ))}
    </div>
  );
}
