import Image from "next/image";
import { Reveal } from "../layout/reveal";
import { SectionIntro } from "../ui/section-intro";
import { Badge } from "../ui/badge";
import { BadgeLink } from "../ui/badge-link";
import { GradientCard } from "../ui/gradient-card";

const featureLabelClass =
  "text-pretty text-[0.7rem] leading-none font-[620] text-[oklch(1_0_0/0.58)] uppercase";
const featureBodyClass =
  "mt-2 text-[0.95rem] leading-[1.35] font-[650] text-pretty text-white lowercase";

// Dark counterparts for light cards (Pixels), where white text wouldn't be readable.
const featureLabelDarkClass =
  "text-pretty text-[0.7rem] leading-none font-[620] text-foreground/70 uppercase";
const featureBodyDarkClass =
  "mt-2 text-[0.95rem] leading-[1.35] font-[650] text-pretty text-foreground lowercase";

const GITHUB_ICON = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className="size-3.5"
  >
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .32.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const YOUTUBE_ICON = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className="size-3.5"
  >
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.376.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.376-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
  </svg>
);

export function ProductSection() {
  return (
    <>
      {/* Career progression: on mobile/tablet this renders here, ahead of (outside)
          the Products section. At 1200px+ it's hidden here and instead rendered
          inside the Products grid, beside VisualiseAI — see below. */}
      <div className="min-[1200px]:hidden">
        <div
          data-slot="page-container"
          className="mx-auto w-full max-w-[88rem] px-[clamp(1.25rem,3vw,2rem)] pt-[clamp(1.5rem,3vw,2.5rem)]"
        >
          <Reveal delay={0} className="min-h-56 sm:min-h-64">
            <CareerTimelineCard />
          </Reveal>
        </div>
      </div>

      <section
        data-slot="page-section"
        className="relative py-[clamp(4.5rem,7vw,7rem)] pt-[clamp(4rem,6vw,6rem)] pb-[clamp(4.5rem,7vw,7rem)]"
        id="work"
      >
      <div
        data-slot="page-container"
        className="mx-auto w-full max-w-[88rem] px-[clamp(1.25rem,3vw,2rem)]"
      >
        <SectionIntro
          heading="projects"
          marginClassName="mb-7"
          rightMaxWidthClassName="lg:max-w-[28rem]"
          right={
            <p className="text-ink-2 w-full text-[0.97rem] leading-[1.55] text-pretty">
              Side projects that refused to stay on localhost.
            </p>
          }
        />

        <div className="grid gap-4">
          <div className="grid gap-4 min-[1200px]:grid-cols-[minmax(0,4fr)_minmax(0,1fr)] min-[1200px]:items-stretch">
            {/* VisualiseAI */}
            <Reveal
              delay={0}
              className="min-h-80 min-[1200px]:h-full min-[1200px]:min-h-100 sm:min-h-104 xl:min-h-100"
            >
              <GradientCard variant="pink">
                <div className="relative z-10 flex h-full flex-col items-start p-5 text-white">
                  <div className="flex h-full w-full flex-col gap-6 lg:flex-row lg:items-stretch">
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="label"
                          uppercase={false}
                          href="https://visualiseai.sohailcodes.xyz/"
                          target="_blank"
                          rel="noreferrer noopener"
                          aria-label="Open VisualiseAI in a new tab"
                        >
                          VisualiseAI
                        </Badge>
                        <BadgeLink
                          href="https://visualiseai.sohailcodes.xyz/"
                          label="VIEW"
                          ariaLabel="Open VisualiseAI in a new tab"
                        />
                        <BadgeLink
                          href="https://github.com/sohail300/visualise"
                          label="CODE"
                          ariaLabel="Open VisualiseAI source on GitHub"
                          icon={GITHUB_ICON}
                        />
                      </div>
                      <div className="mt-6 flex max-w-144 flex-1 flex-col">
                        <h3 className="font-display tracking-[-0.05em] text-balance text-[clamp(1.8rem,3.6vw,2.6rem)] leading-[0.98] max-w-136 font-black text-white">
                          AI-powered image editing, reimagined.
                        </h3>
                        <p className="text-pretty text-[0.94rem] leading-[1.42] font-[620] mt-4 max-w-120 text-[oklch(1_0_0/0.84)] lowercase">
                          Content-aware cropping, generative fill, background
                          removal and AI-generated video previews — integrated
                          with Cloudinary AI for real production workflows.
                        </p>
                        <div className="mt-7 grid max-w-132 gap-x-6 gap-y-4 sm:grid-cols-2">
                          <div className="pt-3">
                            <p className={featureLabelClass}>Smart crop</p>
                            <p className={featureBodyClass}>
                              content-aware cropping that keeps the subject in
                              frame.
                            </p>
                          </div>
                          <div className="pt-3">
                            <p className={featureLabelClass}>Generative fill</p>
                            <p className={featureBodyClass}>
                              fills or extends images seamlessly with ai.
                            </p>
                          </div>
                          <div className="pt-3">
                            <p className={featureLabelClass}>
                              Background removal
                            </p>
                            <p className={featureBodyClass}>
                              one-click removal powered by cloudinary ai.
                            </p>
                          </div>
                          <div className="pt-3">
                            <p className={featureLabelClass}>Video preview</p>
                            <p className={featureBodyClass}>
                              generates short ai video previews from a still
                              image.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <FakeVisualiseEditor />
                  </div>
                </div>
              </GradientCard>
            </Reveal>

            {/* Career timeline — desktop only here (1200px+); see the standalone
                mobile/tablet placement above the Products section. */}
            <Reveal
              delay={0.04}
              className="hidden min-h-56 min-[1200px]:block min-[1200px]:h-full min-[1200px]:min-h-112 sm:min-h-64 xl:min-h-120"
            >
              <CareerTimelineCard />
            </Reveal>
          </div>

          {/* Pixels */}
          <Reveal
            delay={0.06}
            className="min-h-105 sm:min-h-112 lg:min-h-96 xl:min-h-100"
          >
            <GradientCard variant="gold">
              <div className="relative z-10 flex h-full flex-col items-start p-5 text-foreground">
                <div className="relative flex h-full w-full flex-col gap-7 lg:flex-row lg:items-stretch">
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="label"
                        uppercase={false}
                        href="https://pixels.sohailcodes.xyz/"
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label="Open the Pixels website in a new tab"
                      >
                        Pixels
                      </Badge>
                      <BadgeLink
                        href="https://pixels.sohailcodes.xyz/"
                        label="VIEW"
                        ariaLabel="Open the Pixels website in a new tab"
                      />
                      <BadgeLink
                        href="https://github.com/sohail300/pixels"
                        label="CODE"
                        ariaLabel="Open Pixels source on GitHub"
                        icon={GITHUB_ICON}
                      />
                    </div>
                    <div className="mt-6 flex max-w-144 flex-1 flex-col">
                      <h3 className="font-display tracking-[-0.05em] text-balance text-[clamp(1.8rem,3.6vw,2.6rem)] max-w-132 leading-[1] font-black text-foreground">
                        wallpapers that learn your taste.
                      </h3>
                      <p className="text-pretty text-[0.94rem] leading-[1.42] font-[620] mt-4 max-w-120 text-foreground/80 lowercase">
                        An Android app to browse, search, like, and save
                        wallpapers. I built all of it: the mobile app, the API
                        behind it, and the website that ships it.
                      </p>
                      <div className="mt-7 grid max-w-132 gap-x-6 gap-y-4 sm:grid-cols-2">
                        <div className="pt-3">
                          <p className={featureLabelDarkClass}>Taste-based feed</p>
                          <p className={featureBodyDarkClass}>
                            ranks wallpapers by the categories you&apos;ve liked, with popular picks until then.
                          </p>
                        </div>
                        <div className="pt-3">
                          <p className={featureLabelDarkClass}>Light on data</p>
                          <p className={featureBodyDarkClass}>
                            grids load small webp thumbnails instead of 1mb+ originals.
                          </p>
                        </div>
                        <div className="pt-3">
                          <p className={featureLabelDarkClass}>In-app updates</p>
                          <p className={featureBodyDarkClass}>
                            checks github releases on launch and offers the newest apk.
                          </p>
                        </div>
                        <div className="pt-3">
                          <p className={featureLabelDarkClass}>Stack</p>
                          <p className={featureBodyDarkClass}>
                            react native, expo, fastapi, supabase, next.js.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative min-h-80 w-full min-w-0 lg:min-h-0 lg:flex-[0_1_45%]">
                    <Image
                      src="/products/pixels-phone.webp"
                      alt="Pixels app splash screen on a phone"
                      fill
                      className="object-contain drop-shadow-[0_22px_26px_oklch(0.45_0.1_80_/_0.4)]"
                      sizes="(min-width: 1024px) 180px, 150px"
                    />
                  </div>
                </div>
              </div>
            </GradientCard>
          </Reveal>

          <div className="grid gap-4 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-stretch">
            {/* Hotstar Ad Muter */}
            <Reveal
              delay={0.12}
              className="min-h-105 sm:min-h-113 lg:h-full lg:min-h-121 xl:min-h-125"
            >
              <GradientCard variant="typescript">
                <div className="relative z-10 flex h-full flex-col items-start p-5 text-white">
                  <div className="relative flex h-full w-full flex-col">
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="label"
                        uppercase={false}
                        href="https://youtu.be/bKTTboHQMRI"
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label="Watch Hotstar Ad Muter demo on YouTube"
                      >
                        Hotstar Ad Muter
                      </Badge>
                      <BadgeLink
                        href="https://github.com/sohail300/Hotstar-Ad-Muter"
                        label="CODE"
                        ariaLabel="Open Hotstar Ad Muter source on GitHub"
                        icon={GITHUB_ICON}
                      />
                      <BadgeLink
                        href="https://youtu.be/bKTTboHQMRI"
                        label="DEMO"
                        ariaLabel="Watch Hotstar Ad Muter demo on YouTube"
                        icon={YOUTUBE_ICON}
                      />
                    </div>
                    <div className="mt-6 flex max-w-144 flex-1 flex-col">
                      <h3 className="font-display tracking-[-0.05em] text-balance text-[clamp(1.8rem,3.6vw,2.6rem)] leading-[0.98] max-w-[16ch] font-black text-white">
                        mutes hotstar ads, automatically.
                      </h3>
                      <p className="text-pretty text-[0.94rem] leading-[1.42] font-[620] mt-4 max-w-112 text-[oklch(1_0_0/0.84)] lowercase">
                        A browser extension that detects when an ad starts on
                        the Hotstar tab, mutes it instantly, and unmutes the
                        moment the match resumes.
                      </p>
                      <div className="mt-7 grid max-w-132 gap-x-6 gap-y-5 sm:grid-cols-2">
                        <div className="pt-3">
                          <p className={featureLabelClass}>Detection</p>
                          <p className={featureBodyClass}>
                            watches the tab for ad markers in real time.
                          </p>
                        </div>
                        <div className="pt-3">
                          <p className={featureLabelClass}>Stack</p>
                          <p className={featureBodyClass}>
                            manifest v3, vanilla js, and chrome extension apis.
                          </p>
                        </div>
                        <div className="relative aspect-[21/9] overflow-hidden rounded-[1rem] border border-[oklch(1_0_0_/_0.22)] sm:col-span-2">
                          <Image
                            src="https://res.cloudinary.com/dwuzfbivo/image/upload/f_auto/v1727548983/portfolio/Misc%20Projects/Hotstar_r3b6oo.png"
                            alt="Hotstar Ad Muter extension screenshot"
                            fill
                            className="object-cover"
                            sizes="(min-width: 1024px) 32vw, 90vw"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </GradientCard>
            </Reveal>

            {/* E-Kaksha */}
            <Reveal
              delay={0.1}
              className="min-h-105 sm:min-h-113 lg:h-full lg:min-h-121 xl:min-h-125"
            >
              <GradientCard variant="amethyst">
                <div className="relative z-10 flex h-full flex-col items-start p-5 text-white">
                  <div className="relative flex h-full w-full flex-col">
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="label"
                        uppercase={false}
                        href="https://e-kaksha.sohailcodes.xyz/"
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label="Open E-Kaksha in a new tab"
                      >
                        E-Kaksha
                      </Badge>
                      <BadgeLink
                        href="https://e-kaksha.sohailcodes.xyz/"
                        label="VIEW"
                        ariaLabel="Open E-Kaksha in a new tab"
                      />
                      <BadgeLink
                        href="https://github.com/sohail300/E-Kaksha"
                        label="CODE"
                        ariaLabel="Open E-Kaksha source on GitHub"
                        icon={GITHUB_ICON}
                      />
                    </div>
                    <div className="mt-6 flex max-w-144 flex-1 flex-col">
                      <h3 className="font-display tracking-[-0.05em] text-balance text-[clamp(1.8rem,3.6vw,2.6rem)] leading-[0.98] max-w-132 font-black text-white">
                        an online course platform with a built-in lms.
                      </h3>
                      <p className="text-pretty text-[0.94rem] leading-[1.42] font-[620] mt-4 max-w-112 text-[oklch(1_0_0/0.84)] lowercase">
                        Separate admin and student interfaces, secure Stripe
                        payments, and Firebase-backed media storage.
                      </p>
                      <div className="mt-7 grid max-w-132 gap-x-6 gap-y-4 sm:grid-cols-2">
                        <div className="pt-3">
                          <p className={featureLabelClass}>Payments</p>
                          <p className={featureBodyClass}>
                            secure checkout for course purchases via stripe.
                          </p>
                        </div>
                        <div className="pt-3">
                          <p className={featureLabelClass}>Storage</p>
                          <p className={featureBodyClass}>
                            firebase object store for course media.
                          </p>
                        </div>
                        <div className="pt-3">
                          <p className={featureLabelClass}>Access</p>
                          <p className={featureBodyClass}>
                            wishlist, reviews, and role-based dashboards.
                          </p>
                        </div>
                        <div className="pt-3">
                          <p className={featureLabelClass}>Stack</p>
                          <p className={featureBodyClass}>
                            react, tailwind, typescript, express, mongodb.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </GradientCard>
            </Reveal>
          </div>
        </div>
      </div>
      </section>
    </>
  );
}

/** The "career progression" timeline card — rendered once outside the Products
 * section on mobile/tablet, and once inside its grid (beside VisualiseAI) on desktop. */
function CareerTimelineCard() {
  return (
    <GradientCard variant="green">
      <div className="relative z-10 flex h-full flex-col items-start p-5 text-white">
        <div className="flex h-full w-full flex-col">
          <div className="shrink-0">
            <Badge variant="label">timeline</Badge>
            <div className="mt-6">
              <h3 className="font-display tracking-[-0.05em] text-balance max-w-[24ch] text-[clamp(1.8rem,3.6vw,2.6rem)] leading-[0.98] font-black text-white">
                career progression.
              </h3>
              <ul className="mt-8 grid gap-4 text-[0.95rem] leading-[1.35] font-[650] text-white">
                <li>
                  <span className={featureLabelClass}>Feb 2026 - now</span>
                  <div>Full Stack Engineer · Synexis AI</div>
                </li>
                <li>
                  <span className={featureLabelClass}>Aug 2025 - Jan 2026</span>
                  <div>Jr Software Engineer · StudyHQ</div>
                </li>
                <li>
                  <span className={featureLabelClass}>Nov 2024 - Jul 2025</span>
                  <div>Full Stack Developer · Sociolinq</div>
                </li>
                <li>
                  <span className={featureLabelClass}>Jun 2025</span>
                  <div>B.Tech in CSE · IIIT Bhagalpur</div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </GradientCard>
  );
}

const CROP_ICON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4">
    <path d="M6 2v14a2 2 0 0 0 2 2h14" />
    <path d="M2 6h14a2 2 0 0 1 2 2v14" />
  </svg>
);

const SPARKLE_ICON = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
    <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" />
    <path d="M19 13l.6 1.8 1.8.6-1.8.6-.6 1.8-.6-1.8-1.8-.6 1.8-.6.6-1.8z" />
  </svg>
);

const LAYERS_ICON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" className="size-4">
    <path d="M12 2 2 7l10 5 10-5-10-5z" />
    <path d="M2 17l10 5 10-5" />
    <path d="M2 12l10 5 10-5" />
  </svg>
);

const PLAY_ICON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" className="size-4">
    <circle cx="12" cy="12" r="9" />
    <polygon points="10,8 16,12 10,16" fill="currentColor" stroke="none" />
  </svg>
);

const VISUALISE_TOOLS = [
  { label: "crop", icon: CROP_ICON },
  { label: "fill", icon: SPARKLE_ICON },
  { label: "bg", icon: LAYERS_ICON },
  { label: "preview", icon: PLAY_ICON },
];

const VISUALISE_OPS = [
  { icon: CROP_ICON, title: "Smart crop", body: "kept the subject centered in frame." },
  { icon: SPARKLE_ICON, title: "Generative fill", body: "extended the background seamlessly." },
  { icon: LAYERS_ICON, title: "Background removal", body: "isolated the subject in one click." },
  { icon: PLAY_ICON, title: "Video preview", body: "generated a short ai preview clip." },
];

/** Decorative hand-built "editor" mock inside the VisualiseAI card — no real screenshot in source. */
function FakeVisualiseEditor() {
  return (
    <div
      aria-hidden="true"
      className="relative flex min-h-72 w-full min-w-0 overflow-hidden rounded-[1.4rem] border border-[oklch(1_0_0_/_0.24)] bg-[oklch(0.22_0.05_330_/_0.62)] lg:h-full lg:min-h-0 lg:flex-[0_1_45%]"
    >
      <div className="flex w-13 shrink-0 flex-col items-center gap-4 border-r border-[oklch(1_0_0_/_0.14)] py-4">
        {VISUALISE_TOOLS.map((tool, i) => (
          <div
            key={tool.label}
            className={`flex flex-col items-center gap-1 ${i === 0 ? "text-[oklch(0.86_0.1_340)]" : "text-[oklch(1_0_0_/_0.5)]"}`}
          >
            {tool.icon}
            <span className="text-[0.55rem] leading-none font-[650] lowercase">{tool.label}</span>
          </div>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="min-h-0 flex-1 overflow-hidden p-4">
          <div className="grid gap-3.5">
            {VISUALISE_OPS.map((op, i) => (
              <div key={op.title} className="flex items-start gap-3">
                <span className="mt-0.5 text-[0.62rem] leading-none font-[650] text-[oklch(1_0_0_/_0.4)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex size-7 shrink-0 items-center justify-center rounded-[0.6rem] bg-[oklch(1_0_0_/_0.14)] text-[oklch(0.92_0.03_340)]">
                  {op.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-[0.72rem] leading-none font-[650] text-[oklch(1_0_0_/_0.9)]">{op.title}</p>
                  <p className="mt-1 truncate text-[0.68rem] leading-none text-[oklch(1_0_0_/_0.56)] lowercase">{op.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-[oklch(1_0_0_/_0.14)] p-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 rounded-full bg-[oklch(1_0_0_/_0.14)] px-2.5 py-1.5 text-[oklch(1_0_0_/_0.9)]">
              <span className="[&_svg]:size-3">{PLAY_ICON}</span>
              <span className="text-[0.62rem] leading-none font-[650] uppercase">preview</span>
            </div>
            <span className="font-mono text-[0.6rem] leading-none text-[oklch(1_0_0_/_0.42)]">00:02 / 00:04</span>
          </div>
          <div className="mt-2.5 grid grid-cols-6 gap-1">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-6 rounded-[0.35rem]"
                style={{ background: `oklch(1 0 0 / ${i === 2 ? 0.32 : 0.12})` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
