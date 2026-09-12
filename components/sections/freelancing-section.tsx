import Link from "next/link";
import { Reveal } from "../layout/reveal";
import { SectionIntro, Annotation } from "../ui/section-intro";
import { MineralCard } from "../ui/mineral-card";

const outlineButtonClassName =
  "group/button inline-flex shrink-0 items-center justify-center border bg-clip-padding whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 gap-1.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 border-line text-foreground h-12 rounded-full bg-[oklch(1_0_0_/_0.68)] px-5 text-[0.95rem] font-[620] shadow-[0_0_1px_0_oklch(0_0_0_/_0.18),0_10px_22px_-18px_oklch(0_0_0_/_0.24)] hover:bg-[oklch(1_0_0_/_0.9)]";

const FREELANCE_ITEMS: {
  color: string;
  name: string;
  description: string;
  delay: number;
}[] = [
  {
    // Kept in sync with each project's `tone` base color in freelance-work-section.tsx /
    // gradient-card.tsx, so the homepage teaser matches the /freelance list and detail pages.
    color: "oklch(0.46 0.013 260)",
    name: "Innew",
    description:
      "Built the landing page using next.js with smooth animations powered by framer motion, and improved performance and accessibility based on lighthouse audits.",
    delay: 0.08,
  },
  {
    color: "oklch(0.62 0.16 48)",
    name: "StayFinder",
    description:
      "Built a villa booking platform using next.js and postgresql, with automatic hold expiry and phonepe payments so availability always stays accurate.",
    delay: 0.12,
  },
  {
    color: "oklch(0.62 0.15 340)",
    name: "Keanas Skin Clinic",
    description:
      "Built a fast, framework-free landing page using html5, css3, and tailwindcss, with a custom photo carousel and facebook pixel tracking to convert paid social traffic.",
    delay: 0.16,
  },
  {
    color: "oklch(0.6 0.12 140)",
    name: "Apna Store",
    description:
      "Built a store management system using next.js, react, and mongodb, with real-time stock tracking, pos-style billing, and automatic pdf invoices.",
    delay: 0.2,
  },
];

export function FreelancingSection() {
  return (
    <section
      data-slot="page-section"
      className="relative py-[clamp(4.5rem,7vw,7rem)] scroll-mt-28 pt-[clamp(1.5rem,3vw,2.5rem)] pb-[clamp(4.5rem,7vw,7rem)]"
      id="freelancing"
    >
      <div data-slot="page-container" className="mx-auto w-full max-w-[88rem] px-[clamp(1.25rem,3vw,2rem)]">
        <SectionIntro
          heading="freelancing"
          marginClassName="mb-[clamp(1.5rem,3vw,2.75rem)]"
          right={
            <Link
              href="/freelance"
              data-slot="button"
              data-variant="outline"
              data-size="lg"
              className={outlineButtonClassName}
            >
              View all works
            </Link>
          }
          rightOnlyOnDesktop
          annotation={
            <Annotation positionClassName="top-[-3rem] left-1/2 -translate-x-[10%] -rotate-[4deg] lg:top-[-4.5rem] lg:right-[1.5rem] lg:left-auto lg:translate-x-0">
              fig. 03 — outside the day job
              <br />
              client work that shipped
            </Annotation>
          }
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {FREELANCE_ITEMS.map((item) => (
            <Reveal
              key={item.name}
              delay={item.delay}
              className="h-full min-h-[14rem] xl:min-h-[18.5rem]"
            >
              <MineralCard color={item.color} name={item.name} points={[item.description]} />
            </Reveal>
          ))}
        </div>
        <div className="mt-8 flex justify-center lg:hidden">
          <Link
            href="/freelance"
            data-slot="button"
            data-variant="outline"
            data-size="lg"
            className={outlineButtonClassName}
          >
            View all works
          </Link>
        </div>
      </div>
    </section>
  );
}
