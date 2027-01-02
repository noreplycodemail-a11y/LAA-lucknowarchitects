import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  MapPin,
  X,
} from 'lucide-react'
import baraImambaraBg from '../../assets/bara-imambara.jpg'
import newspaperImg from '../../assets/gallery/newspaper.jpg'
import lafAgraImg from '../../assets/gallery/laf-agra.jpg'
import knowledgeSanjayImg from '../../assets/gallery/knowledge-sanjay-singh.jpg'
import iiaCricketImg from '../../assets/gallery/iia-cricket.jpg'
import electionAmarUjalaImg from '../../assets/gallery/election-amar-ujala.jpg'

const AUTO_INTERVAL_MS = 4500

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
  const [isHovering, setIsHovering] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const total = RECENT_GALLERY.length
  const featured = RECENT_GALLERY[activeIndex]
  const lightboxItem = lightboxIndex !== null ? RECENT_GALLERY[lightboxIndex] : null
  const autoplayStopped = isHovering || lightboxIndex !== null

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

  return (
    <section
      aria-labelledby="gallery-heading"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="relative overflow-hidden border-y border-[#E6DAC4] bg-[#F5EFE4] py-16 text-[#141416] sm:py-20 lg:py-24"
    >
      {/* Top Metallic Gold Accent Rule */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] bg-gradient-to-r from-transparent via-[#D99B38] to-transparent"
      />

      {/* Warm Sunlit Bara Imambara Heritage Backdrop (sepia-gold mist, zero blue-grey haze) */}
      <img
        src={baraImambaraBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_42%] opacity-38 sepia-[0.38] saturate-[0.75] brightness-[1.08] contrast-[0.98]"
      />
      {/* Warm Ivory-Sandstone Gradient Mist — crisp left header readability, heritage glowing softly right & behind card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(105deg,rgba(248,243,234,0.95)_0%,rgba(246,239,227,0.78)_44%,rgba(244,234,218,0.42)_78%,rgba(244,234,218,0.68)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F8F3EA]/80 via-transparent to-[#F4ECE0]/82"
      />
      {/* Subtle Drafting Grid + Faint Compass Ring */}
      <div
        aria-hidden="true"
        className="bg-arch-grid-fade pointer-events-none absolute inset-0 opacity-45"
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[58%] h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 text-[#B37927]/[0.14]"
        viewBox="0 0 680 680"
        fill="none"
      >
        <circle cx="340" cy="340" r="275" stroke="currentColor" strokeWidth="1" />
        <circle cx="340" cy="340" r="325" stroke="currentColor" strokeWidth="0.7" strokeDasharray="6 8" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 lg:px-10">
        {/* Balanced Header Row — Exact match to LeadershipSection & JournalSection */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E3D6BF] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl text-left">
            <p className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
              <span className="h-[1.5px] w-8 bg-[#C8923E]" aria-hidden="true" />
              Events &amp; Highlights
            </p>
            <h2
              id="gallery-heading"
              className="mt-3.5 text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#141416]"
            >
              Moments That Define{' '}
              <span className="italic text-[#B37927]">LAA</span>
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#57544E]">
              Explore recent events, activities and memorable moments from the
              Lucknow Architects Association community.
            </p>
          </div>

          <Link
            to="/gallery"
            className="group relative inline-flex h-[48px] w-fit shrink-0 items-center gap-3 overflow-hidden bg-[#1D1D1E] px-7 text-[12.5px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#111112]"
          >
            <span>Explore All Gallery</span>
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

        {/* Centered Slider Card with Flanking Circular Arrows */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative mx-auto mt-10 flex max-w-[1040px] items-center justify-center gap-4 sm:gap-6 lg:gap-9"
        >
          {/* Left Floating Circular Arrow */}
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Previous moment"
            className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E6DAC4] bg-white text-[#141416] shadow-[0_12px_28px_rgba(40,30,15,0.12)] transition-all duration-200 hover:scale-105 hover:border-[#D99B38] hover:bg-[#141416] hover:text-[#F3BE63] sm:inline-flex"
          >
            <ArrowLeft className="h-4.5 w-4.5" aria-hidden="true" />
          </button>

          {/* Main Exact-Aspect (586:424) White-Framed Card — Zero Distortion / Zero Crop */}
          <div className="relative w-full max-w-[780px] overflow-hidden rounded-[22px] border-[5px] border-white bg-[#121316] shadow-[0_28px_70px_rgba(40,30,15,0.22)] aspect-[586/424]">
            <AnimatePresence mode="wait">
              <motion.div
                key={featured.id}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <img
                  src={featured.image}
                  alt={featured.title}
                  width={586}
                  height={424}
                  className="h-full w-full object-contain bg-[#121316]"
                />

                {/* Sleek Bottom-Only Dark Gradient Overlay (leaves upper photo pure!) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-[#0D0E11]/95 via-[#0D0E11]/62 to-transparent"
                />

                {/* Bottom Overlay Info + Gold Arrow Action */}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-[14px] font-bold tracking-[0.06em] tabular-nums">
                        <span className="text-[#F3BE63]">{featured.no}</span>
                        <span className="text-white/55"> / 0{total}</span>
                      </span>
                      <span className="inline-flex rounded-full border border-[#E5A94C]/50 bg-[#121316]/72 px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#F3BE63] backdrop-blur-sm">
                        {featured.tag}
                      </span>
                    </div>

                    <h3 className="mt-2 truncate text-[clamp(1.2rem,2.4vw,1.9rem)] font-bold leading-tight tracking-[-0.02em] text-white">
                      {featured.title}
                    </h3>

                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] font-medium text-white/85">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#E5A94C]" aria-hidden="true" />
                        {featured.year}
                      </span>
                      <span className="h-3 w-px bg-white/30" aria-hidden="true" />
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#E5A94C]" aria-hidden="true" />
                        {featured.location}
                      </span>
                    </div>
                  </div>

                  {/* Signature Gold Circular Arrow Button */}
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(activeIndex)}
                    aria-label={`View full photo: ${featured.title}`}
                    className="group inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F4CA74] to-[#D99B38] text-[#141416] shadow-[0_10px_25px_rgba(229,169,76,0.38)] transition-transform duration-200 hover:scale-105 sm:h-13 sm:w-13"
                  >
                    <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Floating Circular Arrow */}
          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Next moment"
            className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E6DAC4] bg-white text-[#141416] shadow-[0_12px_28px_rgba(40,30,15,0.12)] transition-all duration-200 hover:scale-105 hover:border-[#D99B38] hover:bg-[#141416] hover:text-[#F3BE63] sm:inline-flex"
          >
            <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        {/* Bottom Centered Progress Pills + Mobile Arrows */}
        <div className="mt-7 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Previous moment"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6DAC4] bg-white text-[#141416] shadow-sm sm:hidden"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div
            role="tablist"
            aria-label="Choose featured moment"
            className="flex items-center gap-2"
          >
            {RECENT_GALLERY.map((item, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to ${item.title}`}
                  onClick={() => goTo(idx)}
                  className="py-1"
                >
                  <span
                    className={`relative block h-[5px] overflow-hidden rounded-full transition-all duration-300 ${
                      isActive ? 'w-11 bg-[#D8CBB4]' : 'w-5 bg-[#CFC1A7]/80 hover:bg-[#B37927]/60'
                    }`}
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
                        className="block h-full origin-left rounded-full bg-gradient-to-r from-[#C88A2E] to-[#E9B555]"
                      />
                    )}
                  </span>
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Next moment"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6DAC4] bg-white text-[#141416] shadow-sm sm:hidden"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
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
