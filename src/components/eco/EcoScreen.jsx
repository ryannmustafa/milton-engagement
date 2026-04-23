import { useRef } from 'react'
import { motion } from 'framer-motion'
import NavBar from '../NavBar.jsx'
import PointsCounter from './PointsCounter.jsx'
import ActionLog from './ActionLog.jsx'
import ProgressBar from './ProgressBar.jsx'

export default function EcoScreen() {
  const scrollRef = useRef(null)
  return (
    <div className="screen">
      <NavBar title="Eco Action" scrollRef={scrollRef} />
      <div className="screen-content" ref={scrollRef}>
        <motion.div
          className="eco-hero"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        >
          <div className="eyebrow">Milton for Tomorrow</div>
          <PointsCounter to={1250} />
          <div className="lbl">Community points earned</div>
        </motion.div>

        <div className="section-header">Goal</div>
        <div className="list">
          <ProgressBar value={1250} goal={2000} />
        </div>

        <div className="section-header">Recent actions</div>
        <ActionLog />

        <div className="section-footer">
          Sustainability broadens and becomes rewarding when the whole community pitches in.
        </div>
      </div>
    </div>
  )
}
