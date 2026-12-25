/** Moving row under the hero: services and pictures, right to left. Scrolling pushes it faster. */
const ROW: (string | [string])[] = ['Webflow development', ['desk'], 'Figma to Webflow', ['tableside-cover'], 'WordPress to Webflow', ['lens'], 'Webflow SEO & AEO', ['rosora-cover'], 'UI/UX design', ['chair']];

export default function HeroBand() {
  return (
    <Shell tone="light" className="border-y border-[K]/10 bg-[V] text-[K]">
      <Band speed={120} copies={2} className="flex h-[58px] items-center md:h-[calc(max(54px,5.6vw)-2px)]">
        {ROW.map((w, i) =>
          Array.isArray(w) ? (
            <img key={i} src={`${IMG}${w[0]}.webp`} alt="" data-tone={toneOf(`${w[0]}.webp`)} draggable={false} className="mr-[22px] h-[38px] w-[38px] rounded-[10px] object-cover md:mr-[40u] md:h-[60u] md:w-[60u] md:rounded-[12u]" />
          ) : (
            <span key={i} className={`mr-[22px] whitespace-nowrap font-['Archivo',sans-serif] text-[26px] font-[800] uppercase leading-none tracking-[-0.02em] [font-stretch:120%] md:mr-[40u] md:text-[44u] ${i % 4 ? 'text-transparent [-webkit-text-stroke:1.5px_#0A1612]' : ''}`}>
              {w}
            </span>
          ),
        )}
      </Band>
    </Shell>
  );
}
