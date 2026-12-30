import { useId } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Layers, TrendingUp, Users } from 'lucide-react'
import baraImambara from '../../assets/bara-imambara.jpg'
import awadhiArches from '../../assets/awadhi-arches.jpg'
import awadhiDome from '../../assets/awadhi-dome.jpg'

const HIGHLIGHTS = [
  { icon: TrendingUp, line1: 'Professional', line2: 'Growth' },
  { icon: Layers, line1: 'Business', line2: 'Development' },
  { icon: Users, line1: 'Networking &', line2: 'Leadership' },
]

// Symmetrical multi-foil cusped Awadhi arch path (viewBox 0 0 380 500)
const AWADHI_ARCH_PATH =
  'M 190 6 ' +
  'C 202 22, 218 32, 232 30 ' +
  'C 242 46, 260 54, 276 52 ' +
  'C 286 70, 306 78, 322 76 ' +
  'C 332 94, 352 104, 368 106 ' +
  'L 372 118 L 372 470 L 8 494 L 8 118 L 12 106 ' +
  'C 28 104, 48 94, 58 76 ' +
  'C 74 78, 94 70, 104 52 ' +
  'C 120 54, 138 46, 148 30 ' +
  'C 162 32, 178 22, 190 6 Z'

// Top scalloped rim stroke only (traces the arch silhouette without bottom bar)
const AWADHI_ARCH_RIM =
  'M 8 494 L 8 118 L 12 106 ' +
  'C 28 104, 48 94, 58 76 ' +
  'C 74 78, 94 70, 104 52 ' +
  'C 120 54, 138 46, 148 30 ' +
  'C 162 32, 178 22, 190 6 ' +
  'C 202 22, 218 32, 232 30 ' +
  'C 242 46, 260 54, 276 52 ' +
  'C 286 70, 306 78, 322 76 ' +
  'C 332 94, 352 104, 368 106 ' +
  'L 372 118 L 372 470'

const AboutHeritage = () => {
  const archClipId = useId().replace(/:/g, '')

  return (
    <section
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF7F2] via-[#F7F2E8] to-[#FAF7F2] py-14 sm:py-20 lg:py-24"
    >
      {/* Minimal Architectural Drafting Grid Texture */}
      <div
        aria-hidden="true"
        className="bg-arch-grid-fade pointer-events-none absolute inset-0 opacity-60"
      />

      {/* Soft Warm Ambient Glow Behind Awadhi Arch Triptych */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#E5A94C]/12 blur-3xl"
      />

      {/* Delicate Bottom-Left Drafting Datum Hairlines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-12 h-[260px] w-[260px] text-[#C9A670]/18"
        viewBox="0 0 260 260"
        fill="none"
      >
        <circle cx="80" cy="180" r="95" stroke="currentColor" strokeWidth="1" />
        <circle cx="80" cy="180" r="145" stroke="currentColor" strokeWidth="0.7" strokeDasharray="5 6" />
      </svg>

      {/* Subtle Blueprint Geometry Arcs in Top-Right Corner */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-10 h-[360px] w-[360px] text-[#C9A670]/25"
        viewBox="0 0 360 360"
        fill="none"
      >
        <circle cx="240" cy="120" r="110" stroke="currentColor" strokeWidth="1" />
        <circle cx="240" cy="120" r="165" stroke="currentColor" strokeWidth="0.75" />
        <circle cx="150" cy="180" r="78" stroke="currentColor" strokeWidth="0.75" />
        <line x1="0" y1="120" x2="360" y2="120" stroke="currentColor" strokeWidth="0.75" />
        <line x1="240" y1="0" x2="240" y2="320" stroke="currentColor" strokeWidth="0.75" />
      </svg>

      {/* Delicate Architectural Elevation Watermark along Bottom Center */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[90px] w-[min(96vw,620px)] -translate-x-1/2 text-[#B89763]/16 sm:h-[135px]"
        viewBox="0 0 620 135"
        fill="none"
      >
        <path
          d="M20 134 H600 M70 134 V92 H190 V58 H250 V34 H370 V58 H430 V92 H550 V134"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M210 134 V72 M410 134 V72 M130 134 V92 M490 134 V92"
          stroke="currentColor"
          strokeWidth="1"
        />
        {/* Minarets */}
        <path d="M186 58 V18 L190 8 L194 18 V58 M426 58 V18 L430 8 L434 18 V58" stroke="currentColor" strokeWidth="1.1" />
        {/* Triple central arches */}
        <path d="M276 134 V96 Q290 76 304 96 V134 M316 134 V96 Q330 76 344 96 V134 M236 134 V100 Q248 84 260 100 V134 M360 134 V100 Q372 84 384 100 V134" stroke="currentColor" strokeWidth="1" />
        {/* Roofline chhatri scallops */}
        <path d="M250 34 Q260 24 270 34 Q280 24 290 34 Q300 24 310 34 Q320 24 330 34 Q340 24 350 34 Q360 24 370 34" stroke="currentColor" strokeWidth="1" />
        <path d="M190 58 Q200 50 210 58 Q220 50 230 58 Q240 50 250 58 M370 58 Q380 50 390 58 Q400 50 410 58 Q420 50 430 58" stroke="currentColor" strokeWidth="0.9" />
      </svg>

      <div className="relative mx-auto max-w-[1380px] px-5 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-16">
          {/* Left Column: Editorial Narrative */}
          <div className="flex flex-col justify-between py-2">
            <div>
              <p className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
                <span className="h-[1.5px] w-8 bg-[#C8923E]" aria-hidden="true" />
                Our Story
              </p>

              <h2
                id="about-heading"
                className="mt-4 text-[clamp(2.15rem,3.4vw,3.05rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#141416]"
              >
                About Lucknow Architects{' '}
                <span className="block italic text-[#B37927]">
                  Association
                </span>
              </h2>

              <div className="mt-5 space-y-3.5 text-justify text-[15px] leading-[1.7] text-[#45433E]">
                <p>
                  The Lucknow Architects Association (LAA) was established in the late
                  sixties, by a group of eminent architects to provide a platform for
                  empowering professionals working in the built environment in
                  professional growth, business development and networking, and leadership
                  in our community.
                </p>
                <p>
                  Since its establishment, the organization has grown both physically,
                  with increasing membership of individual members and member firms, and
                  influentially in the community through its programs, networking
                  opportunities, and community awards.
                </p>
                <p>
                  The growth of our organization is the direct result of the dedication
                  and hard work of the past Board of Directors, Advisory Council, and
                  countless volunteers who have given their vision, time, and efforts
                  through the years.
                </p>
              </div>
            </div>

            <div>
              {/* 3 Circular Badge Icon Highlights with Vertical Hairline Dividers */}
              <div className="mt-7 grid grid-cols-3 gap-3 text-center sm:gap-0 sm:text-left">
                {HIGHLIGHTS.map((item, idx) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.line1}
                      className={`${
                        idx > 0 ? 'border-l border-[#E6DAC4] pl-2.5 sm:pl-6' : ''
                      } ${idx < HIGHLIGHTS.length - 1 ? 'pr-2 sm:pr-4' : ''}`}
                    >
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EFE5D4] text-[#9E6C22] sm:h-11 sm:w-11">
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <p className="mt-2.5 text-[12.5px] font-bold leading-snug text-[#141416] sm:mt-3 sm:text-[14.5px]">
                        <span className="block">{item.line1}</span>
                        <span className="block">{item.line2}</span>
                      </p>
                    </div>
                  )
                })}
              </div>

              {/* Read More Button with Corner Gold Wedge */}
              <div className="mt-8">
                <Link
                  to="/about"
                  className="group relative inline-flex h-[48px] items-center gap-3 overflow-hidden bg-[#1D1D1E] px-8 text-[12.5px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#111112]"
                >
                  <span>Read More</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                  {/* Signature Amber Diagonal Corner Wedge */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 bg-gradient-to-tl from-[#D99B38] via-[#E5A94C] to-[#F3BE63]"
                    style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Sculptural Awadhi Arch Triptych Collage */}
          <div className="relative flex w-full items-center justify-center py-2">
            {/* Background Vertical Framing Hairlines */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[10%] top-0 h-[92%] w-px bg-[#D9BA84]/55"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-[9%] h-[88%] w-px bg-[#D9BA84]/55"
            />

            <div className="relative flex w-full max-w-[580px] items-center justify-center px-1 sm:px-2">
              {/* Left Slanted Arches Strip */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 -mr-1.5 w-[19%] min-w-0 shrink-0 drop-shadow-[0_18px_30px_rgba(20,18,14,0.12)] sm:-mr-3 sm:w-[21%]"
              >
                <div
                  className="bg-white p-[4px]"
                  style={{ clipPath: 'polygon(0 6%, 100% 0, 100% 94%, 0 100%)' }}
                >
                  <img
                    src={awadhiArches}
                    alt="Carved scalloped Awadhi sandstone arches corridor in Lucknow"
                    loading="lazy"
                    width={400}
                    height={600}
                    className="aspect-[2/4.2] w-full object-cover"
                    style={{ clipPath: 'polygon(0 6%, 100% 0, 100% 94%, 0 100%)' }}
                  />
                </div>
              </motion.div>

              {/* Centerpiece: Multi-foil Cusped Awadhi Arch Frame */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-20 w-[62%] max-w-[355px] shrink-0 drop-shadow-[0_24px_45px_rgba(20,18,14,0.16)]"
              >
                <svg
                  viewBox="0 0 380 500"
                  className="block h-auto w-full"
                  role="img"
                  aria-label="Bara Imambara Lucknow framed within a cusped Awadhi arch"
                >
                  <defs>
                    <clipPath id={archClipId}>
                      <path d={AWADHI_ARCH_PATH} />
                    </clipPath>
                    <linearGradient id={`${archClipId}-rim`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F2CB78" />
                      <stop offset="50%" stopColor="#C98F33" />
                      <stop offset="100%" stopColor="#E4B257" />
                    </linearGradient>
                  </defs>

                  {/* Soft White Arch Backing */}
                  <path d={AWADHI_ARCH_PATH} fill="#FFFFFF" />

                  {/* Clipped Bara Imambara Photograph */}
                  <image
                    href={baraImambara}
                    x="-110"
                    y="10"
                    width="600"
                    height="485"
                    preserveAspectRatio="xMidYMid slice"
                    clipPath={`url(#${archClipId})`}
                  />

                  {/* Subtle Gold Hairline Rim Along Scalloped Arch */}
                  <path
                    d={AWADHI_ARCH_RIM}
                    fill="none"
                    stroke={`url(#${archClipId}-rim)`}
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                </svg>

                {/* Metallic Brushed-Gold Established Plaque */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-30 mx-auto -mt-[48px] w-[92%] bg-gradient-to-br from-[#F4CA74] via-[#DCA042] to-[#B07620] px-3.5 py-2.5 shadow-[0_18px_36px_rgba(14,15,18,0.2)] sm:-mt-[78px] sm:w-[82%] sm:px-6 sm:py-4"
                >
                  <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.18em] text-[#1D1B16]/85 sm:gap-3 sm:text-[10.5px] sm:tracking-[0.2em]">
                    <span>Established</span>
                    <span className="h-px flex-1 bg-[#1D1B16]/35" aria-hidden="true" />
                  </p>
                  <p className="mt-1 text-[clamp(0.92rem,1.6vw,1.35rem)] font-bold italic leading-tight tracking-tight text-[#141416]">
                    In the Late Sixties
                  </p>
                </motion.div>
              </motion.div>

              {/* Right Slanted Dome Strip */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 -ml-1.5 w-[19%] min-w-0 shrink-0 drop-shadow-[0_18px_30px_rgba(20,18,14,0.12)] sm:-ml-3 sm:w-[21%]"
              >
                <div
                  className="bg-white p-[4px]"
                  style={{ clipPath: 'polygon(0 6%, 100% 0, 100% 94%, 0 100%)' }}
                >
                  <img
                    src={awadhiDome}
                    alt="Ornate sandstone Awadhi chhatri dome and minarets against soft pale sky"
                    loading="lazy"
                    width={400}
                    height={600}
                    className="aspect-[2/4.2] w-full object-cover"
                    style={{ clipPath: 'polygon(0 6%, 100% 0, 100% 94%, 0 100%)' }}
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutHeritage
