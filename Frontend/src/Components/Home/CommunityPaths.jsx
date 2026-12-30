import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Building2, Compass, Handshake } from 'lucide-react'

const PATHS = [
  {
    number: '01',
    icon: Compass,
    tag: 'Lifetime',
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
    tag: 'Annual · ₹50,000',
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
    tag: 'Annual · ₹25,000',
    title: 'MITRA',
    description:
      'A friendly network of partners and allied professionals who support and grow with the association.',
    cta: 'Meet MITRA',
    to: '/join/mitra',
    featured: false,
  },
]

const CommunityCard = ({ item, idx }) => {
  const Icon = item.icon
  const isDark = item.featured
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setSpot({ x, y, active: true })
  }

  const handleMouseLeave = () => {
    setSpot((prev) => ({ ...prev, active: false }))
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: idx * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -9 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative flex min-h-0 flex-col justify-between overflow-hidden rounded-[20px] border p-7 transition-[border-color,box-shadow] duration-500 sm:min-h-[365px] sm:p-9 ${
        isDark
          ? 'border-[#332E24] bg-gradient-to-b from-[#17181C] via-[#121316] to-[#0D0E11] text-white shadow-[0_30px_70px_rgba(14,15,18,0.28)] hover:border-[#E5A94C]/80 hover:shadow-[0_40px_85px_rgba(14,15,18,0.4),0_0_0_1px_rgba(229,169,76,0.3)] md:-translate-y-2'
          : 'border-[#E2D4BC] bg-white/95 text-[#141416] shadow-[0_18px_46px_rgba(68,51,24,0.08)] backdrop-blur-sm hover:border-[#D9A249] hover:bg-white hover:shadow-[0_30px_68px_rgba(179,121,39,0.18)]'
      }`}
    >
      {/* Interactive Cursor-Following Gold Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: isDark
            ? `radial-gradient(300px circle at ${spot.x}% ${spot.y}%, rgba(243,190,99,0.18), transparent 72%)`
            : `radial-gradient(300px circle at ${spot.x}% ${spot.y}%, rgba(229,169,76,0.18), transparent 72%)`,
        }}
      />

      {/* Soft Diagonal Sheen Sweep on Hover */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 transition-transform duration-700 ease-out group-hover:translate-x-[380%] ${
          isDark
            ? 'bg-gradient-to-r from-transparent via-white/[0.07] to-transparent'
            : 'bg-gradient-to-r from-transparent via-[#F3BE63]/20 to-transparent'
        }`}
      />

      {/* Top Metallic Gold Accent Bar */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isDark ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
        }`}
      />

      {/* Delicate Architectural Pointed Arch Watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 220"
        fill="none"
        className={`pointer-events-none absolute -bottom-10 -right-8 h-52 w-44 transition-transform duration-500 ease-out group-hover:scale-105 ${
          isDark ? 'text-[#F3BE63]/[0.07]' : 'text-[#C8923E]/[0.08]'
        }`}
      >
        <path
          d="M20 220V110C20 65 55 30 90 12C125 30 160 65 160 110V220"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M42 220V116C42 82 66 56 90 42C114 56 138 82 138 116V220"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <circle cx="90" cy="112" r="24" stroke="currentColor" strokeWidth="0.8" />
      </svg>

      {/* Blueprint Grid Texture on Dark Featured Card */}
      {isDark && (
        <div
          aria-hidden="true"
          className="bg-blueprint-dark pointer-events-none absolute inset-0 opacity-50 transition-opacity duration-500 group-hover:opacity-75"
        />
      )}

      {/* Giant Watermark Number */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-5 top-3 select-none text-[86px] font-extrabold leading-none tracking-[-0.06em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1 group-hover:translate-y-1.5 sm:text-[106px] ${
          isDark
            ? 'text-white/[0.045] group-hover:text-[#F3BE63]/[0.14]'
            : 'text-[#B37927]/[0.06] group-hover:text-[#B37927]/[0.15]'
        }`}
      >
        {item.number}
      </span>

      {/* Subtle Drafting Corner Tick Top-Left */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-3.5 top-3.5 h-3.5 w-3.5 border-l border-t transition-all duration-300 group-hover:h-5 group-hover:w-5 ${
          isDark
            ? 'border-[#F3BE63]/40 group-hover:border-[#F3BE63]'
            : 'border-[#C8923E]/40 group-hover:border-[#B37927]'
        }`}
      />

      {/* Bottom-Right Diagonal Amber Corner Wedge */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 right-0 h-8 w-8 bg-gradient-to-tl from-[#B87D24] via-[#DFA243] to-[#F3BE63] transition-all duration-300 ease-out group-hover:h-11 group-hover:w-11 ${
          isDark ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'
        }`}
        style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
      />

      <div className="relative">
        {/* Icon Badge + Real Category Pill */}
        <div className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl border transition-all duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110 ${
              isDark
                ? 'border-[#E5A94C]/40 bg-[#E5A94C]/14 text-[#F3BE63] group-hover:border-[#F3BE63] group-hover:bg-[#E5A94C] group-hover:text-[#121316]'
                : 'border-[#E2D4BC] bg-[#FAF4E8] text-[#9E6C22] shadow-sm group-hover:border-[#121316] group-hover:bg-[#121316] group-hover:text-[#F3BE63]'
            }`}
          >
            <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </span>

          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] backdrop-blur-sm transition-colors duration-300 ${
              isDark
                ? 'border-[#E5A94C]/35 bg-[#E5A94C]/12 text-[#F3BE63]'
                : 'border-[#E4D8C1] bg-[#FAF7F2] text-[#8F6321] group-hover:border-[#D9A249] group-hover:bg-[#FDF5E4]'
            }`}
          >
            {item.tag}
          </span>
        </div>

        {/* Title */}
        <h3
          className={`mt-8 text-[25px] font-bold leading-snug tracking-[-0.02em] transition-transform duration-300 ease-out group-hover:translate-x-1 ${
            isDark
              ? 'text-white group-hover:text-[#FDE3B1]'
              : 'text-[#141416] group-hover:text-[#0E0F12]'
          }`}
        >
          {item.title}
        </h3>

        {/* Animated Gold Hairline Rule */}
        <span
          aria-hidden="true"
          className={`mt-3.5 block h-[2px] w-10 rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-20 ${
            isDark ? 'bg-gradient-to-r from-[#E5A94C] to-[#F3BE63]' : 'bg-[#D99B38]'
          }`}
        />

        {/* Exact Official Description */}
        <p
          className={`mt-4 text-[14.5px] leading-[1.75] transition-colors duration-300 ${
            isDark
              ? 'text-white/75 group-hover:text-white/92'
              : 'text-[#524E46] group-hover:text-[#33302A]'
          }`}
        >
          {item.description}
        </p>
      </div>

      {/* Bottom Action Row */}
      <div
        className={`relative mt-10 flex items-center justify-between border-t pt-5 transition-colors duration-300 ${
          isDark
            ? 'border-white/12 group-hover:border-[#E5A94C]/35'
            : 'border-[#ECE2D0] group-hover:border-[#DEC69B]'
        }`}
      >
        <Link
          to={item.to}
          className={`inline-flex items-center gap-2.5 text-[12.5px] font-bold uppercase tracking-[0.14em] transition-colors duration-300 ${
            isDark
              ? 'text-[#F3BE63] group-hover:text-white'
              : 'text-[#141416] group-hover:text-[#A8752A]'
          }`}
        >
          <span className="absolute inset-0 -top-72" aria-hidden="true" />
          <span className="relative">
            {item.cta}
            <span
              aria-hidden="true"
              className={`block h-[1.5px] w-full origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                isDark ? 'bg-[#F3BE63]' : 'bg-[#C8923E]'
              }`}
            />
          </span>
          <span
            className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 group-hover:translate-x-1.5 ${
              isDark
                ? 'bg-[#E5A94C]/15 text-[#F3BE63] group-hover:bg-[#E5A94C] group-hover:text-[#121316]'
                : 'bg-[#F4EDE0] text-[#9A6820] group-hover:bg-[#121316] group-hover:text-[#F3BE63]'
            }`}
          >
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </Link>

        <span
          className={`text-[11px] font-bold tracking-[0.2em] ${
            isDark ? 'text-white/35' : 'text-[#A89A82]'
          }`}
        >
          {item.number} / 03
        </span>
      </div>
    </motion.article>
  )
}

const CommunityPaths = () => {
  return (
    <section
      aria-labelledby="community-paths-heading"
      className="relative overflow-hidden border-y border-[#E2D4BC] bg-gradient-to-b from-[#F5EFE4] via-[#ECE2D1] to-[#F5EFE4] py-16 sm:py-22 lg:py-28"
    >
      {/* Background Layer 1: Soft Warm Ambient Gold Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-[340px] w-[340px] rounded-full bg-[#E5A94C]/14 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-8 h-[360px] w-[360px] rounded-full bg-[#C8923E]/16 blur-3xl"
      />

      {/* Background Layer 2: Crisp Architectural Drafting Grid + Dot Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.42]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(168,117,42,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,117,42,0.12) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 50%, black 45%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 50%, black 45%, transparent 100%)',
        }}
      />

      {/* Background Layer 3: Sweeping Awadhi Triple-Arch Elevation Line-Art */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        fill="none"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[320px] w-full text-[#B37927]/[0.12] sm:h-[380px]"
      >
        {/* Horizontal Drafting Baseline */}
        <line x1="0" y1="360" x2="1440" y2="360" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="378" x2="1440" y2="378" stroke="currentColor" strokeWidth="0.6" strokeDasharray="6 6" />
        {/* Left Arch Silhouette */}
        <path
          d="M120 360V215C120 155 170 115 225 90C280 115 330 155 330 215V360"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        {/* Center Grand Arch Silhouette */}
        <path
          d="M520 360V170C520 100 615 55 720 22C825 55 920 100 920 170V360"
          stroke="currentColor"
          strokeWidth="1.35"
        />
        <path
          d="M565 360V182C565 128 635 88 720 62C805 88 875 128 875 182V360"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="5 5"
        />
        {/* Right Arch Silhouette */}
        <path
          d="M1110 360V215C1110 155 1160 115 1215 90C1270 115 1320 155 1320 215V360"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        {/* Compass Circles */}
        <circle cx="720" cy="210" r="195" stroke="currentColor" strokeWidth="0.7" />
        <circle cx="720" cy="210" r="260" stroke="currentColor" strokeWidth="0.55" strokeDasharray="4 8" />
      </svg>

      {/* Top & Bottom Ornamental Gold Diamond Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-center"
      >
        <span className="h-[2px] w-40 bg-gradient-to-r from-transparent via-[#D99B38] to-transparent" />
      </div>

      {/* Side Vertical Architectural Axis Labels (Wide Screens) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-1/2 hidden -translate-y-1/2 -rotate-90 select-none text-[10px] font-bold uppercase tracking-[0.34em] text-[#9A7A4A]/45 2xl:block"
      >
        LAA · Membership Paths
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-90 select-none text-[10px] font-bold uppercase tracking-[0.34em] text-[#9A7A4A]/45 2xl:block"
      >
        Lucknow · Est. Late 60s
      </span>

      <div className="relative mx-auto max-w-[1380px] px-5 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#D9CBB2]/80 pb-8 md:flex-row md:items-end">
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

        {/* 3 Elevated Sculptural Architectural Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-8">
          {PATHS.map((item, idx) => (
            <CommunityCard key={item.number} item={item} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default CommunityPaths
