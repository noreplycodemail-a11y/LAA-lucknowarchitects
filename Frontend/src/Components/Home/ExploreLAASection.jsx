import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  MessageSquareText,
  Trophy,
  Users,
} from 'lucide-react'
import { MEDIA } from '../../data/siteData'
import baraImambara from '../../assets/bara-imambara.jpg'

const EXPLORE_ROWS = [
  {
    no: '01',
    icon: Users,
    title: 'Our Team',
    description: 'Office bearers and the people leading LAA.',
    to: '/team',
    previewImage: MEDIA.heroAwards,
    previewLabel: 'Leadership & Committees',
  },
  {
    no: '02',
    icon: BookOpen,
    title: 'Members Directory',
    description: 'Browse architects who are part of the association.',
    to: '/join/members-list',
    previewImage: MEDIA.studioEditorial,
    previewLabel: 'Verified Studios Across Lucknow',
  },
  {
    no: '03',
    icon: Trophy,
    title: 'Competitions',
    description: 'Design competitions and community challenges.',
    to: '/competitions',
    previewImage: MEDIA.heroFestival,
    previewLabel: 'Festivals, Awards & Briefs',
  },
  {
    no: '04',
    icon: MessageSquareText,
    title: 'Grievances',
    description: 'Raise a concern with the association.',
    to: '/contact/grievances',
    previewImage: baraImambara,
    previewLabel: 'Secretariat & Member Support',
  },
]

const ExploreLAASection = () => {
  const [activeIdx, setActiveIdx] = useState(0)
  const activeItem = EXPLORE_ROWS[activeIdx]

  return (
    <section
      aria-labelledby="explore-heading"
      className="relative overflow-hidden border-t border-[#E3D8C6] bg-gradient-to-b from-[#F2ECE2] via-[#EBE1D1] to-[#F4EEE4] py-14 sm:py-20 lg:py-24"
    >
      {/* Minimal Architectural Drafting Grid + Warm Ambient Glow */}
      <div
        aria-hidden="true"
        className="bg-arch-grid-fade pointer-events-none absolute inset-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-[320px] w-[320px] rounded-full bg-[#C8923E]/14 blur-3xl"
      />
      {/* Delicate Bottom-Right Awadhi Arch Contour Watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 280"
        fill="none"
        className="pointer-events-none absolute -bottom-10 right-6 hidden h-[280px] w-[260px] text-[#B37927]/[0.12] lg:block"
      >
        <path
          d="M25 280V145C25 82 78 38 130 14C182 38 235 82 235 145V280"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M55 280V152C55 104 92 70 130 50C168 70 205 104 205 152V280"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="5 6"
        />
      </svg>

      {/* Subtle Top-Left Blueprint Arc */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-[340px] w-[340px] text-[#C9A670]/22"
        viewBox="0 0 340 340"
        fill="none"
      >
        <circle cx="170" cy="170" r="110" stroke="currentColor" strokeWidth="1" />
        <circle cx="170" cy="170" r="160" stroke="currentColor" strokeWidth="0.75" />
      </svg>

      <div className="relative mx-auto max-w-[1380px] px-5 lg:px-10">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Intro + CTA + Dynamic Matted Visual Preview */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <p className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
                <span className="h-[1.5px] w-8 bg-[#C8923E]" aria-hidden="true" />
                Explore
              </p>
              <h2
                id="explore-heading"
                className="mt-3.5 text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#141416]"
              >
                Everything in One{' '}
                <span className="italic text-[#B37927]">Place</span>
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-[1.75] text-[#55524B]">
                Meet the people behind the association, browse the member directory and
                stay connected with what LAA is doing.
              </p>
              <div className="mt-7">
                <Link
                  to="/contact"
                  className="group relative inline-flex h-[48px] items-center gap-3 overflow-hidden bg-[#1D1D1E] px-7 text-[12.5px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#111112]"
                >
                  <span>Get in Touch</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 right-0 h-3.5 w-3.5 bg-gradient-to-tl from-[#D99B38] via-[#E5A94C] to-[#F3BE63]"
                    style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
                  />
                </Link>
              </div>
            </div>

            {/* Interactive Preview Plate — swaps smoothly when hovering right cards */}
            <div className="hidden border border-[#E4D8C1] bg-white p-2.5 shadow-[0_18px_40px_rgba(20,18,14,0.08)] lg:block">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#141416]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeItem.no}
                    src={activeItem.previewImage}
                    alt={activeItem.title}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101114]/82 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-white">
                  <div>
                    <span className="block text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#F3BE63]">
                      {activeItem.no} · {activeItem.previewLabel}
                    </span>
                    <span className="mt-0.5 block text-[16px] font-bold">
                      {activeItem.title}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Elevated Architectural Index Cards */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            {EXPLORE_ROWS.map((row, idx) => {
              const Icon = row.icon
              const isActive = activeIdx === idx

              return (
                <motion.div
                  key={row.no}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="flex-1"
                >
                  <Link
                    to={row.to}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    className={`group relative flex h-full items-center justify-between gap-3 overflow-hidden rounded-xl border px-4 py-5 transition-all duration-300 sm:gap-5 sm:px-7 sm:py-6 ${
                      isActive
                        ? 'border-[#141416] bg-[#121316] text-white shadow-[0_20px_44px_rgba(14,15,18,0.18)]'
                        : 'border-[#E4D8C1] bg-white text-[#141416] shadow-[0_8px_22px_rgba(20,18,14,0.04)] hover:border-[#D99B38]'
                    }`}
                  >
                    {/* Top Metallic Accent Bar when Active */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24] transition-opacity duration-300 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />

                    {/* Giant Faint Watermark Number */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -bottom-3 right-16 select-none text-[76px] font-extrabold leading-none tracking-[-0.06em] transition-colors duration-300 ${
                        isActive ? 'text-white/[0.04]' : 'text-[#B37927]/[0.05]'
                      }`}
                    >
                      {row.no}
                    </span>

                    <div className="relative flex min-w-0 items-center gap-3.5 sm:gap-6">
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 sm:h-12 sm:w-12 ${
                          isActive
                            ? 'border-[#E5A94C]/40 bg-[#E5A94C]/14 text-[#F3BE63]'
                            : 'border-[#E6DAC4] bg-[#F5EEE0] text-[#9E6C22]'
                        }`}
                      >
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>

                      <div className="min-w-0">
                        <span
                          className={`block text-[10.5px] font-bold uppercase tracking-[0.2em] ${
                            isActive ? 'text-[#F3BE63]' : 'text-[#B37927]'
                          }`}
                        >
                          {row.no}
                        </span>
                        <h3
                          className={`mt-0.5 text-[17.5px] font-bold leading-snug tracking-tight sm:text-[20px] ${
                            isActive ? 'text-white' : 'text-[#141416]'
                          }`}
                        >
                          {row.title}
                        </h3>
                        <p
                          className={`mt-1 text-[13.5px] leading-relaxed ${
                            isActive ? 'text-white/70' : 'text-[#57544E]'
                          }`}
                        >
                          {row.description}
                        </p>
                      </div>
                    </div>

                    {/* Circular Arrow Action Badge */}
                    <span
                      aria-hidden="true"
                      className={`relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:h-11 sm:w-11 ${
                        isActive
                          ? 'border-[#E5A94C] bg-[#E5A94C] text-[#141416]'
                          : 'border-[#E0D5C2] bg-[#FAF7F2] text-[#141416] group-hover:border-[#D99B38]'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExploreLAASection
