import PageBanner from '../Layout/PageBanner'
import LafFeature from '../Components/Events/LafFeature'
import EventsFilterGrid from '../Components/Events/EventsFilterGrid'
import { MEDIA } from '../data/siteData'

const EventsPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="Calendar & LAF"
        title="Events, Festivals &"
        accent="Sessions"
        description="Explore the Lucknow Architecture Festival (LAF 3.0), knowledge sessions, heritage walks, exhibitions, and annual community tournaments."
        image={MEDIA.heroFestival}
      />
      <LafFeature />
      <EventsFilterGrid />
    </>
  )
}

export default EventsPage
