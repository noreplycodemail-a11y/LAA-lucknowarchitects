import PageBanner from '../Layout/PageBanner'
import CompetitionsGrid from '../Components/Competitions/CompetitionsGrid'
import JoinCTASection from '../Components/Home/JoinCTASection'
import aboutBanner from '../assets/about/about-banner.png'

const CompetitionsPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="LAF & Design Briefs"
        title="Design"
        accent="Competitions"
        breadcrumb="Competitions"
        image={aboutBanner}
      />
      <CompetitionsGrid />
      <JoinCTASection />
    </>
  )
}

export default CompetitionsPage
