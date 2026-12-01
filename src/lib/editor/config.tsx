import type { Config, Data, Field } from "@puckeditor/core";
import { ImageField } from "@/site-editor/components/ImageField";
import {
  AboutBlock,
  ContactBlock,
  HeroBlock,
  PillarsBlock,
  ReviewsBlock,
  ServiceAreasBlock,
  ServicesBlock,
  ServicesIntroBlock,
  TextBlock,
  type AboutBlockProps,
  type HeroBlockProps,
  type PillarsBlockProps,
  type ServiceAreasBlockProps,
  type ServicesBlockProps,
  type ServicesIntroBlockProps,
  type TextBlockProps,
} from "./blocks";

/**
 * Which homepage sections Matt can edit, and which fields of each. The H1, page titles,
 * schema and business details stay in code (SEO), so they are not fields here.
 */

// contentEditable: click the words on the page and type over them.
const inline = (label: string): Field => ({ type: "text", label, contentEditable: true });
const inlineLong = (label: string): Field => ({ type: "textarea", label, contentEditable: true });
const text = (label: string): Field => ({ type: "text", label });
const long = (label: string): Field => ({ type: "textarea", label });
const image = (label: string): Field<string> => ({
  type: "custom",
  label,
  render: ({ value, onChange, readOnly }) => <ImageField value={value} onChange={onChange} readOnly={readOnly} />,
});
const link = (label: string): Field => ({
  type: "object",
  label,
  objectFields: { label: text("Button text"), href: text("Links to (for example /contact)") },
});
const textList = (label: string, item: string): Field => ({
  type: "array",
  label,
  arrayFields: { text: text(item) },
  defaultItemProps: { text: "" },
  getItemSummary: (entry: { text?: string }) => entry.text || item,
});

type Components = {
  Hero: HeroBlockProps;
  Pillars: PillarsBlockProps;
  About: AboutBlockProps;
  ServicesIntro: ServicesIntroBlockProps;
  Services: ServicesBlockProps;
  ServiceAreas: ServiceAreasBlockProps;
  Reviews: Record<string, unknown>;
  Contact: Record<string, unknown>;
  TextSection: TextBlockProps;
};

export type HomeData = Data<Components>;

/** Drop the editor's own props (puck, id, editMode) before they reach client components. */
function own<P extends object>(props: P): Omit<P, "puck" | "id" | "editMode"> {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { puck, id, editMode, ...rest } = props as P & { puck?: unknown; id?: unknown; editMode?: unknown };
  return rest;
}

// Fixed sections stay on the page but can't be removed or copied.
const fixed = { delete: false, duplicate: false };

export const editorConfig: Config<Components> = {
  // Page titles and descriptions stay in code (SEO), so the page itself has no settings here.
  root: { fields: {} },
  categories: {
    sections: {
      title: "Homepage sections",
      components: ["Pillars", "About", "ServicesIntro", "Services", "ServiceAreas", "Reviews", "Contact"],
    },
    add: { title: "Add your own", components: ["TextSection"] },
    // The hero carries the page's H1, so there is exactly one and it can't be added again.
    locked: { title: "Locked", components: ["Hero"], visible: false },
  },
  components: {
    Hero: {
      label: "Top banner",
      permissions: { ...fixed, drag: false },
      fields: {
        headline: inline("Big headline"),
        quote: text("Quote in the corner"),
        subline: inline("Line under the buttons"),
        image: image("Background photo"),
        buttons: {
          type: "array",
          label: "Buttons",
          max: 3,
          arrayFields: {
            label: text("Button text"),
            href: text("Links to (for example /contact)"),
            style: {
              type: "radio",
              label: "Style",
              options: [
                { label: "Gold", value: "primary" },
                { label: "Outline", value: "outline" },
              ],
            },
          },
          defaultItemProps: { label: "New button", href: "/contact", style: "outline" },
          getItemSummary: (item) => item.label || "Button",
        },
      },
      render: (props) => <HeroBlock {...own(props)} />,
    },
    Pillars: {
      label: "Values (3 cards)",
      fields: {
        pillars: {
          type: "array",
          label: "Cards",
          max: 6,
          arrayFields: { ico: text("Emoji"), title: text("Title"), blurb: long("Text") },
          defaultItemProps: { ico: "⭐", title: "New card", blurb: "" },
          getItemSummary: (item) => item.title || "Card",
        },
      },
      render: (props) => <PillarsBlock {...own(props)} />,
    },
    About: {
      label: "About us",
      fields: {
        badge: inline("Badge"),
        heading: inline("Heading"),
        paragraphOne: inlineLong("First paragraph"),
        paragraphTwo: inlineLong("Second paragraph"),
        image: image("Photo"),
        imageAlt: text("Photo description (for Google and screen readers)"),
        caption: inline("Photo caption"),
      },
      render: (props) => <AboutBlock {...own(props)} />,
    },
    ServicesIntro: {
      label: "Services heading",
      fields: { heading: inline("Heading"), text: inlineLong("Text") },
      render: (props) => <ServicesIntroBlock {...own(props)} />,
    },
    Services: {
      label: "Services (photo bands)",
      fields: {
        bands: {
          type: "array",
          label: "Services",
          arrayFields: {
            title: text("Service name"),
            tagline: textList("Short lines", "Line"),
            desc: long("Description"),
            features: textList("Bullet points", "Bullet"),
            bg: {
              type: "array",
              label: "Photos (they rotate)",
              arrayFields: { src: image("Photo"), alt: text("Photo description") },
              defaultItemProps: { src: "", alt: "" },
              getItemSummary: (item: { alt?: string }, index?: number) => item.alt || `Photo ${(index ?? 0) + 1}`,
            },
            ctaPrimary: link("Gold button"),
            ctaSecondary: link("Second button"),
          },
          defaultItemProps: {
            id: "",
            title: "New service",
            tagline: [],
            desc: "",
            features: [],
            bg: [],
            ctaPrimary: { label: "Get a Quote", href: "/contact" },
            ctaSecondary: { label: "Learn More", href: "/services" },
          },
          getItemSummary: (item) => item.title || "Service",
        },
      },
      render: (props) => <ServicesBlock {...own(props)} />,
    },
    ServiceAreas: {
      label: "Service areas",
      fields: {
        heading: inline("Heading"),
        text: inlineLong("Text"),
        mainLink: link("Gold button"),
        links: {
          type: "array",
          label: "Town buttons",
          arrayFields: { label: text("Button text"), href: text("Links to") },
          defaultItemProps: { label: "Town", href: "/service-areas" },
          getItemSummary: (item) => item.label || "Town",
        },
      },
      render: (props) => <ServiceAreasBlock {...own(props)} />,
    },
    Reviews: {
      label: "Google reviews (automatic)",
      permissions: fixed,
      render: () => <ReviewsBlock />,
    },
    Contact: {
      label: "Contact form",
      permissions: fixed,
      render: () => <ContactBlock />,
    },
    TextSection: {
      label: "Text section",
      fields: {
        heading: inline("Heading"),
        text: inlineLong("Text"),
        buttonLabel: text("Button text (optional)"),
        buttonLink: text("Button links to (optional)"),
      },
      defaultProps: { heading: "New section", text: "Type your text here.", buttonLabel: "", buttonLink: "" },
      render: (props) => <TextBlock {...own(props)} />,
    },
  },
};
