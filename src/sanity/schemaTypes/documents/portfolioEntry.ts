import { PreviewValue, Rule } from "sanity";

const portfolioEntry = {
  name: "portfolioEntry",
  title: "Portfolio Entry",
  type: "document",
  fieldsets: [
    {
      name: "seo",
      title: "SEO",
      options: { collapsible: true, collapsed: true },
    },
  ],
  fields: [
    {
      name: "seoSettings",
      title: "SEO Settings",
      type: "seoSettings",
      fieldset: "seo",
    },
    {
      title: "Slug",
      name: "slug",
      type: "slug",
      description: "Slug of the page for reference and links",
      validation: (Rule: Rule) => Rule.required(),
    },
    {
      title: "Title",
      name: "title",
      type: "string",
      description: "Title of the page for reference and links",
      validation: (Rule: Rule) => Rule.required(),
    },
    {
      title: "Preview Image",
      name: "previewImage",
      type: "image",
      description: "Image used in link cards",
    },
    {
      title: "Content",
      name: "content",
      type: "array",
      of: [
        { type: "hero" },
        { type: "longformCopy" },
        { type: "twoColumnSection" },
      ],
    },
  ],
  preview: {
    select: {
      title: "title",
    },
    prepare(value: PreviewValue & { title?: string }) {
      return {
          title: value.title,
          subtitle: "Portfolio Landing Page",
      };
    },
  },
};

export default portfolioEntry;
