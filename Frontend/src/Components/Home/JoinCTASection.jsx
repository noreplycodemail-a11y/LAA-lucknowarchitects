import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { MEDIA } from '../../data/siteData'

const JoinCTASection = () => {
  return (
    <section
      aria-labelledby="join-heading"
      className="relative w-full overflow-hidden border-t-2 border-[#E5A94C]/80 bg-[#0E0F12] text-white"
    >
      {/* Subtle Flowing Blueprint Contour Lines on Left */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-16 z-10 h-[340px] w-[460px] text-[#E5A94C]/16"
        viewBox="0 0 460 340"
        fill="none"
      >
        {[0, 14, 28, 42, 56, 70].map((offset) => (
          <path
            key={offset}
            d={`M -10 ${300 - offset} C 120 ${230 - offset}, 230 ${120 + offset * 0.4}, 420 ${20 + offset * 0.3}`}
            stroke="currentColor"
            strokeWidth="0.9"
          />
        ))}
      </svg>

      {/* Full-Width Sharp Split Layout */}
      <div className="relative grid w-full items-stretch lg:grid-cols-12">
        {/* Left Content (aligned with site container left edge) */}
        <div className="relative z-10 flex flex-col justify-center px-5 py-14 sm:px-8 sm:py-16 lg:col-span-7 lg:py-24 lg:pl-[max(2.5rem,calc((100vw-1380px)/2+2.5rem))] lg:pr-14">
          <p className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#F3BE63]">
            <span className="h-[1.5px] w-8 bg-[#E5A94C]" aria-hidden="true" />
            Lucknow Architects Association
          </p>

          <h2
            id="join-heading"
            className="mt-4 max-w-2xl text-[clamp(2.2rem,3.8vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white"
          >
            Building a{' '}
            <span className="bg-gradient-to-r from-[#F8D989] via-[#E5A94C] to-[#C9882C] bg-clip-text italic text-transparent">
              Stronger
            </span>{' '}
            Architectural Community
          </h2>

          <p className="mt-5 max-w-lg text-[15.5px] leading-[1.75] text-white/75">
            Connect with architects, participate in professional initiatives,
            explore opportunities and become part of the LAA community.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              to="/join"
              className="group inline-flex h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#F4C46A] to-[#DC9C3A] px-8 text-[12.5px] font-bold uppercase tracking-[0.06em] text-[#141416] shadow-[0_12px_28px_rgba(229,169,76,0.25)] transition-all hover:brightness-105 sm:h-[50px] sm:w-auto sm:text-[13px]"
            >
              Become a Member
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/contact"
              className="group inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/28 bg-white/[0.04] px-7 text-[12.5px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:border-[#F3BE63] hover:text-[#F3BE63] sm:h-[50px] sm:w-auto sm:text-[13px]"
            >
              Contact Us
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Right Full-Bleed Sharp Architectural Showcase Image */}
        <div className="relative min-h-[240px] overflow-hidden sm:min-h-[300px] lg:col-span-5 lg:min-h-[440px]">
          <img
            src={MEDIA.heroModern}
            alt="Contemporary brass jali architectural pavilion illuminated at dusk"
            loading="lazy"
            className="h-full w-full object-cover object-center brightness-110 contrast-105"
          />
          {/* Subtle edge feathering only — keeps pavilion sharp and vivid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E0F12] via-[#0E0F12]/12 via-25% to-transparent max-lg:bg-gradient-to-b"
          />
          {/* Bottom-Right Diagonal Amber Corner Wedge */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 h-12 w-12 bg-gradient-to-tl from-[#B87D24] via-[#DFA243] to-[#F3BE63]"
            style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
          />
        </div>
      </div>
    </section>
  )
}

export default JoinCTASection
