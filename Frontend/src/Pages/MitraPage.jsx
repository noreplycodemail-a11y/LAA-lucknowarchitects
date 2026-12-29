import PageBanner from '../Layout/PageBanner'
import PartnerDirectory from '../Components/Join/PartnerDirectory'
import aboutBanner from '../assets/about/about-banner.png'
import mitra1 from '../assets/join/mitra-1.jpg'
import mitra2 from '../assets/join/mitra-2.jpg'
import mitra3 from '../assets/join/mitra-3.jpg'
import mitra4 from '../assets/join/mitra-4.jpg'
import mitra5 from '../assets/join/mitra-5.jpg'

const MITRA_MEMBERS = [
  {
    name: 'Mr. PRATEEK SINGH',
    image: mitra1,
    contact: '9918900000',
    email: 'sales@stjinfra.com',
    website: 'www.stjinfra.com',
    websiteHref: 'https://www.stjinfra.com',
    address:
      '4/216 B VISHAL KHAND GOMTI NAGAR LUCKNOW-226010 UTTER PRADESH.',
  },
  {
    name: 'Mr. RAJEEV GUPTA',
    image: mitra2,
    contact: '9839442205',
    email: 'helpdesk.srki@gmail.com',
    address:
      'C-182, YOJANA NO.-1, ISPAT NAGAR KANPUR, KANPUR NAGAR-208020 UTTER PRADESH.',
  },
  {
    name: 'Mr. DIWAKAR MISHRA',
    image: mitra3,
    contact: '9935105322',
    email: 'marketing@creativebuilding.in',
    website: 'www.creativebuilding.co.in',
    websiteHref: 'https://www.creativebuilding.co.in',
    address:
      '891, MURLIPUR GOYAL, BEHIND TATA TELCO, DEVA ROAD, LUCKNOW-226022, UTTER PRADESH.',
  },
  {
    name: 'Mr. ANURAG AGARWAL',
    image: mitra4,
    contact: '9839122490',
    address: '102/25, SHIVAJI MARG, LUCKNOW-226018 UTTER PRADESH.',
  },
  {
    name: 'Mr. Ram pratapsingh / Madhavagrahari',
    image: mitra5,
    contact: '8417932619 / 8181813754',
    email: 'rampratap.singh@nakodatmt.com',
    website: 'www.nakodagroup.com',
    websiteHref: 'https://www.nakodagroup.com',
    address:
      'In front of royal city, Aurangabadjagir, Bijnaur road Lucknow - 226008',
  },
]

const MitraPage = () => {
  return (
    <>
      <PageBanner
        eyebrow="Join LAA"
        title="MITRA"
        accent="Network"
        breadcrumb="Mitra"
        image={aboutBanner}
      />
      <PartnerDirectory
        eyebrow="Allied Partners & Associates"
        heading="MITRA"
        accent="Members"
        subtitle="A network of partners and allied professionals supporting and growing with LAA."
        ctaLabel="Join Mitra"
        ctaTo="/join/mitra/apply"
        items={MITRA_MEMBERS}
      />
    </>
  )
}

export default MitraPage
