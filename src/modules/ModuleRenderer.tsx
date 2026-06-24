import { HeroBanner, LandscapeBreak } from "./HeroModules";
import { HeritageMap } from "./HeritageMap";
import { Manifesto, EditorialSection, TestimonialsSection, PressFeature } from "./ContentModules";
import { ArtisanProfile, ArtisanGrid } from "./ArtisanModules";
import { ProductShowcase, CollectionGallery, LimitedEditionLaunch } from "./ProductModules";
import { ImpactMetrics, SustainabilitySection, ProcessTimeline } from "./MetricsModules";
import { JournalFeature, NewsletterSignup, EditorialFullBleed } from "./EngagementModules";
import type { SectionConfig } from "../design-system/types";

// ─────────────────────────────────────────────────────────────────────────────
// ModuleRenderer — maps a CMS SectionConfig to the correct React component.
// Add new module types here without touching any page template or layout code.
// ─────────────────────────────────────────────────────────────────────────────

export function ModuleRenderer({ section }: { section: SectionConfig }) {
  switch (section.type) {
    case "hero-banner":
      return <HeroBanner section={section} />;

    case "video-section":
      // Falls through to hero-banner; swap for a real video component when ready
      return <HeroBanner section={{ ...section, layout: "fullscreen" }} />;

    case "manifesto":
      return <Manifesto section={section} />;

    case "editorial-section":
      return <EditorialSection section={section} />;

    case "artisan-profile":
      return <ArtisanProfile section={section} />;

    case "artisan-grid":
      return <ArtisanGrid section={section} />;

    case "product-showcase":
      return <ProductShowcase section={section} />;

    case "collection-gallery":
      return <CollectionGallery section={section} />;

    case "sustainability-section":
      return <SustainabilitySection section={section} />;

    case "impact-metrics":
      return <ImpactMetrics section={section} />;

    case "process-timeline":
      return <ProcessTimeline section={section} />;

    case "journal-feature":
      return <JournalFeature section={section} />;

    case "testimonials":
      return <TestimonialsSection section={section} />;

    case "newsletter-signup":
      return <NewsletterSignup section={section} />;

    case "press-feature":
      return <PressFeature section={section} />;

    case "limited-edition-launch":
      return <LimitedEditionLaunch section={section} />;

    case "landscape-break":
      return <LandscapeBreak data={section.data} />;

    case "heritage-map":
      return <HeritageMap section={section} />;

    default:
      return null;
  }
}

// ── Page Renderer ─────────────────────────────────────────────────────────────

export function PageRenderer({ sections }: { sections: SectionConfig[] }) {
  return (
    <>
      {sections.map((section) => (
        <ModuleRenderer key={section.id} section={section} />
      ))}
    </>
  );
}
