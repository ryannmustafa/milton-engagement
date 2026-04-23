import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Header from '../Header.jsx'
import BottomNav from '../BottomNav.jsx'
import PartnerCalendar from './PartnerCalendar.jsx'
import InclusionGrid from './InclusionGrid.jsx'
import InfoPopup from './InfoPopup.jsx'

export default function CommunityScreen({ onHome }) {
  const [popupOpen, setPopupOpen] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setPopupOpen(true), 1600)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <Header title="COMMUNITY" onHome={onHome} />
      <div className="phone-content">
        <div className="community-wrap">
          <PartnerCalendar />
          <InclusionGrid />
          <motion.div
            className="overlay-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.95 }}
            transition={{ delay: 1.2 }}
          >
            “Access, partnership, and inclusion. All Present.”
          </motion.div>
        </div>
        <InfoPopup open={popupOpen} onClose={() => setPopupOpen(false)} />
      </div>
      <BottomNav active="info" />
    </>
  )
}
