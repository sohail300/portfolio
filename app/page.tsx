import { PageShell } from "@/components/layout/page-shell";
import { SiteNav } from "@/components/layout/site-nav";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { LiveProductsSection } from "@/components/sections/live-products-section";
import { ProductSection } from "@/components/sections/product-section";
import { FreelancingSection } from "@/components/sections/freelancing-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { DesignsSection } from "@/components/sections/designs-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next"

export default function Home() {
  return (
    <PageShell>
      <SiteNav />
      <main>
        <Analytics />
        <SpeedInsights />
        <HeroSection />
        <LiveProductsSection />
        <ProductSection />
        <ExperienceSection />
        <FreelancingSection />
        <DesignsSection />
        <SkillsSection />
      </main>
      <Footer />
    </PageShell>
  );
}
