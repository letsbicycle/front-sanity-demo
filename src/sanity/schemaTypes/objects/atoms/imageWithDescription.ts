import { SanityImageSource } from '@sanity/image-url/lib/types/types';
import { Rule, PreviewValue } from '@sanity/types'

const imageWithDescription = {
  title: 'Image with Description',
  name: 'imageWithDescription',
  type: 'object',
  fields: [
    { name: 'image', title: 'Image', type: 'image', options: { hotspot: true }, validation: (Rule: Rule) => Rule.required() },
    { name: 'alt', title: 'Alt Text', type: 'string', validation: (Rule: Rule) => Rule.required() },
    { name: 'description', title: 'Description', type: 'text' },
  ],
  preview: {
    select: { media: 'image', title: 'alt' },
    prepare(value: PreviewValue & { media?: SanityImageSource; title?: string }) {
      return { title: value.title || 'Image', media: value.media }
    },
  },
}

export default imageWithDescription
