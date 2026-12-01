// Editable site content. These JSON files are what the /admin editor (Decap CMS) and
// Matt's AI assistant change; components import from here instead of hard-coding text.
// The homepage uses them as its starting content; once Matt publishes from /edit, the
// homepage is read from the page editor instead (src/site-editor).
import business from "../../content/business.json";
import hero from "../../content/home-hero.json";
import homeServices from "../../content/home-services.json";
import beforeAfter from "../../content/before-after.json";
import projects from "../../content/projects.json";
import faq from "../../content/faq.json";

export { business, hero, homeServices, beforeAfter, projects, faq };

/** Replace {{phone}}-style tokens in editor text with the current business details. */
export function fillTokens(text: string): string {
  const tokens: Record<string, string> = {
    phone: business.phoneDisplay,
    charlottePhone: business.charlottePhoneDisplay,
    street: business.streetAddress,
    city: business.city,
    region: business.region,
    zip: business.postalCode,
  };
  return text.replace(/\{\{(\w+)\}\}/g, (match, key: string) => tokens[key] ?? match);
}
