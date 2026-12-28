import PageBanner from '../Layout/PageBanner'
import GalleryArchive from '../Components/Gallery/GalleryArchive'
import AwardsShowcase from '../Components/Gallery/AwardsShowcase'
import JoinCTASection from '../Components/Home/JoinCTASection'
import aboutBanner from '../assets/about/about-banner.png'

const GalleryPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="Visual Archive · 2020 – 2026"
        title="Gallery &"
        accent="Awards"
        breadcrumb="Gallery & Awards"
        image={aboutBanner}
      />
      <GalleryArchive />
      <AwardsShowcase />
      <JoinCTASection />
    </>
  )
}

export default GalleryPage
