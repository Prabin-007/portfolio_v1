import { useEffect, useState } from 'react'
import { profile } from '../content/profile.js'

// How long the loading bar takes, in milliseconds.
const LOAD_MS = 3000

// The hero is the title screen. On every page load the bar fills from 0 to
// 100%, then the Enter button appears. Any key or click skips it. The bar is a
// timed intro, not a measure of real downloads.
export default function Hero() {
  // Visitors who ask their system for reduced motion skip the intro.
  const [progress, setProgress] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 100 : 0,
  )
  const loading = progress < 100

  useEffect(() => {
    if (!loading) return
    let frame
    let start
    const tick = (now) => {
      start ??= now
      const t = Math.min((now - start) / LOAD_MS, 1)
      // Ease in and out, so it speeds up and then settles like a real loader.
      setProgress(100 * t * t * (3 - 2 * t))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    const skip = () => setProgress(100)
    window.addEventListener('keydown', skip)
    window.addEventListener('pointerdown', skip)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('keydown', skip)
      window.removeEventListener('pointerdown', skip)
    }
  }, [loading])

  return (
    <header id="top" className={`hero ${loading ? 'hero--boot' : ''}`}>
      <div className="hero__inner">
        <p className="hero__role">{profile.role}</p>
        <h1 className="hero__name">
          <span className="hero__name-inner">{profile.name}</span>
        </h1>
        <div className="hero__rule" aria-hidden="true" />
        <p className="hero__tagline">{profile.tagline}</p>

        <div className="hero__load" aria-hidden="true">
          <div className="hero__track">
            <div className="hero__fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="hero__readout">
            <span>{loading ? 'Loading portfolio' : 'Ready'}</span>
            <span className="hero__pct">{Math.floor(progress)}%</span>
          </div>
        </div>

        <a className="button hero__enter" href="#projects">Enter</a>
      </div>
    </header>
  )
}
