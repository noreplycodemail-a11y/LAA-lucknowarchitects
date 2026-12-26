import PageBanner from '../Layout/PageBanner'
import MembershipTiers from '../Components/Join/MembershipTiers'
import ApplicationForm from '../Components/Join/ApplicationForm'
import MemberDirectory from '../Components/Join/MemberDirectory'
import { MEDIA } from '../data/siteData'

const JoinPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="Membership & Directory"
        title="Join the LAA"
        accent="Fraternity"
        description="Become part of Lucknow’s premier architects association — connect with 500+ practitioners, access LAF priority passes, and contribute to urban policy."
        image={MEDIA.heroModern}
      />
      <MembershipTiers />
      <ApplicationForm />
      <MemberDirectory />
    </>
  )
}

export default JoinPage
