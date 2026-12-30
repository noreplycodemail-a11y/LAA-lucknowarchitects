import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { LEADERSHIP_TEAM } from '../../data/siteData'

const LeadershipSection = () => {
  const trackRef = useRef(null)
  const [activeDot, setActiveDot] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  const totalMembers = LEADERSHIP_TEAM.length

  const scrollByCard = useCallback((direction) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector('[data-team-card]')
    const step = card ? card.getBoundingClientRect().width + 24 : 320
    const maxScroll = track.scrollWidth - track.clientWidth

    if (direction > 0 && track.scrollLeft >= maxScroll - 8) {
      track.scrollTo({ left: 0, behavior: 'smooth' })
      setActiveDot(0)
    } else if (direction < 0 && track.scrollLeft <= 8) {
      track.scrollTo({ left: maxScroll, behavior: 'smooth' })
      setActiveDot(totalMembers - 1)
    } else {
      track.scrollBy({ left: direction * step, behavior: 'smooth' })
    }
  }, [totalMembers])

  // Sync active indicator dot on manual scroll
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const onScroll = () => {
      const card = track.querySelector('[data-team-card]')
      const step = card ? card.getBoundingClientRect().width + 24 : 320
      const idx = Math.round(track.scrollLeft / step)
      setActiveDot(Math.max(0, Math.min(totalMembers - 1, idx)))
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => track.removeEventListener('scroll', onScroll)
  }, [totalMembers])

  // Gentle auto-scroll every 4.5s (pauses on hover)
  useEffect(() => {
    if (isHovered) return
    const timer = setInterval(() => scrollByCard(1), 4500)
    return () => clearInterval(timer)
  }, [isHovered, scrollByCard])

  return (
    <section
      aria-labelledby="leadership-heading"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#FCFBF8] to-white py-14 sm:py-20 lg:py-24"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Minimal Micro-Dot Drafting Surface (soft radial fade) */}
      <div
        aria-hidden="true"
        className="bg-arch-dots pointer-events-none absolute inset-0 opacity-75"
        style={{
          maskImage:
            'radial-gradient(ellipse 90% 80% at 50% 50%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 90% 80% at 50% 50%, black 35%, transparent 100%)',
        }}
      />

      {/* Soft Warm Accent Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-20 h-[320px] w-[320px] rounded-full bg-[#E5A94C]/10 blur-3xl"
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[320px] w-[320px] text-[#C9A670]/20"
        viewBox="0 0 320 320"
        fill="none"
      >
        <circle cx="160" cy="160" r="105" stroke="currentColor" strokeWidth="1" />
        <circle cx="160" cy="160" r="148" stroke="currentColor" strokeWidth="0.7" strokeDasharray="4 7" />
      </svg>

      <div className="relative mx-auto max-w-[1380px] px-5 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
              <span className="h-[1.5px] w-8 bg-[#C8923E]" aria-hidden="true" />
              Team LAA
            </p>
            <h2
              id="leadership-heading"
              className="mt-3.5 text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#141416]"
            >
              The People Behind{' '}
              <span className="italic text-[#B37927]">LAA</span>
            </h2>
            <p className="mt-3.5 text-[15px] leading-relaxed text-[#57544E]">
              Meet the office bearers who lead the association, along with its
              executive members and committees.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/team"
              className="group relative inline-flex h-[48px] shrink-0 items-center gap-3 overflow-hidden bg-[#1D1D1E] px-7 text-[12.5px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#111112]"
            >
              <span>Meet the Team</span>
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

        {/* Carousel Controls Strip */}
        <div className="mt-9 flex items-center justify-between border-t border-[#EAE4D9] pt-6">
          <div className="flex items-center gap-1.5 sm:gap-2" aria-label="Carousel position">
            {LEADERSHIP_TEAM.map((m, idx) => (
              <button
                key={m.name}
                type="button"
                aria-label={`View ${m.name}`}
                onClick={() => {
                  const track = trackRef.current
                  const card = track?.querySelector('[data-team-card]')
                  const step = card ? card.getBoundingClientRect().width + 24 : 320
                  track?.scrollTo({ left: idx * step, behavior: 'smooth' })
                }}
                className="py-2"
              >
                <span
                  className={`block h-[2.5px] transition-all duration-300 ${
                    activeDot === idx
                      ? 'w-7 bg-[#141416] sm:w-9'
                      : 'w-3.5 bg-[#DFD7C8] hover:bg-[#C8923E] sm:w-5'
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous member"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD7C8] bg-white text-[#141416] transition-colors hover:border-[#141416] hover:bg-[#141416] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next member"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD7C8] bg-white text-[#141416] transition-colors hover:border-[#141416] hover:bg-[#141416] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Portrait Carousel */}
        <div
          ref={trackRef}
          className="mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {LEADERSHIP_TEAM.map((member, index) => (
            <motion.article
              key={member.name}
              data-team-card
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: Math.min(index * 0.06, 0.28),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[calc(25%-18px)]"
            >
              {/* Clean Editorial Portrait Frame */}
              <div className="relative overflow-hidden border border-[#EAE4D9] bg-[#F3EFE8] transition-all duration-300 group-hover:border-[#D9A249] group-hover:shadow-[0_20px_42px_rgba(20,18,14,0.1)]">
                <img
                  src={member.photo}
                  alt={member.name}
                  loading="lazy"
                  width={480}
                  height={560}
                  className="aspect-[4/4.6] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {/* Subtle Bottom-Right Corner Gold Accent */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 bg-gradient-to-tl from-[#B87D24] via-[#DFA243] to-[#F3BE63] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
                />
                {/* Subtle Numeric Plate */}
                <span
                  aria-hidden="true"
                  className="absolute left-3.5 top-3.5 bg-white/90 px-2 py-0.5 text-[10.5px] font-bold tracking-[0.14em] text-[#141416] backdrop-blur-sm"
                >
                  0{index + 1}
                </span>
              </div>

              {/* Clean Name & Designation */}
              <div className="mt-4">
                <h3 className="text-[18px] font-bold leading-snug tracking-tight text-[#141416] transition-colors group-hover:text-[#A8752A]">
                  {member.name}
                </h3>
                <p className="mt-1 text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#B37927]">
                  {member.role}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LeadershipSection
