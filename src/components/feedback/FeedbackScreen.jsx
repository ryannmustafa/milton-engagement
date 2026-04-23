import Header from '../Header.jsx'
import BottomNav from '../BottomNav.jsx'
import ChatFAB from '../ChatFAB.jsx'
import CommunicationType from './CommunicationType.jsx'
import InterviewSlots from './InterviewSlots.jsx'
import FeedbackTracker from './FeedbackTracker.jsx'

export default function FeedbackScreen({ onHome }) {
  return (
    <>
      <Header title="FEEDBACK" onHome={onHome} />
      <div className="phone-content">
        <div className="feedback-wrap">
          <CommunicationType />
          <InterviewSlots />
          <FeedbackTracker />
        </div>
      </div>
      <ChatFAB />
      <BottomNav active="info" />
    </>
  )
}
