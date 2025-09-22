import { Rule, PreviewValue } from '@sanity/types'

const twoColumnSection = {
  title: 'Two Column Section',
  name: 'twoColumnSection',
  type: 'object',
  fields: [
    {
      name: 'left',
      title: 'Left Column',
      type: 'array',
      of: [
        { type: 'headingAndText' },
        { type: 'imageWithDescription' },
        { type: 'headingAndSubheadingList' },
      ],
      validation: (Rule: Rule) => Rule.max(1),
    },
    {
      name: 'right',
      title: 'Right Column',
      type: 'array',
      of: [
        { type: 'headingAndText' },
        { type: 'imageWithDescription' },
        { type: 'headingAndSubheadingList' },
      ],
      validation: (Rule: Rule) => Rule.max(1),
    },
    {
        name: 'columnWidth',
        title: 'Column Width',
        type: 'string',
        options: {
          list: [
            { title: '50 / 50', value: '50-50' },
            { title: '60 / 40', value: '60-40' },
            { title: '40 / 60', value: '40-60' },
          ],
          layout: 'radio',
        },
        initialValue: '50-50',
      },
      {
        name: 'formattingOptions',
        title: 'Formatting Options',
        type: 'formattingOptions',
      },
  ],
  preview: {
    select: {
      left: 'left',
      right: 'right',
    },
    prepare(value: PreviewValue & { left?: Array<{ _type: string }>; right?: Array<{ _type: string }> }) {
      const leftType = value.left && value.left[0]?._type
      const rightType = value.right && value.right[0]?._type
      const subtitle = [leftType, rightType].filter(Boolean).join(' | ')
      return {
        title: 'Two Column Section',
        subtitle: subtitle || 'Empty',
      }
    },
  },
}

export default twoColumnSection


