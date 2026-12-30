import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Expand,
  MapPin,
  Pause,
  Play,
  X,
} from 'lucide-react'
import newspaperImg from '../../assets/gallery/newspaper.jpg'
import lafAgraImg from '../../assets/gallery/laf-agra.jpg'
import knowledgeSanjayImg from '../../assets/gallery/knowledge-sanjay-singh.jpg'
import iiaCricketImg from '../../assets/gallery/iia-cricket.jpg'
import electionAmarUjalaImg from '../../assets/gallery/election-amar-ujala.jpg'

const AUTO_INTERVAL_MS = 5000

const RECENT_GALLERY = [
  {
    id: 'laf-agra',
    no: '01',
    year: '2026',
    tag: 'Outreach',
    location: 'Agra',
    title: 'LAF promotion at Agra Jaypee Palace',
    image: lafAgraImg,
  },
  {
    id: 'knowledge-sanjay',
    no: '02',
    year: '2026',
    tag: 'Knowledge',
    location: 'Lucknow',
    title: 'Knowledge Session – Ar Sanjay Singh',
    image: knowledgeSanjayImg,
  },
  {
    id: 'iia-cricket',
    no: '03',
    year: '2026',
    tag: 'Community',
    location: 'Lucknow',
    title: 'Hosting Guest for IIA Cricket Tournament',
    image: iiaCricketImg,
  },
  {
    id: 'newspaper',
    no: '04',
    year: '2026',
    tag: 'Press Archive',
    location: 'Lucknow',
    title: 'Newspaper',
    image: newspaperImg,
  },
  {
    id: 'election',
    no: '05',
    year: '2026',
    tag: 'Press Archive',
    location: 'Lucknow',
    title: 'Election – Amar Ujala, MyCity',
    image: electionAmarUjalaImg,
  },
]

const GalleryAwards = () => {
  const dialogRef = useRef(null)
  const touchStartX = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const total = RECENT_GALLERY.length
  const featured = RECENT_GALLERY[activeIndex]
  const lightboxItem = lightboxIndex !== null ? RECENT_GALLERY[lightboxIndex] : null
  const autoplayStopped = isPaused || isHovering || lightboxIndex !== null

  const goTo = useCallback(
    (idx) => {
      setActiveIndex((idx + total) % total)
    },
    [total],
  )

  useEffect(() => {
    if (autoplayStopped) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, AUTO_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [autoplayStopped, total])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (lightboxIndex !== null) {
      if (!dialog.open) dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [lightboxIndex])

  const stepLightbox = (dir) => {
    setLightboxIndex((prev) => {
      if (prev === null) return 0
      return (prev + dir + total) % total
    })
  }

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const diff = touchStartX.current - (e.changedTouches[0]?.clientX ?? touchStartX.current)
    touchStartX.current = null
    if (Math.abs(diff) > 45) {
      goTo(diff > 0 ? activeIndex + 1 : activeIndex - 1)
    }
  }

  const isPress = featured.tag === 'Press Archive'

  return (
    <section
      aria-labelledby="gallery-heading"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="relative overflow-hidden border-b border-[#E6DAC4] bg-gradient-to-b from-[#FAF7F2] via-[#F4EEE2] to-[#FAF7F2] py-16 sm:py-20 lg:py-24"
    >
      {/* Minimal Drafting Grid + Subtle Warm Ambient Glow */}
      <div
        aria-hidden="true"
        className="bg-arch-grid-fade pointer-events-none absolute inset-0 opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-[320px] w-[320px] rounded-full bg-[#E5A94C]/12 blur-3xl"
      />

      {/* Subtle Top-Right Architectural Arc Accent */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[380px] w-[380px] text-[#C9A670]/16"
        viewBox="0 0 380 380"
        fill="none"
      >
        <circle cx="190" cy="190" r="120" stroke="currentColor" strokeWidth="1" />
        <circle cx="190" cy="190" r="175" stroke="currentColor" strokeWidth="0.75" />
      </svg>

      <div className="relative mx-auto max-w-[1380px] px-5 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
              <span className="h-[1.5px] w-8 bg-[#C8923E]" aria-hidden="true" />
              Events &amp; Highlights
            </p>
            <h2
              id="gallery-heading"
              className="mt-3 text-[clamp(2rem,3.5vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#141416]"
            >
              Moments That Define{' '}
              <span className="italic text-[#B37927]">LAA</span>
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#57544E] sm:text-[15px]">
              Explore recent events, activities and memorable moments from the
              Lucknow Architects Association community.
            </p>
          </div>

          {/* Right Controls: Pause/Play + Arrows */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D8CBB4] bg-white text-[#57544E] shadow-sm transition-all duration-200 hover:border-[#141416] hover:text-[#141416]"
            >
              {isPaused ? (
                <Play className="h-4 w-4 translate-x-[1px]" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous moment"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D8CBB4] bg-white text-[#141416] shadow-sm transition-all duration-200 hover:border-[#141416] hover:bg-[#141416] hover:text-[#F3BE63]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next moment"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D8CBB4] bg-white text-[#141416] shadow-sm transition-all duration-200 hover:border-[#141416] hover:bg-[#141416] hover:text-[#F3BE63]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Main Cinema Split Card — Editorial Dark Panel + Pure Unobstructed Image */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="mt-10 overflow-hidden rounded-[24px] border border-[#E4D8C1] bg-[#111215] shadow-[0_32px_70px_rgba(14,15,18,0.18)]"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left Dark Editorial Panel (42%) */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-[#111215] p-7 text-white sm:p-10 lg:col-span-5 lg:min-h-[450px] lg:p-12">
              <div
                aria-hidden="true"
                className="bg-blueprint-dark pointer-events-none absolute inset-0 opacity-45"
              />
              {/* Top Metallic Gold Accent Bar */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24]"
              />
              {/* Subtle Corner Wedge */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-8 w-8 bg-gradient-to-tr from-[#B87D24] via-[#DFA243] to-[#F3BE63] opacity-85"
                style={{ clipPath: 'polygon(0 0, 0 100%, 100% 100%)' }}
              />

              {/* Top Slide Numeral + Category */}
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="flex items-baseline gap-1.5 tabular-nums">
                  <span className="text-[42px] font-bold leading-none tracking-[-0.04em] text-[#F3BE63]">
                    {featured.no}
                  </span>
                  <span className="text-[15px] font-medium text-white/40">
                    / 0{total}
                  </span>
                </div>
                <span className="inline-flex rounded-full border border-[#E5A94C]/35 bg-[#E5A94C]/12 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3BE63]">
                  {featured.tag}
                </span>
              </div>

              {/* Center Title + Meta (Animated on Slide Change) */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`copy-${featured.id}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 my-8 lg:my-0"
                >
                  <span
                    aria-hidden="true"
                    className="mb-5 block h-[2px] w-12 bg-[#E5A94C]"
                  />
                  <h3 className="text-[clamp(1.6rem,2.7vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white">
                    {featured.title}
                  </h3>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] text-white/75">
                    <span className="inline-flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-[#E5A94C]" aria-hidden="true" />
                      {featured.year}
                    </span>
                    <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#E5A94C]" aria-hidden="true" />
                      {featured.location}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Bottom Actions */}
              <div className="relative z-10 flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(activeIndex)}
                  className="group inline-flex h-[46px] items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#E5A94C] to-[#F3BE63] px-6 text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#141416] shadow-[0_10px_28px_rgba(229,169,76,0.22)] transition-all hover:brightness-105"
                >
                  <span>View Moment</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
                <Link
                  to="/gallery"
                  className="group inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-white/75 transition-colors hover:text-[#F3BE63]"
                >
                  <span>All Gallery</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Right Pure Full-Bleed Sharp Image Panel (58%) */}
            <button
              type="button"
              onClick={() => setLightboxIndex(activeIndex)}
              aria-label={`Open full view of ${featured.title}`}
              className={`group relative aspect-[16/10] w-full overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[450px] ${
                isPress ? 'bg-[#F4EFE6]' : 'bg-[#1B1D22]'
              }`}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={`img-${featured.id}`}
                  src={featured.image}
                  alt={featured.title}
                  initial={{ opacity: 0, scale: isPress ? 1 : 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.03] ${
                    isPress
                      ? 'object-contain p-5 sm:p-7'
                      : 'object-cover object-center'
                  }`}
                />
              </AnimatePresence>

              {/* Subtle Expand Icon Badge Top-Right */}
              <span
                aria-hidden="true"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#111215]/70 text-white backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:border-[#F3BE63] group-hover:bg-[#E5A94C] group-hover:text-[#111215]"
              >
                <Expand className="h-4 w-4" />
              </span>
            </button>
          </div>
        </div>

        {/* Bottom 5-Card Interactive Filmstrip with Auto-Progress Bar */}
        <div
          role="tablist"
          aria-label="Choose featured moment"
          className="mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none] sm:grid sm:grid-cols-5 sm:gap-4 sm:overflow-visible sm:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          {RECENT_GALLERY.map((item, idx) => {
            const isActive = idx === activeIndex
            const itemIsPress = item.tag === 'Press Archive'
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goTo(idx)}
                className={`group relative w-[52%] shrink-0 snap-start overflow-hidden rounded-xl border bg-white text-left transition-all duration-300 sm:w-auto sm:shrink ${
                  isActive
                    ? 'border-[#D99B38] shadow-[0_14px_30px_rgba(179,121,39,0.16)] -translate-y-0.5'
                    : 'border-[#E6DAC4] shadow-[0_4px_14px_rgba(20,18,14,0.04)] hover:-translate-y-0.5 hover:border-[#C8923E]'
                }`}
              >
                <div
                  className={`aspect-[16/10] w-full overflow-hidden ${
                    itemIsPress ? 'bg-[#F4EFE6]' : 'bg-[#ECE5D8]'
                  }`}
                >
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                      itemIsPress
                        ? 'object-contain p-1.5'
                        : 'object-cover object-top'
                    }`}
                  />
                </div>
                <div className="px-3 py-2.5">
                  <p className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-[0.14em]">
                    <span className={isActive ? 'text-[#B37927]' : 'text-[#8C8476]'}>
                      {item.no}
                    </span>
                    <span className="truncate text-[#6B6559]">{item.tag}</span>
                  </p>
                  <p
                    className={`mt-0.5 truncate text-[12.5px] font-bold transition-colors ${
                      isActive
                        ? 'text-[#141416]'
                        : 'text-[#4F4B43] group-hover:text-[#141416]'
                    }`}
                  >
                    {item.title}
                  </p>
                </div>

                {/* Live Animated Auto-Slide Progress Bar */}
                <span
                  aria-hidden="true"
                  className="block h-[3px] w-full bg-[#EFE7D8]"
                >
                  {isActive && (
                    <motion.span
                      key={`${item.id}-${autoplayStopped}`}
                      initial={{ scaleX: autoplayStopped ? 1 : 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: autoplayStopped ? 0 : AUTO_INTERVAL_MS / 1000,
                        ease: 'linear',
                      }}
                      className="block h-full origin-left bg-gradient-to-r from-[#C8882A] to-[#F3BE63]"
                    />
                  )}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Native Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault()
          setLightboxIndex(null)
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setLightboxIndex(null)
        }}
        aria-label={lightboxItem ? lightboxItem.title : 'Gallery preview'}
        className="lightbox-dialog fixed inset-0 m-auto max-h-[90dvh] w-[min(92vw,920px)] overflow-hidden rounded-2xl border border-white/15 bg-[#101114] p-0 text-white shadow-2xl"
      >
        {lightboxItem && (
          <div>
            <div className="relative bg-black">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="max-h-[68dvh] w-full object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#101114]/80 text-white transition-colors hover:bg-[#E5A94C] hover:text-[#101114]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex items-center justify-between gap-4 px-6 py-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F3BE63]">
                  {lightboxItem.no} · {lightboxItem.tag} · {lightboxItem.year}
                </p>
                <h3 className="mt-0.5 text-[18px] font-bold text-white">
                  {lightboxItem.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous photo"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 hover:border-[#F3BE63] hover:text-[#F3BE63]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next photo"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 hover:border-[#F3BE63] hover:text-[#F3BE63]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}

export default GalleryAwards
