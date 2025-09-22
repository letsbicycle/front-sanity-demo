import { Rule, PreviewValue } from '@sanity/types'

const headingAndSubheadingList = {
  title: 'Heading with Subheading List',
  name: 'headingAndSubheadingList',
  type: 'object',
  fields: [
    { name: 'heading', title: 'Heading', type: 'string', validation: (Rule: Rule) => Rule.required() },
    {
      name: 'items',
      title: 'Items',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'item',
          fields: [
            { name: 'title', title: 'Title', type: 'string', validation: (Rule: Rule) => Rule.required() },
            { name: 'subheading', title: 'Subheading', type: 'string' },
          ],
          preview: {
            select: { title: 'title', subtitle: 'subheading' },
          },
        },
      ],
    },
  ],
  preview: {
    select: { subtitle: 'heading' },
    prepare(value: PreviewValue) {
      return { title: 'Heading + Subheading List', subtitle: value.subtitle }
    },
  },
}

export default headingAndSubheadingList

