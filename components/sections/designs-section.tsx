import Image from "next/image";
import { Reveal } from "../layout/reveal";
import { SectionIntro } from "../ui/section-intro";

const DESIGNS = [
  {
    name: "SIH",
    href: "https://www.figma.com/file/lIIDMGg3PQZiTm7L49be2D/SIH?type=design&node-id=0%3A1&mode=design&t=tuRsfLbZYqIucO8y-1",
    image: "https://res.cloudinary.com/dwuzfbivo/image/upload/f_auto/v1711872075/portfolio/designs/design2_ygb9x6.png",
    delay: 0,
  },
  {
    name: "Streeya",
    href: "https://www.figma.com/file/qt8sXimxe3PDxTGpFXEfx4/Streeya?type=design&node-id=339%3A380&mode=design&t=o2DNjtENGCVEiY1o-1",
    image: "https://res.cloudinary.com/dwuzfbivo/image/upload/f_auto/v1711872075/portfolio/designs/design1_orn5kw.png",
    delay: 0.06,
  }
];

export function DesignsSection() {
  return (
    <section
      data-slot="page-section"
      className="relative py-[clamp(4.5rem,7vw,7rem)] pt-[clamp(4rem,6vw,6rem)] pb-[clamp(4.5rem,7vw,7rem)]"
      id="designs"
    >
      <div data-slot="page-container" className="mx-auto w-full max-w-[88rem] px-[clamp(1.25rem,3vw,2rem)]">
        <SectionIntro
          heading="hello designers"
          marginClassName="mb-[clamp(1.5rem,3vw,2.75rem)]"
          right={
            <p className="text-ink-2 w-full text-[0.97rem] leading-[1.55] text-pretty">
              As an element of design, I&apos;ve crafted several minimal user interfaces.
            </p>
          }
        />
        <div className="mx-auto grid max-w-[52rem] gap-4 sm:grid-cols-2">
          {DESIGNS.map((design) => (
            <Reveal
              key={design.href}
              delay={design.delay}
              as="div"
              className="group border-line bg-paper-glass-soft block overflow-hidden rounded-[1.5rem] border shadow-[0_0_1px_0_oklch(0_0_0_/_0.15),0_16px_30px_-22px_oklch(0_0_0_/_0.18)] transition-transform duration-300 hover:-translate-y-1"
            >
              <a href={design.href} target="_blank" rel="noreferrer noopener" className="relative block aspect-[4/3] w-full">
                <Image src={design.image} alt={`${design.name} — Figma design preview`} fill className="object-cover" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
