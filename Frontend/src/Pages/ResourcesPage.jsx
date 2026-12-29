import PageBanner from '../Layout/PageBanner'
import ResourcesLibrary from '../Components/Resources/ResourcesLibrary'
import FaqAccordion from '../Components/Resources/FaqAccordion'
import JoinCTASection from '../Components/Home/JoinCTASection'
import aboutBanner from '../assets/about/about-banner.png'

const ResourcesPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="Acts, By Laws & Links"
        title="Resources"
        breadcrumb="Resources"
        image={aboutBanner}
      />
      <ResourcesLibrary />
      <FaqAccordion />
      <JoinCTASection />
    </>
  )
}

export default ResourcesPage
