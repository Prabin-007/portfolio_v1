import { useEffect, useState } from 'react'
import { profile } from '../content/profile.js'

// Sections the nav links to. The ids must match the <section id="..."> in
// Sections.jsx.
const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'exploring', label: 'Exploring' },
  { id: 'education', label: 'Education' },
  { id: 'hobbies', label: 'Hobbies' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const [active, setActive] = useState('') // id of the section in view
  const [open, setOpen] = useState(false) // mobile menu open?

  // Highlight the current section deterministically: the last section whose top
  // has passed the viewport's upper-middle line (reliable where a thin
  // IntersectionObserver band can get "stuck" on one section).
  useEffect(() => {
    const ids = SECTIONS.map((s) => s.id)
    const pick = () => {
      const mid = window.scrollY + window.innerHeight * 0.4
      let current = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top + window.scrollY <= mid) current = id
      }
      setActive(current)
    }
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => { pick(); ticking = false })
    }
    pick()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <nav className="nav" aria-label="Primary">
      <a className="nav__brand" href="#top">{profile.name}</a>

      <button
        className="nav__toggle"
        aria-expanded={open}
        aria-controls="nav-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="sr-only">Menu</span>
        <span className="nav__bars" aria-hidden="true" />
      </button>

      <ul id="nav-menu" className={`nav__list ${open ? 'is-open' : ''}`}>
        {SECTIONS.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="nav__link"
              aria-current={active === s.id ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
