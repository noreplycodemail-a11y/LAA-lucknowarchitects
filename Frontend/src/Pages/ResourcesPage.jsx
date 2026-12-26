import PageBanner from '../Layout/PageBanner'
import ResourcesLibrary from '../Components/Resources/ResourcesLibrary'
import FaqAccordion from '../Components/Resources/FaqAccordion'
import { MEDIA } from '../data/siteData'

const ResourcesPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="Library & Bylaws"
        title="Architectural"
        accent="Resources"
        description="Reference documents, constitution & bylaws, municipal notices, SCR planning briefs, and practice templates curated for members."
        image={MEDIA.heroHeritage}
      />
      <ResourcesLibrary />
      <FaqAccordion />
    </>
  )
}

export default ResourcesPage
