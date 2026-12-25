import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CustomMDX } from 'app/components/mdx'
import { getBookYears, getBookNotes } from 'app/books/utils'

type Props = {
  params: { year: string }
}

export const dynamicParams = false

export function generateStaticParams() {
  return getBookYears().map((year) => ({ year }))
}

export function generateMetadata({ params }: Props) {
  return {
    title: `Books — ${params.year}`,
    description: `Books I read in ${params.year} and my reflections on them.`,
  }
}

export default function BookYearPage({ params }: Props) {
  const notes = getBookNotes(params.year)

  if (notes === undefined) notFound()

  return (
    <section>
      <Link
        href="/books"
        className="text-sm text-neutral-600 dark:text-neutral-400 underline underline-offset-4"
      >
        ← All years
      </Link>
      <h1 className="title font-semibold text-2xl tracking-tighter mt-4 mb-8">
        Books — {params.year}
      </h1>
      <article className="prose">
        <CustomMDX source={notes} />
      </article>
    </section>
  )
}
