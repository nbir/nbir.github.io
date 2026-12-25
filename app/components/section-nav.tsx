'use client'

import { useEffect, useState } from 'react'

export type SectionLink = {
  id: string
  label: string
}

export function SectionNav({
  sections,
  label,
}: {
  sections: SectionLink[]
  label: string
}) {
  const [active, setActive] = useState(sections[0]?.id)

  useEffect(() => {
    let frame = 0
    const update = () => {
      const mobile = window.matchMedia('(max-width: 767px)').matches
      const offset = mobile ? 96 : 36
      let current = sections[0]?.id
      for (const { id } of sections) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= offset) {
          current = id
        }
      }
      // The final section may be too short to reach the top of the viewport.
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = sections[sections.length - 1]?.id
      }
      setActive(current)
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [sections])

  return (
    <nav className="section-nav" aria-label={label}>
      <ul>
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
