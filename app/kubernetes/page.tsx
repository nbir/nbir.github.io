import { BlogPosts } from 'app/components/posts'

export const metadata = {
  title: 'Kubernetes',
  description: 'My Kubernetes articles and conference talks.',
  alternates: { canonical: '/kubernetes' },
}

export default function KubernetesPage() {
  return (
    <section>
      <h1 className="title font-semibold text-2xl tracking-tighter mb-8">Kubernetes</h1>
      <BlogPosts category="kubernetes" />
    </section>
  )
}
