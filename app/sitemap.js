import { books } from './data'

const SITE_URL = 'https://vyrm.space'

export default function sitemap() {
  const lastModified = new Date('2026-12-19')

  const staticRoutes = [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ]

  const bookRoutes = books.map((book) => ({
    url: `${SITE_URL}/books/${book.id}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: book.type === 'manuscript' ? 0.9 : 0.8,
    images: book.coverImage ? [`${SITE_URL}${book.coverImage}`] : undefined,
  }))

  return [...staticRoutes, ...bookRoutes]
}
