import { Rule, PreviewValue } from '@sanity/types'
import headingWithLevels from '../atoms/headingWithLevels';
import formattingOptions from '../global/formattingOptions';


const hero = {
  title: 'Hero',
  name: 'hero',
  type: 'object',
  fieldsets: [
    { name: 'layout', title: 'Layout' }
  ],
  fields: [
    headingWithLevels,
    {
      name: 'subheading',
      title: 'Sub Heading',
      type: 'string',
    },
    {
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      description: 'Optional'
    },
    {
      name: 'layout',
      title: 'Layout',
      type: 'string',
      options: {
        list: [
          { value: 'centered', title: 'Centered' },
        ]
      },
      fieldset: 'layout'
    },
    formattingOptions,
  ],
  preview: {
    select: {
      subtitle: 'heading',
    },
    prepare(value: PreviewValue) {
      return {
        title: 'Hero',
        subtitle: value.subtitle,
      };
    }
  }
};

export default hero