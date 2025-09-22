const siteSettings = {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  groups: [
    { name: 'header', title: 'Header' },
    // Add more groups here as you add more settings sections
  ],
  fields: [
    {
      name: 'header',
      title: 'Header',
      type: 'header',
      group: 'header',
    },
  ],
  preview: {
    select: {},
    prepare() {
      return { title: 'Site Settings' }
    },
  },
}

export default siteSettings

