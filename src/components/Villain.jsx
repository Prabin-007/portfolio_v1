import { useEffect, useState } from 'react'

// Ally: the user's pixel-art snow leopard (public/ally.png). It prowls into the
// bottom-left corner once you're deep in the page and cheers you toward Contact.
// (Kept the file/class name "villain" to avoid churn; it is now a friendly ally.)
export default function Villain() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      // Appear only once the Contact section (the last page) is in view.
      const c = document.getElementById('contact')
      setShow(!!c && c.getBoundingClientRect().top < window.innerHeight * 0.7)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div className={`villain ${show ? 'is-show' : ''}`} aria-hidden="true">
      <div className="villain__bubble">
        Finally — a worthy developer. Our commits will be legendary. Contact me.
      </div>
      <div className="villain__float">
        <img src="/ally.png" alt="" className="villain__img" />
      </div>
    </div>
  )
}
