import { hero, homeServices } from "@/lib/content";
import { aboutDefaults, defaultPillars, servicesIntroDefaults } from "@/lib/home-sections";
import { serviceAreasDefaults } from "@/components/home/ServiceAreas";
import { heroBackground } from "@/lib/theme";
import { toEditorBand } from "./blocks";
import type { HomeData } from "./config";

/**
 * The homepage as it was hand-built, expressed as editor data. The live site shows this
 * until the first publish from /edit, and it's what the editor opens with.
 * Text comes from content/*.json, the same files Matt's AI assistant edits.
 */
export const homeDefault: HomeData = {
  root: { props: {} },
  content: [
    { type: "Hero", props: { id: "hero", ...hero, image: heroBackground.imageSrc } },
    { type: "Pillars", props: { id: "pillars", pillars: defaultPillars } },
    { type: "About", props: { id: "about", ...aboutDefaults } },
    { type: "ServicesIntro", props: { id: "services-intro", ...servicesIntroDefaults } },
    { type: "Services", props: { id: "services", bands: homeServices.bands.map(toEditorBand) } },
    { type: "ServiceAreas", props: { id: "service-areas", ...serviceAreasDefaults } },
    { type: "Reviews", props: { id: "reviews" } },
    { type: "Contact", props: { id: "contact" } },
  ],
};
