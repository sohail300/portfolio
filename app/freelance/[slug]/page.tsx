import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { SiteNav } from "@/components/layout/site-nav";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/layout/reveal";
import { FREELANCE_PROJECTS, FreelanceProjectDetail, FreelanceProjectGallery, getFreelanceProject } from "@/components/sections/freelance-work-section";

export function generateStaticParams() {
  return FREELANCE_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getFreelanceProject(slug);
  if (!project) return {};

  return {
    title: project.name,
    description: project.tagline,
    alternates: { canonical: `/freelance/${project.slug}` },
    openGraph: { title: project.name, description: project.tagline, url: `/freelance/${project.slug}`, type: "website" },
    twitter: { card: "summary_large_image", title: project.name, description: project.tagline },
  };
}

export default async function FreelanceProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getFreelanceProject(slug);
  if (!project) notFound();

  return (
    <PageShell>
      <SiteNav />
      <main>
        <section
          data-slot="page-section"
          className="relative py-[clamp(4.5rem,7vw,7rem)] pt-[clamp(7.75rem,12vw,10rem)] pb-[clamp(3rem,6vw,5rem)]"
        >
          <div data-slot="page-container" className="mx-auto w-full max-w-[88rem] px-[clamp(1.25rem,3vw,2rem)]">
            <Link
              href="/freelance"
              className="text-ink-2 hover:text-foreground mb-6 inline-flex items-center gap-1.5 text-[0.9rem] font-[620] transition-colors"
            >
              ← all freelance work
            </Link>
            <Reveal mode="load" className="min-h-105 sm:min-h-112 lg:min-h-96 xl:min-h-100">
              <FreelanceProjectDetail project={project} />
            </Reveal>
            <FreelanceProjectGallery project={project} />
          </div>
        </section>
      </main>
      <Footer />
    </PageShell>
  );
}
