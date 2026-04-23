import { useEffect, useRef, useState } from 'react'
import { BackChevron } from './Icons.jsx'

export default function NavBar({ title, onBack, scrollRef, children }) {
  const [scrolled, setScrolled] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const el = scrollRef?.current
    if (!el) return
    const onScroll = () => setScrolled(el.scrollTop > 8)
    el.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => el.removeEventListener('scroll', onScroll)
  }, [scrollRef])

  return (
    <div ref={ref} className={`nav-bar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-bar-row">
        {onBack && (
          <button className="nav-back" onClick={onBack}>
            <BackChevron />
            <span>Home</span>
          </button>
        )}
        <span className="nav-compact-title">{title}</span>
      </div>
      {children || <div className="large-title">{title}</div>}
    </div>
  )
}
