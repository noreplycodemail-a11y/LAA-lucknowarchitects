import PageBanner from '../Layout/PageBanner'
import OfferJobForm from '../Components/Contact/OfferJobForm'
import aboutBanner from '../assets/about/about-banner.png'

const OfferJobPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="Careers at LAA"
        title="Offer a Job /"
        accent="Internship"
        breadcrumb="Offer a Job / Internship"
        image={aboutBanner}
      />
      <OfferJobForm />
    </>
  )
}

export default OfferJobPage
