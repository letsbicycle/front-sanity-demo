import { PreviewValue } from "sanity";

const portfolioLandingPage = {
  name: "portfolioLandingPage",
  title: "Portfolio Landing Page",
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
        title: "Title",
        name: "title",
        type: "string",
        description: "Title of the page for internal use and reference",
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

export default portfolioLandingPage;
