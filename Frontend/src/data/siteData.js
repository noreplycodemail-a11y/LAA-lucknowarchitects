import heroHeritage from '../assets/hero-heritage.jpg'
import heroModern from '../assets/hero-modern.jpg'
import heroFestival from '../assets/hero-festival.jpg'
import heroAwards from '../assets/hero-awards.jpg'
import studioEditorial from '../assets/studio-editorial.jpg'
import courtyardProject from '../assets/courtyard-project.jpg'
import prashantPhoto from '../assets/team/Office Bearers/Ar. PRASHANT PAL SINGH.webp'
import repunjayPhoto from '../assets/team/Office Bearers/Ar. Repunjay Patel.png'
import avinashPhoto from '../assets/team/Office Bearers/Ar. AVINASH GHAI.webp'
import naveenPhoto from '../assets/team/Office Bearers/Ar. NAVEEN SINGH.webp'
import rahulPhoto from '../assets/team/Office Bearers/Ar. Rahul Jadon.webp'
import ashutoshPhoto from '../assets/team/Office Bearers/ashutosh.jpeg'
import pushpendraPhoto from '../assets/team/Office Bearers/Ar. Pushpendra Kumar.webp'

export const MEDIA = {
  heroHeritage,
  heroModern,
  heroFestival,
  heroAwards,
  studioEditorial,
  courtyardProject,
}

export const HERO_SLIDES = [
  {
    id: '01',
    eyebrow: 'Heritage & Identity · Est. 1968',
    titleTop: 'Architects',
    titleAccent: 'Inspire Communities',
    description:
      'For over five decades, the Lucknow Architects Association has united visionaries, educators, and practitioners to shape sustainable urbanism across Uttar Pradesh.',
    primaryCta: { label: 'Explore About LAA', to: '/about' },
    secondaryCta: { label: 'Become a Member', to: '/join' },
    image: heroHeritage,
    alt: 'Rumi Darwaza in Lucknow illuminated at twilight with subtle architectural blueprint elevation lines',
    caption: 'Awadhi Heritage × Contemporary Elevation',
  },
  {
    id: '02',
    eyebrow: 'Events & Gatherings',
    titleTop: 'Celebrating',
    titleAccent: 'Architecture Together',
    description:
      'From the flagship Lucknow Architecture Festival and exhibitions to cultural evenings and sports tournaments — discover what is happening across the LAA community.',
    primaryCta: { label: 'Explore Events', to: '/events' },
    secondaryCta: { label: 'View Gallery', to: '/gallery' },
    image: heroAwards,
    alt: 'Evening architectural design awards gala in a Lucknow heritage sandstone courtyard with exhibition easels',
    caption: 'LAA Annual Awards & Courtyard Gala',
  },
  {
    id: '03',
    eyebrow: 'Design Dialogue · LAF',
    titleTop: 'Shaping the',
    titleAccent: 'Next Urban Chapter',
    description:
      'Bringing together civic leaders, policymakers, industry pioneers, and young architects for bold conversations on the State Capital Region and climate-responsive design.',
    primaryCta: { label: 'Discover LAF', to: '/events#laf' },
    secondaryCta: { label: 'Read Journal', to: '/blog' },
    image: heroFestival,
    alt: 'Contemporary architecture festival keynote auditorium and spotlighted architectural scale models',
    caption: 'Lucknow Architecture Festival Keynote Series',
  },
  {
    id: '04',
    eyebrow: 'Contemporary Craft',
    titleTop: 'Building With',
    titleAccent: 'Purpose & Permanence',
    description:
      'Championing material honesty, regional climate intelligence, and architectural excellence that elevates everyday life across Gomti Nagar and historic Lucknow.',
    primaryCta: { label: 'Member Directory', to: '/join#directory' },
    secondaryCta: { label: 'Browse Resources', to: '/resources' },
    image: heroModern,
    alt: 'Contemporary architectural pavilion at blue hour with cantilevered concrete roof and glowing brass jali screens',
    caption: 'Modern Civic Pavilion Study',
  },
]

export const TICKER_ITEMS = [
  'Est. Late 1960s · Lucknow, U.P.',
  'Lucknow Architecture Festival (LAF 3.0)',
  'State Capital Region Urban Dialogue',
  'Knowledge Sessions & CPD Workshops',
  'Heritage Conservation & Advocacy',
  'Student Mentorship & Edu-Formation',
  'LAA Social Responsibility (LSR)',
  'Annual Sports & Cultural Meets',
]

export const IMPACT_STATS = [
  {
    value: '1968',
    label: 'Founded Era',
    detail: 'Five+ decades of institutional legacy in Lucknow',
  },
  {
    value: '500+',
    label: 'Member Architects',
    detail: 'Verified principals, academics & emerging practitioners',
  },
  {
    value: '14',
    label: 'Active Committees',
    detail: 'Focused on policy, education, culture & social impact',
  },
  {
    value: '120+',
    label: 'Events & Talks',
    detail: 'Festivals, seminars, exhibitions & sports conclaves',
  },
]

export const ABOUT_PILLARS = [
  {
    number: '01',
    title: 'Advocacy & Policy Voice',
    description:
      'Representing the fraternity before municipal bodies, development authorities, and U.P. State Capital Region planning forums.',
  },
  {
    number: '02',
    title: 'Knowledge & Mentorship',
    description:
      'Continuous learning through keynote seminars, studio visits, technical clinics, and student-focused edu-formation programs.',
  },
  {
    number: '03',
    title: 'Heritage & Future Balance',
    description:
      'Safeguarding Awadhi architectural identity while advancing sustainable, low-carbon, contemporary urban solutions.',
  },
  {
    number: '04',
    title: 'Fellowship & Community',
    description:
      'Building lifelong bonds across practices through cultural evenings, family gatherings, cricket tournaments, and LSR outreach.',
  },
]

export const EVENTS_DATA = [
  {
    id: 'laf-3',
    category: 'Festival',
    status: 'Upcoming Event',
    dateDay: '22',
    dateMonth: 'JAN',
    dateYear: '2027',
    title: 'LAF 3.0 Celebrating Architecture',
    location: 'Bharat Ratna Shri Atal Bihari Vajpayee Ekana Cricket Stadium, Lucknow',
    excerpt:
      'Expressway Pradesh, Vision 2047 – Designing the Future. The festival that brings Lucknow’s architects, designers, students and building-industry partners together.',
    image: heroFestival,
  },
  {
    id: 'heritage-walk',
    category: 'Knowledge',
    status: 'Upcoming',
    dateDay: '28',
    dateMonth: 'JAN',
    dateYear: '2027',
    title: 'Awadhi Lime Plaster & Jali Conservation Clinic',
    location: 'Old Lucknow Heritage Precinct',
    excerpt:
      'Hands-on field workshop documenting traditional lakhori brickwork, passive ventilation, and adaptive reuse strategies.',
    image: heroHeritage,
  },
  {
    id: 'awards-night',
    category: 'Awards',
    status: 'Annual',
    dateDay: '19',
    dateMonth: 'MAR',
    dateYear: '2027',
    title: 'LAA Excellence in Architecture Awards Gala',
    location: 'Residency Lawns & Heritage Courtyard',
    excerpt:
      'Honoring landmark residential, civic, hospitality, and interior projects shaping the contemporary skyline of Uttar Pradesh.',
    image: heroAwards,
  },
  {
    id: 'scr-symposium',
    category: 'Knowledge',
    status: 'Registration Open',
    dateDay: '06',
    dateMonth: 'FEB',
    dateYear: '2027',
    title: 'State Capital Region (SCR) Urban Mobility Forum',
    location: 'LAA Secretariat Hall, Vibhuti Khand',
    excerpt:
      'Collaborative dialogue bringing urban planners, engineers, and civic officials together on transit-oriented growth.',
    image: heroModern,
  },
  {
    id: 'studio-showcase',
    category: 'Exhibition',
    status: 'Featured',
    dateDay: '22',
    dateMonth: 'FEB',
    dateYear: '2027',
    title: 'Young Practices & Material Innovation Showcase',
    location: 'Gomti Nagar Design Pavilion',
    excerpt:
      'Curated exhibition of scale models, terracotta prototypes, and climate-responsive prototypes by emerging studios.',
    image: studioEditorial,
  },
  {
    id: 'cricket-cup',
    category: 'Community',
    status: 'Fellowship',
    dateDay: '11',
    dateMonth: 'JAN',
    dateYear: '2027',
    title: 'Annual Architects Fellowship Cricket Tournament',
    location: 'Ekana Sports Complex Grounds',
    excerpt:
      'Friendly inter-chapter championship celebrating camaraderie among architects, consultants, and partner associations.',
    image: courtyardProject,
  },
]

export const LEADERSHIP_TEAM = [
  {
    name: 'Ar. Prashant Pal Singh',
    role: 'Immediate Past President',
    tenure: 'Advisory',
    initials: 'PS',
    photo: prashantPhoto,
    focus: 'Continuity, LAF Legacy & Policy Dialogues',
  },
  {
    name: 'Ar. Repunjay Patel',
    role: 'President',
    tenure: 'Office Bearer',
    initials: 'RP',
    photo: repunjayPhoto,
    focus: 'Strategic Vision & Institutional Growth',
  },
  {
    name: 'Ar. Avinash Ghai',
    role: 'Vice President',
    tenure: 'Office Bearer',
    initials: 'AG',
    photo: avinashPhoto,
    focus: 'Programs, Outreach & Partnerships',
  },
  {
    name: 'Ar. Ashutosh Verma',
    role: 'General Secretary',
    tenure: 'Office Bearer',
    initials: 'AV',
    photo: ashutoshPhoto,
    focus: 'Governance, Secretariat & Member Affairs',
  },
  {
    name: 'Ar. Rahul Jadon',
    role: 'Joint Secretary',
    tenure: 'Office Bearer',
    initials: 'RJ',
    photo: rahulPhoto,
    focus: 'Event Execution & Member Engagement',
  },
  {
    name: 'Ar. Pushpendra Kumar',
    role: 'Joint Secretary',
    tenure: 'Office Bearer',
    initials: 'PK',
    photo: pushpendraPhoto,
    focus: 'Coordination, Directory & Records',
  },
  {
    name: 'Ar. Naveen Singh',
    role: 'Treasurer',
    tenure: 'Office Bearer',
    initials: 'NS',
    photo: naveenPhoto,
    focus: 'Finance, Stewardship & Operations',
  },
]

export const COMMITTEES = [
  { name: 'Academic & Edu-Formation', code: 'C-01', tag: 'Education' },
  { name: 'Govt. Interaction & Practice', code: 'C-02', tag: 'Policy' },
  { name: 'Cultural & Exhibition', code: 'C-03', tag: 'Culture' },
  { name: 'Editorial & Publications', code: 'C-04', tag: 'Media' },
  { name: 'LAA Social Responsibility (LSR)', code: 'C-05', tag: 'Impact' },
  { name: 'Event Management', code: 'C-06', tag: 'Events' },
  { name: 'Legal & Professional Ethics', code: 'C-07', tag: 'Governance' },
  { name: 'Sports & Fellowship', code: 'C-08', tag: 'Community' },
  { name: 'Membership & Directory', code: 'C-09', tag: 'Network' },
  { name: 'Hospitality & Welfare', code: 'C-10', tag: 'Care' },
  { name: 'Protocol & Media Relations', code: 'C-11', tag: 'Press' },
  { name: 'Spouse & Family Wing', code: 'C-12', tag: 'Community' },
]

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Lucknow Courtyard Residence Study',
    category: 'Award Shortlist',
    year: '2026',
    architect: 'Contemporary North India Typology',
    image: courtyardProject,
    span: 'lg:col-span-7 lg:row-span-2',
    description:
      'Double-height brick and board-formed concrete atrium filtered through geometric terracotta jali screens for natural passive cooling.',
  },
  {
    id: 'g2',
    title: 'Heritage Twilight Gala & Exhibition',
    category: 'Awards Gala',
    year: '2026',
    architect: 'LAA Annual Conclave',
    image: heroAwards,
    span: 'lg:col-span-5',
    description:
      'Exhibition boards displayed inside an illuminated Awadhi courtyard celebrating regional craft and contemporary practice.',
  },
  {
    id: 'g3',
    title: 'Studio Process & Material Craft',
    category: 'Exhibition',
    year: '2026',
    architect: 'Member Studios Archive',
    image: studioEditorial,
    span: 'lg:col-span-5',
    description:
      'Working models, limestone samples, brass drafting instruments, and rolled elevations prepared for the annual design jury.',
  },
  {
    id: 'g4',
    title: 'Brass Jali Civic Pavilion',
    category: 'Civic Design',
    year: '2026',
    architect: 'Gomti Nagar Urban Study',
    image: heroModern,
    span: 'lg:col-span-4',
    description:
      'A serene cantilevered concrete pavilion wrapped in perforated brass screens reflecting over a quiet dusk water court.',
  },
  {
    id: 'g5',
    title: 'LAF Keynote & Scale Model Hall',
    category: 'Festival',
    year: '2026',
    architect: 'Lucknow Architecture Festival',
    image: heroFestival,
    span: 'lg:col-span-4',
    description:
      'Architects, students, and industry partners gathering around spotlighted urban masterplan models during evening sessions.',
  },
  {
    id: 'g6',
    title: 'Rumi Darwaza Proportion Analysis',
    category: 'Heritage Study',
    year: 'Archive',
    architect: 'LAA Conservation Cell',
    image: heroHeritage,
    span: 'lg:col-span-4',
    description:
      'Geometric elevation overlay studying the classical proportions and monumental gateway rhythm of historic Lucknow.',
  },
]

export const JOURNAL_POSTS = [
  {
    id: 'j1',
    category: 'Urbanism',
    date: 'Dec 2026',
    readTime: '6 min read',
    title: 'Designing Lucknow’s State Capital Region Without Losing Its Soul',
    excerpt:
      'How green corridors, water-sensitive urban planning, and human-scaled neighborhoods can guide the next thirty years of growth.',
    image: heroModern,
  },
  {
    id: 'j2',
    category: 'Climate & Craft',
    date: 'Nov 2026',
    readTime: '5 min read',
    title: 'Reinventing the Awadhi Courtyard & Jali for Modern Homes',
    excerpt:
      'Passive thermal performance meets warm tactile brick and travertine — lessons from award-winning residences across Gomti Nagar.',
    image: courtyardProject,
  },
  {
    id: 'j3',
    category: 'Practice Notes',
    date: 'Oct 2026',
    readTime: '4 min read',
    title: 'Key Highlights from LAA Knowledge Sessions & Student Reviews',
    excerpt:
      'Takeaways on building bylaws, ethical practice, and mentorship from senior members of the Intellect Council.',
    image: studioEditorial,
  },
]

export const EXECUTIVE_MEMBERS = [
  { name: 'Ar. Gopal Tripathi', role: 'Executive Member', initials: 'GT', specialty: 'Residential & Urban Design' },
  { name: 'Ar. Anshu Singh', role: 'Executive Member', initials: 'AS', specialty: 'Interior & Commercial Spaces' },
  { name: 'Ar. Umesh Kumar Gupta', role: 'Executive Member', initials: 'UG', specialty: 'Institutional Architecture' },
  { name: 'Ar. Alok Kumar Verma', role: 'Executive Member', initials: 'AV', specialty: 'Civic Planning & Bylaws' },
  { name: 'Ar. Vaibhav Goel', role: 'Executive Member', initials: 'VG', specialty: 'Hospitality & Retail' },
  { name: 'Ar. Himanshu Diwaker', role: 'Executive Member', initials: 'HD', specialty: 'Sustainable Practice' },
  { name: 'Ar. Roli Singh', role: 'Executive Member', initials: 'RS', specialty: 'Landscape & Heritage' },
  { name: 'Ar. Anjaneya Sharma', role: 'Executive Member', initials: 'AS', specialty: 'Contemporary Housing' },
]

export const INTELLECT_COUNCIL = [
  {
    name: 'Ar. Ashok Kumar',
    role: 'Senior Advisor · Intellect Council',
    initials: 'AK',
    bio: 'Decades of architectural mentorship, civic advisory, and institutional leadership shaping Lucknow’s urban fabric.',
  },
  {
    name: 'Ar. Sanjay Sinha',
    role: 'Senior Advisor · Intellect Council',
    initials: 'SS',
    bio: 'Guiding ethical practice, academic collaboration, and heritage-sensitive development dialogues across Uttar Pradesh.',
  },
]

export const LEGACY_TIMELINE = [
  {
    year: '1968',
    title: 'Foundation of LAA',
    description:
      'A collective of visionary Lucknow architects establishes a unified regional association to champion professional standards and fraternity.',
  },
  {
    year: '1980s',
    title: 'Institutional Growth & Advocacy',
    description:
      'Expanded representation across municipal bodies, building bylaws discussions, and collaborations with emerging schools of architecture.',
  },
  {
    year: '2000s',
    title: 'Modern Lucknow Expansion',
    description:
      'As Gomti Nagar and new urban corridors expanded, LAA led design dialogues balancing rapid growth with Awadhi climatic wisdom.',
  },
  {
    year: '2019',
    title: 'LAA Secretariat & Digital Directory',
    description:
      'Strengthened member outreach with dedicated Vibhuti Khand secretariat programs, verified architect directory, and active committees.',
  },
  {
    year: '2024–27',
    title: 'Lucknow Architecture Festival Era',
    description:
      'Launched flagship LAF editions uniting 2,500+ delegates, policymakers, and global brands around the State Capital Region (SCR) vision.',
  },
]

export const COMMITTEE_DETAILS = [
  { code: 'C-01', name: 'Academic & Edu-Formation', tag: 'Education', desc: 'Workshops, jury panels, and mentorship bridges with architecture colleges across Lucknow.' },
  { code: 'C-02', name: 'Govt. Interaction & Practice', tag: 'Policy', desc: 'Constructive representation on LDA bylaws, SCR planning, and Ease of Doing Business reforms.' },
  { code: 'C-03', name: 'Cultural & Exhibition', tag: 'Culture', desc: 'Curating architectural exhibitions, design walks, and celebratory cultural evenings.' },
  { code: 'C-04', name: 'Editorial & Publications', tag: 'Media', desc: 'Publishing newsletters, monographs, annual journals, and architectural documentation.' },
  { code: 'C-05', name: 'LAA Social Responsibility (LSR)', tag: 'Impact', desc: 'Civic outreach, green drives, heritage cleanliness campaigns, and pro-bono community design.' },
  { code: 'C-06', name: 'Event Management', tag: 'Events', desc: 'End-to-end execution of LAF, AGM conclaves, knowledge sessions, and keynote evenings.' },
  { code: 'C-07', name: 'Legal & Professional Ethics', tag: 'Governance', desc: 'Advisory support on contracts, COA standards, intellectual property, and ethical practice.' },
  { code: 'C-08', name: 'Sports & Fellowship', tag: 'Community', desc: 'Annual cricket cups, inter-chapter tournaments, and wellness initiatives for members.' },
  { code: 'C-09', name: 'Membership & Directory', tag: 'Network', desc: 'Verification, onboarding, renewals, and maintaining the official LAA architects directory.' },
  { code: 'C-10', name: 'Hospitality & Welfare', tag: 'Care', desc: 'Member care programs, guest hospitality for visiting speakers, and fraternity support.' },
  { code: 'C-11', name: 'Protocol & Media Relations', tag: 'Press', desc: 'Press outreach, digital storytelling, official communications, and institutional protocol.' },
  { code: 'C-12', name: 'Spouse & Family Wing', tag: 'Community', desc: 'Family gatherings, festive celebrations, and inclusive community bonding initiatives.' },
  { code: 'C-13', name: 'Heritage & Conservation', tag: 'Heritage', desc: 'Documenting Awadhi monuments, lakhori brick crafts, and adaptive reuse frameworks.' },
  { code: 'C-14', name: 'Sustainability & Tech Cell', tag: 'Innovation', desc: 'Exploring net-zero design, passive cooling, BIM workflows, and resilient urban materials.' },
]

export const LAF_SCHEDULE = [
  {
    day: 'Day 01',
    date: '22 Jan 2027',
    theme: 'Heritage × Urbanism',
    sessions: [
      { time: '10:00 AM', title: 'Inaugural Keynote & State Capital Region Vision Address', speaker: 'Civic Leaders & LAA Office Bearers' },
      { time: '12:00 PM', title: 'Ribbon Cutting: Design, Material & Luxury Pavilions', speaker: '80+ Exhibiting Brands' },
      { time: '03:00 PM', title: 'Panel: Preserving Awadhi Identity in Modern Corridors', speaker: 'Conservation Architects & Historians' },
      { time: '06:30 PM', title: 'Heritage Courtyard Reception & Exhibition Preview', speaker: 'Invited Delegates & Fellows' },
    ],
  },
  {
    day: 'Day 02',
    date: '23 Jan 2027',
    theme: 'Practice, Craft & Innovation',
    sessions: [
      { time: '10:30 AM', title: 'Masterclass: Passive Cooling & Climate-Responsive Homes', speaker: 'National Design Practitioners' },
      { time: '01:00 PM', title: 'Product Innovation Pitch & Material Lab Walkthrough', speaker: 'Industry Partners' },
      { time: '03:30 PM', title: 'Young Architects Forum & Student Thesis Showcase', speaker: 'Academic & Edu-Formation Cell' },
      { time: '07:00 PM', title: 'Keynote Evening & Cultural Performance', speaker: 'LAF Main Auditorium' },
    ],
  },
  {
    day: 'Day 03',
    date: '24 Jan 2027',
    theme: 'Future Cities & Recognition',
    sessions: [
      { time: '10:00 AM', title: 'Transit-Oriented Development & Gomti Riverfront Dialogue', speaker: 'Urban Planners & Engineers' },
      { time: '12:30 PM', title: 'Women in Architecture: Leadership Roundtable', speaker: 'Practicing Principals & Educators' },
      { time: '04:00 PM', title: 'Valedictory Session & Certificate Distribution', speaker: 'Executive Committee' },
      { time: '06:30 PM', title: 'LAA Annual Excellence Awards Ceremony', speaker: 'Jury & Honorees' },
    ],
  },
]

export const AWARD_CATEGORIES = [
  { code: 'AW-01', title: 'Residential Excellence', desc: 'Private homes, villas, and multi-family housing celebrating climate sensitivity and craft.' },
  { code: 'AW-02', title: 'Civic & Institutional', desc: 'Schools, cultural spaces, public buildings, and community infrastructure shaping cities.' },
  { code: 'AW-03', title: 'Interior Architecture', desc: 'Thoughtful spatial narratives across hospitality, workplaces, retail, and residences.' },
  { code: 'AW-04', title: 'Heritage & Adaptive Reuse', desc: 'Sensitive restoration and contemporary reuse honoring Lucknow’s architectural lineage.' },
  { code: 'AW-05', title: 'Emerging Practice Award', desc: 'Recognizing bold, experimental built and unbuilt works by studios under 10 years.' },
  { code: 'AW-06', title: 'Sustainable & Green Design', desc: 'Exemplary energy, water, and material stewardship rooted in North Indian climates.' },
]

export const MEMBERSHIP_TIERS = [
  {
    name: 'Practicing Member',
    badge: 'Most Common',
    fee: 'Full Access',
    eligibility: 'COA-registered architects actively practicing in Lucknow & surrounding districts.',
    features: [
      'Official listing in the verified LAA Directory',
      'Voting rights & committee participation eligibility',
      'Priority passes for LAF & CPD workshops',
      'Access to bylaws, policy briefs & legal clinics',
    ],
    featured: true,
  },
  {
    name: 'Associate Member',
    badge: 'Emerging',
    fee: 'Young Architects',
    eligibility: 'B.Arch / M.Arch graduates and architects building early-stage independent or studio careers.',
    features: [
      'Mentorship access from Intellect Council seniors',
      'Subsidized entry to workshops & heritage walks',
      'Exhibition opportunities at Young Practices Show',
      'Newsletter, circulars & networking meets',
    ],
    featured: false,
  },
  {
    name: 'Student / Academic',
    badge: 'Campus',
    fee: 'Edu-Formation',
    eligibility: 'Current architecture students and full-time faculty members from recognized institutes.',
    features: [
      'Invitation to thesis reviews & design juries',
      'Student delegate passes for LAF sessions',
      'Studio visit coordination & internship network',
      'Access to LAA essays & archive studies',
    ],
    featured: false,
  },
]

export const DIRECTORY_MEMBERS = [
  { name: 'Ar. Repunjay Patel', firm: 'Atelier Patel & Associates', area: 'Gomti Nagar', category: 'Architecture & Urban Design', coa: 'CA/LKO/2008' },
  { name: 'Ar. Ashutosh Verma', firm: 'Verma Design Collective', area: 'Vibhuti Khand', category: 'Civic & Institutional', coa: 'CA/LKO/2010' },
  { name: 'Ar. Avinash Ghai', firm: 'Ghai Studio Architecture', area: 'Hazratganj', category: 'Residential & Interiors', coa: 'CA/LKO/2009' },
  { name: 'Ar. Naveen Singh', firm: 'Axis Form Consultants', area: 'Indira Nagar', category: 'Commercial & Hospitality', coa: 'CA/LKO/2011' },
  { name: 'Ar. Roli Singh', firm: 'Awadh Greens & Space', area: 'Aliganj', category: 'Landscape & Heritage', coa: 'CA/LKO/2013' },
  { name: 'Ar. Gopal Tripathi', firm: 'Tripathi Urban Works', area: 'Mahanagar', category: 'Housing & Masterplanning', coa: 'CA/LKO/2007' },
]

export const RESOURCES_DATA = [
  {
    id: 'r1',
    code: 'DOC-01',
    category: 'Governance',
    title: 'LAA Constitution & Association Bylaws',
    format: 'PDF · 2.4 MB',
    updated: '2026 Edition',
    summary: 'Founding charter, office bearer roles, election guidelines, and committee mandates for LAA members.',
  },
  {
    id: 'r2',
    code: 'DOC-02',
    category: 'Bylaws',
    title: 'Lucknow Building Construction & Development Bylaws Brief',
    format: 'PDF · 4.1 MB',
    updated: 'Updated Q4 2026',
    summary: 'Curated member reference digest summarizing setbacks, FAR provisions, parking norms, and green building incentives.',
  },
  {
    id: 'r3',
    code: 'DOC-03',
    category: 'Urbanism',
    title: 'State Capital Region (SCR) — LAA Consultation Paper',
    format: 'PDF · 3.8 MB',
    updated: 'LAF Working Paper',
    summary: 'Strategic recommendations on green buffers, heritage zones, and transit-oriented nodes submitted by LAA committees.',
  },
  {
    id: 'r4',
    code: 'DOC-04',
    category: 'Practice',
    title: 'Standard Client–Architect Engagement Guidelines',
    format: 'DOCX / PDF · 1.2 MB',
    updated: '2026 Template',
    summary: 'Reference scope of work, fee stage milestones, and professional ethics guidance aligned with COA practices.',
  },
  {
    id: 'r5',
    code: 'DOC-05',
    category: 'Heritage',
    title: 'Awadhi Lime Plaster & Lakhori Brick Field Notes',
    format: 'PDF · 5.6 MB',
    updated: 'Conservation Cell',
    summary: 'Measured drawings, mortar ratios, and restoration case notes compiled during Old Lucknow heritage walks.',
  },
  {
    id: 'r6',
    code: 'DOC-06',
    category: 'Circulars',
    title: 'Annual General Meeting Notices & Member Circulars',
    format: 'PDF · 0.9 MB',
    updated: 'Current Term',
    summary: 'Official secretariat updates, event registrations, membership renewal schedules, and committee announcements.',
  },
]

export const FAQ_ITEMS = [
  {
    q: 'Who can become a member of the Lucknow Architects Association?',
    a: 'COA-registered practicing architects, B.Arch/M.Arch graduates (Associate tier), and architecture students or faculty in Lucknow and Uttar Pradesh are eligible to apply under their respective categories.',
  },
  {
    q: 'How do I get listed in the official LAA Member Directory?',
    a: 'Once your membership application and COA credentials are verified by the Membership & Directory Committee, your studio profile is added to the searchable directory.',
  },
  {
    q: 'How can brands or institutions partner with Lucknow Architecture Festival (LAF)?',
    a: 'Exhibitors, material brands, and academic institutions can reach out via the Contact page using the “LAF Sponsorship / Partnership” inquiry category to receive the pavilion deck.',
  },
  {
    q: 'Where is the LAA Secretariat located and what are the office hours?',
    a: 'Our office is located at 2/75A, Vibhuti Khand, Gomti Nagar, Lucknow-226010. Secretariat hours are Monday to Saturday, 10:00 AM to 6:00 PM.',
  },
]

export const EXTENDED_JOURNAL_POSTS = [
  ...JOURNAL_POSTS.map((p, idx) => ({
    ...p,
    author: idx === 0 ? 'LAA Urban Policy Cell' : idx === 1 ? 'Conservation & Craft Desk' : 'Intellect Council Desk',
    body: [
      p.excerpt,
      'Lucknow stands at a decisive architectural inflection point. Rapid infrastructure expansion across Gomti Nagar Extension, Shaheed Path, and the broader State Capital Region offers extraordinary opportunity — provided growth remains grounded in human scale, shade, water recharge, and cultural continuity.',
      'Across LAA knowledge sessions and committee dialogues, practitioners consistently emphasize pairing contemporary engineering with North India’s timeless passive intelligence: courtyards, deep verandas, perforated jalis, thermal mass, and native canopy trees.',
    ],
  })),
  {
    id: 'j4',
    category: 'Heritage',
    date: 'Sep 2026',
    readTime: '7 min read',
    title: 'Reading Rumi Darwaza: Proportion, Rhythm & Civic Presence',
    excerpt:
      'A closer architectural study of how classical Awadhi gateways frame movement, celebrate light, and anchor public memory.',
    image: heroHeritage,
    author: 'Heritage Conservation Committee',
    body: [
      'Few civic gateways in South Asia command the silhouette and emotional clarity of Rumi Darwaza. Beyond ornament, its strength lies in crisp proportional layering, deep arched shadow pockets, and its choreographed transition along the historic axis.',
      'Contemporary civic buildings in Lucknow can draw abstractly from these spatial lessons — using colonnades, stepped light courts, and honest masonry — rather than superficial pastiche.',
    ],
  },
  {
    id: 'j5',
    category: 'Events Recap',
    date: 'Aug 2026',
    readTime: '5 min read',
    title: 'Inside the Courtyard Awards Gala: Honoring Regional Craft',
    excerpt:
      'Reflecting on standout residential, civic, and adaptive-reuse submissions celebrated by this year’s LAA awards jury.',
    image: heroAwards,
    author: 'Editorial & Publications Committee',
    body: [
      'Set beneath illuminated sandstone arches, the annual awards showcase highlighted how thoughtfully detailed local materials are reshaping contemporary practice across Uttar Pradesh.',
      'From low-energy brick homes to sensitive urban plazas, each shortlisted board demonstrated clarity of idea, climatic responsibility, and respect for craftspeople.',
    ],
  },
  {
    id: 'j6',
    category: 'Festivals',
    date: 'Jul 2026',
    readTime: '4 min read',
    title: 'Why Architecture Festivals Matter for Emerging Cities',
    excerpt:
      'When citizens, students, policymakers, and architects share one auditorium, cities begin imagining braver futures together.',
    image: heroFestival,
    author: 'LAF Curatorial Desk',
    body: [
      'Architecture cannot thrive inside closed studio walls. Public festivals turn blueprints into shared civic conversations, empowering students to challenge conventions and giving municipal leaders tangible design benchmarks.',
      'With each edition of the Lucknow Architecture Festival, our goal remains simple: make great design visible, accessible, and deeply relevant to every resident.',
    ],
  },
]
