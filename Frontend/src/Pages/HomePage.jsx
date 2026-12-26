import HeroCarousel from '../Components/Home/HeroCarousel'
import AboutHeritage from '../Components/Home/AboutHeritage'
import FlagshipLAF from '../Components/Home/FlagshipLAF'
import CommunityPaths from '../Components/Home/CommunityPaths'
import LeadershipSection from '../Components/Home/LeadershipSection'
import GalleryAwards from '../Components/Home/GalleryAwards'
import WhyLAASection from '../Components/Home/WhyLAASection'
import TestimonialsSection from '../Components/Home/TestimonialsSection'
import JournalSection from '../Components/Home/JournalSection'
import ExploreLAASection from '../Components/Home/ExploreLAASection'
import JoinCTASection from '../Components/Home/JoinCTASection'
import MotionReveal from '../Layout/MotionReveal'

const HomePage = () => {
  return (
    <>
      <HeroCarousel />
      <MotionReveal>
        <AboutHeritage />
      </MotionReveal>
      <MotionReveal>
        <FlagshipLAF />
      </MotionReveal>
      <MotionReveal>
        <CommunityPaths />
      </MotionReveal>
      <MotionReveal>
        <LeadershipSection />
      </MotionReveal>
      <MotionReveal>
        <GalleryAwards />
      </MotionReveal>
      <MotionReveal>
        <WhyLAASection />
      </MotionReveal>
      <MotionReveal>
        <TestimonialsSection />
      </MotionReveal>
      <MotionReveal>
        <JournalSection />
      </MotionReveal>
      <MotionReveal>
        <ExploreLAASection />
      </MotionReveal>
      <MotionReveal>
        <JoinCTASection />
      </MotionReveal>
    </>
  )
}

export default HomePage
