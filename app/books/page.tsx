import Link from 'next/link'
import { getBookYears } from 'app/books/utils'

export const metadata = {
  title: 'Books',
  description: 'Books I have read and the thoughts they inspired.',
}

export default function BooksPage() {
  return (
    <section>
      <h1 className="title font-semibold text-2xl tracking-tighter mb-4">Books</h1>
      <p className="text-neutral-700 dark:text-neutral-300 mb-8">
        Books I have read and the thoughts they inspired.
      </p>
      <ul className="space-y-4">
        {getBookYears().map((year) => (
          <li key={year}>
            <Link
              href={`/books/${year}`}
              className="font-medium tracking-tight underline underline-offset-4 decoration-neutral-400 hover:decoration-current"
            >
              {year}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
