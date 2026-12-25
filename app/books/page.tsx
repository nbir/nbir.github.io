import { CustomMDX } from 'app/components/mdx'
import { SectionNav } from 'app/components/section-nav'
import { getBookYears, getBookNotes } from 'app/books/utils'

export const metadata = {
  title: 'Books',
  description: 'Books I have read and the thoughts they inspired.',
  alternates: { canonical: '/books' },
}

export default function BooksPage() {
  const years = getBookYears()

  return (
    <div className="section-layout">
      <header className="section-heading">
        <h1 className="title font-semibold text-2xl tracking-tighter mb-4">Books</h1>
        <p className="text-neutral-700 dark:text-neutral-300">
          Books I have read and the thoughts they inspired.
        </p>
      </header>
      <SectionNav label="Reading years" sections={years.map((year) => ({ id: year, label: year }))} />
      <div className="section-content">
        {years.map((year) => (
          <section className="book-year" key={year} id={year} aria-labelledby={`year-title-${year}`}>
            <h2 className="book-year-title" id={`year-title-${year}`}>{year}</h2>
            <article className="prose books-notes">
              <CustomMDX source={getBookNotes(year) ?? ''} headingIdPrefix={`${year}-`} headingLevelOffset={1} />
            </article>
          </section>
        ))}
      </div>
    </div>
  )
}
