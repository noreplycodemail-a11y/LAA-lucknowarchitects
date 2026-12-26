import PageBanner from '../Layout/PageBanner'
import OfficeBearers from '../Components/Team/OfficeBearers'
import ExecutiveCouncil from '../Components/Team/ExecutiveCouncil'
import CommitteesDirectory from '../Components/Team/CommitteesDirectory'
import { MEDIA } from '../data/siteData'

const TeamPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="Team LAA"
        title="Leadership, Council &"
        accent="Committees"
        description="Meet the elected office bearers, executive committee members, Intellect Council mentors, and 14 specialized functional committees."
        image={MEDIA.heroAwards}
      />
      <OfficeBearers />
      <ExecutiveCouncil />
      <CommitteesDirectory />
    </>
  )
}

export default TeamPage
