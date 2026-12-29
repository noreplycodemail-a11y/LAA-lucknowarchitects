import PageBanner from '../Layout/PageBanner'
import ArchitectMembershipForm from '../Components/Join/ArchitectMembershipForm'
import aboutBanner from '../assets/about/about-banner.png'

const JoinPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="Join LAA"
        title="Architect"
        accent="Membership"
        breadcrumb="Architect Membership"
        image={aboutBanner}
      />
      <ArchitectMembershipForm />
    </>
  )
}

export default JoinPage
