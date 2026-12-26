import PageBanner from '../Layout/PageBanner'
import ContactChannels from '../Components/Contact/ContactChannels'
import InquiryForm from '../Components/Contact/InquiryForm'
import { MEDIA } from '../data/siteData'

const ContactPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="Secretariat"
        title="Contact &"
        accent="Partnerships"
        description="Reach the Lucknow Architects Association office at 2/75A, Vibhuti Khand, Gomti Nagar, Lucknow-226010 for inquiries, memberships, and sponsorships."
        image={MEDIA.heroAwards}
      />
      <ContactChannels />
      <InquiryForm />
    </>
  )
}

export default ContactPage
