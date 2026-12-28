import EventsVideoHero from '../Components/Events/EventsVideoHero'
import FlagshipLAF from '../Components/Home/FlagshipLAF'
import PastEventsGrid from '../Components/Events/PastEventsGrid'
import JoinCTASection from '../Components/Home/JoinCTASection'
import MotionReveal from '../Layout/MotionReveal'

const EventsPage = () => {
  return (
    <>
      <EventsVideoHero />
      <MotionReveal>
        <PastEventsGrid />
      </MotionReveal>
      <MotionReveal>
        <FlagshipLAF />
      </MotionReveal>
      <MotionReveal>
        <JoinCTASection />
      </MotionReveal>
    </>
  )
}

export default EventsPage
