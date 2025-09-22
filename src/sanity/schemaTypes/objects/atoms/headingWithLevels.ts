import { Rule, PreviewValue } from '@sanity/types'

const headingWithLevels = {
  title: 'Heading with Levels',
  name: 'headingWithLevels',
  type: 'object',
  fields: [
    { name: 'heading', title: 'Heading', type: 'string', validation: (Rule: Rule) => Rule.required() },
    { name: 'headingLevel', title: 'Heading Level', type: 'headingLevels', initialValue: 'h3' },

  ],
  preview: {
    select: { heading: 'heading' },
    prepare(value: PreviewValue & { heading?: string }) {
      const heading = value.heading || 'Untitled heading'
      return { title: `Heading: ${heading}` }
    },
  },
}

export default headingWithLevels
