import { Reveal } from "../layout/reveal";
import { Badge } from "../ui/badge";
import { Annotation } from "../ui/section-intro";

export function HeroSection() {
  return (
    <section
      data-slot="page-section"
      className="relative py-[clamp(4.5rem,7vw,7rem)] pt-[clamp(7.75rem,12vw,10rem)] pb-[clamp(3rem,6vw,5rem)]"
      id="top"
    >
      <div
        data-slot="page-container"
        className="mx-auto w-full max-w-[88rem] px-[clamp(1.25rem,3vw,2rem)]"
      >
        <Reveal
          mode="load"
          delay={0.08}
          className="relative mt-10 flex flex-col items-center justify-center gap-[clamp(1rem,2.6vw,2.5rem)] lg:flex-row"
        >
          <div className="flex flex-col items-center justify-center lg:flex lg:justify-end">
            <h1 className="font-[620] text-balance max-w-[14ch] text-[clamp(2.85rem,6.2vw,4.2rem)] leading-[1] tracking-[-0.065em] lg:max-w-[20ch] font-hand text-foreground/95 m-0 lg:text-right">
              engineering ideas{" "}
              <br className="hidden sm:block" />
              into reality! 🧑🏻‍💻
            </h1>
          </div>
          <div className="mt-8 grid max-w-[30rem] justify-items-center gap-5 pb-1 text-center lg:mt-0 lg:w-[44%] lg:justify-items-start lg:self-end lg:text-left">
            <p className="text-ink-2 max-w-[34ch] text-[1.2rem] leading-[1.55] font-bold text-pretty lg:ml-2">
              Hi, I&apos;m Md Sohail Ansari, Full Stack Engineer @
              <span className="underline">Synexis AI</span>, working across
              react, typescript, python and ai-powered tools.
            </p>
              <Badge
                href="https://links.sohailcodes.xyz/resume"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Resume ⚡
              </Badge>
          </div>
          <Annotation positionClassName="top-[-9rem] right-[3%] -rotate-[5deg]">
            <span className="mb-1 block">fig. 01 — working default</span>
            less chrome
            <br />
            more clarity
            <br />
            {/* eslint-disable-next-line react/jsx-no-comment-textnodes -- literal copy styled like a code comment */}
            <span className="opacity-70">// ideas → reality</span>
          </Annotation>
        </Reveal>
      </div>
    </section>
  );
}
