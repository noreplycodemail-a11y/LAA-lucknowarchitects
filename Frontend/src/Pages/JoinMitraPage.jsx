import PageBanner from '../Layout/PageBanner'
import CorporateMitraForm from '../Components/Join/CorporateMitraForm'
import aboutBanner from '../assets/about/about-banner.png'

const JoinMitraPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="MITRA Membership"
        title="Join"
        accent="Mitra"
        breadcrumb="Join Mitra"
        image={aboutBanner}
      />
      <CorporateMitraForm variant="mitra" />
    </>
  )
}

export default JoinMitraPage
