import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { HERO_SLIDES, TICKER_ITEMS } from '../../data/siteData'

const AUTO_INTERVAL_MS = 6500

const HeroCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [announcement, setAnnouncement] = useState('')
  const touchStartX = useRef(null)

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  const activeSlide = HERO_SLIDES[activeIndex]

  const goToSlide = useCallback((nextIndex, announce = true) => {
    const wrapped = (nextIndex + HERO_SLIDES.length) % HERO_SLIDES.length
    setActiveIndex(wrapped)
    if (announce) {
      const s = HERO_SLIDES[wrapped]
      setAnnouncement(
        `Slide ${wrapped + 1} of ${HERO_SLIDES.length}: ${s.titleTop} ${s.titleAccent}`,
      )
    }
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return
    const timer = setInterval(() => {
      goToSlide(activeIndex + 1, false)
    }, AUTO_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [activeIndex, prefersReducedMotion, goToSlide])

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goToSlide(activeIndex + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goToSlide(activeIndex - 1)
    }
  }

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
      {/* Full-bleed single-screen viewport frame */}
      <div
        className="relative h-[calc(100dvh-106px)] min-h-[460px] max-h-[680px] w-full overflow-hidden md:h-[calc(100dvh-154px)] md:min-h-[480px]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Full-bleed architectural photograph crossfade */}
        <AnimatePresence mode="sync">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, scale: 1.035 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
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

        {/* Subtle editorial bottom scrim — keeps photography vivid & bright */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C0F]/88 via-[#0B0C0F]/22 to-[#0B0C0F]/18"
          aria-hidden="true"
        />

        {/* Minimal bottom-anchored editorial lockup */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-6 sm:px-8 sm:pb-8 lg:px-14 lg:pb-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-5 pb-7 md:flex-row md:items-end md:justify-between md:gap-10 sm:pb-8"
            >
              {/* Left: Eyebrow + Clean 2-line Display Title only */}
              <div className="max-w-3xl">
                <p className="inline-flex items-center gap-3 text-[10.5px] font-semibold uppercase tracking-[0.26em] text-[#F3BE63] sm:text-[11px]">
                  <span className="h-px w-7 bg-[#E5A94C]" aria-hidden="true" />
                  <span>{activeSlide.eyebrow}</span>
                </p>

                <HeadingTag className="mt-3 text-[clamp(2.25rem,5.2vw,4.6rem)] font-light leading-[1.03] tracking-[-0.03em] text-white">
                  <span className="block font-semibold">{activeSlide.titleTop}</span>
                  <span className="block italic text-[#F3BE63]">
                    {activeSlide.titleAccent}
                  </span>
                </HeadingTag>
              </div>

              {/* Right: Single crisp minimal action */}
              <div className="shrink-0 md:pb-1.5">
                <Link
                  to={activeSlide.primaryCta.to}
                  className="group inline-flex h-11 items-center gap-2.5 rounded-full bg-white px-6 text-[13px] font-semibold tracking-[0.015em] text-[#0E0F12] shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-all duration-200 hover:bg-[#F3BE63]"
                >
                  <span>{activeSlide.primaryCta.label}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Whisper-quiet bottom hairline bar: Progress dashes + arrows */}
          <div className="flex items-center justify-between border-t border-white/20 pt-4">
            <nav aria-label="Choose hero slide" className="flex items-center gap-2.5">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex
                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-current={isActive ? 'true' : undefined}
                    aria-label={`Go to slide ${idx + 1}: ${slide.titleTop} ${slide.titleAccent}`}
                    onClick={() => goToSlide(idx)}
                    className="group flex min-h-[24px] items-center py-1.5"
                  >
                    <span
                      className={`relative block h-[2px] overflow-hidden transition-all duration-300 ${
                        isActive
                          ? 'w-12 bg-white/30 sm:w-16'
                          : 'w-5 bg-white/25 group-hover:w-8 group-hover:bg-white/60'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          key={slide.id}
                          initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : AUTO_INTERVAL_MS / 1000,
                            ease: 'linear',
                          }}
                          className="block h-full origin-left bg-[#F3BE63]"
                        />
                      )}
                    </span>
                  </button>
                )
              })}
              <span className="ml-2 text-[11px] font-medium tracking-[0.16em] text-white/65 tabular-nums">
                {activeSlide.id} / 0{HERO_SLIDES.length}
              </span>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goToSlide(activeIndex - 1)}
                aria-label="Previous slide"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/90 transition-colors hover:border-[#F3BE63] hover:bg-[#F3BE63] hover:text-[#0E0F12]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goToSlide(activeIndex + 1)}
                aria-label="Next slide"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/90 transition-colors hover:border-[#F3BE63] hover:bg-[#F3BE63] hover:text-[#0E0F12]"
              >
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {announcement}
        </p>
      </div>

      {/* Slim Ticker Strip */}
      <div
        className="ticker-wrapper relative flex h-[34px] items-center overflow-hidden border-t border-white/10 bg-[#121317]"
        aria-label="Association highlights"
      >
        <div className="ticker-track flex w-max items-center gap-10">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex shrink-0 items-center gap-10 text-[10.5px] font-medium uppercase tracking-[0.2em] text-white/60"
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
