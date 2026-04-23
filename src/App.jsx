import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import HomeScreen from './components/home/HomeScreen.jsx'
import FeedbackScreen from './components/feedback/FeedbackScreen.jsx'
import YouthScreen from './components/youth/YouthScreen.jsx'
import EcoScreen from './components/eco/EcoScreen.jsx'
import CommunityScreen from './components/community/CommunityScreen.jsx'
import BottomNav from './components/BottomNav.jsx'

export default function App() {
  const [tab, setTab] = useState('home')

  return (
    <div className="app-stage">
      <div className="phone-frame">
        <div className="phone-screen">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              style={{ position: 'absolute', inset: 0 }}
            >
              {tab === 'home' && <HomeScreen onNavigate={setTab} />}
              {tab === 'feedback' && <FeedbackScreen />}
              {tab === 'youth' && <YouthScreen />}
              {tab === 'eco' && <EcoScreen />}
              {tab === 'community' && <CommunityScreen />}
            </motion.div>
          </AnimatePresence>
          <BottomNav active={tab} onChange={setTab} />
        </div>
      </div>
    </div>
  )
}
