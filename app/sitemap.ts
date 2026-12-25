import { getBlogPosts } from 'app/blog/utils'
import { getBookYears } from 'app/books/utils'

export const baseUrl = 'https://nibir.me'

export default async function sitemap() {
  let blogs = getBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }))

  let routes = ['', '/books', ...getBookYears().map((year) => `/books/${year}`)].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
  }))

  return [...routes, ...blogs]
}
