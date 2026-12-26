import PageBanner from '../Layout/PageBanner'
import AboutStory from '../Components/About/AboutStory'
import LeadershipTable from '../Components/About/LeadershipTable'
import WhyLAASection from '../Components/Home/WhyLAASection'
import TestimonialsSection from '../Components/Home/TestimonialsSection'
import JoinCTASection from '../Components/Home/JoinCTASection'
import MotionReveal from '../Layout/MotionReveal'
import aboutBanner from '../assets/about/about-banner.png'

const AboutPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="Lucknow Architects Association"
        title="About"
        accent="Us"
        breadcrumb="About Us"
        image={aboutBanner}
      />
      <MotionReveal>
        <AboutStory />
      </MotionReveal>
      <MotionReveal>
        <LeadershipTable />
      </MotionReveal>
      <MotionReveal>
        <WhyLAASection />
      </MotionReveal>
      <MotionReveal>
        <TestimonialsSection />
      </MotionReveal>
      <MotionReveal>
        <JoinCTASection />
      </MotionReveal>
    </>
  )
}

export default AboutPage
