import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import HomeScreen from './components/home/HomeScreen.jsx'
import FeedbackScreen from './components/feedback/FeedbackScreen.jsx'
import YouthScreen from './components/youth/YouthScreen.jsx'
import EcoScreen from './components/eco/EcoScreen.jsx'
import CommunityScreen from './components/community/CommunityScreen.jsx'

const ORDER = ['home', 'youth', 'feedback', 'eco', 'community']

export default function App() {
  const [page, setPage] = useState('home')
  const [direction, setDirection] = useState(1)

  const navigate = (next) => {
    const fromIdx = ORDER.indexOf(page)
    const toIdx = ORDER.indexOf(next)
    setDirection(toIdx >= fromIdx ? 1 : -1)
    setPage(next)
  }

  const home = () => navigate('home')

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
  }

  return (
    <div className="app-stage">
      <div className="phone-frame">
        <div className="phone-screen">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={page}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'tween', ease: 'easeInOut', duration: 0.32 }}
              style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }}
            >
              {page === 'home' && <HomeScreen onNavigate={navigate} />}
              {page === 'feedback' && <FeedbackScreen onHome={home} />}
              {page === 'youth' && <YouthScreen onHome={home} />}
              {page === 'eco' && <EcoScreen onHome={home} />}
              {page === 'community' && <CommunityScreen onHome={home} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
