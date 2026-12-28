import { useEffect, useState } from 'react'
import Pixel from './Pixel.jsx'

// Original armored villain — a hooded, metal-masked figure with green eye-slits.
// Lurks in the bottom corner and fades in once you're deep into the page.
const K = '#0b0e0b' // outline
const G = '#3a4038' // gunmetal cloak
const M = '#5a6558' // steel mask
const E = '#b7f06a' // green eyes / emblem
const T = '#8fd25f' // green trim

const SPRITE = [
  '......KKK......',
  '.....KGGGK.....',
  '....KGGGGGK....',
  '...KGGMMMGGK...',
  '...KGMMMMMGK...',
  '...KGMEMEMGK...',
  '...KGMMMMMGK...',
  '...KGGMMMGGK...',
  '..KGGGGGGGGGK..',
  '.KGGGGGGGGGGGK.',
  '.KGGGTTTTTGGGK.',
  '.KGGGTTTTTGGGK.',
  '.KGGGGGGGGGGGK.',
  '.KGGGGGGGGGGGK.',
  '.KGGGGGGGGGGGK.',
  'KGGGGGGGGGGGGGK',
  'K.KGGGGGGGGGK.K',
  '...K.K.K.K.K...',
]
const COLORS = { K, G, M, E, T }

export default function Villain() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement
      const max = el.scrollHeight - el.clientHeight
      const progress = max > 0 ? el.scrollTop / max : 0
      setShow(progress > 0.55)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={`villain ${show ? 'is-show' : ''}`} aria-hidden="true">
      <div className="villain__float">
        <Pixel rows={SPRITE} colors={COLORS} className="villain__sprite" />
      </div>
    </div>
  )
}
