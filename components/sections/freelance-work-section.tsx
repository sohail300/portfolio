import Image from "next/image";
import { GradientCard, type GradientCardVariant } from "../ui/gradient-card";
import { Badge } from "../ui/badge";

const featureBodyClass = "text-pretty text-[0.85rem] leading-[1.45] font-[600] text-white/88 lowercase";
const tagClassName =
  "rounded-full border border-[oklch(1_0_0_/_0.22)] bg-[oklch(1_0_0_/_0.12)] px-2.5 py-1.5 text-[0.68rem] font-[560] text-[oklch(0.98_0.01_84)] backdrop-blur-sm";

export const FREELANCE_PROJECTS: {
  slug: string;
  name: string;
  tone: GradientCardVariant;
  tagline: string;
  body: string;
  features: string[];
  stack: string[];
  image: string;
}[] = [
  {
    slug: "innew",
    name: "Innew",
    tone: "gray",
    tagline: "A landing page built for speed, accessibility, and smooth motion.",
    body: "built with next.js and framer motion, with performance and accessibility tuned against lighthouse audits.",
    features: [
      "landing page built with next.js and framer motion",
      "smooth scroll-triggered animations throughout",
      "improved performance and accessibility based on lighthouse audits",
      "responsive layout tuned for every breakpoint",
    ],
    stack: ["Next.js", "Framer Motion"],
    image: "/freelance/innew.png",
  },
  {
    slug: "apna-store",
    name: "Apna Store",
    tone: "green",
    tagline: "Replacing spreadsheet-run store operations with one connected system.",
    body: "one system that replaces messy, manual store work — the owner always knows where stock went, and customers can check availability without calling.",
    features: [
      "live search, category filters, and price sorting",
      "every sale checks raw material across suppliers first, using up the oldest stock automatically",
      "pos-style billing that auto-updates stock and generates a pdf invoice",
      "self-service password reset for locked-out staff",
    ],
    stack: ["Next.js", "React", "TypeScript", "MongoDB", "TailwindCSS"],
    image: "/freelance/apna-store.png",
  },
  {
    slug: "elevate-developers",
    name: "Elevate Developers",
    tone: "typescript",
    tagline: "A credible public presence for a real-estate brand, with lead capture built in from the start.",
    body: "a marketing site for a flagship project, built as ten hand-made pages with no cms — every “get in touch” button feeds one shared contact form.",
    features: [
      "home page with a specs teaser and a 3bhk/4bhk toggle",
      "project page with amenities and an embedded map",
      "two floor-plan pages with a virtual-tour cta",
      "a single popup lead form fed by every cta on the site",
    ],
    stack: ["HTML/CSS", "JavaScript", "Bootstrap", "Lenis"],
    image: "/freelance/elevate-developers.png",
  },
  {
    slug: "stayfinder",
    name: "StayFinder",
    tone: "orange",
    tagline: "A full booking lifecycle that keeps availability honest automatically.",
    body: "guests browse, hold a date while they pay, and get instant confirmation — unpaid holds release automatically after 5 minutes.",
    features: [
      "villa listings with filtering, galleries, and a live price breakdown",
      "booking holds expire on their own — a background job wakes at the exact moment to release it",
      "never double-confirms a booking, even with two payment-confirmation paths at once",
      "role-based admin dashboard for properties, bookings, and payouts",
    ],
    stack: ["Next.js", "React", "PostgreSQL", "Prisma", "PhonePe", "Inngest"],
    image: "/freelance/stayfinder.png",
  },
  {
    slug: "keanas-skin-clinic",
    name: "Keanas Skin Clinic",
    tone: "pink",
    tagline: "A fast landing page built to convert paid social traffic.",
    body: "a single fast-loading page with no framework — trust built through credentials, press mentions, and a launch-day event instead of long clinical write-ups.",
    features: [
      "7 flip-card treatment categories covering 40+ treatments",
      "a custom depth-stack photo gallery carousel, no outside library",
      "photos organized and pre-optimized by category to stay fast without build tooling",
      "facebook pixel tracking wired in to measure ad performance",
    ],
    stack: ["HTML/CSS", "TailwindCSS", "JavaScript"],
    image: "/freelance/keanas-skin-clinic.png",
  },
  {
    slug: "booking-badhao",
    name: "Booking Badhao",
    tone: "amethyst",
    tagline: "One shared data model, two purpose-built apps for staff and customers.",
    body: "a management app for staff and a lighter ordering app for customers, sharing one database so a menu change shows up correctly everywhere.",
    features: [
      "menu, category, and add-on management with a kitchen order board",
      "table and room booking alongside vendor purchasing",
      "a 7-type marketing suite — loyalty, referral, birthday, and re-engagement",
      "add-ons defined once and reused across every location and menu item",
    ],
    stack: ["Turborepo", "React", "Next.js", "Express", "Prisma", "PostgreSQL"],
    image: "/freelance/booking-badhao.png",
  },
];

export function getFreelanceProject(slug: string) {
  return FREELANCE_PROJECTS.find((project) => project.slug === slug);
}

/** The full-detail project block — same GradientCard styling as the homepage Products section. */
export function FreelanceProjectDetail({ project }: { project: (typeof FREELANCE_PROJECTS)[number] }) {
  return (
    <GradientCard variant={project.tone}>
      <div className="relative z-10 flex h-full flex-col items-start p-5 text-white">
        <div className="relative flex h-full w-full flex-col gap-7 overflow-hidden lg:flex-row lg:items-stretch">
          <div className="flex min-w-0 flex-1 flex-col">
            <Badge variant="label" uppercase={false}>
              {project.name}
            </Badge>
            <div className="mt-6 flex max-w-144 flex-1 flex-col">
              <h1 className="font-display tracking-[-0.05em] text-balance text-[clamp(1.8rem,3.6vw,2.6rem)] leading-[1.05] max-w-132 font-black text-white">
                {project.tagline}
              </h1>
              <p className="text-pretty text-[0.94rem] leading-[1.42] font-[620] mt-4 max-w-120 text-[oklch(1_0_0/0.84)] lowercase">
                {project.body}
              </p>
              <ul className="mt-6 grid max-w-132 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-[0.55em] size-1 shrink-0 rounded-full bg-white/50" />
                    <span className={featureBodyClass}>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <span key={item} className={tagClassName}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="relative min-h-56 w-full overflow-hidden rounded-[1.4rem] lg:min-h-0 lg:min-w-100 lg:flex-[0_1_46%]">
            <Image
              src={project.image}
              alt={`${project.name} screenshot`}
              fill
              className="object-cover object-top"
              sizes="(min-width: 1024px) 42vw, 100vw"
              priority
            />
          </div>
        </div>
      </div>
    </GradientCard>
  );
}
