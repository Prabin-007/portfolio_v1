import { useEffect, useState } from 'react'

// Guide: the user's own pixel-art boy in a black hoodie (public/guide.png).
// He sits in the top-right corner and comments on whichever section you view.

// One line per section, "spoken" by the guide as you pass it.
const LINES = {
  top: "Scroll down — I'll show you around.",
  about: "Here's who you're dealing with.",
  projects: 'Stuff I have actually shipped.',
  experience: "Where I've shipped and led.",
  skills: 'The tools in my belt.',
  exploring: 'What I am leveling up next.',
  education: 'Where I am learning the craft.',
  hobbies: 'What I do when I log off.',
  contact: 'Lets Connect.',
}
const ORDER = ['top', 'about', 'projects', 'experience', 'skills', 'exploring', 'education', 'hobbies', 'contact']

export default function WebSlinger() {
  const [section, setSection] = useState('top')

  // Deterministic section tracking: the current section is the last one whose
  // top has passed the viewport's upper-middle line.
  useEffect(() => {
    const pick = () => {
      const mid = window.scrollY + window.innerHeight * 0.4
      let current = 'top'
      for (const id of ORDER) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top + window.scrollY <= mid) current = id
      }
      setSection(current)
    }
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        pick()
        ticking = false
      })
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
    <div className="slinger">
      <div className="slinger__body" aria-hidden="true">
        <img src="/guide.png" alt="" className="slinger__img" />
      </div>
      <div className="slinger__bubble" key={section} role="status" aria-live="polite">
        {LINES[section]}
      </div>
    </div>
  )
}
