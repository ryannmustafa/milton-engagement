import { motion } from 'framer-motion'
import Header from '../Header.jsx'
import BottomNav from '../BottomNav.jsx'
import PointsCounter from './PointsCounter.jsx'
import ActionLog from './ActionLog.jsx'
import ProgressBar from './ProgressBar.jsx'

export default function EcoScreen({ onHome }) {
  return (
    <>
      <Header title="ECO ACTION" onHome={onHome} />
      <div className="phone-content">
        <div className="eco-wrap">
          <motion.div
            className="eco-title"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span style={{ fontSize: 22 }}>🌿</span>
            Milton for Tomorrow Challenge
          </motion.div>

          <motion.div
            className="card points-card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <PointsCounter to={1250} />
            <div className="lbl">COMMUNITY POINTS</div>
          </motion.div>

          <ActionLog />
          <ProgressBar value={1250} goal={2000} />

          <motion.div
            className="overlay-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.95 }}
            transition={{ delay: 1.6 }}
          >
            “Sustainability broadens and becomes rewarding.”
          </motion.div>
        </div>
      </div>
      <BottomNav active="info" />
    </>
  )
}
