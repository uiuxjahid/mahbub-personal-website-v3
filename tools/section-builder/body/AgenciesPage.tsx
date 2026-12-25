/** For agencies: headline, moving promise, four panels, three ways to work, proof and questions. */
const HOW: [string, string][] = [
  ['Fully white-label', 'NDA as standard. I never contact your client unless you want me to.'],
  ['In your tools', 'I join your Slack, Notion, ClickUp or Jira and follow your process.'],
  ['Fast turnaround', 'Fixed quote within 24 hours. Most builds live in 1–3 weeks.'],
  ['Clean handover', 'Client-First or Lumos structure, so your team can take over any time.'],
];
const PLANS: PlanCard[] = [
  { name: 'Per project', pre: 'Quoted per project', price: 'Fixed quote', note: 'One-off builds from your Figma files, quoted per project.', points: ['Fixed price & timeline', 'Staging link for reviews', '30 days of fixes'], cta: 'Get a quote' },
  { name: 'Monthly partner', pre: 'From', price: '£2,400/mo', note: 'A reserved block of Webflow hours every month for your agency.', points: ['Priority scheduling', 'Rolling hours', 'Monthly reporting', 'Direct Slack line'], cta: 'Become a partner', best: true },
  { name: 'Overflow', pre: 'When deadlines stack up', price: 'Day rate', note: 'Ad-hoc help when deadlines stack up.', points: ['Book by the day', 'Same-week starts when free', 'Bug fixes & updates'], cta: 'Check availability' },
];
const ASKED: [string, string][] = [
  ['Do you sign an NDA?', 'Yes, as standard. I work under your brand and never contact your client directly unless you ask me to.'],
  ['Which Webflow frameworks do you use?', 'Client-First or Lumos structure, so your team can take over the project at any time.'],
  ['Can you work in our project management tools?', 'Yes. I join your Slack, Notion, ClickUp or Jira and follow your process.'],
  ['What happens if a project needs changes after launch?', 'Per-project builds include 30 days of fixes. Beyond that, changes can go through a monthly partner block or be booked as an overflow day.'],
];

export default function AgenciesPage() {
  return (
    <Shell id="agencies" tone="light" className="bg-[L] text-[#0A1612]">
      <div className="px-[20px] pb-[70px] pt-[130px] md:flex md:min-h-screen md:flex-col md:justify-between md:px-[48u] md:pb-[56u] md:pt-[170u]">
        <div>
          <Chip>White-label Webflow development</Chip>
          <Rise as="h1" text={'Your agency’s ^Webflow\n^team, ^on ^demand.'} gap={90} className="mt-[20px] ty-1 md:mt-[28u]" />
        </div>
        <div className="mt-[30px] flex flex-col gap-[26px] md:mt-[40u] md:flex-row md:items-end md:justify-between">
          <Fade delay={320}>
            <p className="max-w-[52ch] text-[17px] leading-[1.55] text-[#0A1612]/70 md:text-[22u]">Design agencies and studios use me when they’re at capacity, need Webflow expertise, or want a reliable developer they don’t have to manage. Your brand, your client, my build.</p>
          </Fade>
          <Fade delay={400} className="flex flex-wrap gap-[10px] md:gap-[14u]">
            <Btn label="Book a partner call" href={BOOK} />
            <Btn label="See agency work" href="#agency-work" tone="line" />
          </Fade>
        </div>
      </div>
      <Band speed={190} className="bg-[Y] py-[14px] text-[#0A1612] md:py-[26u]">
        {['Your brand', 'Your client', 'My build'].map((t) => (
          <span key={t} className="flex items-center whitespace-nowrap ty-2 ">
            {t}
            <Arrow className="mx-[22px] h-[0.5em] w-[0.5em] md:mx-[60u]" />
          </span>
        ))}
      </Band>
      <div data-tone="light" className="bg-[L] px-[20px] py-[90px] text-[#0A1612] md:px-[48u] md:py-[170u]">
        <Rise text={'Feels like an\nin-house developer'} className="ty-2 " />
        <Fade className="mt-[34px] md:mt-[80u]">
          <Panels items={HOW} />
        </Fade>
      </div>
      <div data-tone="light" className="bg-white px-[20px] py-[90px] text-[#0A1612] md:px-[48u] md:py-[170u]">
        <Rise text={'Pick the model that\nfits your pipeline'} className="ty-2 " />
        <Fade className="mt-[34px] md:mt-[80u]">
          <Plans items={PLANS} />
        </Fade>
      </div>
      <div id="agency-work" className="px-[20px] py-[90px] md:px-[48u] md:py-[170u]">
        <div className="flex flex-col items-start gap-[22px] md:flex-row md:items-end md:justify-between">
          <Rise text={'Shipped for\nagency clients.'} className="ty-2 " />
          <Btn label="See all projects" href="#/work" />
        </div>
        <div className="mt-[34px] grid gap-[36px] md:mt-[80u] md:grid-cols-[903u_585u] md:gap-x-[16u]">
          {[PROJECTS[1], PROJECTS[0]].map((p) => (
            <WorkCard key={p.slug} p={p} />
          ))}
        </div>
      </div>
      <div data-tone="light" className="bg-[L] px-[20px] py-[90px] text-[#0A1612] md:grid md:grid-cols-[600u_1fr] md:px-[48u] md:py-[180u]">
        <div>
          <Chip>FAQ</Chip>
          <Rise text={'Before you\nget in touch.'} className="mt-[18px] ty-2 md:mt-[24u]" />
        </div>
        <div className="mt-[30px] md:mt-0">
          <Faq items={ASKED} />
        </div>
      </div>
    </Shell>
  );
}
