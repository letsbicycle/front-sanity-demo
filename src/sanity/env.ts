export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-08-04'

export const dataset = assertValue(
  process.env.SANITY_STUDIO_DATASET || process.env.NEXT_PUBLIC_SANITY_DATASET,
  'Missing environment variable: SANITY_STUDIO_DATASET'
)

export const projectId = assertValue(
  process.env.SANITY_STUDIO_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  'Missing environment variable: SANITY_STUDIO_PROJECT_ID'
)

// Server-only: token for reading drafts (unpublished content)
export const token = assertValue(
  process.env.SANITY_STUDIO_API_READ_TOKEN || process.env.NEXT_PUBLIC_SANITY_API_READ_TOKEN,
  'Missing environment variable: SANITY_STUDIO_API_READ_TOKEN'
)

// Optional: secret to enable/disable Next.js draft mode via API routes
export const previewSecret = process.env.SANITY_STUDIO_PREVIEW_SECRET

function assertValue<T>(v: T | undefined, errorMessage: string): T {
  if (v === undefined) {
    throw new Error(errorMessage)
  }

  return v
}
