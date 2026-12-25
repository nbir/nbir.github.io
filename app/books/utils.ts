import fs from 'fs'
import path from 'path'

const booksDirectory = path.join(process.cwd(), 'app', 'books', 'notes')

export function getBookYears(): string[] {
  return fs.readdirSync(booksDirectory)
    .filter((file) => /^\d{4}\.mdx$/.test(file))
    .map((file) => path.basename(file, '.mdx'))
    .sort((a, b) => b.localeCompare(a))
}

export function getBookNotes(year: string): string | undefined {
  if (!getBookYears().includes(year)) return undefined
  return fs.readFileSync(path.join(booksDirectory, `${year}.mdx`), 'utf-8').trim()
}
