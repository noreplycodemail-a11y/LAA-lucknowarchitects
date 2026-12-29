import PageBanner from '../Layout/PageBanner'
import FindJobForm from '../Components/Contact/FindJobForm'
import aboutBanner from '../assets/about/about-banner.png'

const FindJobPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="Careers at LAA"
        title="Find a Job /"
        accent="Internship"
        breadcrumb="Find a Job / Internship"
        image={aboutBanner}
      />
      <FindJobForm />
    </>
  )
}

export default FindJobPage
