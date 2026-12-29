import PageBanner from '../Layout/PageBanner'
import PartnerDirectory from '../Components/Join/PartnerDirectory'
import aboutBanner from '../assets/about/about-banner.png'
import corp1 from '../assets/join/corp-1.jpg'
import corp2 from '../assets/join/corp-2.jpg'

const CORPORATE_MEMBERS = [
  {
    name: 'Mr. Satyam Singh',
    image: corp1,
    contact: '9205337820',
    email: 'contact@tplusply.com',
    website: 'www.tplusply.com',
    websiteHref: 'https://www.tplusply.com',
    address:
      '602, Parsvnath Planet Plaza, Vibhuti Khand, Gomti Nagar, Lucknow-226010 U.P.',
  },
  {
    name: 'Mr Rishi Chopra / Mr Yash Patel',
    image: corp2,
    contact: '7043008851 / 9909954411',
    landline: '9909959415',
    email: 'marketing@airolam.com',
    website: 'www.airolam.com',
    websiteHref: 'https://www.airolam.com',
    address: 'DALPUR VILLAGE NANANPUR, TA: PRANTIJ, DIST:S.K., GUJARAT',
  },
]

const CorporateClubPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="Join LAA"
        title="Corporate"
        accent="Club"
        breadcrumb="Corporate Club"
        image={aboutBanner}
      />
      <PartnerDirectory
        eyebrow="Annual Corporate Partners"
        heading="Corporate Club"
        accent="Members"
        subtitle="Built-environment firms and brands associated with the Lucknow Architects Association."
        ctaLabel="Join Corporate Club"
        ctaTo="/join/corporate-club/apply"
        items={CORPORATE_MEMBERS}
      />
    </>
  )
}

export default CorporateClubPage
