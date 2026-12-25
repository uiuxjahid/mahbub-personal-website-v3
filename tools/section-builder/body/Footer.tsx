/** Footer: big line, link columns, and a full-width name whose letters stretch under the cursor. */
const COLS: { head: string; links: [string, string][] }[] = [
  { head: 'Navigate', links: [['Work', '#/work'], ['Services', '#/services'], ['For agencies', '#/agencies'], ['Pricing', '#/pricing'], ['About', '#/about'], ['Blog', '#/blog'], ['Contact', '#/contact']] },
  { head: 'Social', links: [['LinkedIn', 'https://www.linkedin.com/in/syed-mahbub-814689a6'], ['Webflow', 'https://webflow.com/@syed-mahbub'], ['Instagram', 'https://www.instagram.com/syeduix/'], ['Dribbble', 'https://dribbble.com/syedmahbub'], ['Devflow LTD', 'https://devflow.co.uk']] },
  { head: 'Say hello', links: [['hello@syeduix.co.uk', 'mailto:hello@syeduix.co.uk'], ['WhatsApp +44 7731 705315', 'https://wa.me/447731705315'], ['Book a 20-min call', 'https://calendar.app.google/1jUvzuLDhT3SssAt7']] },
  { head: 'Locations', links: [['London', '#/webflow-developer-london'], ['Birmingham', '#/webflow-developer-birmingham'], ['Manchester', '#/webflow-developer-manchester'], ['Leeds', '#/webflow-developer-leeds'], ['Bristol', '#/webflow-developer-bristol'], ['Glasgow', '#/webflow-developer-glasgow'], ['Cambridge', '#/webflow-developer-cambridge'], ['Cardiff', '#/webflow-developer-cardiff']] },
];

export default function Footer() {
  return (
    <Shell id="contact" tone="light" className="flex flex-col justify-between overflow-hidden bg-[Y] px-[20px] pb-[22px] pt-[36px] text-[#0A1612] max-md:min-h-[calc(100svh-56px)] md:h-[100svh] md:min-h-[500px] md:px-[48u] md:pb-[min(24u,2.6vh)] md:pt-[max(84px,11vh)]">
      <div className="flex flex-col items-start gap-[14px] md:flex-row md:items-end md:justify-between">
        <Rise text={'Let’s find the\nfirst page to fix.'} className="ty-2 " />
        <Fade className="md:pb-[18u]">
          <Btn label="Get a fixed quote" href="#/contact" tone="ink" />
        </Fade>
      </div>
      <div className="mt-[18px] grid grid-cols-2 gap-x-[16px] gap-y-[14px] md:mt-0 md:grid-cols-[440u_300u_440u_1fr] md:gap-0">
        {COLS.map((c, i) => (
          <Fade key={c.head} delay={i * 80} className={['order-1', 'order-3', 'order-4', 'order-2'][i] + ' md:order-none'}>
            <p className="text-[14px] opacity-50 md:text-[16u]">{c.head}</p>
            <ul className={`mt-[6px] space-y-[1px] md:mt-[min(20u,2vh)] md:space-y-[min(9u,1vh)] ${c.links.length > 6 ? 'md:w-[324u] md:columns-2 md:gap-[16u]' : ''}`}>
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener" className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-[position:0_100%] bg-no-repeat text-[14px] font-medium leading-[1.45] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[length:100%_2px] tracking-[-0.02em] md:text-[max(13px,1.28vw)]">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Fade>
        ))}
      </div>
      <StretchName text="SYED MAHBUB" />
      <div className="mt-[10px] flex flex-wrap justify-between gap-x-[24px] gap-y-[2px] text-[12px] font-medium md:mt-0 md:text-[max(12px,15u)]">
        <p>© 2026 Devflow LTD. Company No. 16455327</p>
        <p className="flex gap-[24px] md:gap-[32u]">
          <a href="#/privacy" className="underline-offset-4 hover:underline">Privacy</a>
          <a href="#top" className="underline-offset-4 hover:underline">Back to top</a>
        </p>
      </div>
    </Shell>
  );
}

/** The letter under the cursor gets wider, the others give up room, so the line always keeps its full width. */
function StretchName({ text }: { text: string }) {
  const box = useRef<HTMLDivElement>(null);
  const s = useRef({ x: -1, on: 0, w: [] as number[], f: [] as number[], wide: 0 });
  useEffect(() => {
    const fit = () => {
      const el = box.current;
      if (!el) return;
      const cells = Array.from(el.children) as HTMLElement[];
      cells.forEach((c) => (c.style.width = 'auto'));
      el.style.fontSize = '200px';
      const sum = cells.reduce((a, c) => a + (c.firstElementChild as HTMLElement).offsetWidth, 0);
      const size = (200 * el.clientWidth) / sum;
      el.style.fontSize = `${size}px`;
      s.current.w = cells.map((c) => ((c.firstElementChild as HTMLElement).offsetWidth));
      s.current.wide = s.current.w.reduce((a, b) => a + b, 0);
      s.current.f = cells.map(() => 1);
    };
    fit();
    document.fonts?.load('800 200px Archivo', text).then(fit, fit);
    const late = window.setTimeout(fit, 1500);
    window.addEventListener('resize', fit);
    return () => {
      window.clearTimeout(late);
      window.removeEventListener('resize', fit);
    };
  }, [text]);
  useFrame(box, (el, dt) => {
    const q = s.current;
    if (!q.w.length) return;
    const k = 1 - Math.exp(-dt * 0.009);
    q.on += ((q.x >= 0 ? 1 : 0) - q.on) * k;
    let at = 0;
    const g = q.w.map((w) => {
      const c = at + w / 2;
      at += w;
      return 1 + 0.95 * q.on * Math.exp(-Math.pow((q.x - c) / (q.wide * 0.075), 2));
    });
    const a = q.wide / g.reduce((t, v, i) => t + v * q.w[i], 0);
    Array.from(el.children).forEach((c, i) => {
      q.f[i] += (g[i] * a - q.f[i]) * k;
      (c as HTMLElement).style.width = `${(q.w[i] * q.f[i]).toFixed(2)}px`;
      (c.firstElementChild as HTMLElement).style.transform = `scale(${q.f[i].toFixed(4)},${(1 - 0.12 * Math.max(0, q.f[i] - 1)).toFixed(4)})`;
    });
  });
  const move = (e: PointerEvent) => {
    s.current.x = e.clientX - e.currentTarget.getBoundingClientRect().left;
  };
  return (
    <div ref={box} role="img" aria-label="Syed Mahbub" onPointerMove={move} onPointerLeave={() => (s.current.x = -1)} className="mt-[14px] flex cursor-default select-none font-['Archivo',sans-serif] font-[800] leading-[0.8] tracking-[-0.03em] [font-stretch:112%] md:mt-0" style={{ fontSize: '12vw' }}>
      {text.split('').map((c, i) => (
        <span key={i} aria-hidden="true" className="block shrink-0">
          <span className="inline-block origin-bottom-left whitespace-pre will-change-transform">{c}</span>
        </span>
      ))}
    </div>
  );
}
