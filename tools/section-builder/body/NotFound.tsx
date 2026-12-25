/** 404: the number rises digit by digit, two ways back. */
export default function NotFound() {
  return (
    <Shell id="not-found" tone="light" className="bg-[L] text-[K]">
      <div className="flex min-h-[100svh] flex-col items-center justify-center px-[20px] pb-[60px] pt-[110px] text-center">
        <p className="font-['Archivo',sans-serif] text-[34vw] font-[800] leading-[0.95] tracking-[-0.04em] [font-stretch:120%] md:text-[min(380u,42vh)]">
          <Rise as="span" gap={110} text="^404" />
        </p>
        <Rise as="h1" delay={260} text="This page didn’t make the build." className="mt-[20px] ty-2 md:mt-[30u]" />
        <Fade delay={460}>
          <p className="mt-[14px] text-[17px] opacity-70 md:text-[21u]">The link might be old, or the page has moved.</p>
        </Fade>
        <Fade delay={560} className="mt-[28px] flex flex-wrap justify-center gap-[12px] md:mt-[40u]">
          <Btn label="Back to home" href="#/" />
          <Btn label="See my work" href="#/work" tone="line" />
        </Fade>
      </div>
    </Shell>
  );
}
