import { Rule, PreviewValue } from '@sanity/types'

const headingAndText = {
  title: 'Heading and Text',
  name: 'headingAndText',
  type: 'object',
  fields: [
    { name: 'headingWithLevels', title: 'Heading', type: 'headingWithLevels', validation: (Rule: Rule) => Rule.required() },
    { name: 'text', title: 'Text', type: 'blockContent' },
  ],
  preview: {
    select: { heading: 'heading.heading' },
    prepare(value: PreviewValue & { heading?: string }) {
      return { title: 'Heading and Text', subtitle: value.heading || '' }
    },
  },
}

export default headingAndText

