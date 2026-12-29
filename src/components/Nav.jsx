import { useState } from 'react'
import { profile } from '../content/profile.js'
import { useActiveSection } from '../hooks/useActiveSection.js'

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
const IDS = SECTIONS.map((s) => s.id)

export default function Nav() {
  const active = useActiveSection(IDS)
  const [open, setOpen] = useState(false) // mobile menu open?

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
