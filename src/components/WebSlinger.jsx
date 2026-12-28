import { useEffect, useRef, useState } from 'react'
import Pixel from './Pixel.jsx'

// Original pixel "web-slinger" — a masked hero (NOT a trademarked character)
// that hangs from two web strands in the top corner, sways, fires a web on
// scroll, and shows a speech bubble about whichever section you're viewing.

const K = '#3a0c12' // dark crimson outline
const C = '#c23844' // crimson suit
const D = '#8f2630' // darker crimson (chest panel)
const E = '#eef2f0' // bone eye lenses

// Original web-slinger, hanging HEAD-DOWN: feet and the web anchor at the top,
// the masked head with two eye lenses at the base.
const SPRITE = [
  '....KK...KK....',
  '....KCK.KCK....',
  '.....KC.CK.....',
  '.....KCCCK.....',
  '....KCCCCCK....',
  '....KCCCCCK....',
  '....KCDDDCK....',
  '...KCCDDDCCK...',
  '...KCCCCCCCK...',
  '..KKCCCCCCCKK..',
  '.KC.KCCCCCK.CK.',
  '.KC.KCCCCCK.CK.',
  '.KC.KEECEEK.CK.',
  '.KC.KEECEEK.CK.',
  '.KC.KCCCCCK.CK.',
  '..C.KCCCCCK.C..',
  '.....KCCCK.....',
  '......KCK......',
  '.......K.......',
]
const COLORS = { K, C, D, E }

// One line per section, "spoken" by the hero as you pass it.
const LINES = {
  top: "Scroll down — I'll show you around.",
  about: "Here's who you're dealing with.",
  projects: 'Stuff I have actually shipped.',
  skills: 'The tools in my belt.',
  education: 'Where I am learning the craft.',
  hobbies: 'What I do when I log off.',
  contact: 'Say hi — I do not bite.',
}
const ORDER = ['top', 'about', 'projects', 'skills', 'education', 'hobbies', 'contact']

export default function WebSlinger() {
  const rootRef = useRef(null)
  const shotRef = useRef(null)
  const [section, setSection] = useState('top')

  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Track which section is in view, to pick the speech-bubble line.
  useEffect(() => {
    const ids = ORDER.filter((id) => id !== 'top')
    const els = [document.getElementById('top'), ...ids.map((id) => document.getElementById(id))].filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setSection(e.target.id === 'top' ? 'top' : e.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Web-shoot + a little descent as you scroll (throttled with rAF).
  useEffect(() => {
    if (reduce) return
    const root = rootRef.current
    let ticking = false
    let lastShot = 0
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        root.style.setProperty('--sc', String(Math.min(window.scrollY / 1200, 1)))
        const now = performance.now()
        if (now - lastShot > 450) {
          lastShot = now
          const s = shotRef.current
          if (s) {
            s.classList.remove('is-fire')
            void s.offsetWidth // restart the keyframe
            s.classList.add('is-fire')
          }
        }
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [reduce])

  return (
    <div className="slinger" ref={rootRef}>
      <div className="slinger__hang" aria-hidden="true">
        <span className="slinger__web" />
        <span className="slinger__shot" ref={shotRef} />
        <div className="slinger__body">
          <Pixel rows={SPRITE} colors={COLORS} className="slinger__sprite" />
        </div>
      </div>
      <div className="slinger__bubble" key={section} role="status" aria-live="polite">
        {LINES[section]}
      </div>
    </div>
  )
}
