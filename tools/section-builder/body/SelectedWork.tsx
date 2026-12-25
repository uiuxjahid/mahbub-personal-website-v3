/** Selected work: uneven project grid. Clicking a card plays the curved page transition into the project. */
const PICK = [0, 1, 2, 3, 4];

export default function SelectedWork() {
  const c = PICK.map((i) => PROJECTS[i]);
  return (
    <Shell id="work" tone="light" className="bg-[L] px-[20px] pb-[80px] pt-[88px] text-[K] md:px-[48u] md:pb-[150u] md:pt-[150u]">
      <div className="flex flex-col gap-[20px] md:flex-row md:items-end md:justify-between">
        <div>
          <Chip>Selected work</Chip>
          <Rise text={'Websites that went live\nand ^earn ^their ^keep.'} className="mt-[18px] ty-2 md:mt-[24u]" />
        </div>
        <Fade className="md:pb-[30u]">
          <p className="max-w-[30ch] text-[17px] leading-[1.5] text-[K]/70 md:text-[22u]">Websites for founders, clinics, agencies and B2B teams. Every one built in Webflow, fast and easy to edit.</p>
        </Fade>
      </div>
      <div className="mt-[44px] grid gap-[36px] md:mt-[90u] md:grid-cols-[585u_903u] md:gap-x-[16u] md:gap-y-[70u]">
        <WorkCard p={c[0]} />
        <WorkCard p={c[1]} />
      </div>
      <div className="mt-[36px] grid gap-[36px] md:mt-[70u] md:grid-cols-[903u_585u] md:gap-x-[16u]">
        <WorkCard p={c[2]} />
        <WorkCard p={c[3]} />
      </div>
      <div className="mt-[36px] grid gap-[40px] md:mt-[70u] md:grid-cols-[585u_903u] md:gap-x-[16u]">
        <Fade className="order-2 flex flex-col items-start justify-end gap-[20px] md:order-none md:gap-[30u] md:pb-[86u]">
          <p className="ty-2 ">Three more<br />in the archive</p>
          <Btn label="See all projects" href="#/work" />
        </Fade>
        <WorkCard p={c[4]} />
      </div>
    </Shell>
  );
}
