import PageBanner from '../Layout/PageBanner'
import ContactUsForm from '../Components/Contact/ContactUsForm'
import aboutBanner from '../assets/about/about-banner.png'

const ContactPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="Contact LAA"
        title="Contact"
        accent="Us"
        breadcrumb="Contact Us"
        image={aboutBanner}
      />
      <ContactUsForm />
    </>
  )
}

export default ContactPage
