import { BlogPosts } from 'app/components/posts'

export const metadata = {
  title: 'Blog',
  alternates: { canonical: '/blog' },
}

export default function BlogPage() {
  return (
    <section>
      <h1 className="title font-semibold text-2xl tracking-tighter mb-8">Blog</h1>
      <BlogPosts category="other" />
    </section>
  )
}
