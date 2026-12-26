import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
} from 'lucide-react'
import { HERO_SLIDES, TICKER_ITEMS } from '../../data/siteData'

const AUTO_INTERVAL_MS = 6500

const HeroCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const touchStartX = useRef(null)

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  const activeSlide = HERO_SLIDES[activeIndex]

  const goToSlide = useCallback(
    (nextIndex, announce = true) => {
      const wrapped = (nextIndex + HERO_SLIDES.length) % HERO_SLIDES.length
      setActiveIndex(wrapped)
      if (announce) {
        const s = HERO_SLIDES[wrapped]
        setAnnouncement(
          `Slide ${wrapped + 1} of ${HERO_SLIDES.length}: ${s.titleTop} ${s.titleAccent}`
        )
      }
    },
    []
  )

  // Auto-advance (respects pause toggle & reduced motion)
  useEffect(() => {
    if (isPaused || prefersReducedMotion) return
    const timer = setInterval(() => {
      goToSlide(activeIndex + 1, false)
    }, AUTO_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [activeIndex, isPaused, prefersReducedMotion, goToSlide])

  // Keyboard left/right arrows on focused carousel region
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goToSlide(activeIndex + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goToSlide(activeIndex - 1)
    }
  }

  // Lightweight swipe support for touch devices
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
  }
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current
    const diff = touchStartX.current - endX
    touchStartX.current = null
    if (Math.abs(diff) > 50) {
      goToSlide(diff > 0 ? activeIndex + 1 : activeIndex - 1)
    }
  }

  const HeadingTag = activeIndex === 0 ? 'h1' : 'h2'

  return (
    <section
      className="relative flex w-full flex-col bg-[#0C0D10] text-white"
      aria-roledescription="carousel"
      aria-label="Lucknow Architects Association highlights"
      onKeyDown={handleKeyDown}
    >
      {/* Mobile: 72px header + 34px ticker = 106px | Desktop: 120px header + 34px ticker = 154px */}
      <div
        className="relative h-[calc(100dvh-106px)] min-h-[490px] max-h-[680px] w-full overflow-hidden md:h-[calc(100dvh-154px)] md:min-h-[470px]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Crossfading Full-Bleed Architectural Photograph */}
        <AnimatePresence mode="sync">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={activeSlide.image}
              alt={activeSlide.alt}
              fetchPriority={activeIndex === 0 ? 'high' : 'low'}
              width={1600}
              height={900}
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Soft Minimal Gradient Scrims — lets photography breathe */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0C0D10]/85 via-[#0C0D10]/40 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0D10]/80 via-transparent to-[#0C0D10]/20"
          aria-hidden="true"
        />

        {/* Delicate Architectural Hairline Frame Accent */}
        <div
          className="pointer-events-none absolute inset-x-5 inset-y-5 hidden border border-white/10 lg:inset-x-10 lg:inset-y-6 lg:block"
          aria-hidden="true"
        />

        {/* Editorial Content — Minimal, Spacious, Bottom-Left Anchored */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-4 py-6 sm:px-6 sm:py-10 lg:px-14 lg:py-12">
          {/* Top Minimal Meta Row */}
          <div className="flex items-center justify-between text-[10.5px] font-mono uppercase tracking-[0.18em] text-white/75 sm:text-[11px] sm:tracking-[0.22em]">
            <span className="inline-flex min-w-0 items-center gap-2.5 sm:gap-3">
              <span className="shrink-0 text-[#F3BE63]">{activeSlide.id}</span>
              <span className="h-px w-6 shrink-0 bg-white/30 sm:w-8" aria-hidden="true" />
              <span className="truncate">{activeSlide.eyebrow}</span>
            </span>
            <span className="hidden text-white/55 sm:inline">
              26.8606° N · Lucknow
            </span>
          </div>

          {/* Center-Lower Editorial Typography */}
          <div className="mt-auto max-w-2xl pb-6 sm:pb-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              >
                <HeadingTag className="text-[clamp(2rem,8.5vw,4.25rem)] font-light leading-[1.06] tracking-[-0.03em] text-white">
                  <span className="block font-semibold">{activeSlide.titleTop}</span>
                  <span className="mt-0.5 block font-serif font-medium italic text-[#F3BE63]">
                    {activeSlide.titleAccent}
                  </span>
                </HeadingTag>

                <p className="mt-3.5 max-w-lg text-[14px] leading-relaxed text-white/80 sm:mt-4 sm:text-[15.5px]">
                  {activeSlide.description}
                </p>

                {/* Minimalist Actions — clean slim pill + underline link */}
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-7 sm:gap-6">
                  <Link
                    to={activeSlide.primaryCta.to}
                    className="group inline-flex h-10 items-center gap-2 rounded-full bg-white px-5 text-[12.5px] font-semibold tracking-[0.02em] text-[#0C0D10] transition-all hover:bg-[#F3BE63] sm:h-11 sm:px-6 sm:text-[13px]"
                  >
                    {activeSlide.primaryCta.label}
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    to={activeSlide.secondaryCta.to}
                    className="group inline-flex items-center gap-2 border-b border-white/40 pb-1 text-[12.5px] font-medium tracking-[0.02em] text-white/90 transition-colors hover:border-[#F3BE63] hover:text-[#F3BE63] sm:text-[13px]"
                  >
                    {activeSlide.secondaryCta.label}
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Floating Minimal Bottom Bar (no chunky black background block) */}
          <div className="flex items-center justify-between gap-4 border-t border-white/15 pt-4">
            {/* Minimal Progress Dash Markers */}
            <nav
              aria-label="Choose hero slide"
              className="flex items-center gap-2.5 sm:gap-3"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex
                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-current={isActive ? 'true' : undefined}
                    aria-label={`Go to slide ${idx + 1}: ${slide.titleTop} ${slide.titleAccent}`}
                    onClick={() => goToSlide(idx)}
                    className="group flex min-h-[28px] items-center py-2"
                  >
                    <span
                      className={`relative block h-[2px] overflow-hidden transition-all duration-300 ${
                        isActive
                          ? 'w-12 bg-white/30 sm:w-16'
                          : 'w-6 bg-white/25 group-hover:w-9 group-hover:bg-white/55'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          key={`${slide.id}-${isPaused}`}
                          initial={{ scaleX: isPaused || prefersReducedMotion ? 1 : 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: isPaused || prefersReducedMotion ? 0 : AUTO_INTERVAL_MS / 1000,
                            ease: 'linear',
                          }}
                          className="block h-full origin-left bg-[#F3BE63]"
                        />
                      )}
                    </span>
                  </button>
                )
              })}
              <span className="ml-1.5 hidden font-mono text-[11px] tracking-[0.14em] text-white/60 sm:inline">
                {activeSlide.id} / 0{HERO_SLIDES.length}
              </span>
            </nav>

            {/* Right Minimal Caption + Ghost Controls */}
            <div className="flex items-center gap-5">
              <span className="hidden text-[12px] tracking-[0.02em] text-white/65 md:inline">
                {activeSlide.caption}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-[#F3BE63] hover:text-[#F3BE63]"
                >
                  {isPaused ? (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(activeIndex - 1)}
                  aria-label="Previous slide"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/90 transition-colors hover:border-[#F3BE63] hover:bg-[#F3BE63] hover:text-[#0C0D10]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(activeIndex + 1)}
                  aria-label="Next slide"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/90 transition-colors hover:border-[#F3BE63] hover:bg-[#F3BE63] hover:text-[#0C0D10]"
                >
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Visually Hidden Live Region */}
        <p className="sr-only" role="status" aria-live="polite">
          {announcement}
        </p>
      </div>

      {/* Slim Quiet Ticker Strip */}
      <div
        className="ticker-wrapper relative h-[34px] overflow-hidden border-t border-white/10 bg-[#121317] flex items-center"
        aria-label="Association highlights"
      >
        <div className="ticker-track flex w-max items-center gap-10">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex shrink-0 items-center gap-10 font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/65"
            >
              <span>{item}</span>
              <span className="h-1 w-1 rotate-45 bg-[#E5A94C]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HeroCarousel
