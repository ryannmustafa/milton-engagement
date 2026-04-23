import { useRef } from 'react'
import NavBar from '../NavBar.jsx'
import ChatFAB from '../ChatFAB.jsx'
import CommunicationType from './CommunicationType.jsx'
import InterviewSlots from './InterviewSlots.jsx'
import FeedbackTracker from './FeedbackTracker.jsx'

export default function FeedbackScreen({ onHome }) {
  const scrollRef = useRef(null)
  return (
    <div className="screen">
      <NavBar title="Feedback" scrollRef={scrollRef} />
      <div className="screen-content" ref={scrollRef}>
        <div className="section-header">Channel</div>
        <CommunicationType />

        <div className="section-header">Available interview slots</div>
        <InterviewSlots />

        <div className="section-header">My request</div>
        <FeedbackTracker />

        <div className="section-footer">
          You'll receive a notification each time the status of your request changes.
        </div>
      </div>
      <ChatFAB />
    </div>
  )
}
