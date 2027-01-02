import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Building2,
  Calendar,
  GraduationCap,
  Handshake,
  Layers,
  Lightbulb,
  MapPin,
  Trophy,
  Users,
} from 'lucide-react'
import { MEDIA } from '../../data/siteData'
import awadhiArches from '../../assets/awadhi-arches.jpg'

const LAF_DETAILS = [
  { icon: Calendar, label: 'Dates', value: '22, 23, 24 January 2027' },
  {
    icon: MapPin,
    label: 'Venue',
    value: 'Bharat Ratna Shri Atal Bihari Vajpayee Ekana Cricket Stadium, Lucknow',
  },
  { icon: Users, label: 'Organised by', value: 'Lucknow Architects Association' },
  {
    icon: Layers,
    label: 'Last edition',
    value: 'LAF 2.0, 10 to 12 January 2025',
    sub: 'EKANA International Stadium, Lucknow',
  },
]

const BOTTOM_STRIP = [
  { icon: Users, line1: 'Architects &', line2: 'Designers' },
  { icon: GraduationCap, line1: 'Students &', line2: 'Academia' },
  { icon: Building2, line1: 'Industry', line2: 'Partners' },
  { icon: Handshake, line1: 'Networking', line2: 'Opportunities' },
  { icon: Trophy, line1: 'Exhibitions', line2: '& Awards' },
  { icon: Lightbulb, line1: 'Ideas for', line2: 'Tomorrow' },
]

// Delicate golden ogee arch rim peeking behind the center-right monument
const CENTER_OGEE_ARCH =
  'M 12 390 L 12 165 C 12 110, 48 80, 92 70 C 138 58, 178 40, 210 10 C 242 40, 282 58, 328 70 C 372 80, 408 110, 408 165 L 408 390'

const FlagshipLAF = () => {
  return (
    <section
      id="laf"
      aria-labelledby="laf-heading"
      className="relative overflow-hidden bg-[#101114] pt-14 text-white sm:pt-16 lg:pt-20"
    >
      {/* Flowing Gold Topographic Contour Lines — Top Left */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 -top-12 h-[340px] w-[520px] text-[#E5A94C]/18"
        viewBox="0 0 520 340"
        fill="none"
      >
        {[0, 12, 24, 36, 48, 60, 72].map((offset) => (
          <path
            key={offset}
            d={`M -20 ${280 - offset} C 110 ${220 - offset}, 210 ${80 + offset * 0.4}, 360 ${-10 + offset * 0.3}`}
            stroke="currentColor"
            strokeWidth="0.8"
          />
        ))}
      </svg>

      {/* Flowing Gold Topographic Contour Lines — Bottom Right */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-12 h-[220px] w-[420px] text-[#E5A94C]/22"
        viewBox="0 0 420 220"
        fill="none"
      >
        {[0, 11, 22, 33, 44, 55].map((offset) => (
          <path
            key={offset}
            d={`M 40 ${220} C 160 ${140 + offset * 0.6}, 280 ${90 + offset * 0.5}, 430 ${15 + offset * 0.4}`}
            stroke="currentColor"
            strokeWidth="0.85"
          />
        ))}
      </svg>

      {/* Subtle Warm Sandstone Arch Peek at Bottom-Left Edge */}
      <img
        src={awadhiArches}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute -bottom-14 -left-14 hidden h-56 w-52 -rotate-6 object-cover opacity-55 lg:block"
        style={{ clipPath: 'polygon(0 0, 100% 38%, 100% 100%, 0 100%)' }}
      />

      {/* Center Dramatic Monument Backdrop + Luminous Gold Ogee Arch Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[24%] right-[20%] hidden overflow-hidden lg:block"
      >
        <img
          src={MEDIA.heroHeritage}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-[78%_center] brightness-110 contrast-105"
        />
        {/* Gentle edge feathering only — keeps the monument sharp and vividly visible */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#101114] via-[#101114]/15 via-30% to-[#101114]/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101114] via-transparent via-20% to-[#101114]/70" />

        {/* Glowing Gold Ogee Arch Hairline */}
        <svg
          viewBox="0 0 420 400"
          fill="none"
          className="absolute left-[54%] top-10 h-[82%] w-auto -translate-x-1/2 drop-shadow-[0_0_12px_rgba(243,190,99,0.45)]"
        >
          <defs>
            <linearGradient id="lafOgeeRim" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F8D989" />
              <stop offset="55%" stopColor="#D89A3A" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#D89A3A" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d={CENTER_OGEE_ARCH}
            stroke="url(#lafOgeeRim)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-[1380px] px-5 lg:px-10">
        {/* Top Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#F3BE63]">
            <span className="h-[1.5px] w-8 bg-[#E5A94C]" aria-hidden="true" />
            Upcoming Event
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-white/15 pb-2.5 text-[12.5px] text-white/85">
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 text-[#E5A94C]" aria-hidden="true" />
              22, 23, 24 January 2027
            </span>
            <span className="hidden h-3 w-px bg-white/25 sm:inline-block" aria-hidden="true" />
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#E5A94C]" aria-hidden="true" />
              Bharat Ratna Shri Atal Bihari Vajpayee Ekana Cricket Stadium, Lucknow
            </span>
          </div>
        </div>

        {/* Balanced Split: Left Headline & CTAs + Right Ivory Official Info Card */}
        <div className="mt-10 grid items-center gap-12 pb-14 lg:grid-cols-12 lg:gap-10 lg:pb-16">
          {/* Left Column */}
          <div className="lg:col-span-6 xl:col-span-5">
            <h2
              id="laf-heading"
              className="text-[clamp(2.5rem,4.5vw,3.9rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white"
            >
              <span className="block">
                LAF{' '}
                <span className="bg-gradient-to-b from-[#F8D989] to-[#D99B38] bg-clip-text text-transparent">
                  3.0
                </span>
              </span>
              <span className="block">Celebrating</span>
              <span className="block bg-gradient-to-r from-[#F8D989] via-[#E5A94C] to-[#C8882A] bg-clip-text font-semibold italic text-transparent">
                Architecture
              </span>
            </h2>

            <span
              className="mt-6 block h-[2px] w-12 bg-[#E5A94C]"
              aria-hidden="true"
            />

            <p className="mt-5 max-w-[440px] text-[15px] leading-[1.72] text-white/80">
              Expressway Pradesh, Vision 2047 – Designing the Future. The festival
              that brings Lucknow’s architects, designers, students and
              building-industry partners together.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="https://lucknowarchitecturefestival.in/register"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-[48px] w-full items-center justify-center gap-2.5 rounded-[4px] bg-gradient-to-r from-[#F4C46A] to-[#DF9E3C] px-7 text-[12.5px] font-extrabold uppercase tracking-[0.08em] text-[#141416] shadow-[0_10px_28px_rgba(229,169,76,0.22)] transition-all hover:brightness-105 sm:w-auto"
              >
                Register Now
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <Link
                to="/events"
                className="inline-flex h-[48px] w-full items-center justify-center rounded-[4px] border border-[#E5A94C]/45 bg-[#101114]/60 px-7 text-[12.5px] font-bold uppercase tracking-[0.08em] text-white backdrop-blur-sm transition-colors hover:border-[#F3BE63] hover:text-[#F3BE63] sm:w-auto"
              >
                See Past Events
              </Link>
            </div>
          </div>

          {/* Right Column: Warm Ivory Official LAF 3.0 Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:col-start-7 xl:col-span-6 xl:col-start-7"
          >
            <div className="relative overflow-hidden rounded-xl border border-[#E6DAC2] bg-[#FAF6EE] p-5 text-[#141416] shadow-[0_30px_70px_rgba(0,0,0,0.45)] sm:p-9">
              {/* Top Metallic Gold Accent Line */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24]"
              />

              {/* Bottom-Right Diagonal Amber Corner Wedge */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-8 w-8 bg-gradient-to-tl from-[#B87D24] via-[#DFA243] to-[#F3BE63]"
                style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
              />

              {/* Card Header: LAF 3.0 + Delicate Golden Imambara Line Art */}
              <div className="flex items-end justify-between gap-4 border-b border-[#E5DAC5] pb-5">
                <h3 className="text-[clamp(2rem,3vw,2.6rem)] font-extrabold leading-none tracking-[-0.03em] text-[#141416]">
                  LAF{' '}
                  <span className="bg-gradient-to-b from-[#D99B38] to-[#9E6A1C] bg-clip-text text-transparent">
                    3.0
                  </span>
                </h3>

                {/* Subtle Golden Architectural Sketch */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 210 58"
                  fill="none"
                  className="hidden h-12 w-auto text-[#C68D37]/75 sm:block"
                >
                  <path
                    d="M4 56 H206 M18 56 V40 H54 V26 H78 V14 H132 V26 H156 V40 H192 V56"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M52 26 V10 L54 4 L56 10 V26 M154 26 V10 L156 4 L158 10 V26"
                    stroke="currentColor"
                    strokeWidth="1.1"
                  />
                  <path
                    d="M89 56 V39 Q97 30 105 39 V56 M109 56 V39 Q117 30 125 39 V56 M68 56 V42 Q76 34 84 42 V56 M130 56 V42 Q138 34 146 42 V56"
                    stroke="currentColor"
                    strokeWidth="1.05"
                  />
                  <path
                    d="M78 14 Q83 9 88 14 Q93 9 98 14 Q103 9 108 14 Q113 9 118 14 Q123 9 128 14 Q130 11 132 14"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                </svg>
              </div>

              {/* Official Details List with Gold Icon Badges */}
              <dl className="mt-2 divide-y divide-[#EAE0CD]">
                {LAF_DETAILS.map((row) => {
                  const Icon = row.icon
                  return (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 items-start gap-2 py-4 sm:grid-cols-12 sm:items-center sm:gap-4"
                    >
                      <dt className="flex items-center gap-3 text-[14px] font-medium text-[#6B6559] sm:col-span-4">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E6DAC2] bg-[#F2E9D8] text-[#B07620]">
                          <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span>{row.label}</span>
                      </dt>
                      <dd className="pl-11 sm:col-span-8 sm:pl-0">
                        <span className="block text-[15px] font-bold text-[#141416]">
                          {row.value}
                        </span>
                        {row.sub && (
                          <span className="mt-0.5 block text-[13px] text-[#6B6559]">
                            {row.sub}
                          </span>
                        )}
                      </dd>
                    </div>
                  )
                })}
              </dl>
            </div>
          </motion.div>
        </div>

        {/* Bottom 6-Item Highlight Strip */}
        <ul className="grid grid-cols-2 gap-y-6 border-t border-white/12 py-8 sm:grid-cols-3 lg:grid-cols-6">
          {BOTTOM_STRIP.map((item, idx) => {
            const Icon = item.icon
            return (
              <li
                key={item.line1}
                className={`flex flex-col items-center px-3 text-center ${
                  idx > 0 ? 'lg:border-l lg:border-white/12' : ''
                }`}
              >
                <Icon
                  className="h-6 w-6 text-[#F3BE63]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span className="mt-2.5 text-[13px] font-medium leading-snug text-white/85">
                  <span className="block">{item.line1}</span>
                  <span className="block">{item.line2}</span>
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default FlagshipLAF
