import { groq } from 'next-sanity'

// Subqueries
const seoQuery = `
  seoSettings {
    ...,
  }
`

const documentBaseQuery = `
  _id,
  _type
`

const objectBaseQuery = `
  _type,
  _key
`

const imageQuery = `
  ...,
  asset->{
    ...,
    url,
    metadata {
      ...,
    }
  }
`

// Object queries
const formattingOptionsQuery = `
  formattingOptions {
    paddingTop,
    paddingBottom,
    backgroundColor
  }
`

const heroQuery = `
  hero {
    ${objectBaseQuery},
    heading,
    subheading,
    eyebrow,
    layout,
  }
` 

const longformCopyQuery = `
  longformCopy {
    ${objectBaseQuery},
    title,
    content,
    ${formattingOptionsQuery}
  }
`

// Document queries
export const homePageQuery = groq`
  *[_type == "homePage"][0] {
    ...,
    ${documentBaseQuery},
    content[] {
      ...,
    },
    ${seoQuery}
  }
`

export const modulePageQuery = groq`
  *[_type == "modulePage"][0] {
      ${documentBaseQuery},
    content[] {
      _type == 'hero' => ${heroQuery},
      _type == 'longformCopy' => ${longformCopyQuery},
    }
  }
`

export const portfolioEntryQuery = groq`
  *[_type == "portfolioEntry"] | order(publishedAt desc) {
        ${documentBaseQuery},
    content[] {
      ...,
    }
  }
`

export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    title,
    description,
    logo,
    navigation
  }
` 