import { client, previewClient } from './client'
import { draftMode } from 'next/headers'

// In dev or when draft mode is enabled, use the preview client with preview perspective
async function getQueryClient() {
  const { isEnabled } = await draftMode()
  if (isEnabled) {
    return previewClient.withConfig({ perspective: 'previewDrafts' })
  }
  return client
}
import * as queries from './queries'

// Type-safe data fetching functions
export async function getHomePage() {
  const qClient = await getQueryClient()
  return await qClient.fetch(queries.homePageQuery)
}

// export async function getBlogPosts() {
//   return await client.fetch(queries.blogPostsQuery)
// }

// export async function getSinglePost(slug: string) {
//   return await client.fetch(queries.singlePostQuery, { slug })
// }

export async function getSiteSettings() {
  const qClient = await getQueryClient()
  return await qClient.fetch(queries.siteSettingsQuery)
}

// For real-time updates (if using live preview)
export async function getHomePageLive() {
  const qClient = await getQueryClient()
  return await qClient.fetch(queries.homePageQuery, {}, {
    next: { revalidate: 0 }
  })
} 