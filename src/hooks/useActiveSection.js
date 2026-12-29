import { useEffect, useState } from 'react'

// Returns the id of the section being read: the last one in `ids` whose top has
// passed a line 40% down the screen. '' while none has.
// Pass a constant array defined outside the component, in page order.
export function useActiveSection(ids) {
  const [active, setActive] = useState('')

  useEffect(() => {
    let frame = 0
    const pick = () => {
      frame = 0
      const line = window.innerHeight * 0.4
      let current = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      setActive(current)
    }
    // At most one measurement per frame, however often scroll fires.
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(pick)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [ids])

  return active
}
