const homePage = {
  name: "homePage",
  title: "Home Page",
  type: "document",
  fieldsets: [
    { name: 'seo', title: 'SEO', options: { collapsible: true, collapsed: true } },
  ],
  fields: [
    {
      name: 'seoSettings',
      title: 'SEO Settings',
      type: 'seoSettings',
      fieldset: 'seo'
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
    select: {},
    prepare() {
      return {
        title: 'Home Page',
      };
    }
  }
}

export default homePage