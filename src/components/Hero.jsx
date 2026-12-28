import { useEffect, useRef, useState } from 'react'
import { profile } from '../content/profile.js'

// The hero IS the title screen. On the first visit this session it plays one
// short boot sequence (frame draws in, name wipes on, load bar fills, Enter
// arms); after that it renders the final state at once. The whole thing is
// skippable and honours reduced-motion.
const STORAGE_KEY = 'booted'

export default function Hero() {
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // "booting" is true only on the first visit of the session, and never when
  // the visitor asked for reduced motion.
  const [booting, setBooting] = useState(() => {
    if (reduce) return false
    return typeof window !== 'undefined' && !sessionStorage.getItem(STORAGE_KEY)
  })
  const [progress, setProgress] = useState(booting ? 0 : 100)
  const raf = useRef(0)

  function finish() {
    if (typeof window !== 'undefined') sessionStorage.setItem(STORAGE_KEY, '1')
    cancelAnimationFrame(raf.current)
    setProgress(100)
    setBooting(false)
  }

  useEffect(() => {
    if (!booting) return

    // Count the load bar up over ~1.3s. The percentage is real boot progress,
    // so showing it in a mono readout is data, not decoration.
    const DURATION = 1300
    const start = performance.now()
    const tick = (now) => {
      const pct = Math.min(((now - start) / DURATION) * 100, 100)
      setProgress(pct)
      if (pct < 100) raf.current = requestAnimationFrame(tick)
      else sessionStorage.setItem(STORAGE_KEY, '1')
    }
    raf.current = requestAnimationFrame(tick)

    // Any key or click skips straight to the end.
    const skip = () => finish()
    window.addEventListener('keydown', skip)
    window.addEventListener('pointerdown', skip)
    return () => {
      cancelAnimationFrame(raf.current)
      window.removeEventListener('keydown', skip)
      window.removeEventListener('pointerdown', skip)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [booting])

  return (
    <header id="top" className={`hero ${booting ? 'hero--boot' : ''}`}>
      <div className="hero__bezel">
        {/* registration ticks — the machined corner detail */}
        <span className="tick tick--tl" aria-hidden="true" />
        <span className="tick tick--br" aria-hidden="true" />

        <p className="hero__role">{profile.role}</p>

        <h1 className="hero__name">
          <span className="hero__name-inner">{profile.name}</span>
        </h1>

        <div className="hero__rule" aria-hidden="true" />

        <p className="hero__tagline">{profile.tagline}</p>

        <div className="hero__load" role="group" aria-label="Loading">
          <div className="hero__track">
            <div className="hero__fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="hero__readout">
            <span>Loading portfolio</span>
            <span className="hero__pct">{Math.round(progress)}%</span>
          </div>
        </div>

        <a className="button hero__enter" href="#projects">Enter</a>
      </div>
    </header>
  )
}
