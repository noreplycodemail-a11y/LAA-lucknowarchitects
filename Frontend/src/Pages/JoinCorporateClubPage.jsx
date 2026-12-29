import PageBanner from '../Layout/PageBanner'
import CorporateMitraForm from '../Components/Join/CorporateMitraForm'
import aboutBanner from '../assets/about/about-banner.png'

const JoinCorporateClubPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="Corporate Club"
        title="Join Corporate"
        accent="Club"
        breadcrumb="Join Corporate Club"
        image={aboutBanner}
      />
      <CorporateMitraForm variant="corporate" />
    </>
  )
}

export default JoinCorporateClubPage
