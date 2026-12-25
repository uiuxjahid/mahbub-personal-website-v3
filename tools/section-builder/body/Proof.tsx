/** Client words: a pinned stack of cards; each scroll step lifts the front card away. In `text`, {ring|…}, {wave|…} and {mark|…} are the important words; they are drawn when the card comes to the front. */
const CARDS = [
  { org: 'Earth Security', big: 'Responsive, professional, high quality', text: 'Working with Syed and Devflow was {ring|awesome}. They were responsive, professional, and delivered a {mark|high-quality,} {wave|easy-to-maintain} website.', who: 'Simon Cottee', role: 'Director of Operations', bg: '#FFFFFF', ink: '#0A1612' },
  { org: 'Horizon Collective', big: 'Transformed my vision', text: 'They were professional, creative, and {wave|transformed my vision} into a {mark|stunning,} high-performing website.', who: 'Bonny John', role: 'Creative Consultant', bg: '#E2FEC3', ink: '#0A1612' },
  { org: 'Compound', big: 'Above and beyond', text: 'He redesigned our site to match our new direction, delivering {mark|high-quality work} quickly and going {ring|above and beyond}.', who: 'Dan Klin', role: 'CEO and co-founder', bg: '#0A1612', ink: '#FFFFFF' },
  { org: 'Esario', big: 'Clean, modern, usable', text: 'Their designs are {mark|clean, modern,} and {wave|perfectly balance} aesthetics with functionality.', who: 'Simone Cossu', role: 'CEO', bg: '#A8DAFF', ink: '#0A1612' },
  { org: 'Actuways', big: 'Captured my needs perfectly', text: 'Syed’s team created an amazing, modern, and {wave|conversion-oriented} design. They captured my needs {ring|perfectly}.', who: 'Fionn Kientzler', role: 'Founder', bg: '#D9C6FE', ink: '#0A1612' },
];
const TEAMS = ['Earth Security', 'Compound', 'Actuways', 'Esario', 'Horizon Collective', 'Rosora', 'E-Klaz', 'Day One', 'Tableside', 'Rapid Retail'];

export default function Proof() {
  const wrap = useRef<HTMLDivElement>(null);
  const deck = useRef<HTMLDivElement>(null);
  const ink = useRef<SVGSVGElement>(null);
  useFrame(wrap, (el) => {
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = clamp(-r.top / (r.height - vh));
    // Every card rests for a moment, straight and readable, before the next step lifts it away.
    const raw = clamp(p * 1.05) * (CARDS.length - 1);
    const whole = Math.floor(raw);
    const at = whole + 0.5 - Math.cos(Math.PI * clamp((raw - whole - 0.2) / 0.74)) / 2;
    const peek = window.innerWidth < 768 ? 34 : window.innerWidth * 0.0288;
    Array.from(deck.current?.children || []).forEach((c, i) => {
      const d = i - at;
      const s = (c as HTMLElement).style;
      if (d < 0) {
        const o = Math.min(1, -d);
        s.transform = `translateY(${(-o * o * 1.25 * vh).toFixed(1)}px) rotate(${(-o * 14).toFixed(2)}deg)`;
      } else s.transform = `translateY(${(-d * peek).toFixed(1)}px) scale(${(1 - d * 0.035).toFixed(4)})`;
      s.visibility = d <= -1 ? 'hidden' : 'visible';
      // The important words are drawn one after another; on the first card while the section arrives.
      const k = i ? clamp((0.6 - d) / 0.6) : clamp((vh * 0.4 - r.top) / (vh * 0.6));
      c.querySelectorAll<HTMLElement>('[data-focus]').forEach((f, n) => {
        const q = reduced() ? (d < 0.6 ? 1 : 0) : inOut(clamp(k * 1.5 - n * 0.25));
        const path = f.querySelector('path');
        if (path) {
          path.style.strokeDashoffset = `${4 - 4 * q}`;
          path.style.opacity = q > 0.01 ? '1' : '0';
        } else (f.firstElementChild as HTMLElement).style.transform = `scaleX(${q.toFixed(4)})`;
      });
    });
    const draw = inOut(clamp((vh * 0.45 - r.top) / (vh * 0.75)));
    ink.current?.querySelectorAll('path').forEach((x) => (x.style.strokeDashoffset = String(1 - draw)));
  });
  return (
    <Shell id="proof" tone="light" className="bg-[L] text-[#0A1612]">
      <div ref={wrap} className="h-[330vh]">
        <div className="sticky top-0 flex h-screen flex-col items-center overflow-hidden pt-[84px] md:pt-[min(104u,11vh)]">
          <div className="relative">
            <Rise text={'The proof\nbehind ^the ^work.'} className="relative text-center ty-2 md:text-[min(84u,9.3vh)] " />
            <svg ref={ink} viewBox="0 0 200 110" fill="none" aria-hidden="true" preserveAspectRatio="none" className="pointer-events-none absolute left-[17%] -top-[4%] h-[56%] w-[66%] overflow-visible">
              <path d="M182 38C160 8 60 2 22 32-10 60 18 100 88 103c74 3 112-28 104-58C184 18 120 6 66 14" pathLength={1} stroke="currentColor" strokeWidth="4" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeDasharray="1" strokeDashoffset="1" />
            </svg>
          </div>
          <div ref={deck} className="relative mt-[calc(4*34px+20px)] h-[min(430px,56svh)] w-[min(350px,88vw)] md:mt-[calc(4*46u+2.8vh)] md:h-[max(262px,min(420u,42vh))] md:w-[max(560px,820u)]">
            {CARDS.map((c, i) => (
              <Card key={c.org} c={c} z={CARDS.length - i} />
            ))}
          </div>
        </div>
      </div>
      <p className="px-[20px] pb-[16px] text-center text-[15px] opacity-60 md:pb-[24u] md:text-[18u]">Teams I’ve worked with</p>
      <Band speed={70} copies={2} className="border-y border-[#0A1612]/15 py-[18px] md:py-[30u]">
        {TEAMS.map((t, i) => (
          <span key={t} className="flex items-center whitespace-nowrap ty-3">
            {t}
            <Sign i={i} className="mx-[20px] md:mx-[44u]" />
          </span>
        ))}
      </Band>
    </Shell>
  );
}

const first = (n: string) => n.split(' ').map((w) => w[0]).join('');

/** Round badge with a quotation mark. */
function Quote({ dark, className = '' }: { dark: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full ${dark ? 'bg-[Y] text-[K]' : 'bg-[K] text-[Y]'} ${className}`}>
      <svg viewBox="0 0 32 24" className="w-[46%]" fill="currentColor">
        <path d="M0 24V13.5C0 6 4.2 1.4 12 0l1.4 3.6C9.3 4.8 7.2 7 7 10.4h6.4V24H0Zm18.2 0V13.5C18.2 6 22.4 1.4 30.2 0l1.4 3.6c-4.1 1.2-6.2 3.4-6.4 6.8h6.4V24H18.2Z" />
      </svg>
    </span>
  );
}

/** One client: quote first, then who said it. The top strip stays visible while the card waits in the stack. */
function Card({ c, z }: { c: (typeof CARDS)[number]; z: number }) {
  const dark = c.ink !== '#0A1612';
  return (
    <figure data-tone={dark ? 'dark' : 'light'} className="absolute inset-0 flex origin-top flex-col rounded-[20px] px-[20px] py-[16px] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.5)] will-change-transform md:rounded-[24u] md:px-[36u] md:py-[22u]" style={{ zIndex: z, background: c.bg, color: c.ink }}>
      <p className="shrink-0 text-[13px] font-medium leading-none md:text-[max(12px,16u)]">{c.org}</p>
      <div className="mt-[16px] flex flex-col gap-[14px] md:mt-[min(26u,2.6vh)] md:flex-row md:gap-[max(18px,28u)]">
        <Quote dark={dark} className="h-[44px] w-[44px] md:h-[max(48px,min(72u,8vh))] md:w-[max(48px,min(72u,8vh))]" />
        <blockquote className="text-[20px] font-medium italic leading-[1.28] tracking-[-0.02em] md:text-[max(20px,min(35u,3.9vh))] md:leading-[1.25]">
          <Words text={c.text} bg={c.bg} />
        </blockquote>
      </div>
      <figcaption className={`mt-auto flex items-center gap-[12px] border-t pt-[14px] md:gap-[max(12px,16u)] md:pt-[min(22u,2.4vh)] ${dark ? 'border-white/15' : 'border-[K]/15'}`}>
        <span aria-hidden="true" className={`grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full text-[14px] font-semibold md:h-[max(42px,min(56u,6vh))] md:w-[max(42px,min(56u,6vh))] md:text-[max(14px,18u)] ${dark ? 'bg-white/15 text-white' : 'bg-[K]/10'}`}>{first(c.who)}</span>
        <span className="leading-[1.3]">
          <span className="block text-[15px] font-semibold md:text-[max(15px,19u)]">{c.who}</span>
          <span className="block text-[13px] opacity-60 md:text-[max(13px,16u)]">{c.role}, {c.org}</span>
        </span>
        <span className={`ml-auto hidden rounded-full border px-[max(12px,16u)] py-[max(6px,8u)] text-[max(13px,15u)] font-medium md:block ${dark ? 'border-white/25' : 'border-[K]/25'}`}>{c.big}</span>
      </figcaption>
    </figure>
  );
}

/** The quote in quotation marks, with the important words circled, underlined or marked in a colour that stands out on the card. */
function Words({ text, bg }: { text: string; bg: string }) {
  const lime = bg === '#FFFFFF' || bg === '#0A1612';
  const line = lime ? '#C6F35B' : '#0A1612';
  const parts = text.match(/\{[^}]+\}|[^{}]+/g) || [];
  return (
    <>
      “
      {parts.map((part, i) => {
        const m = part.match(/^\{(\w+)\|(.+)\}$/);
        if (!m) return <Fragment key={i}>{part}</Fragment>;
        const draw = DRAW[m[1] as keyof typeof DRAW];
        return (
          <span key={i} data-focus="" className={`relative isolate inline-block whitespace-nowrap ${m[1] === 'ring' ? 'mx-[0.14em]' : ''}`} style={draw ? undefined : { color: '#0A1612' }}>
            {draw ? (
              <svg viewBox={draw.box} preserveAspectRatio="none" fill="none" aria-hidden="true" className={`pointer-events-none absolute -z-10 overflow-visible ${draw.cls}`}>
                <path d={draw.d} pathLength={1} stroke={line} vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeDasharray="4 4" strokeDashoffset="4" className="[stroke-width:2.5px] md:[stroke-width:max(2.5px,4u)]" />
              </svg>
            ) : (
              <span aria-hidden="true" className="absolute -inset-x-[0.12em] bottom-[0.02em] top-[0.08em] -z-10 origin-left" style={{ background: lime || bg === '#E2FEC3' ? '#C6F35B' : '#FFFFFF', transform: 'scaleX(0)' }} />
            )}
            {m[2]}
          </span>
        );
      })}
      ”
    </>
  );
}
