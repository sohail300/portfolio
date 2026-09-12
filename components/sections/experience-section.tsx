import { Reveal } from "../layout/reveal";
import { SectionIntro, Annotation } from "../ui/section-intro";
import { MineralCard, type MineralTone } from "../ui/mineral-card";

const outlineButtonClassName =
  "group/button inline-flex shrink-0 items-center justify-center border bg-clip-padding whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 gap-1.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 border-line text-foreground h-12 rounded-full bg-[oklch(1_0_0_/_0.68)] px-5 text-[0.95rem] font-[620] shadow-[0_0_1px_0_oklch(0_0_0_/_0.18),0_10px_22px_-18px_oklch(0_0_0_/_0.24)] hover:bg-[oklch(1_0_0_/_0.9)]";

const EXPERIENCE_ITEMS: {
  tone: MineralTone;
  period: string;
  place: string;
  name: string;
  role: string;
  points: string[];
  delay: number;
}[] = [
  {
    tone: "sky",
    period: "feb 2026 - present",
    place: "remote",
    name: "Synexis AI",
    role: "full stack engineer",
    points: [
      "built and maintained an ai-driven full-stack app for space tech companies, with scalable frontend interfaces and backend apis for ai workflow management.",
      "integrated error logging, analytics, and remote storage to improve monitoring, reliability, and data persistence across enterprise-scale platforms.",
    ],
    delay: 0,
  },
  {
    tone: "lilac",
    period: "aug 2025 - jan 2026",
    place: "hyderabad",
    name: "StudyHQ",
    role: "junior software engineer",
    points: [
      "built and deployed a career guidance saas using spring boot, reactjs, and mongodb, enabling institutes to conduct mcq-based assessments and generate personalized course recommendations.",
      "designed a multi-role architecture (admin, institute, student) with jwt auth and secure link-based test access.",
    ],
    delay: 0.04,
  },
  {
    tone: "sage",
    period: "nov 2024 - jul 2025",
    place: "remote",
    name: "Sociolinq",
    role: "full stack web developer",
    points: [
      "designed and delivered 200+ scalable apis with fastapi and pydantic, normalizing 80+ db schemas for hr modules at <100ms avg response time.",
      "built a modular hrms frontend using react, mui, and tailwindcss, creating a responsive design and reducing ui issues by using reusable components.",
    ],
    delay: 0.08,
  },
  {
    tone: "peach",
    period: "feb 2024 - apr 2024",
    place: "remote",
    name: "Glocybs",
    role: "full stack web developer intern",
    points: [
      "built an internal document generator with reactjs and expressjs, cutting document creation time and improving accuracy.",
      "built a website with reactjs, expressjs, and google sheets api, driving 100+ user registrations.",
    ],
    delay: 0.12,
  },
];

export function ExperienceSection() {
  return (
    <section
      data-slot="page-section"
      className="relative py-[clamp(4.5rem,7vw,7rem)] pt-[clamp(4rem,6vw,6rem)]"
      id="experience"
    >
      <div data-slot="page-container" className="mx-auto w-full max-w-[88rem] px-[clamp(1.25rem,3vw,2rem)]">
        <SectionIntro
          heading="experience"
          marginClassName="mb-[clamp(1rem,3.5vw,2.5rem)]"
          right={
            <a
              href="https://www.linkedin.com/in/sohailcodes/"
              target="_blank"
              rel="noreferrer noopener"
              data-slot="button"
              data-variant="outline"
              data-size="lg"
              className={outlineButtonClassName}
            >
              View on LinkedIn
            </a>
          }
          rightOnlyOnDesktop
          annotation={
            <Annotation positionClassName="top-[-3.25rem] left-1/2 -translate-x-[14%] -rotate-[5deg] lg:top-[-4rem] lg:right-[0.75rem] lg:left-auto lg:translate-x-0">
              fig. 02 — companies where
              <br />
              I applied my skills
            </Annotation>
          }
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {EXPERIENCE_ITEMS.map((item) => (
            <Reveal key={item.name} delay={item.delay} className="h-full min-h-[14rem] xl:min-h-[18.5rem]">
              <MineralCard
                tone={item.tone}
                period={item.period}
                place={item.place}
                name={item.name}
                role={item.role}
                points={item.points}
              />
            </Reveal>
          ))}
        </div>
        <div className="mt-8 flex justify-center lg:hidden">
          <a
            href="https://www.linkedin.com/in/sohailcodes/"
            target="_blank"
            rel="noreferrer noopener"
            data-slot="button"
            data-variant="outline"
            data-size="lg"
            className={outlineButtonClassName}
          >
            View on LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
