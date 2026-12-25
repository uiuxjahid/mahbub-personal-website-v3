//# FONT_URL
const FONT_URL = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,500..900&family=Inter+Tight:ital,wght@0,400;0,500;0,600;1,500&family=JetBrains+Mono:wght@500&display=swap';
//# IMG
/** Folder (or CDN address) the pictures load from. Change this one line to move them. */
const IMG = './images/';
//# EASE
const EASE = 'cubic-bezier(0.16,1,0.3,1)';
//# clamp
const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
//# inOut
const inOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
//# reduced
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
//# enterDelay
/** Extra wait (ms) while a page transition is still running; 0 on a normal load. */
const enterDelay = () => Number(document.documentElement.dataset.enter || 0);
//# useWait
/** The part of enterDelay that is still left. Things further down the page, reached later, do not wait at all. */
function useWait() {
  const [base] = useState(enterDelay);
  const born = useRef(performance.now());
  return Math.max(0, Math.round(base - (performance.now() - born.current)));
}
//# useGoogleFonts
function useGoogleFonts() {
  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_URL}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONT_URL;
    document.head.appendChild(link);
  }, []);
}
//# Shell
function Shell({ id, tone, className = '', children }: { id?: string; tone: 'dark' | 'light'; className?: string; children: ReactNode }) {
  useGoogleFonts();
  return (
    <section id={id} data-tone={tone} className={`relative font-['Inter_Tight',sans-serif] font-normal antialiased ${className}`}>
      {children}
    </section>
  );
}
//# useFrame
/** Runs the callback on every frame while the element is on (or close to) the screen. */
function useFrame(ref: RefObject<HTMLElement>, cb: (el: HTMLElement, dt: number) => void) {
  const fn = useRef(cb);
  fn.current = cb;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let last = 0;
    let on = false;
    const tick = (t: number) => {
      fn.current(el, last ? Math.min(50, t - last) : 16);
      last = t;
      raf = on ? requestAnimationFrame(tick) : 0;
    };
    const io = new IntersectionObserver(
      ([e]) => {
        on = e.isIntersecting;
        if (on && !raf) {
          last = 0;
          raf = requestAnimationFrame(tick);
        }
      },
      { root: document, rootMargin: '30% 0px' },
    );
    io.observe(el);
    return () => {
      on = false;
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [ref]);
}
//# useInView
/** True once 15% shows; false only when the element is well off screen, so nothing flickers at the edge. */
function useInView<T extends HTMLElement>(amount = 0.15): [RefObject<T>, boolean] {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { root: document, threshold: amount });
    const hide = new IntersectionObserver(([e]) => !e.isIntersecting && setOn(false), { root: document, rootMargin: '160px 0px' });
    show.observe(el);
    hide.observe(el);
    return () => {
      show.disconnect();
      hide.disconnect();
    };
  }, [amount]);
  return [ref, on];
}
//# MARKER
const MARKER = '#C6F35B';
//# Chip
/** Small label above a heading: a pill with a lime diamond. */
function Chip({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <Fade y={18} className={className}>
      <span className="inline-flex items-center gap-[8px] whitespace-nowrap rounded-full border-[1.5px] border-[K] bg-white py-[7px] pl-[11px] pr-[15px] text-[14px] font-medium leading-none text-[K] md:text-[max(14px,16u)]">
        <span className="h-[9px] w-[9px] rotate-45 rounded-[2px] border-[1.5px] border-[K] bg-[Y2]" />
        {children}
      </span>
    </Fade>
  );
}
//# Rise
/** Heading motion: every word (or letter) rises out of a mask, one after the other. "\n" starts a new line on desktop (phones wrap on their own), *word is dimmed, ^word gets the lime marker. */
function Rise({ text, by = 'word', as: Tag = 'h2', className = '', delay = 0, gap, dim = 'opacity-40' }: { text: string; by?: 'word' | 'char'; as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div'; className?: string; delay?: number; gap?: number; dim?: string }) {
  const [ref, on] = useInView<HTMLElement>();
  const base = useWait();
  const step = gap ?? (by === 'char' ? 34 : 62);
  let n = 0;
  return (
    <Tag ref={ref as never} aria-label={text.replace(/[*^]/g, '').replace(/\n/g, ' ')} className={`[text-wrap:balance] ${className}`}>
      {text.split('\n').map((line, l) => (
        <span key={l} aria-hidden="true" className="md:block">
          {l > 0 && ' '}
          {line.split(' ').map((raw, w, all) => {
            const soft = raw.startsWith('*');
            const lit = raw.startsWith('^');
            const word = raw.replace(/[*^]/g, '');
            const joins = lit && all[w + 1]?.startsWith('^');
            const first = !all[w - 1]?.startsWith('^');
            const show = on || reduced();
            const wait = base + delay + n * step + 420;
            const band: CSSProperties = {
              backgroundImage: `linear-gradient(${MARKER},${MARKER})`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: '0 58%',
              backgroundSize: `${show ? 100 : 0}% 0.88em`,
              // Dark letters on the marker, also where the section text is white.
              color: show ? '#0A1612' : undefined,
              transition: on ? `background-size 700ms cubic-bezier(0.65,0,0.35,1) ${wait}ms, color 300ms linear ${wait + 80}ms` : 'none',
              paddingLeft: first ? '0.05em' : 0,
              marginLeft: first ? '-0.05em' : 0,
              paddingRight: joins ? '0.3em' : '0.1em',
              marginRight: joins ? '-0.3em' : '-0.1em',
            };
            return (
              <Fragment key={w}>
                {w > 0 && ' '}
                <span className={`-my-[0.12em] inline-flex py-[0.12em] [clip-path:inset(0_-0.2em)] align-baseline ${soft ? dim : ''}`} style={lit ? band : undefined}>
                  {(by === 'char' ? word.split('') : [word]).map((bit, b) => (
                    <span key={b} className="inline-block" style={{ transform: show ? 'none' : 'translateY(125%)', transition: on ? `transform 1100ms ${EASE} ${base + delay + n++ * step}ms` : 'none' }}>
                      {bit}
                    </span>
                  ))}
                </span>
              </Fragment>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
//# Fade
function Fade({ children, delay = 0, y = 40, className = '' }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const [ref, on] = useInView<HTMLDivElement>();
  const base = useWait();
  const show = on || reduced();
  const at = (ms: number) => `${ms}ms ${EASE} ${base + delay}ms`;
  return (
    <div
      ref={ref}
      className={className}
      style={{ opacity: show ? 1 : 0, transform: show ? 'none' : `translateY(${y}px)`, filter: show ? 'none' : 'blur(8px)', transition: on ? `opacity ${at(1000)}, transform ${at(1100)}, filter ${at(900)}` : 'none' }}
    >
      {children}
    </div>
  );
}
//# domePath
/** The curved edge used for picture reveals: p 0 = closed at the bottom, 1 = fully open. */
function domePath(W: number, H: number, p: number, bulge: number, side = Math.min(70, W * 0.08)) {
  if (p >= 0.999) return 'none';
  const s = Math.sin(Math.PI * p);
  const y = H * (1 - p);
  const m = (H + y) / 2;
  const e = side * s;
  const f = (n: number) => n.toFixed(1);
  return `path("M 0 ${f(H)} Q ${f(e)} ${f(m)} 0 ${f(y)} Q ${f(W / 2)} ${f(y - bulge * s)} ${f(W)} ${f(y)} Q ${f(W - e)} ${f(m)} ${f(W)} ${f(H)} Z")`;
}
//# LIGHT
/** Bright pictures. The bar at the top of the site turns black over these and white over all others. */
const LIGHT = /((blocks|box|lens|tableside-cover)|(compound|day-one-clinic|rosora|tableside)-mood|(compound|earth-security|rapid-retail|tableside)-type|-page)\.webp$/;
//# toneOf
const toneOf = (src: string) => (LIGHT.test(src) ? 'light' : 'dark');
//# Dome
/** Scroll-linked picture: it grows out of its bottom edge under a curved dome while it drifts inside the frame. */
function Dome({ src, alt, className = '', pos = '50% 50%', start = 0.94, early = false, zoom = '', children }: { src: string; alt: string; className?: string; pos?: string; start?: number; early?: boolean; zoom?: string; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const clip = useRef<HTMLDivElement>(null);
  const pic = useRef<HTMLImageElement>(null);
  useFrame(ref, (el) => {
    if (!clip.current || !pic.current) return;
    const top = el.getBoundingClientRect().top;
    const vh = window.innerHeight;
    const W = el.offsetWidth;
    const H = el.offsetHeight;
    // Fully open when the picture is centred. `early`: as soon as its lower edge is on screen.
    const done = early ? vh - H * 0.96 : Math.max(vh * 0.16, (vh - H) / 2);
    const p = reduced() ? 1 : inOut(clamp((start * vh - top) / (start * vh - done)));
    clip.current.style.clipPath = domePath(W, H, p, Math.min(0.55 * vh, 0.72 * W));
    pic.current.style.transform = `translateY(${(clamp((vh - top) / (vh + H)) * 12 - 6).toFixed(2)}%) scale(1.12)`;
  });
  return (
    <div ref={ref} className={`relative ${className}`}>
      <div ref={clip} data-tone={toneOf(src)} className="absolute inset-0 overflow-hidden rounded-[inherit]" style={{ clipPath: 'inset(100% 0 0 0)' }}>
        <div className={`h-full w-full ${zoom}`}>
          <img ref={pic} src={src} alt={alt} loading="lazy" decoding="async" draggable={false} className="h-full w-full object-cover" style={{ objectPosition: pos }} />
        </div>
        {children}
      </div>
    </div>
  );
}
//# LitText
/** Paragraph whose words light up one by one while you scroll through it. *word stays grey. */
function LitText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useFrame(ref, (el) => {
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    // Starts when the first line is at 88% of the screen, done when the last line is at 64%.
    const p = clamp((0.88 * vh - r.top) / (0.24 * vh + r.height));
    const n = el.children.length;
    for (let i = 0; i < n; i++) {
      const w = el.children[i] as HTMLElement;
      const top = w.dataset.dim ? 0.45 : 1;
      w.style.opacity = reduced() ? `${top}` : (0.16 + (top - 0.16) * clamp((p * (n + 5) - i) / 5)).toFixed(3);
    }
  });
  return (
    <p ref={ref} className={className}>
      {text.split(' ').map((w, i) => (
        <span key={i} data-dim={w.startsWith('*') ? 1 : undefined} style={{ opacity: 0.16 }}>
          {w.replace('*', '')}{' '}
        </span>
      ))}
    </p>
  );
}
//# Band
/** Endless row, right to left (dir -1). Scrolling gives it an extra push. speed = design px per second. */
function Band({ children, speed = 110, dir = -1, copies = 3, className = '' }: { children: ReactNode; speed?: number; dir?: 1 | -1; copies?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const s = useRef({ x: 0, y: 0, push: 0 });
  useFrame(ref, (_, dt) => {
    const t = track.current;
    if (!t || reduced()) return;
    const w = (t.firstElementChild as HTMLElement).offsetWidth;
    if (!w) return;
    const gone = Math.abs(window.scrollY - s.current.y);
    const v = gone > 400 ? 0 : gone / dt;
    s.current.y = window.scrollY;
    s.current.push += (Math.min(1.2, v * 0.45) - s.current.push) * 0.05;
    const k = Math.max(0.6, window.innerWidth / 1600);
    s.current.x = (s.current.x + (dt / 1000) * speed * k * (1 + s.current.push)) % w;
    t.style.transform = `translate3d(${dir < 0 ? -s.current.x : s.current.x - w}px,0,0)`;
  });
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div ref={track} className="flex w-max will-change-transform">
        {Array.from({ length: copies }, (_, i) => (
          <div key={i} aria-hidden={i > 0} className="flex shrink-0 items-center">
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
//# Count
function Count({ to, suffix = '' }: { to: number; suffix?: string }) {
  const [ref, on] = useInView<HTMLSpanElement>(0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) return setN(0);
    if (reduced()) return setN(to);
    let raf = 0;
    const t0 = performance.now();
    const f = (t: number) => {
      const p = clamp((t - t0) / 1500);
      setN(Math.round(to * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [on, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      <span className="ml-[0.03em] text-[Y2] [-webkit-text-stroke:max(2px,0.036em)_#0A1612] [paint-order:stroke_fill]">{suffix}</span>
    </span>
  );
}
//# Arrow
function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M4 12h15M13 5.5 19.5 12 13 18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  );
}
//# Btn
/** The one button of the site: a pill with a round arrow. yellow = main action (dark, turns deep lime), glow = main action on a dark area (light lime, turns deep lime), line = second action (white, turns ink), paper = second action on a dark area (white, turns deep lime), black = on lime (dark, turns white). The fill sweeps in, the label rolls, the arrow turns. Without href it submits the form. */
function Btn({ label, href, tone = 'yellow', className = '' }: { label: string; href?: string; tone?: 'yellow' | 'glow' | 'black' | 'ink' | 'line' | 'paper'; className?: string }) {
  const main = tone === 'yellow';
  const dark = main || tone === 'black' || tone === 'ink';
  // The ground changes only after the sweep has covered it, so no dark rim is left at the edge.
  const late = '[transition:transform_500ms_cubic-bezier(0.16,1,0.3,1),box-shadow_500ms,color_500ms] hover:[transition:transform_500ms_cubic-bezier(0.16,1,0.3,1),box-shadow_500ms,color_500ms,background-color_100ms_430ms,border-color_100ms_430ms]';
  const look = main ? 'border-[K] bg-[K] text-white hover:border-[Y2] hover:bg-[Y2] hover:text-[K]' : dark ? 'border-[K] bg-[K] text-white hover:border-white hover:bg-white hover:text-[K]' : tone === 'line' ? 'border-[K]/15 bg-white text-[K] hover:border-[K] hover:text-white' : tone === 'paper' ? 'border-white bg-white text-[K] hover:border-[Y2]' : 'border-[Y] bg-[Y] text-[K] hover:border-[Y2]';
  const dot = main ? 'bg-[Y] text-[K] group-hover/btn:bg-[K] group-hover/btn:text-[Y]' : dark ? 'bg-[Y] text-[K] group-hover/btn:bg-[K] group-hover/btn:text-white' : tone === 'glow' || tone === 'paper' ? 'bg-[K] text-[Y] group-hover/btn:text-white' : 'bg-[K] text-[Y] group-hover/btn:bg-white group-hover/btn:text-[K]';
  const cls = `group/btn relative inline-flex h-[50px] shrink-0 items-center overflow-hidden whitespace-nowrap rounded-full border pl-[22px] pr-[6px] text-[15px] font-semibold tracking-[-0.01em] ${dark ? late : "transition-[transform,box-shadow,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"} hover:-translate-y-[3px] hover:shadow-[0_16px_28px_-14px_rgba(10,22,18,0.35)] active:scale-[0.96] md:h-[max(48px,56u)] md:pl-[max(20px,25u)] md:pr-[max(5px,7u)] md:text-[max(15px,17u)] ${look} ${className}`;
  const inner = (
    <>
      <span className={`absolute -inset-px origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/btn:scale-x-100 ${main || tone === 'paper' || tone === 'glow' ? 'bg-[Y2]' : dark ? 'bg-white' : 'bg-[K]'}`} />
      <span className="relative mr-[14px] block leading-[1.4] [clip-path:inset(0_-4px)] md:mr-[max(12px,16u)]">
        <span className="block transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/btn:-translate-y-full">{label}</span>
        <span aria-hidden="true" className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/btn:-translate-y-full">
          {label}
        </span>
      </span>
      <span className={`relative grid h-[36px] w-[36px] place-items-center rounded-full transition-colors duration-300 md:h-[max(36px,42u)] md:w-[max(36px,42u)] ${dot}`}>
        <Arrow className="h-[15px] w-[15px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:-rotate-45" />
      </span>
    </>
  );
  if (!href)
    return (
      <button type="submit" data-tone={dark ? 'dark' : 'light'} className={cls}>
        {inner}
      </button>
    );
  const out = /^https?:/.test(href);
  return (
    <a href={href} target={out ? '_blank' : undefined} rel={out ? 'noopener' : undefined} data-tone={dark ? 'dark' : 'light'} className={cls}>
      {inner}
    </a>
  );
}
//# Faq
function Faq({ items, line = 'border-[#0A1612]/15' }: { items: [string, string][]; line?: string }) {
  const [open, setOpen] = useState(0);
  return (
    <div className={`border-t ${line}`}>
      {items.map(([q, a], i) => (
        <div key={q} className={`border-b ${line}`}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="group flex w-full items-center justify-between gap-[20px] py-[22px] text-left md:py-[30u]">
            <span className="ty-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[10px] ">{q}</span>
            <span className="relative h-[18px] w-[18px] shrink-0 md:h-[24u] md:w-[24u]">
              <span className="absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 bg-current" />
              <span className={`absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 bg-current transition-transform duration-500 ${open === i ? 'rotate-0' : 'rotate-90'}`} />
            </span>
          </button>
          <div className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]" style={{ gridTemplateRows: open === i ? '1fr' : '0fr' }}>
            <div className="overflow-hidden">
              <p className="max-w-[60ch] pb-[26px] text-[16px] leading-[1.6] opacity-70 md:pb-[36u] md:text-[19u]">{a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
//# Service
type Service = { to: string; name: string; text: string; price: string; img: string; fill: string; ink: string };
//# useHot
/** Which child of the list is active: the one under the mouse, or on touch screens the one in the middle of the screen. */
function useHot() {
  const [hot, setHot] = useState(-1);
  const list = useRef<HTMLElement>(null);
  useFrame(list, (el) => {
    if (!window.matchMedia('(hover: none)').matches) return;
    const mid = window.innerHeight * 0.5;
    const i = Array.from(el.children).findIndex((c) => {
      const r = c.getBoundingClientRect();
      return r.top <= mid && r.bottom > mid;
    });
    if (i !== hot) setHot(i);
  });
  return [hot, setHot, list] as const;
}
//# Flip
/** A row that turns like a box: the front tips back and a coloured top side with the moving name comes up. `--d` = depth of the box. */
function Flip({ on, name, fill, ink, front, children, className = '' }: { on: boolean; name: string; fill: string; ink: string; front: string; children: ReactNode; className?: string }) {
  return (
    <span className="pointer-events-none block [perspective:900px] md:[perspective:1400u]">
      <span
        className={`relative block [transform-style:preserve-3d] ${className}`}
        style={{ transform: on ? 'translateY(calc(var(--d) * 0.38)) scale(0.955) rotateX(-50deg)' : 'none', transition: reduced() ? 'none' : on ? 'transform 520ms cubic-bezier(0.3,1.5,0.5,1)' : 'transform 480ms cubic-bezier(0.3,0.9,0.4,1)' }}
      >
        <span className="absolute inset-0 transition-opacity duration-200" style={{ background: front, opacity: on ? 1 : 0 }} />
        <span className="relative block">{children}</span>
        <span aria-hidden="true" className="absolute bottom-full left-0 flex h-[var(--d)] w-full origin-bottom items-center overflow-hidden [backface-visibility:hidden] [transform:rotateX(90deg)]" style={{ background: fill, color: ink }}>
          <Band speed={90} copies={2} className="w-full">
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i} className="flex items-center whitespace-nowrap ty-3">
                {name}
                <Arrow className="mx-[18px] h-[0.62em] w-[0.62em] -rotate-45 md:mx-[40u]" />
              </span>
            ))}
          </Band>
        </span>
      </span>
    </span>
  );
}
//# DRAW
/** Hand-drawn circle and wavy line behind important words. */
const DRAW = {
  ring: { box: '0 0 200 110', d: 'M182 38C160 8 60 2 22 32-10 60 18 100 88 103c74 3 112-28 104-58C184 18 120 6 66 14', cls: 'left-[-7%] top-[-12%] h-[126%] w-[114%]' },
  wave: { box: '0 0 200 24', d: 'M3 15c14-14 24-14 34 0s22 12 32 0 22-13 33 0 21 12 32 0 22-13 32 0 20 9 31-3', cls: 'left-0 -bottom-[13%] h-[0.22em] w-full' },
};
//# Rows
/** Full-width service rows; the one you point at turns like a box (see Flip) and shows its picture at the right end. */
function Rows({ items, line = 'border-[#0A1612]/15' }: { items: Service[]; line?: string }) {
  const [hot, setHot, list] = useHot();
  return (
    <div ref={list as RefObject<HTMLDivElement>} className="overflow-x-clip md:px-[24u] [--d:92px] md:[--d:112u]" onPointerLeave={() => setHot(-1)}>
      {items.map((r, i) => {
        const on = hot === i;
        return (
          <a
            key={r.to}
            href={`#${r.to}`}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setHot(i)}
            onFocus={() => setHot(i)}
            onBlur={() => setHot(-1)}
            className={`relative block border-t text-[#0A1612] transition-opacity duration-300 last:border-b ${line} ${on ? 'z-10' : ''}`}
            style={{ opacity: hot < 0 || on ? 1 : 0.4 }}
          >
            <Flip on={on} name={r.name} fill={r.fill} ink={r.ink} front="#FFFFFF">
              <span className="relative grid grid-cols-[34px_1fr] gap-x-[12px] px-[20px] py-[26px] md:min-h-[184u] md:grid-cols-[480u_640u_1fr] md:items-center md:gap-0 md:py-[22u] md:pl-[24u] md:pr-[230u]">
                <span className="num pt-[6px] text-[16px] md:pt-0 md:text-[22u]">0{i + 1}</span>
                <span>
                  <span className="block ty-3">{r.name}</span>
                  <span className="mt-[8px] block text-[15px] leading-[1.5] opacity-70 md:mt-[10u] md:text-[17u]">{r.text}</span>
                </span>
                <span className="col-start-2 mt-[12px] block text-[15px] font-medium md:col-start-auto md:mt-0 md:text-right md:text-[18u]">{r.price}</span>
              </span>
              <span className="absolute inset-y-0 right-0 hidden w-[200u] overflow-hidden transition-opacity duration-300 md:block" style={{ opacity: on ? 1 : 0 }}>
                <img src={`${IMG}${r.img}.webp`} alt="" className="h-full w-full object-cover" />
              </span>
            </Flip>
          </a>
        );
      })}
    </div>
  );
}
//# Rule
/** Hairline that draws itself from the left. */
function Rule({ className = 'bg-current opacity-30' }: { className?: string }) {
  const [ref, on] = useInView<HTMLDivElement>(0);
  const base = useWait();
  return (
    <div ref={ref}>
      <div className={`h-px w-full origin-left ${className}`} style={{ transform: on || reduced() ? 'none' : 'scaleX(0)', transition: on ? `transform 1500ms ${EASE} ${base + 200}ms` : 'none' }} />
    </div>
  );
}
//# Tabs
/** Filter tabs with one pill that slides to the active label. */
function Tabs({ items, value, onPick, label, className = '' }: { items: string[]; value: string; onPick: (v: string) => void; label: string; className?: string }) {
  const row = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ x: 0, w: 0 });
  useEffect(() => {
    const place = () => {
      const b = row.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (b) setBox({ x: b.offsetLeft, w: b.offsetWidth });
    };
    place();
    const ro = new ResizeObserver(place);
    if (row.current) ro.observe(row.current);
    document.fonts?.ready.then(place);
    return () => ro.disconnect();
  }, [value]);
  return (
    <div className={`overflow-x-auto [scrollbar-width:none] ${className}`}>
      <div ref={row} role="group" aria-label={label} className="relative flex w-max gap-[2px] md:gap-[4u]">
        <span aria-hidden="true" data-tone="light" className="absolute inset-y-0 left-0 rounded-full bg-[Y2] transition-[transform,width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ width: box.w, transform: `translateX(${box.x}px)` }} />
        {items.map((t) => (
          <button key={t} type="button" aria-pressed={t === value} onClick={() => onPick(t)} className={`relative h-[44px] whitespace-nowrap rounded-full px-[18px] ty-5 transition-[color,opacity] duration-300 md:h-[max(44px,54u)] md:px-[26u] ${t === value ? 'text-[#0A1612]' : 'opacity-55 hover:opacity-100'}`}>
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
//# Panels
/** Panels side by side: the one you point at opens, turns yellow and shows its text. Stacked on phones. */
function Panels({ items }: { items: [string, string][] }) {
  const [hot, setHot] = useState(0);
  return (
    <div className="flex flex-col gap-[8px] md:h-[600u] md:flex-row md:gap-[12u]">
      {items.map(([title, text], i) => {
        const on = hot === i;
        return (
          <div
            key={title}
            data-tone="light"
            tabIndex={0}
            onPointerEnter={() => setHot(i)}
            onFocus={() => setHot(i)}
            onClick={() => setHot(i)}
            className={`relative min-w-0 overflow-hidden text-[K] rounded-[20px] outline-offset-[-6px] transition-[flex-grow,color] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] md:rounded-[24u] md:[flex-basis:0] ${on ? 'md:[flex-grow:2]' : 'md:[flex-grow:1]'}`}
          >
            <span aria-hidden="true" className="absolute inset-0 rounded-[inherit] border border-[K]/10 bg-white" />
            <span aria-hidden="true" className="absolute inset-0 bg-[Y] transition-[transform,border-radius] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ transform: on ? 'none' : 'translateY(102%)', borderRadius: on ? '0' : '50% 50% 0 0 / 40% 40% 0 0' }} />
            <div className="relative flex h-full flex-col justify-between p-[22px] md:absolute md:inset-0 md:p-[32u]">
              <span className="num text-[17px] opacity-60 md:text-[24u]">0{i + 1}</span>
              <div>
                <h3 className="mt-[26px] ty-3 md:mt-0 md:w-[256u] ">
                  {title.split(' ').map((w, k) => (
                    <Fragment key={k}>
                      {k > 0 && ' '}
                      <span className="inline-block">{w}</span>
                    </Fragment>
                  ))}
                </h3>
                <div className={`grid transition-[grid-template-rows,opacity] duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[1fr] opacity-70 md:grid-rows-[0fr] md:opacity-0'}`}>
                  <p className="min-h-0 overflow-hidden text-[16px] leading-[1.5] md:w-[500u] md:text-[21u]">
                    <span className="block pt-[10px] md:pt-[18u]">{text}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
//# PlanCard
type PlanCard = { name: string; pre: string; price: string; note: string; points: string[]; cta: string; best?: boolean };
//# Plans
/** The whole row always fits one screen: on low screens the gaps get smaller. Price cards: the yellow fill rises into whichever card you point at. */
function Plans({ items }: { items: PlanCard[] }) {
  const best = Math.max(0, items.findIndex((p) => p.best));
  const [hot, setHot] = useState(best);
  return (
    <div onPointerLeave={() => setHot(best)} className="grid gap-[10px] md:grid-cols-3 md:gap-[12u]">
      {items.map((p, i) => {
        const on = hot === i;
        return (
          <article key={p.name} data-tone="light" onPointerEnter={(e) => e.pointerType === 'mouse' && setHot(i)} className={`relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-[K]/10 bg-white p-[24px] text-[K] transition-colors duration-500 md:rounded-[24u] md:px-[36u] md:py-[min(34u,3.4vh)] `}>
            <span aria-hidden="true" className="absolute inset-0 bg-[Y] transition-[transform,border-radius] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ transform: on ? 'none' : 'translateY(102%)', borderRadius: on ? '0' : '50% 50% 0 0 / 30% 30% 0 0' }} />
            <div className="relative">
              <div className="flex items-center justify-between gap-[12px]">
                <h3 className="ty-4 ">{p.name}</h3>
                {p.best && <span className="shrink-0 rounded-full border border-current px-[12px] py-[5px] text-[12px] font-medium md:text-[14u]">Most chosen</span>}
              </div>
              <p className="mt-[40px] text-[15px] font-medium opacity-70 md:mt-[min(44u,3.6vh)] md:text-[18u]">{p.pre}</p>
              <p className="mt-[4px] num text-[38px] leading-[1.1] md:mt-[4u] md:text-[min(60u,7.4vh)]">{p.price}</p>
              <p className="mt-[12px] text-[16px] leading-[1.5] opacity-70 md:mt-[min(14u,1.2vh)] md:min-h-[2.9em] md:text-[19u] md:leading-[1.45]">{p.note}</p>
              <ul className="mt-[24px] md:mt-[min(24u,2vh)]">
                {p.points.map((t) => (
                  <li key={t} className="flex items-center gap-[12px] border-t border-current/20 py-[11px] text-[15px] md:gap-[14u] md:py-[min(11.5u,1.15vh)] md:text-[18u] md:leading-[1.4]" style={{ borderColor: 'color-mix(in srgb, currentColor 22%, transparent)' }}>
                    <Tick />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <Btn label={p.cta} href="#/contact" tone={on ? 'ink' : 'yellow'} className="relative mt-[28px] self-start md:mt-[min(28u,2.6vh)]" />
          </article>
        );
      })}
    </div>
  );
}
//# FocusList
/** Big lines: the one crossing the middle of the screen is fully lit, the rest stay grey. */
function FocusList({ items, className = '' }: { items: string[]; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);
  useFrame(ref, (el) => {
    const mid = window.innerHeight * 0.52;
    for (const li of Array.from(el.children) as HTMLElement[]) {
      const r = li.getBoundingClientRect();
      const near = reduced() ? 1 : clamp(1.25 - Math.abs(r.top + r.height / 2 - mid) / (r.height * 1.15));
      li.style.opacity = (0.22 + near * 0.78).toFixed(3);
      li.style.transform = `translateX(${(near * 1.6).toFixed(3)}vw)`;
    }
  });
  return (
    <ul ref={ref} className={`pr-[1.7vw] ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-[14px] py-[7px] ty-3 md:gap-[24u] md:py-[14u] ">
          <Tick className="h-[0.5em] w-[0.5em] text-[Y]" />
          {t}
        </li>
      ))}
    </ul>
  );
}
//# Tick
function Tick({ className = 'h-[14px] w-[14px] md:h-[18u] md:w-[18u]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="m2.5 9.5 4.2 4.2L15.5 4.5" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}
//# Link
/** Text link: the underline grows from the left. */
function Link({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  const out = /^https?:/.test(href);
  return (
    <a href={href} target={out ? '_blank' : undefined} rel={out ? 'noopener' : undefined} className={`bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-[2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] hover:bg-[length:100%_1px] ${className}`}>
      {children}
    </a>
  );
}
//# BOOK
/** Syed's booking page for a 20-minute call. */
const BOOK = 'https://calendar.app.google/1jUvzuLDhT3SssAt7';
//# WorkCard
/** Project card: the picture zooms on hover. The round arrow trails the cursor at a small distance and settles on it when the cursor stops. Touch screens show the arrow in the corner. */
function WorkCard({ p, className = '', ratio = 'aspect-[3/2]' }: { p: WorkItem; className?: string; ratio?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const m = useRef({ x: 0, y: 0, tx: 0, ty: 0, dx: 0, dy: 0, away: 0, at: 0 });
  const [on, setOn] = useState(false);
  useFrame(box, (_, dt) => {
    const s = m.current;
    if (!dot.current) return;
    // While the cursor moves the arrow keeps its distance behind it; 90 ms after the last move the distance closes.
    const moving = performance.now() - s.at < 90;
    s.away += ((moving ? 1 : 0) - s.away) * (1 - Math.exp(-dt * (moving ? 0.014 : 0.007)));
    const gap = dot.current.offsetWidth * 1.15 * s.away;
    const k = reduced() ? 1 : 1 - Math.exp(-dt * 0.0095);
    s.x += (s.tx - s.dx * gap - s.x) * k;
    s.y += (s.ty - s.dy * gap - s.y) * k;
    dot.current.style.transform = `translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px) translate(-50%,-50%)`;
  });
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const s = m.current;
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const d = Math.hypot(x - s.tx, y - s.ty);
    if (!on) {
      Object.assign(s, { x, y, tx: x, ty: y, dx: 0, dy: 0, away: 0 });
      setOn(true);
      return;
    }
    if (d > 0.5) {
      // The direction turns softly, so the arrow swings around the cursor instead of jumping.
      s.dx += ((x - s.tx) / d - s.dx) * 0.22;
      s.dy += ((y - s.ty) / d - s.dy) * 0.22;
      s.at = performance.now();
    }
    s.tx = x;
    s.ty = y;
  };
  return (
    <a href={`#/work/${p.slug}`} className={`group block ${className}`}>
      <div ref={box} className="relative" onPointerMove={move} onPointerLeave={() => setOn(false)}>
        <Dome src={`${IMG}${p.slug}-cover.webp`} alt={`${p.name} website`} start={1.04} early className={`${ratio} w-full rounded-[20px] md:rounded-[24u]`} zoom="transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.13]">
          <span className="absolute right-[10px] top-[10px] flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[Y] text-[K] md:right-[12u] md:top-[12u] md:h-[72u] md:w-[72u] [@media(hover:hover)]:hidden">
            <Arrow className="h-[38%] w-[38%] -rotate-45" />
          </span>
        </Dome>
        <span ref={dot} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-10 hidden h-[max(56px,80u)] w-[max(56px,80u)] [@media(hover:hover)]:block">
          <span className="flex h-full w-full items-center justify-center rounded-full bg-[Y] text-[K] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ opacity: on ? 1 : 0, transform: on ? 'none' : 'scale(0.3)' }}>
            <Arrow className="h-[38%] w-[38%] -rotate-45" />
          </span>
        </span>
      </div>
      <span className="flex items-baseline justify-between gap-[16px] pt-[14px] md:pt-[18u]">
        <span className="ty-4 ">{p.name}</span>
        <span className="ty-5 shrink-0 opacity-60 ">© {p.year}</span>
      </span>
      <span className="block text-[14px] opacity-60 md:text-[16u]">{p.line}</span>
    </a>
  );
}
//# WorkItem
type WorkItem = { slug: string; name: string; line: string; cat: string; year: string };
//# PROJECTS
const PROJECTS: WorkItem[] = [
  { slug: 'rosora', name: 'Rosora', line: 'Neurodiversity assessment & coaching platform', cat: 'Healthcare', year: '26' },
  { slug: 'tableside', name: 'Tableside', line: 'Creative agency website', cat: 'Agencies', year: '26' },
  { slug: 'e-klaz', name: 'E-Klaz', line: 'Global education consultancy', cat: 'Education', year: '26' },
  { slug: 'actuways', name: 'Actuways', line: 'AI-powered matchmaking platform', cat: 'SaaS & tech', year: '25' },
  { slug: 'day-one-clinic', name: 'Day One Clinic', line: 'Private clinic website', cat: 'Healthcare', year: '25' },
  { slug: 'earth-security', name: 'Earth Security', line: 'Sustainability intelligence for global investors', cat: 'SaaS & tech', year: '25' },
  { slug: 'compound', name: 'Compound', line: 'Pension app website redesign', cat: 'SaaS & tech', year: '25' },
  { slug: 'rapid-retail', name: 'Rapid Retail', line: 'Retail website refinement', cat: 'Migration', year: '25' },
];
//# Versus
/** Comparison: the black column opens from the bottom, rows light up under the cursor. */
function Versus({ head, rows }: { head: [string, string, string]; rows: [string, string, string][] }) {
  const [ref, on] = useInView<HTMLDivElement>(0.2);
  const show = on || reduced();
  const cell = 'grid grid-cols-2 items-center gap-x-[14px] md:grid-cols-[1fr_440u_560u] md:gap-0';
  return (
    <div ref={ref} className="relative mt-[30px] md:mt-[80u]">
      <span aria-hidden="true" data-tone="dark" className="absolute inset-y-0 right-0 w-[calc(50%-1px)] rounded-[20px] bg-[#0A1612] md:w-[560u] md:rounded-[24u]" style={{ clipPath: show ? 'inset(0 0 0 0 round 10px)' : 'inset(100% 0 0 0 round 10px)', transition: show ? `clip-path 1200ms ${EASE}` : 'none' }} />
      <div className={`relative ${cell} py-[18px] ty-4 md:py-[30u] `}>
        <span className="hidden md:block" />
        <span className="opacity-60">{head[1]}</span>
        <span className="pl-[14px] text-[Y] md:pl-[36u]">{head[2]}</span>
      </div>
      {rows.map(([k, a, b], i) => (
        <div key={k} className="group relative border-t border-[#0A1612]/15">
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[calc(50%-13px)] origin-left scale-x-0 bg-white/60 transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-x-100 md:w-[calc(100%-560u)]" />
          <div className={`relative ${cell} py-[14px] text-[15px] leading-[1.35] md:h-[104u] md:py-0 md:text-[20u]`}>
            <span className="col-span-2 mb-[6px] w-[46%] font-medium md:col-span-1 md:mb-0 md:w-auto md:pl-[8u] md:text-[24u]">{k}</span>
            <span className="opacity-65">{a}</span>
            <span className="flex items-center gap-[8px] pl-[14px] font-medium text-white md:gap-[16u] md:pl-[36u]" style={{ opacity: show ? 1 : 0, transition: show ? `opacity 700ms ${500 + i * 90}ms` : 'none' }}>
              <Tick className="hidden h-[18u] w-[18u] text-[Y] md:block" />
              {b}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
//# Sign
/** Small drawn signs between the words of a moving row. */
function Sign({ i, className = '' }: { i: number; className?: string }) {
  const c = `h-[0.52em] w-[0.52em] shrink-0 ${className}`;
  if (i % 3 === 0)
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true" className={c}>
        <circle cx="50" cy="50" r="50" fill="#C6F35B" />
        <path d="m34 26 38 22-17 5-8 17z" fill="#000" />
      </svg>
    );
  if (i % 3 === 1)
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true" className={c}>
        <path d="M50 4v92M4 50h92M17.5 17.5l65 65M82.5 17.5l-65 65" stroke="currentColor" strokeWidth="13" />
      </svg>
    );
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={c}>
      <path d="M0 0h60v40H0zM68 0h32v100H68zM0 48h60v52H0z" fill="currentColor" />
    </svg>
  );
}
