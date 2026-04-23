import { useEffect, useRef, useState } from 'react'
import NavBar from '../NavBar.jsx'
import PartnerCalendar from './PartnerCalendar.jsx'
import InclusionGrid from './InclusionGrid.jsx'
import InfoPopup from './InfoPopup.jsx'

export default function CommunityScreen() {
  const scrollRef = useRef(null)
  const [popupOpen, setPopupOpen] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setPopupOpen(true), 1400)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="screen">
      <NavBar title="Community" scrollRef={scrollRef} />
      <div className="screen-content" ref={scrollRef}>
        <div className="section-header">Schedule</div>
        <PartnerCalendar />

        <div className="section-header">Inclusion & Accessibility</div>
        <InclusionGrid />

        <div className="section-footer" style={{ textAlign: 'center', paddingTop: 20 }}>
          Access, partnership, and inclusion. All present.
        </div>
      </div>
      <InfoPopup open={popupOpen} onClose={() => setPopupOpen(false)} />
    </div>
  )
}
