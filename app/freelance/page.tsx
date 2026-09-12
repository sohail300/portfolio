import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { SiteNav } from "@/components/layout/site-nav";
import { Footer } from "@/components/layout/footer";
import { SectionIntro, Annotation } from "@/components/ui/section-intro";
import { FreelanceList } from "@/components/sections/freelance-list";

const description =
  "Every freelance and client project Md Sohail Ansari has shipped — the problem, the build, and the outcome behind each one.";

export const metadata: Metadata = {
  title: "Freelance Work",
  description,
  alternates: { canonical: "/freelance" },
  openGraph: {
    title: "Freelance Work",
    description,
    url: "/freelance",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Work",
    description,
  },
};

export default function FreelancePage() {
  return (
    <PageShell>
      <SiteNav />
      <main>
        <section
          data-slot="page-section"
          className="relative py-[clamp(4.5rem,7vw,7rem)] pt-[clamp(7.75rem,12vw,10rem)] pb-[clamp(3rem,6vw,5rem)]"
        >
          <div data-slot="page-container" className="mx-auto w-full max-w-[88rem] px-[clamp(1.25rem,3vw,2rem)]">
            <SectionIntro
              heading="every freelance project, in one place."
              as="h1"
              marginClassName="mb-[clamp(2rem,4vw,3.25rem)]"
              right={
                <p className="text-ink-2 w-full text-[0.97rem] leading-[1.55] text-pretty">
                  Client and product work shipped outside the day job — the problem, the build, and the outcome
                  behind each one.
                </p>
              }
              annotation={
                <Annotation positionClassName="top-[-3.25rem] left-1/2 -translate-x-[14%] -rotate-[5deg] lg:top-[-4.5rem] lg:right-[0.75rem] lg:left-auto lg:translate-x-0">
                  fig. 04 — the full list
                  <br />
                  not just the highlights
                </Annotation>
              }
            />
            <FreelanceList />
          </div>
        </section>
      </main>
      <Footer />
    </PageShell>
  );
}
