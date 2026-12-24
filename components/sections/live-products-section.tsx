import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal } from "../layout/reveal";
import { SectionIntro } from "../ui/section-intro";
import { Badge } from "../ui/badge";
import { BadgeLink } from "../ui/badge-link";
import { GradientCard, type GradientCardVariant } from "../ui/gradient-card";

const DOWNLOAD_ICON = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="size-3.5"
  >
    <path d="M12 4v12" />
    <path d="m7 11 5 5 5-5" />
    <path d="M5 20h14" />
  </svg>
);

const APP_ICON = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="size-3.5"
  >
    <rect x="3" y="4" width="18" height="16" rx="2.5" />
    <path d="M3 9h18" />
    <path d="M9 9v11" />
  </svg>
);

type LiveProduct = {
  name: string;
  variant: GradientCardVariant;
  headline: string;
  body: string;
  features: { label: string; body: string }[];
  links: { href: string; label: string; ariaLabel: string; icon?: ReactNode }[];
  visual: ReactNode;
  /** Puts the screens left of the copy from `lg` up; below that, copy always comes first. */
  visualFirst?: boolean;
};

const LIVE_PRODUCTS: LiveProduct[] = [
  {
    name: "Camora",
    variant: "typescript",
    headline: "your phone is the better webcam.",
    body: "Turns an Android phone into a webcam for Windows 11 and Ubuntu. Zoom, Meet, Teams and OBS see it as a regular camera. Free, with no account.",
    features: [
      { label: "USB + Wi-Fi", body: "about 150 ms delay over usb at 1080p, or pair over wi-fi with a one-time code." },
      { label: "Up to 4K", body: "hardware h.264 encoding on the phone, with live fps and bitrate." },
      { label: "Private by design", body: "video goes straight from phone to computer. no cloud." },
      { label: "Stack", body: "kotlin, jetpack compose, rust, tauri, webrtc." },
    ],
    links: [
      { href: "https://www.getcamora.in/", label: "VIEW", ariaLabel: "Open the Camora website in a new tab" },
      {
        href: "https://www.getcamora.in/download",
        label: "DOWNLOAD",
        ariaLabel: "Open the Camora download page in a new tab",
        icon: DOWNLOAD_ICON,
      },
    ],
    visual: <CamoraVisual />,
  },
  {
    name: "AgencyTrack",
    variant: "emerald",
    headline: "run an agency without ten open tabs.",
    body: "One workspace for freelancers and small agencies: leads, clients, projects, invoices, payments and payroll.",
    features: [
      { label: "Lead to invoice", body: "a won lead becomes a client, a project, then a pdf invoice." },
      { label: "Client portal", body: "clients approve work, get invoices and send payment proof." },
      { label: "Automation", body: "retainer invoices and overdue reminders go out on their own." },
      { label: "Stack", body: "next.js, typescript, postgresql, prisma, supabase." },
    ],
    links: [
      { href: "https://www.agencytrack.site/", label: "VIEW", ariaLabel: "Open the AgencyTrack website in a new tab" },
      {
        href: "https://app.agencytrack.site/",
        label: "OPEN APP",
        ariaLabel: "Open the AgencyTrack app in a new tab",
        icon: APP_ICON,
      },
    ],
    visual: <AgencyTrackVisual />,
    visualFirst: true,
  },
];

export function LiveProductsSection() {
  return (
    <section
      data-slot="page-section"
      className="relative scroll-mt-16 pt-[clamp(3rem,5vw,4.5rem)] pb-[clamp(2rem,4vw,3.5rem)]"
      id="products"
    >
      <div data-slot="page-container" className="mx-auto w-full max-w-[88rem] px-[clamp(1.25rem,3vw,2rem)]">
        <SectionIntro
          heading="products"
          marginClassName="mb-7"
          rightMaxWidthClassName="lg:max-w-[28rem]"
          right={
            <p className="text-ink-2 w-full text-[0.97rem] leading-[1.55] text-pretty">The ones that earned their own domain names.</p>
          }
        />
        <div className="grid gap-4">
          {LIVE_PRODUCTS.map((product) => (
            <Reveal key={product.name}>
              <LiveProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function LiveProductCard({ product }: { product: LiveProduct }) {
  return (
    <GradientCard variant={product.variant}>
      <div
        className={`relative z-10 grid h-full gap-9 p-5 text-white lg:items-center lg:gap-10 lg:p-7 ${
          product.visualFirst ? "lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]"
        }`}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            {/* The name pill opens the product's main link, same as VIEW. */}
            <Badge
              variant="label"
              uppercase={false}
              href={product.links[0].href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={product.links[0].ariaLabel}
            >
              {product.name}
            </Badge>
            {product.links.map((link) => (
              <BadgeLink key={link.href} {...link} />
            ))}
          </div>
          <h3 className="font-display mt-6 max-w-[16ch] text-[clamp(1.9rem,3.8vw,3rem)] leading-[0.98] font-black tracking-[-0.05em] text-balance text-white">
            {product.headline}
          </h3>
          <p className="mt-4 max-w-120 text-[0.94rem] leading-[1.45] font-[620] text-pretty text-[oklch(1_0_0/0.9)] lowercase">
            {product.body}
          </p>
          <dl className="mt-7 grid max-w-140 gap-x-6 gap-y-6 sm:grid-cols-2">
            {product.features.map((feature) => (
              <div key={feature.label}>
                <dt className="text-[0.7rem] leading-none font-[620] text-[oklch(1_0_0/0.78)] uppercase">
                  {feature.label}
                </dt>
                <dd className="mt-2 text-[0.95rem] leading-[1.35] font-[650] text-pretty text-white lowercase">
                  {feature.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={`min-w-0 ${product.visualFirst ? "lg:order-first" : ""}`}>{product.visual}</div>
      </div>
    </GradientCard>
  );
}

type Screen = { src: string; alt: string; width: number; height: number };

/** A laptop with a phone standing in front of its bottom-right corner. Purely CSS, sized in % so it scales with the card. */
function DeviceMockup({ laptop, phone }: { laptop: Screen; phone: Screen }) {
  return (
    <div className="relative pb-[5%]">
      <div className="w-[94%]">
        {/* Lid */}
        <div className="relative mx-[6%] rounded-t-[clamp(0.6rem,1.4vw,1.15rem)] bg-[oklch(0.17_0.008_260)] px-[1.5%] pt-[2.6%] pb-[1.5%] shadow-[inset_0_0_0_1px_oklch(1_0_0_/_0.22),0_24px_50px_-20px_oklch(0.15_0.04_255_/_0.6)]">
          <span
            aria-hidden="true"
            className="absolute top-[1.3%] left-1/2 size-[clamp(2px,0.35vw,5px)] -translate-x-1/2 rounded-full bg-[oklch(0.42_0.02_260)]"
          />
          <Image
            {...laptop} alt={laptop.alt}
            className="h-auto w-full rounded-[clamp(0.15rem,0.4vw,0.3rem)]"
            sizes="(min-width: 1408px) 590px, (min-width: 1024px) 42vw, 78vw"
          />
        </div>
        {/* Base */}
        <div
          aria-hidden="true"
          className="relative aspect-[44/1] rounded-t-[2px] rounded-b-[clamp(0.4rem,1.1vw,0.9rem)] bg-[linear-gradient(180deg,oklch(0.93_0.004_260),oklch(0.74_0.008_260)_45%,oklch(0.5_0.01_260))] shadow-[0_22px_30px_-14px_oklch(0.15_0.04_255_/_0.6)]"
        >
          <span className="absolute top-0 left-1/2 h-[45%] w-[15%] -translate-x-1/2 rounded-b-full bg-[oklch(0.62_0.01_260)]" />
        </div>
      </div>
      {/* Phone */}
      <div className="absolute right-0 bottom-0 w-[23%] rounded-[clamp(0.7rem,2vw,1.6rem)] bg-[oklch(0.17_0.008_260)] p-[1%] shadow-[inset_0_0_0_1px_oklch(1_0_0_/_0.3),0_24px_40px_-14px_oklch(0.12_0.04_255_/_0.75)]">
        <div className="relative overflow-hidden rounded-[clamp(0.55rem,1.65vw,1.25rem)]">
          <Image {...phone} alt={phone.alt} className="h-auto w-full" sizes="(min-width: 1024px) 170px, 22vw" />
          <span
            aria-hidden="true"
            className="absolute top-[1.8%] left-1/2 aspect-square w-[5%] -translate-x-1/2 rounded-full bg-[oklch(0.12_0_0)]"
          />
        </div>
      </div>
    </div>
  );
}

function CamoraVisual() {
  return (
    <DeviceMockup
      laptop={{
        src: "/products/camora-desktop.webp",
        alt: "Camora on the computer, showing the phone's live picture, 29.9 fps and no dropped frames",
        width: 1122,
        height: 752,
      }}
      phone={{
        src: "/products/camora-phone.webp",
        alt: "Camora on the phone, streaming live over USB at 1080p",
        width: 480,
        height: 1010,
      }}
    />
  );
}

function AgencyTrackVisual() {
  return (
    <DeviceMockup
      laptop={{
        src: "/products/agencytrack-dashboard.webp",
        alt: "AgencyTrack dashboard with sample data: monthly revenue, today's meetings, tasks and items that need attention",
        width: 1600,
        height: 906,
      }}
      phone={{
        src: "/products/agencytrack-phone.webp",
        alt: "The same AgencyTrack dashboard on a phone",
        width: 480,
        height: 1039,
      }}
    />
  );
}
