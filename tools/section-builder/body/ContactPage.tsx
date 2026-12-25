/** Contact: one big centred word, the project form, then where to find me. */
const NEEDS: [string, string][] = [
  ['Figma to Webflow', 'M4 4h16v16H4zM4 9.5h16M9.5 9.5V20'],
  ['Design + build', 'M12 3 3 8l9 5 9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5'],
  ['Migration', 'M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4'],
  ['SEO & AEO', 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13M15.5 15.5 21 21'],
  ['Agency partner', 'M8.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M2.5 20c0-3.6 2.4-6 6-6s6 2.4 6 6M16 4.4a3.5 3.5 0 0 1 0 6.3M18 14.6c2.2.8 3.5 2.8 3.5 5.4'],
  ['Something else', 'M12 4v16M4 12h16M6.3 6.3l11.4 11.4M17.7 6.3 6.3 17.7'],
];
const TIMELINE = ['ASAP', '1–2 months', 'Flexible'];
const BUDGET = ['Under £3k', '£3–6k', '£6–12k', '£12k+'];
const EMAIL = 'hello@syeduix.co.uk';
const FIND: { title: string; lines: [string, string?][] }[] = [
  { title: 'Studio', lines: [['Devflow LTD'], ['Birmingham, UK']] },
  { title: 'Contact', lines: [[EMAIL, `mailto:${EMAIL}`], ['WhatsApp +44 7731 705315', 'https://wa.me/447731705315']] },
  { title: 'Talk first', lines: [['Book a 20-min call', BOOK], ['Mon–Fri, UK hours'], ['I reply personally, usually the same day']] },
  { title: 'Social', lines: [['LinkedIn', 'https://www.linkedin.com/in/syed-mahbub-814689a6/'], ['Webflow', 'https://webflow.com/@syed-mahbub'], ['Instagram', 'https://www.instagram.com/syeduix/'], ['Dribbble', 'https://dribbble.com/syedmahbub']] },
];
const START = { name: '', email: '', timeline: '', budget: '', need: '', site: '', info: '' };
type Form = typeof START;
/** Half-written enquiries survive a reload or a visit to another page (this browser tab only). */
const DRAFT = 'enquiry-draft';
const readDraft = (): Form => {
  try {
    return { ...START, ...JSON.parse(window.sessionStorage.getItem(DRAFT) || '{}') };
  } catch {
    return START;
  }
};

export default function ContactPage() {
  const [f, setF] = useState<Form>(readDraft);
  const [bad, setBad] = useState<Partial<Record<keyof Form, string>>>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    try {
      window.sessionStorage.setItem(DRAFT, JSON.stringify(f));
    } catch {
      /* storage is not available here */
    }
  }, [f]);
  const set = (k: keyof Form) => (v: string) => {
    setF((o) => ({ ...o, [k]: v }));
    setBad((o) => ({ ...o, [k]: undefined }));
    setSent(false);
  };
  const body = [`Name: ${f.name}`, `Email: ${f.email}`, `I need help with: ${f.need}`, f.timeline && `Timeline: ${f.timeline}`, f.budget && `Budget: ${f.budget}`, f.site && `Company or website: ${f.site}`, f.info && `\n${f.info}`].filter(Boolean).join('\n');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const miss: typeof bad = {};
    if (f.name.trim().length < 2) miss.name = 'Please add your name';
    if (!/^\S+@\S+\.\S{2,}$/.test(f.email.trim())) miss.email = 'Please check this email address';
    if (!f.need) miss.need = 'Pick the closest one';
    setBad(miss);
    const first = Object.keys(miss)[0];
    if (first) return document.getElementById(`f-${first}`)?.focus();
    const a = document.createElement('a');
    a.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Project enquiry: ${f.need}`)}&body=${encodeURIComponent(body)}`;
    a.click();
    setSent(true);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(body);
    } catch {
      const t = document.createElement('textarea');
      t.value = body;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Shell id="start" tone="light" className="bg-[L] text-[#0A1612]">
      <div className="flex h-[78svh] flex-col items-center justify-center px-[20px] pt-[60px] md:h-screen md:pt-[40u]">
        <Rise as="h1" gap={90} text={'Tell me about\n^your ^project.'} className="text-center ty-1" />
        <Fade delay={420} className="mt-[18px] md:mt-[26u]">
          <p className="max-w-[44ch] text-center text-[17px] leading-[1.5] text-[#0A1612]/70 md:text-[21u]">Fill in the form and I’ll reply within one working day with questions, next steps and a time to talk. Prefer to talk first? Book a call at the bottom of this page.</p>
        </Fade>
      </div>

      <form onSubmit={submit} noValidate className="mx-auto w-full px-[20px] pb-[100px] md:w-[944u] md:px-0 md:pb-[200u]">
        <div className="grid gap-x-[16px] gap-y-[24px] md:grid-cols-2 md:gap-x-[16u] md:gap-y-[34u]">
          <Field id="name" label="Full name" bad={bad.name} icon="M12 12a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4M4 21c0-4.2 3.2-7 8-7s8 2.8 8 7">
            <input id="f-name" name="name" autoComplete="name" value={f.name} onChange={(e) => set('name')(e.target.value)} placeholder="Name and surname" aria-invalid={!!bad.name} className={INPUT} />
          </Field>
          <Field id="email" label="Email address" bad={bad.email} icon="M3 5.5h18v13H3zM3 6l9 7 9-7">
            <input id="f-email" name="email" type="email" autoComplete="email" value={f.email} onChange={(e) => set('email')(e.target.value)} placeholder="you@company.com" aria-invalid={!!bad.email} className={INPUT} />
          </Field>
          <Field id="timeline" label="Timeline" icon="M4 5.5h16v15H4zM4 10h16M8.5 3v5M15.5 3v5">
            <Pick id="timeline" value={f.timeline} onPick={set('timeline')} options={TIMELINE} />
          </Field>
          <Field id="budget" label="Budget" icon="M3 6.5h18v13H3zM3 6.5 16 3.5v3M16 13h2">
            <Pick id="budget" value={f.budget} onPick={set('budget')} options={BUDGET} />
          </Field>
        </div>

        <fieldset className="mt-[28px] md:mt-[38u]">
          <legend className="flex w-full items-baseline justify-between text-[15px] font-medium md:text-[17u]">
            I need help with…
            {bad.need && <span className="text-[13px] font-medium text-[#B4381F] md:text-[15u]">{bad.need}</span>}
          </legend>
          <div className="mt-[10px] grid grid-cols-1 gap-[8px] min-[420px]:grid-cols-2 md:mt-[14u] md:grid-cols-3 md:gap-[10u]">
            {NEEDS.map(([label, d], i) => {
              const on = f.need === label;
              return (
                <label key={label} data-tone={on ? 'light' : undefined} className={`group relative flex h-[60px] cursor-pointer items-center gap-[12px] overflow-hidden rounded-[14px] border pr-[14px] text-[15px] transition-colors duration-300 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[K] md:h-[72u] md:gap-[16u] md:rounded-[16u] md:pr-[20u] md:text-[18u] ${on ? 'border-[K] text-[#0A1612]' : 'border-[#0A1612]/15 bg-white hover:border-[#0A1612]/50'}`}>
                  <input id={i === 0 ? 'f-need' : undefined} type="radio" name="need" value={label} checked={on} onChange={() => set('need')(label)} className="sr-only" />
                  <span aria-hidden="true" className="absolute inset-0 origin-left bg-[Y2] transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]" style={{ transform: on ? 'none' : 'scaleX(0)' }} />
                  <Icon d={d} on={on} />
                  <span className="relative flex-1 font-medium">{label}</span>
                  <span className="relative h-[14px] w-[14px] shrink-0 rounded-full border border-current md:h-[16u] md:w-[16u]">
                    <span className="absolute inset-[2.5px] rounded-full bg-current transition-transform duration-300" style={{ transform: on ? 'none' : 'scale(0)' }} />
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-[28px] grid gap-[24px] md:mt-[38u] md:gap-[34u]">
          <Field id="site" label="Company or website" icon="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c2.8 2.6 4 5.6 4 9s-1.2 6.4-4 9c-2.8-2.6-4-5.6-4-9s1.2-6.4 4-9">
            <input id="f-site" name="organization" autoComplete="organization" value={f.site} onChange={(e) => set('site')(e.target.value)} placeholder="yourcompany.co.uk" className={INPUT} />
          </Field>
          <Field id="info" label="More information" tall icon="M5 5h14M12 5v14">
            <textarea id="f-info" name="info" rows={6} value={f.info} onChange={(e) => set('info')(e.target.value)} placeholder="Pages, goals, a link to your Figma file or current site…" className={`${INPUT} min-h-[170px] resize-y py-[18px] leading-[1.5] md:min-h-[230u] md:py-[24u]`} />
          </Field>
        </div>

        <div className="mt-[30px] flex flex-col items-center gap-[16px] text-center md:mt-[44u] md:gap-[20u]">
          <Btn label="Send enquiry" />
          <div aria-live="polite" className="min-h-[52px] max-w-[56ch] text-[15px] [text-wrap:balance] leading-[1.6] text-[#0A1612]/60 md:text-[17u]">
            {sent ? (
              <p className="text-[#0A1612]">
                Your email app should now be open with everything filled in. Press send there and I’ll take it from here.{' '}
                <button type="button" onClick={copy} className="font-medium text-[#B4381F] underline underline-offset-4">
                  {copied ? 'Copied' : 'Nothing opened? Copy the message'}
                </button>{' '}
                and send it to {EMAIL}.
              </p>
            ) : (
              <p>Opens your email app with the details filled in. Your details are only used to reply to you.</p>
            )}
          </div>
        </div>
      </form>

      <div className="px-[20px] pb-[90px] md:px-[80u] md:pb-[190u]">
        <div className="flex items-end gap-[18px] md:gap-[28u]">
          <Rise text="Find me" className="ty-2 " />
          <Hook />
        </div>
        <div className="mt-[18px] md:mt-[34u]">
          <Rule className="bg-[#0A1612]/50" />
        </div>
        <div className="grid grid-cols-1 gap-[30px] pt-[28px] min-[420px]:grid-cols-2 md:grid-cols-4 md:gap-[24u] md:pt-[44u]">
          {FIND.map((c, i) => (
            <Fade key={c.title} delay={i * 90}>
              <p className="text-[13px] text-[#0A1612]/50 md:text-[16u]">{c.title}</p>
              <ul className="mt-[10px] space-y-[4px] text-[16px] font-medium leading-[1.5] md:mt-[16u] md:text-[20u]">
                {c.lines.map(([t, to]) => (
                  <li key={t}>{to ? <Link href={to}>{t}</Link> : t}</li>
                ))}
              </ul>
            </Fade>
          ))}
        </div>
      </div>
    </Shell>
  );
}

const INPUT = 'w-full bg-transparent pr-[16px] text-[16px] font-medium text-[#0A1612] outline-none placeholder:text-[#0A1612]/35 md:pr-[22u] md:text-[19u]';

function Icon({ d, on = false }: { d: string; on?: boolean }) {
  return (
    <span className={`relative flex w-[48px] shrink-0 items-center justify-center self-stretch border-r transition-colors duration-300 md:w-[64u] ${on ? 'border-[#0A1612]/15' : 'border-[#0A1612]/10 text-[#0A1612]/70'}`}>
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-[18px] w-[18px] md:h-[24u] md:w-[24u]">
        <path d={d} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Field({ id, label, icon, bad, tall, children }: { id: string; label: string; icon: string; bad?: string; tall?: boolean; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={`f-${id}`} className="flex items-baseline justify-between text-[15px] font-medium md:text-[17u]">
        {label}
        {bad && <span className="text-[13px] font-medium text-[#B4381F] md:text-[15u]">{bad}</span>}
      </label>
      <div className={`mt-[10px] flex gap-[14px] overflow-hidden rounded-[14px] border bg-white transition-colors duration-300 focus-within:border-[K] md:mt-[14u] md:gap-[20u] md:rounded-[16u] ${bad ? 'border-[#B4381F]' : 'border-[#0A1612]/15 hover:border-[#0A1612]/40'} ${tall ? 'items-start' : 'h-[58px] items-center md:h-[72u]'}`}>
        <div className={`flex self-stretch ${tall ? 'items-start [&>span]:pt-[2px]' : ''}`}>
          <Icon d={icon} />
        </div>
        {children}
      </div>
    </div>
  );
}

function Pick({ id, value, onPick, options }: { id: string; value: string; onPick: (v: string) => void; options: string[] }) {
  return (
    <div className="relative flex h-full flex-1 items-center">
      <select id={`f-${id}`} value={value} onChange={(e) => onPick(e.target.value)} className={`${INPUT} h-full cursor-pointer appearance-none [&>option]:bg-[L] [&>option]:text-[#0A1612] ${value ? '' : 'text-[#0A1612]/35'}`}>
        <option value="">Choose one</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <svg viewBox="0 0 12 8" fill="none" aria-hidden="true" className="pointer-events-none absolute right-[16px] h-[8px] w-[12px] md:right-[22u]">
        <path d="m1 1.5 5 5 5-5" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    </div>
  );
}

/** Line that runs right and turns down, drawn when it comes into view. */
function Hook() {
  const [ref, on] = useInView<HTMLSpanElement>(0.4);
  return (
    <span ref={ref} aria-hidden="true" className="mb-[8px] block h-[30px] w-[110px] md:mb-[14u] md:h-[42u] md:w-[190u]">
      <svg viewBox="0 0 190 42" fill="none" className="h-full w-full overflow-visible">
        <path d="M0 8h176v30M166 28l10 10 10-10" pathLength={1} stroke="currentColor" strokeWidth="2" strokeDasharray="1" strokeDashoffset={on || reduced() ? 0 : 1} style={{ transition: on ? `stroke-dashoffset 1500ms cubic-bezier(0.65,0,0.35,1) 300ms` : 'none' }} />
      </svg>
    </span>
  );
}
