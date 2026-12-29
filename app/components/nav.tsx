'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const links = [
  { href: '/kubernetes', label: 'kubernetes', external: false },
  { href: '/blog', label: 'blog', external: false },
  { href: '/books', label: 'books', external: false },
  { href: 'https://www.linkedin.com/in/nibirbora', label: 'linkedin', external: true },
  { href: '/rss', label: 'rss', external: true },
  { href: 'https://scholar.google.com/citations?user=24CLkbsAAAAJ', label: 'academia', external: true },
  { href: '/credly', label: 'credly', external: false },
]

export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className={pathname === '/' ? 'site-header site-header--sidebar' : 'site-header'}>
      <Link href="/" aria-label="Home" className="site-logo" onClick={() => setOpen(false)}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 100 100"
          width="88"
          height="88"
          aria-hidden="true"
          className="fill-black dark:fill-white hover:fill-[#8494FF] dark:hover:fill-[#8494FF] transition-colors"
        >
          <path
            d="M 10 27.5 L 10 32 14 32 L 18 32 18 54.5 L 18 77 27.5 77 L 37 77 37 59 L 37 41 45.5 41 L 54 41 54 59 L 54 77 63.5 77 L 73 77 73 50 L 73 23 41.5 23 L 10 23 10 27.5 M 81 72 L 81 77 86 77 L 91 77 91 72 L 91 67 86 67 L 81 67 81 72"
            stroke="none"
            fillRule="evenodd"
          />
        </svg>
      </Link>
      <button
        className="site-menu-toggle"
        type="button"
        aria-controls="site-nav"
        aria-expanded={open}
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        onClick={() => setOpen(!open)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M5 5L19 19M19 5L5 19" /> : <path d="M3 6H21M3 12H21M3 18H21" />}
        </svg>
      </button>
      <nav id="site-nav" aria-label="Main navigation" className="site-nav" data-open={open}>
        {links.map(({ href, label, external }) => {
          const active = !external && (pathname === href || pathname?.startsWith(href + '/'))
          return (
            <Link
              key={href}
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              aria-current={active ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          )
        })}
      </nav>
    </header>
  )
}
