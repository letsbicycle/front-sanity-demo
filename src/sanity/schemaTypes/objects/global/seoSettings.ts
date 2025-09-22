const seoSettings = {
  name: 'seoSettings',
  title: 'SEO Settings (Global)',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: '2',
    },
    {
      name: 'ogImage',
      title: 'OG Image',
      type: 'image'
    }
  ],
  preview: {
    prepare() {
      return {
        title: 'SEO Settings'
      };
    }
  }
};

export default seoSettings