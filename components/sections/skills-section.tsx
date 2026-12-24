import Image from "next/image";
import { Reveal } from "../layout/reveal";
import { SectionIntro } from "../ui/section-intro";
import { SurfaceCard } from "../ui/surface-card";

const SKILL_CATEGORIES: {
  category: string;
  skills: { name: string; icon: string; invert?: boolean }[];
  delay: number;
}[] = [
  {
    category: "Languages",
    skills: [
      { name: "Java", icon: "/skills/language/java.png" },
      { name: "JavaScript", icon: "/skills/language/javascript.png" },
      { name: "TypeScript", icon: "/skills/language/typescript.png" },
      { name: "Python", icon: "/skills/language/python.png" },
      { name: "Kotlin", icon: "/skills/language/kotlin.svg" },
      { name: "Rust", icon: "/skills/language/rust.svg" },
    ],
    delay: 0,
  },
  {
    category: "Frontend",
    skills: [
      { name: "ReactJS", icon: "/skills/frontend/reactjs.png" },
      { name: "Next.js", icon: "/skills/frontend/nextjs.webp" },
      { name: "TailwindCSS", icon: "/skills/frontend/tailwind.png" },
    ],
    delay: 0.04,
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", icon: "/skills/backend/nodejs.png" },
      { name: "FastAPI", icon: "/skills/backend/fastapi.webp" },
      { name: "Spring Boot", icon: "/skills/backend/springboot.png" },
    ],
    delay: 0.08,
  },
  {
    category: "App Development",
    skills: [
      { name: "React Native", icon: "/skills/app/reactjs.png" },
      { name: "Flutter", icon: "/skills/app/flutter.png" },
    ],
    delay: 0.12,
  },
  {
    category: "Databases",
    skills: [
      { name: "MongoDB", icon: "/skills/database/mongodb.png" },
      { name: "Firebase", icon: "/skills/database/firebase.png" },
      { name: "PostgreSQL", icon: "/skills/database/postgresql.webp" },
      { name: "Prisma", icon: "/skills/database/prisma.png", invert: true },
    ],
    delay: 0.16,
  },
  {
    category: "DevOps",
    skills: [
      { name: "Docker", icon: "/skills/devops/docker.webp" },
      { name: "AWS", icon: "/skills/devops/aws.png" },
      { name: "Cloudflare", icon: "/skills/devops/cloudflare.png" },
    ],
    delay: 0.2,
  },
  {
    category: "Tools",
    skills: [
      { name: "Figma", icon: "/skills/tools/figma.png" },
      { name: "Git", icon: "/skills/tools/git.png" },
      { name: "GitHub", icon: "/skills/tools/github.png" },
    ],
    delay: 0.24,
  },
];

export function SkillsSection() {
  return (
    <section
      data-slot="page-section"
      className="relative py-[clamp(4.5rem,7vw,7rem)] pt-[clamp(4rem,6vw,6rem)] pb-[clamp(4.5rem,7vw,7rem)]"
      id="skills"
    >
      <div data-slot="page-container" className="mx-auto w-full max-w-[88rem] px-[clamp(1.25rem,3vw,2rem)]">
        <SectionIntro
          heading="skills that matter"
          marginClassName="mb-[clamp(1.5rem,3vw,2.75rem)]"
          right={
            <p className="text-ink-2 w-full text-[0.97rem] leading-[1.55] text-pretty">
              Skills in which I have invested significant time.
            </p>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {SKILL_CATEGORIES.map(({ category, skills, delay }) => (
            <Reveal key={category} delay={delay} className="h-full">
              <SurfaceCard>
                <p className="text-ink-3 text-[0.7rem] tracking-[0.15em] uppercase">{category}</p>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="border-line inline-flex items-center gap-1.5 rounded-full border bg-paper-glass-soft px-3 py-1.5 text-[0.8rem] font-[560] text-foreground"
                    >
                      <Image
                        src={skill.icon}
                        alt=""
                        aria-hidden="true"
                        width={16}
                        height={16}
                        className={`size-4 shrink-0 object-contain ${skill.invert ? "invert" : ""}`}
                      />
                      {skill.name}
                    </span>
                  ))}
                </div>
              </SurfaceCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
