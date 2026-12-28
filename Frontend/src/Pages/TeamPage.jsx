import { useParams } from 'react-router-dom'
import PageBanner from '../Layout/PageBanner'
import TeamDirectoryView from '../Components/Team/TeamDirectoryView'
import JoinCTASection from '../Components/Home/JoinCTASection'
import { TEAM_CATEGORIES } from '../data/teamData'
import aboutBanner from '../assets/about/about-banner.png'

const TeamPage = () => {
  const { slug } = useParams()
  const activeCategory =
    TEAM_CATEGORIES.find((c) => c.slug === slug) || TEAM_CATEGORIES[0]

  return (
    <>
      <PageBanner
        eyebrow={`Team LAA · ${activeCategory.group}`}
        title={activeCategory.title}
        breadcrumb={activeCategory.title}
        image={aboutBanner}
      />
      <TeamDirectoryView key={activeCategory.slug} category={activeCategory} />
      <JoinCTASection />
    </>
  )
}

export default TeamPage
