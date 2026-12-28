import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight, Home } from 'lucide-react'
import { MEDIA } from '../../data/siteData'

const EventsVideoHero = () => {
  return (
    <section
      aria-label="Events and Gatherings hero"
      className="relative h-[340px] w-full overflow-hidden bg-[#101114] sm:h-[430px] lg:h-[500px]"
    >
      {/* Real Autoplay Aerial Lucknow Video Hero */}
      <video
        src="/events-hero.mp4"
        poster={MEDIA.heroHeritage}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="h-full w-full object-cover object-center"
      />

      {/* Refined Editorial Gradient Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0F12]/90 via-[#0E0F12]/28 to-[#0E0F12]/20"
      />

      {/* Bottom Anchored Content + Floating Breadcrumb Pill */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1380px] flex-col justify-end px-5 pb-10 sm:pb-12 lg:px-10 lg:pb-14">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <p className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F3BE63] sm:text-[11.5px]">
              <span className="h-[1.5px] w-7 bg-[#E5A94C]" aria-hidden="true" />
              Lucknow Architects Association
            </p>
            <h1 className="mt-3 text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
              Events &amp;{' '}
              <span className="italic text-[#F3BE63]">Gatherings</span>
            </h1>
            <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-white/82 sm:text-[15.5px]">
              Explore past events, festivals and community gatherings from the LAA family.
            </p>
          </motion.div>

          <nav
            aria-label="Breadcrumb"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-white/18 bg-[#0E0F12]/55 px-4 py-2 text-[11.5px] font-semibold uppercase tracking-[0.14em] backdrop-blur-md"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-[#F3BE63]"
            >
              <Home className="h-3.5 w-3.5 text-[#E5A94C]" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/35" aria-hidden="true" />
            <span className="text-[#F3BE63]">Events</span>
          </nav>
        </div>
      </div>

      {/* Crisp Bottom Metallic Gold Hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[2.5px] bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24]"
      />
    </section>
  )
}

export default EventsVideoHero
