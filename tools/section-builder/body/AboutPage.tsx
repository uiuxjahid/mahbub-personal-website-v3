/** About page: photo wall that slides sideways with the scroll, lit statement, numbers, how I work, story, ticker, credentials. */
const WALL: { x: number; y: number; w: number; h: number; img?: string; pos?: string; alt?: string }[] = [
  { x: 0, y: 420, w: 150, h: 270, img: 'chair', pos: '35% 70%' },
  { x: 170, y: 0, w: 700, h: 690, img: 'syed-bw', pos: '50% 40%', alt: 'Syed Mahbub working on his laptop' },
  { x: 890, y: 0, w: 340, h: 480, img: 'rosora-page', pos: '20% 0%' },
  { x: 890, y: 500, w: 340, h: 400 },
  { x: 1250, y: 0, w: 640, h: 420, img: 'desk', pos: '30% 50%' },
  { x: 1250, y: 440, w: 340, h: 340, img: 'phone', pos: '50% 55%' },
  { x: 1610, y: 440, w: 460, h: 460, img: 'syed', pos: '50% 12%', alt: 'Portrait of Syed Mahbub' },
  { x: 1910, y: 0, w: 380, h: 420, img: 'flower', pos: '60% 30%' },
  { x: 2090, y: 440, w: 520, h: 340, img: 'wireframes', pos: '40% 40%' },
  { x: 2310, y: 0, w: 300, h: 420, img: 'tableside-type', pos: '100% 100%' },
];
const FACTS: [number, string, string][] = [
  [200, '+', 'projects launched'],
  [8, '+', 'years in Webflow'],
  [100, '%', 'Upwork Job Success'],
];
const HOW: [string, string, string, string][] = [
  ['One point of contact', 'You talk to the person building your site, every time.', 'phone', '50% 45%'],
  ['Honest timelines', 'I give you dates I can keep, and I tell you early if anything changes.', 'wireframes', '30% 40%'],
  ['Built to last', 'Clean structure, documented CMS and a handover your team can follow.', 'blocks', '50% 50%'],
];
const STORY: [string, string, string][] = [
  ['Sylhet', 'Business first', 'I started out with a business degree from Metropolitan University in Sylhet, then fell in love with building for the web.'],
  ['University of Birmingham', 'Then the craft', 'A diploma in Front-End Web Development and UX turned that into a career.'],
  ['Agency years', 'Learning the pace', 'I worked as a web developer at a Birmingham marketing agency before going independent and founding Devflow, my small studio.'],
  ['Devflow', 'My own studio', 'Today I work directly with clients, and as a white-label partner for agencies.'],
];
const CREDITS: [string, string][] = [
  ['Certified Webflow Partner', 'Webflow'],
  ['Top Rated, 100% Job Success', 'Upwork'],
  ['Diploma, Front-End Development & UX', 'University of Birmingham'],
  ['BBA', 'Metropolitan University, Sylhet'],
  ['Founder', 'Devflow Ltd'],
];

export default function AboutPage() {
  const dark = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLDivElement>(null);
  const [pin, setPin] = useState(0);
  // The dark part stops with its last screen in view and shrinks a little while the light part slides over it.
  useEffect(() => {
    const el = dark.current;
    if (!el) return;
    const f = () => setPin(Math.min(0, window.innerHeight - el.offsetHeight));
    f();
    const ro = new ResizeObserver(f);
    ro.observe(el);
    window.addEventListener('resize', f);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', f);
    };
  }, []);
  useFrame(next, (el) => {
    const p = clamp(1 - el.getBoundingClientRect().top / window.innerHeight);
    if (dark.current && !reduced()) dark.current.style.transform = p > 0 && p < 1 ? `scale(${(1 - p * 0.05).toFixed(4)})` : 'none';
  });
  return (
    <Shell id="about-syed" tone="light" className="bg-[L] text-[#0A1612]">
      <div ref={dark} className="sticky origin-bottom overflow-hidden pt-[96px] md:pt-[150u]" style={{ top: pin }}>
        <Wall />
        <div className="mx-auto px-[20px] pb-[90px] pt-[110px] text-center md:w-[1120u] md:px-0 md:pb-[130u] md:pt-[260u]">
          <h1 className="sr-only">About Syed Mahbub</h1>
          <FocusText text="Hi, I’m Syed. I build {wave|Webflow websites} that {ring|work.}" className={LINE} />
          <FocusText text="I’m a {ring|Certified Webflow} Partner based in Birmingham. For over {mark|8 years} I’ve helped *founders, *clinics, *agencies *and *B2B *teams launch websites that {wave|look sharp,} {wave|load fast} and {mark|bring in enquiries.}" className={`${LINE} mt-[44px] md:mt-[80u]`} />
          <FocusText text="What I care about is simple: websites that are {ring|fast,} {wave|easy to edit} and actually {mark|bring in business.}" className={`${LINE} mt-[44px] md:mt-[80u]`} />
          <dl className="mt-[70px] grid grid-cols-3 gap-[10px] md:mt-[130u]">
            {FACTS.map(([n, s, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="mt-[6px] text-[12px] leading-[1.3] text-[#0A1612]/60 md:mt-[14u] md:text-[19u]">{label}</dt>
                <dd className="num text-[9.5vw] leading-[1] md:text-[104u]">
                  <Count to={n} suffix={s} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div ref={next} data-tone="light" className="relative z-10 bg-white text-[#0A1612]">
        <div className="px-[20px] pb-[90px] pt-[96px] md:px-[48u] md:pb-[170u] md:pt-[190u]">
          <Split />
          <div className="mt-[50px] grid gap-[40px] md:mt-[110u] md:grid-cols-3 md:gap-[16u]">
            {HOW.map(([t, text, img, pos], i) => (
              <div key={t} className="group">
                <Dome src={`${IMG}${img}.webp`} alt="" pos={pos} start={1 - i * 0.07} className="aspect-[506/480] w-full rounded-[20px] md:rounded-[24u]" zoom="transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]" />
                <h3 className="mt-[18px] text-center ty-3 md:mt-[26u] ">{t}</h3>
                <p className="mx-auto mt-[8px] max-w-[34ch] text-center text-[16px] leading-[1.5] opacity-65 md:mt-[12u] md:text-[19u]">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <Band speed={170} className="border-y border-[#0A1612]/15 py-[22px] md:py-[40u]">
          {['Webflow', 'Figma', 'CMS', 'SEO', 'AEO', 'Migration'].map((w, i) => (
            <span key={w} className="flex items-center ty-2 ">
              {w}
              <Sign i={i} className="mx-[24px] md:mx-[60u]" />
            </span>
          ))}
        </Band>

        <div data-tone="light" className="bg-[L] px-[20px] py-[90px] md:grid md:grid-cols-[640u_760u] md:justify-between md:px-[48u] md:py-[180u]">
          <div>
            <div className="md:sticky md:top-[130u]">
              <Rise text={'From Sylhet\nto ^Birmingham.'} className="ty-2 " />
            </div>
          </div>
          <Journey />
        </div>

        <div className="bg-[Y] px-[20px] py-[90px] md:px-[48u] md:py-[170u]">
          <Rise text={'Recognised by\nWebflow and clients.'} className="ty-2 " />
          <Credits />
        </div>
      </div>
    </Shell>
  );
}

/** Credentials: rows that turn like a box and show their name on a dark top side. */
function Credits() {
  const [hot, setHot, list] = useHot();
  return (
    <ul ref={list as RefObject<HTMLUListElement>} className="mt-[36px] [--d:60px] md:mt-[90u] md:[--d:86u]" onPointerLeave={() => setHot(-1)}>
      {CREDITS.map(([t, by], i) => (
        <li key={t} onPointerEnter={(e) => e.pointerType === 'mouse' && setHot(i)} className={`relative border-t border-[#0A1612]/15 transition-opacity duration-300 last:border-b ${hot === i ? 'z-10' : ''}`} style={{ opacity: hot < 0 || hot === i ? 1 : 0.4 }}>
          <Flip on={hot === i} name={t} fill="#0A1612" ink="#E2FEC3" front="#F6F4EF">
            <span className={`flex flex-col gap-[4px] py-[18px] transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:flex-row md:items-center md:justify-between md:py-[30u] ${hot === i ? 'px-[16px] md:px-[28u]' : ''}`}>
              <span className="ty-3">{t}</span>
              <span className="text-[15px] font-medium opacity-70 md:text-[20u]">{by}</span>
            </span>
          </Flip>
        </li>
      ))}
    </ul>
  );
}

/** Paragraph whose words light up with the scroll. {ring|…}, {wave|…} and {mark|…} draw a lime circle, line or marker behind the important words. *word stays grey. */
function FocusText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useFrame(ref, (el) => {
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = reduced() ? 1 : clamp((0.88 * vh - r.top) / (0.24 * vh + r.height));
    const words = el.querySelectorAll<HTMLElement>('[data-w]');
    const n = words.length;
    words.forEach((w, i) => {
      const top = w.dataset.dim ? 0.45 : 1;
      w.style.opacity = (0.16 + (top - 0.16) * clamp((p * (n + 5) - i) / 5)).toFixed(3);
    });
    // The drawing follows its own words: it starts when the first one is lit.
    el.querySelectorAll<HTMLElement>('[data-focus]').forEach((f) => {
      const k = inOut(clamp((p * (n + 5) - Number(f.dataset.focus) - 2) / 6));
      const path = f.querySelector('path');
      if (path) {
        path.style.strokeDashoffset = `${4 - 4 * k}`;
        path.style.opacity = k > 0.01 ? '1' : '0';
      } else (f.firstElementChild as HTMLElement).style.transform = `scaleX(${k.toFixed(4)})`;
    });
  });
  let n = 0;
  const word = (w: string) => (
    <span key={n} data-w={n++} data-dim={w.startsWith('*') ? 1 : undefined} style={{ opacity: 0.16 }}>
      {w.replace('*', '')}
    </span>
  );
  return (
    <p ref={ref} className={className}>
      {(text.match(/\{[^}]+\}|\S+/g) || []).map((part, i) => {
        const m = part.match(/^\{(\w+)\|(.+)\}$/);
        if (!m) return <Fragment key={i}>{word(part)} </Fragment>;
        const draw = DRAW[m[1] as keyof typeof DRAW];
        const first = n;
        return (
          <Fragment key={i}>
            <span data-focus={first} className="relative isolate inline-block whitespace-nowrap">
              {draw ? (
                <svg viewBox={draw.box} preserveAspectRatio="none" fill="none" aria-hidden="true" className={`pointer-events-none absolute -z-10 overflow-visible ${draw.cls}`}>
                  <path d={draw.d} pathLength={1} stroke="#C6F35B" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeDasharray="4 4" strokeDashoffset="4" className="[stroke-width:4px] md:[stroke-width:max(5px,7u)]" />
                </svg>
              ) : (
                <span aria-hidden="true" className="absolute -inset-x-[0.1em] bottom-[0.02em] top-[0.12em] -z-10 origin-left bg-[Y2]" style={{ transform: 'scaleX(0)' }} />
              )}
              {m[2].split(' ').map((w, k) => (
                <Fragment key={k}>
                  {k > 0 && ' '}
                  {word(w)}
                </Fragment>
              ))}
            </span>{' '}
          </Fragment>
        );
      })}
    </p>
  );
}

/** The way from Sylhet to Birmingham: a lime line runs down with the scroll, each stop lights up when the line arrives. */
function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const head = useRef<HTMLSpanElement>(null);
  const [at, setAt] = useState(-1);
  useFrame(ref, (el) => {
    const r = el.getBoundingClientRect();
    const y = window.innerHeight * 0.58;
    const p = reduced() ? 1 : clamp((y - r.top) / r.height);
    if (bar.current) bar.current.style.transform = `scaleY(${p.toFixed(4)})`;
    if (head.current) {
      head.current.style.transform = `translate(-50%,-50%) translateY(${(p * r.height).toFixed(1)}px)`;
      head.current.style.opacity = p > 0.002 && p < 0.998 ? '1' : '0';
    }
    let now = -1;
    el.querySelectorAll('li').forEach((li, i) => {
      if (li.getBoundingClientRect().top + 24 < y) now = i;
    });
    if (now !== at) setAt(now);
  });
  return (
    <ol ref={ref} className="relative mt-[40px] md:mt-0">
      <span aria-hidden="true" className="absolute bottom-0 left-[22px] top-0 w-[4px] -translate-x-1/2 rounded-full bg-[K]/10 md:left-[max(22px,32u)] md:w-[max(4px,6u)]" />
      <span ref={bar} aria-hidden="true" className="absolute bottom-0 left-[22px] top-0 ml-[-2px] w-[4px] origin-top rounded-full bg-[Y2] md:left-[max(22px,32u)] md:ml-[max(-3u,-3px)] md:w-[max(4px,6u)]" />
      <span ref={head} aria-hidden="true" className="absolute left-[22px] top-0 z-10 h-[16px] w-[16px] rounded-full border-[2px] border-[K] bg-[Y2] shadow-[0_0_0_7px_rgba(198,243,91,0.4)] md:left-[max(22px,32u)]" />
      {STORY.map(([place, t, text], i) => {
        const past = i <= at || reduced();
        const now = i === at || reduced();
        return (
          <li key={place} className="relative pb-[44px] pl-[66px] last:pb-0 md:min-h-[300u] md:pl-[116u] md:last:min-h-0">
            <span className={`absolute left-0 font-['Archivo',sans-serif] font-[800] top-0 grid h-[44px] w-[44px] place-items-center rounded-full border-[2px] text-[14px] transition-[background-color,border-color,color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:h-[max(44px,64u)] md:w-[max(44px,64u)] md:text-[max(14px,20u)] ${past ? 'border-[K] bg-[Y2] text-[K]' : 'border-[K]/20 bg-[L] text-[K]/40'} ${now ? 'scale-110' : ''}`}>0{i + 1}</span>
            <div className="transition-opacity duration-500" style={{ opacity: now ? 1 : past ? 0.55 : 0.28 }}>
              <span className={`inline-block rounded-full border px-[14px] py-[7px] text-[14px] font-medium leading-none transition-colors duration-500 md:text-[max(14px,17u)] ${now ? 'border-[K] bg-[Y2]' : 'border-[K]/20 bg-white'}`}>{place}</span>
              <h3 className="mt-[14px] ty-3 md:mt-[22u]">{t}</h3>
              <p className="mt-[8px] max-w-[44ch] text-[17px] leading-[1.55] text-[K]/75 md:mt-[14u] md:text-[21u]">{text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

const LINE = '[text-wrap:balance] mx-auto text-[28px] font-medium leading-[1.16] tracking-[-0.035em] md:text-[60u]';

/** The photo wall. It comes in from the right on load, then moves left as the page goes down. */
function Wall() {
  const ref = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setOn(true), enterDelay() * 0.6 + 60);
    return () => window.clearTimeout(id);
  }, []);
  useFrame(ref, (el) => {
    const r = el.getBoundingClientRect();
    if (!row.current) return;
    row.current.style.transform = `translate3d(${(-window.scrollY * 0.73).toFixed(1)}px,0,0)`;
    const p = clamp((window.innerHeight - r.top) / (window.innerHeight + r.height));
    row.current.querySelectorAll('img').forEach((im) => (im.style.transform = `translateY(${(p * 14 - 7).toFixed(2)}%) scale(1.16)`));
  });
  const k = (n: number) => `calc(${n} * var(--k))`;
  return (
    <div ref={ref} className="[--k:0.118vw] md:[--k:0.0625vw]" style={{ height: k(900) }}>
      <div style={{ transform: on || reduced() ? 'none' : 'translateX(42vw)', opacity: on || reduced() ? 1 : 0, transition: `transform 1900ms ${EASE}, opacity 900ms ease` }}>
        <div ref={row} className="relative will-change-transform">
          {WALL.map((t, i) => (
            <div key={i} data-tone={t.img ? toneOf(`${t.img}.webp`) : 'light'} className="absolute overflow-hidden" style={{ left: k(t.x), top: k(t.y), width: k(t.w), height: k(t.h) }}>
              {t.img ? (
                <img src={`${IMG}${t.img}.webp`} alt={t.alt ?? ''} draggable={false} className="h-full w-full object-cover" style={{ objectPosition: t.pos }} />
              ) : (
                <span aria-hidden="true" className="flex h-full w-full flex-col items-center justify-center bg-[Y] font-medium leading-[1.02] tracking-[-0.045em] text-[#0A1612]" style={{ fontSize: k(92) }}>
                  <span>Syed</span>
                  <span className="opacity-40" style={{ fontSize: k(68) }}>Mahbub</span>
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** "How — I work": the grey dash pushes the words apart when it comes into view. */
function Split() {
  const [ref, on] = useInView<HTMLDivElement>(0.5);
  const show = on || reduced();
  return (
    <div ref={ref} className="flex flex-wrap items-center justify-center ty-2 md:flex-nowrap ">
      <h2 className="sr-only">How I work</h2>
      <Rise as="span" text="How" className="block" />
      <span aria-hidden="true" className="mx-[14px] h-[6px] bg-[L]/25 md:mx-[34u] md:h-[14u]" style={{ width: show ? '1.05em' : '0em', transition: show ? `width 1300ms ${EASE} 200ms` : 'none' }} />
      <Rise as="span" text="I work" delay={180} className="block" />
    </div>
  );
}

