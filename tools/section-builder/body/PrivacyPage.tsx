/** Privacy notice: plain text, numbered parts. */
const PARTS: [string, string][] = [
  ['Who I am', 'This website is run by Syed Mahbub, Devflow LTD (Company No. 16455327), Birmingham, UK. You can reach me at hello@syeduix.co.uk.'],
  ['What I collect', 'Only what you choose to send me: your name, email, company and project details when you use the contact form, the checklist sign-up, email, WhatsApp or a call. The forms on this site open your own email app with the details filled in, so your message is sent from your email account, not stored by this site.'],
  ['How I use it', 'To reply to you, prepare a quote and, if you hire me, run the project. I don’t sell your details or use them for anything unrelated.'],
  ['Third parties', 'This site loads fonts from Google Fonts, which means your browser contacts Google when the page loads. Links to WhatsApp, Upwork and other sites are governed by their own policies.'],
  ['Your rights', 'You can ask to see, correct or delete the personal details I hold about you at any time by emailing hello@syeduix.co.uk. You can also complain to the Information Commissioner’s Office (ico.org.uk).'],
];

export default function PrivacyPage() {
  return (
    <Shell id="privacy" tone="light" className="bg-[L] px-[20px] pb-[90px] pt-[120px] text-[#0A1612] md:px-[48u] md:pb-[180u] md:pt-[170u]">
      <Rise as="h1" text={'How I handle\n^your ^details.'} gap={80} className="ty-1 " />
      <Fade delay={260}>
        <p className="mt-[16px] text-[16px] opacity-65 md:mt-[28u] md:text-[20u]">A short, plain-English notice. Last updated December 2026.</p>
      </Fade>
      <ol className="mt-[44px] border-b border-[#0A1612]/15 md:mt-[110u]">
        {PARTS.map(([t, text], i) => (
          <li key={t} className="border-t border-[#0A1612]/15">
            <Fade y={24} className="grid gap-[10px] py-[26px] md:grid-cols-[160u_440u_1fr] md:gap-0 md:py-[44u]">
              <span className="num text-[16px] opacity-40 md:text-[24u]">0{i + 1}</span>
              <h2 className="ty-3 ">{t}</h2>
              <p className="max-w-[62ch] text-[17px] leading-[1.6] opacity-80 md:text-[21u]">{text}</p>
            </Fade>
          </li>
        ))}
      </ol>
    </Shell>
  );
}
