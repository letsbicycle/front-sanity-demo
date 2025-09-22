import { createClient } from 'next-sanity'
import type { ClientConfig } from 'next-sanity'

import { apiVersion, dataset, projectId, token } from '../env'

const baseConfig: ClientConfig = {
  projectId,
  dataset,
  apiVersion,
}

export const client = createClient({
  ...baseConfig,
  useCdn: true, // public, cached client for published content
  // Allows linking from front end pages to content in the studio
  stega: {
    studioUrl: '/studio'
  }
})

// Authenticated client that can read drafts when using preview perspective
export const previewClient = createClient({
  ...baseConfig,
  // do not use CDN for preview; ensure freshest data
  useCdn: false,
  token,
  // perspective can also be set per-request; we keep default here neutral
})
