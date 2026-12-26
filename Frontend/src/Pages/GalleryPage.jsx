import PageBanner from '../Layout/PageBanner'
import GalleryArchive from '../Components/Gallery/GalleryArchive'
import AwardsShowcase from '../Components/Gallery/AwardsShowcase'
import { MEDIA } from '../data/siteData'

const GalleryPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="Visual Archive"
        title="Gallery &"
        accent="Awards"
        description="A curated showcase of award-winning architecture, exhibition photography, heritage studies, and milestone gatherings from across Lucknow."
        image={MEDIA.courtyardProject}
      />
      <GalleryArchive />
      <AwardsShowcase />
    </>
  )
}

export default GalleryPage
