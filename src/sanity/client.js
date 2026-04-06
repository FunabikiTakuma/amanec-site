import { createClient } from '@sanity/client'

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID

export const client = projectId
  ? createClient({
      projectId,
      dataset: import.meta.env.VITE_SANITY_DATASET || 'production',
      apiVersion: '2024-01-01',
      useCdn: false,
    })
  : null

export async function getNews() {
  if (!client) return null
  return client.fetch(`
    *[_type == "news"] | order(date desc) {
      _id,
      title,
      date,
      category,
      "slug": slug.current
    }
  `)
}
