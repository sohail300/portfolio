import Image from "next/image";
import { GradientCard, type GradientCardVariant } from "../ui/gradient-card";
import { Badge } from "../ui/badge";
import { Reveal } from "../layout/reveal";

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
  /** "contain" for device mockups on a transparent canvas; screenshots default to "cover". */
  imageFit?: "cover" | "contain";
  /** Image for the hover preview on /freelance, when it should differ from `image`. */
  previewImage?: string;
  /** Extra screens shown below the main card on the case study page. */
  gallery?: { src: string; caption: string }[];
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
    image: "/freelance/innew/cover.webp",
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
    image: "/freelance/apna-store/cover.webp",
    gallery: [
      { src: "/freelance/apna-store/analytics.webp", caption: "sales analytics with date-range filters" },
      { src: "/freelance/apna-store/stock-logs.webp", caption: "a searchable log of every stock movement" },
    ],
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
    image: "/freelance/elevate-developers/cover.webp",
    gallery: [
      { src: "/freelance/elevate-developers/floor-plan.webp", caption: "3bhk/4bhk toggle with specs and floor plan" },
      { src: "/freelance/elevate-developers/features.webp", caption: "project highlights and key numbers" },
    ],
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
    image: "/freelance/stayfinder/cover.webp",
  },
  {
    slug: "turant-news",
    name: "Turant News",
    tone: "red",
    tagline: "Local news, instantly in your language.",
    body: "a mobile-first, user-generated news platform where people discover, create, and share short videos, images, and articles — while following creators and staying connected to what matters in their city and language.",
    features: [
      "multilingual feed personalized by location and language",
      "short videos, image posts, and written articles created from one app",
      "social discovery — follow creators, comment on posts, and save content for later",
      "community rules, account privileges, and a blue badge after follower milestones",
    ],
    stack: [],
    image: "/freelance/turant.png",
    imageFit: "contain",
    previewImage: "/freelance/turant-news/play-store.webp",
    gallery: [
      { src: "/freelance/turant-news/play-store.webp", caption: "live on google play" },
      { src: "/freelance/turant-news/feed.webp", caption: "the news feed, with follows, saves, and comments" },
      { src: "/freelance/turant-news/create.webp", caption: "sharing a video, with a built-in text editor" },
    ],
  },
  {
    slug: "keanas-skin-clinic",
    name: "Keanas Skin Clinic",
    tone: "rose",
    tagline: "A fast landing page built to convert paid social traffic.",
    body: "a single fast-loading page with no framework — trust built through credentials, press mentions, and a launch-day event instead of long clinical write-ups.",
    features: [
      "7 flip-card treatment categories covering 40+ treatments",
      "a custom depth-stack photo gallery carousel, no outside library",
      "photos organized and pre-optimized by category to stay fast without build tooling",
      "facebook pixel tracking wired in to measure ad performance",
    ],
    stack: ["HTML/CSS", "TailwindCSS", "JavaScript"],
    image: "/freelance/keanas-skin-clinic/cover.webp",
    gallery: [
      { src: "/freelance/keanas-skin-clinic/gallery.webp", caption: "the custom depth-stack gallery" },
      { src: "/freelance/keanas-skin-clinic/press.webp", caption: "press coverage that builds trust" },
    ],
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
    image: "/freelance/booking-badhao/cover.webp",
    gallery: [
      { src: "/freelance/booking-badhao/kitchen.webp", caption: "kitchen order board with waiter assignment" },
      { src: "/freelance/booking-badhao/marketing.webp", caption: "the marketing hub for campaigns, loyalty, and offers" },
    ],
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
              {project.stack.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <span key={item} className={tagClassName}>
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.4rem] lg:self-center lg:min-w-100 lg:flex-[0_1_46%]">
            <Image
              src={project.image}
              alt={`${project.name} screenshot`}
              fill
              className={project.imageFit === "contain" ? "object-contain" : "object-cover"}
              sizes="(min-width: 1024px) 42vw, 100vw"
              priority
            />
          </div>
        </div>
      </div>
    </GradientCard>
  );
}

/** Supporting screens for a case study. Renders nothing for projects without a gallery. */
export function FreelanceProjectGallery({ project }: { project: (typeof FREELANCE_PROJECTS)[number] }) {
  if (!project.gallery?.length) return null;
  return (
    <div className={`mt-4 grid gap-x-4 gap-y-6 ${project.gallery.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {project.gallery.map((shot, index) => (
        <Reveal key={shot.src} delay={index * 0.06}>
          <figure>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] shadow-[0_0_1px_0_oklch(0_0_0_/_0.18),0_18px_34px_-24px_oklch(0_0_0_/_0.3)]">
              <Image
                src={shot.src}
                alt={`${project.name}: ${shot.caption}`}
                fill
                className="object-cover"
                sizes="(min-width: 1408px) 43rem, (min-width: 768px) 48vw, 94vw"
              />
            </div>
            <figcaption className="text-ink-2 mt-3 px-1 text-[0.9rem] leading-[1.5] text-pretty">{shot.caption}</figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
