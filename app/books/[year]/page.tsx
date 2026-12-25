import LegacyRedirect from './legacy-redirect'
import { getBookYears } from 'app/books/utils'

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
    alternates: { canonical: '/books' },
    robots: { index: false, follow: true },
  }
}

export default function BookYearPage({ params }: Props) {
  return <LegacyRedirect year={params.year} />
}
