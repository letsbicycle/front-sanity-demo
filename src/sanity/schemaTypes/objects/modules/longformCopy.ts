import { Rule, PreviewValue } from '@sanity/types'

const longformCopy = {
  title: 'Longform Copy',
  name: 'longformCopy',
  type: 'object',
  fields: [
    {
      name: 'title',
      type: 'string',
    },
    {
      name: 'content',
      type: 'blockContent',
    },
    {
      name: 'formattingOptions',
      type: 'formattingOptions',
    },
  ],
  preview: {
    select: {
      subtitle: 'title',
    },
    prepare(value: PreviewValue) {
      return {
        title: 'Longform Copy',
        subtitle: value.subtitle,
      }
    }
  },
}

export default longformCopy;