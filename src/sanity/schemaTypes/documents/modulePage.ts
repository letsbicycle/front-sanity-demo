import { PreviewValue, Rule } from "sanity";

const modulePage = {
  name: "modulePage",
  title: "Module Page",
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
      title: "Title",
      name: "title",
      type: "string",
      description: "Title of the page for internal use and reference",
    },
    {
      title: "Slug",
      name: "slug",
      type: "slug",
      validation: (Rule: Rule) => Rule.required(),
    },
    {
      name: "seoSettings",
      title: "SEO Settings",
      type: "seoSettings",
      fieldset: "seo",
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
        title: value.title || "Module Page",
      };
    },
  },
};

export default modulePage;
