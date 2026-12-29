import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Building2, Compass, Handshake } from 'lucide-react'

const PATHS = [
  {
    number: '01',
    icon: Compass,
    title: 'Architect Membership',
    description:
      "For practising architects and design professionals who want to be part of Lucknow's architecture community.",
    cta: 'Apply Now',
    to: '/join',
    featured: false,
  },
  {
    number: '02',
    icon: Building2,
    title: 'Corporate Club',
    description:
      'For firms and businesses from the built-environment ecosystem who wish to associate with LAA.',
    cta: 'Explore Club',
    to: '/join/corporate-club',
    featured: true,
  },
  {
    number: '03',
    icon: Handshake,
    title: 'MITRA',
    description:
      'A friendly network of partners and allied professionals who support and grow with the association.',
    cta: 'Meet MITRA',
    to: '/join/mitra',
    featured: false,
  },
]

const CommunityPaths = () => {
  return (
    <section
      aria-labelledby="community-paths-heading"
      className="relative overflow-hidden border-b border-[#E3D8C6] bg-[#F0EAE0] py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle Blueprint Circle Accent */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[340px] w-[340px] text-[#C9A670]/22"
        viewBox="0 0 340 340"
        fill="none"
      >
        <circle cx="170" cy="170" r="110" stroke="currentColor" strokeWidth="1" />
        <circle cx="170" cy="170" r="160" stroke="currentColor" strokeWidth="0.75" />
        <line x1="170" y1="0" x2="170" y2="340" stroke="currentColor" strokeWidth="0.7" />
        <line x1="0" y1="170" x2="340" y2="170" stroke="currentColor" strokeWidth="0.7" />
      </svg>

      <div className="relative mx-auto max-w-[1380px] px-5 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E6DAC4] pb-8 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
              <span className="h-[1.5px] w-8 bg-[#C8923E]" aria-hidden="true" />
              Join LAA
            </p>
            <h2
              id="community-paths-heading"
              className="mt-3.5 text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#141416]"
            >
              Find Your Place in the{' '}
              <span className="italic text-[#B37927]">Community</span>
            </h2>
          </div>

          <p className="max-w-sm text-[15px] leading-relaxed text-[#57544E] md:text-right">
            Three ways to connect with the Lucknow Architects Association.
          </p>
        </div>

        {/* 3 Sculptural Architectural Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-7">
          {PATHS.map((item, idx) => {
            const Icon = item.icon
            const isDark = item.featured

            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative flex min-h-0 flex-col justify-between overflow-hidden rounded-xl border p-6 transition-all duration-300 hover:-translate-y-1.5 sm:min-h-[330px] sm:p-9 ${
                  isDark
                    ? 'border-[#2B2A27] bg-[#121316] text-white shadow-[0_28px_60px_rgba(14,15,18,0.22)]'
                    : 'border-[#E6DAC4] bg-white text-[#141416] shadow-[0_14px_38px_rgba(20,18,14,0.05)] hover:border-[#D9A249] hover:shadow-[0_24px_52px_rgba(20,18,14,0.1)]'
                }`}
              >
                {/* Top Metallic Accent Bar */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] transition-opacity duration-300 ${
                    isDark
                      ? 'bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24] opacity-100'
                      : 'bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24] opacity-0 group-hover:opacity-100'
                  }`}
                />

                {/* Giant Watermark Number */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-2 -top-3 select-none text-[82px] font-extrabold leading-none tracking-[-0.06em] transition-transform duration-500 group-hover:translate-y-1 sm:-top-4 sm:text-[112px] ${
                    isDark ? 'text-white/[0.045]' : 'text-[#B37927]/[0.06]'
                  }`}
                >
                  {item.number}
                </span>

                {/* Subtle Blueprint Grid Texture on Dark Featured Card */}
                {isDark && (
                  <div
                    aria-hidden="true"
                    className="bg-blueprint-dark pointer-events-none absolute inset-0 opacity-45"
                  />
                )}

                {/* Bottom-Right Diagonal Amber Corner Wedge */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-0 right-0 h-7 w-7 bg-gradient-to-tl from-[#B87D24] via-[#DFA243] to-[#F3BE63] transition-opacity duration-300 ${
                    isDark ? 'opacity-100' : 'opacity-65 group-hover:opacity-100'
                  }`}
                  style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
                />

                <div className="relative">
                  {/* Index + Circular Icon Badge Row */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isDark
                          ? 'border-[#E5A94C]/35 bg-[#E5A94C]/12 text-[#F3BE63]'
                          : 'border-[#E6DAC4] bg-[#F5EEE0] text-[#9E6C22] group-hover:border-[#E5A94C] group-hover:bg-[#121316] group-hover:text-[#F3BE63]'
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>

                    <span
                      className={`text-[12px] font-bold tracking-[0.2em] ${
                        isDark ? 'text-[#F3BE63]' : 'text-[#B37927]'
                      }`}
                    >
                      {item.number}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className={`mt-8 text-[24px] font-bold leading-snug tracking-[-0.02em] ${
                      isDark ? 'text-white' : 'text-[#141416]'
                    }`}
                  >
                    {item.title}
                  </h3>

                  {/* Short Gold Hairline Rule */}
                  <span
                    aria-hidden="true"
                    className={`mt-3.5 block h-[1.5px] w-10 transition-all duration-300 group-hover:w-16 ${
                      isDark ? 'bg-[#E5A94C]' : 'bg-[#D99B38]'
                    }`}
                  />

                  {/* Exact Official Description */}
                  <p
                    className={`mt-4 text-[14.5px] leading-[1.72] ${
                      isDark ? 'text-white/75' : 'text-[#55524B]'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Bottom Action Link */}
                <div
                  className={`relative mt-9 border-t pt-5 ${
                    isDark ? 'border-white/12' : 'border-[#EDE4D3]'
                  }`}
                >
                  <Link
                    to={item.to}
                    className={`inline-flex items-center gap-2.5 text-[12.5px] font-bold uppercase tracking-[0.14em] transition-colors ${
                      isDark
                        ? 'text-[#F3BE63] hover:text-white'
                        : 'text-[#141416] group-hover:text-[#A8752A]'
                    }`}
                  >
                    <span className="absolute inset-0 -top-64" aria-hidden="true" />
                    <span>{item.cta}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CommunityPaths
