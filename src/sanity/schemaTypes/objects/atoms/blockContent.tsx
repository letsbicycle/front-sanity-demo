import React from "react";
import { Rule } from "@sanity/types";

const IndentDecorator = (props: { children: React.ReactNode }) => (
  <div style={{ paddingLeft: '16px' }}>{props.children}</div>
)

const blockContent = {
  title: 'Block Content',
  name: 'blockContent',
  type: 'array',
  of: [
    {
      title: 'Block',
      type: 'block',
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'H1', value: 'h1' },
        { title: 'H2', value: 'h2' },
        { title: 'H3', value: 'h3' },
        { title: 'H4', value: 'h4' },
        { title: 'Quote', value: 'blockquote' },
        { title: 'Excerpt', value: 'excerpt' },
        { title: 'Eyebrow', value: 'eyebrow' }
      ],
      lists: [
        { title: 'Bullet', value: 'bullet' },
        { title: 'Numbered', value: 'number' }
      ],
      // Marks let you mark up inline text in the block editor.
      marks: {
        // Decorators usually describe a single property – e.g. a typographic
        // preference or highlighting by editors.
        decorators: [
          { title: 'Strong', value: 'strong' },
          { title: 'Emphasis', value: 'em' },
          { title: 'Code', value: 'code' },
          { 
            title: 'Indentation',
            value: 'indentation',
            blockEditor: {
              icon: () => '->',
              render: IndentDecorator
            }
          },
        ],
        // Annotations can be any object structure – e.g. a link or a footnote.
        annotations: [
          {
            name: 'internalLink',
            type: 'object',
            title: 'Internal link',
            fields: [
              {
                name: 'reference',
                type: 'reference',
                title: 'Reference',
                to: [
                  { type: 'homePage' },
                  { type: 'modulePage' },
                  { type: 'portfolioLandingPage' },
                  { type: 'portfolioEntry' },
                ]
              }
            ]
          },
          {
            title: 'URL',
            name: 'link',
            type: 'object',
            fields: [
              {
                title: 'URL',
                name: 'href',
                type: 'url',
                validation: (Rule: Rule) =>
                  Rule.uri({
                    scheme: ['http', 'https', 'mailto', 'tel']
                  })
              }
            ]
          }
        ]
      }
    },
    {
      type: 'image',
      options: { hotspot: true },
      fields: [
        {
          name: 'caption',
          title: 'Caption',
          type: 'string',
          description: 'Optional caption displayed below the image',
          options: { isHighlighted: true },
        },
        {
          name: 'width',
          title: 'Width',
          type: 'string',
          description: 'Display width for the image',
          options: {
            list: [
              { title: '100%', value: '100%' },
              { title: '75%', value: '75%' },
              { title: '50%', value: '50%' },
            ],
            layout: 'radio',
            direction: 'horizontal',
          },
          initialValue: '100%',
        },
      ]
    },
    
  ]
};

export default blockContent;