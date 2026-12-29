import PageBanner from '../Layout/PageBanner'
import MembersListView from '../Components/Join/MembersListView'
import aboutBanner from '../assets/about/about-banner.png'

const MembersListPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="Registered Members"
        title="Members"
        accent="List"
        breadcrumb="Members List"
        image={aboutBanner}
      />
      <MembersListView />
    </>
  )
}

export default MembersListPage
