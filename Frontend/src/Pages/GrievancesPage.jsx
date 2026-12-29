import PageBanner from '../Layout/PageBanner'
import GrievancesForm from '../Components/Contact/GrievancesForm'
import aboutBanner from '../assets/about/about-banner.png'

const GrievancesPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="Member Support"
        title="Grievances"
        accent="Addressal"
        breadcrumb="Grievances Addressal"
        image={aboutBanner}
      />
      <GrievancesForm />
    </>
  )
}

export default GrievancesPage
