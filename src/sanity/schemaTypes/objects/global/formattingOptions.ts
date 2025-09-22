import { COLORS, SPACING } from '../../constants'

const formattingOptions = {
  title: 'Formatting Options',
  name: 'formattingOptions',
  type: 'object',
  fieldsets: [
    { name: 'formatting', title: 'Formatting', options: { collapsible: true, collapsed: true } },
  ],
  fields: [
    {
      name: 'background',
      title: 'Background Color',
      type: 'string',
      options: {
        list: [...COLORS]
      },
      fieldset: 'formatting',
      description: 'Optional'
    },
    {
      name: 'paddingTop',
      title: 'Top Padding',
      type: 'string',
      options: {
        list: [...SPACING]
      },
      initialValue: 'md',
      fieldset: 'formatting',
      description: 'Optional'
    },
    {
      name: 'paddingBottom',
      title: 'Bottom Padding',
      type: 'string',
      options: {
        list: [...SPACING]
      },
      initialValue: 'md',
      fieldset: 'formatting',
      description: 'Optional'
    }
  ],
  preview: {
    prepare() {
      return {
        title: 'Formatting options',
      };
    }
  }
};

export default formattingOptions