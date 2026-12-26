import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from 'lucide-react'
import newspaperImg from '../../assets/gallery/newspaper.jpg'
import lafAgraImg from '../../assets/gallery/laf-agra.jpg'
import knowledgeSanjayImg from '../../assets/gallery/knowledge-sanjay-singh.jpg'
import iiaCricketImg from '../../assets/gallery/iia-cricket.jpg'
import electionAmarUjalaImg from '../../assets/gallery/election-amar-ujala.jpg'

const RECENT_GALLERY = [
  {
    id: 'laf-agra',
    no: '01',
    year: '2026',
    tag: 'Outreach',
    title: 'LAF promotion at Agra Jaypee Palace',
    image: lafAgraImg,
  },
  {
    id: 'knowledge-sanjay',
    no: '02',
    year: '2026',
    tag: 'Knowledge',
    title: 'Knowledge Session - Ar Sanjay Singh',
    image: knowledgeSanjayImg,
  },
  {
    id: 'iia-cricket',
    no: '03',
    year: '2026',
    tag: 'Community',
    title: 'Hosting Guest for IIA Cricket Tournament',
    image: iiaCricketImg,
  },
  {
    id: 'newspaper',
    no: '04',
    year: '2026',
    tag: 'Press Archive',
    title: 'Newspaper',
    image: newspaperImg,
  },
  {
    id: 'election',
    no: '05',
    year: '2026',
    tag: 'Press Archive',
    title: 'Election - Amar Ujala, MyCity',
    image: electionAmarUjalaImg,
  },
]

const GalleryAwards = () => {
  const dialogRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const featured = RECENT_GALLERY[activeIndex]
  const lightboxItem = lightboxIndex !== null ? RECENT_GALLERY[lightboxIndex] : null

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
      return (prev + dir + RECENT_GALLERY.length) % RECENT_GALLERY.length
    })
  }

  return (
    <section
      aria-labelledby="gallery-heading"
      className="bg-[#FAF7F2] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-5 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E6DAC4] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
              <span className="h-[1.5px] w-8 bg-[#C8923E]" aria-hidden="true" />
              Recent Gallery
            </p>
            <h2
              id="gallery-heading"
              className="mt-3.5 text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#141416]"
            >
              Moments That Define{' '}
              <span className="italic text-[#B37927]">LAA</span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#57544E]">
              Explore recent events, activities and memorable moments from the
              Lucknow Architects Association community.
            </p>
          </div>

          <Link
            to="/gallery"
            className="group relative inline-flex h-[48px] w-fit shrink-0 items-center gap-3 overflow-hidden bg-[#1D1D1E] px-7 text-[12.5px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#111112]"
          >
            <span>Explore Gallery</span>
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

        {/* Exhibition Split: Matted Gallery Plate (Left) + Interactive Index List (Right) */}
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Matted Featured Photograph Frame */}
          <div className="lg:col-span-7">
            <div className="flex flex-col border border-[#E4D8C1] bg-white p-3 shadow-[0_22px_50px_rgba(20,18,14,0.08)] sm:p-4">
              <button
                type="button"
                onClick={() => setLightboxIndex(activeIndex)}
                aria-label={`Open full view of ${featured.title}`}
                className="group relative block aspect-[16/10] w-full overflow-hidden bg-[#F2ECE1]"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={featured.id}
                    src={featured.image}
                    alt={featured.title}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                      featured.tag === 'Press Archive'
                        ? 'bg-[#F4F0E8] object-contain p-2'
                        : 'object-cover object-top'
                    }`}
                  />
                </AnimatePresence>

                <span
                  aria-hidden="true"
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#141416]/80 text-white backdrop-blur-sm transition-colors group-hover:bg-[#E5A94C] group-hover:text-[#141416]"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </button>

              {/* Minimal Museum Caption Strip Beneath Plate */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#F0E8D9] px-1 pt-3.5">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B37927]">
                    Plate {featured.no} · {featured.tag} · {featured.year}
                  </p>
                  <h3 className="mt-0.5 truncate text-[17px] font-bold text-[#141416]">
                    {featured.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(activeIndex)}
                  className="inline-flex shrink-0 items-center gap-1 text-[12px] font-bold uppercase tracking-[0.1em] text-[#141416] transition-colors hover:text-[#B37927]"
                >
                  Zoom
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Curated Interactive Archive List */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <ul
              className="divide-y divide-[#E4D8C1] border-y border-[#E4D8C1]"
              aria-label="Select a gallery moment"
            >
              {RECENT_GALLERY.map((item, idx) => {
                const isActive = idx === activeIndex
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onFocus={() => setActiveIndex(idx)}
                      onClick={() => setActiveIndex(idx)}
                      className={`group flex w-full items-center justify-between gap-4 px-3 py-5 text-left transition-all duration-200 ${
                        isActive ? 'bg-white shadow-[inset_3px_0_0_#D99B38]' : 'hover:bg-white/60'
                      }`}
                    >
                      <div className="flex min-w-0 items-start gap-4">
                        <span
                          className={`mt-0.5 text-[12px] font-bold tracking-[0.16em] ${
                            isActive ? 'text-[#B37927]' : 'text-[#9A8F7C]'
                          }`}
                        >
                          {item.no}
                        </span>
                        <div className="min-w-0">
                          <span className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#9A8F7C]">
                            {item.tag} · {item.year}
                          </span>
                          <span
                            className={`mt-0.5 block text-[15.5px] font-bold leading-snug transition-colors ${
                              isActive
                                ? 'text-[#141416]'
                                : 'text-[#4A463F] group-hover:text-[#141416]'
                            }`}
                          >
                            {item.title}
                          </span>
                        </div>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-all duration-200 ${
                          isActive
                            ? 'translate-x-0 text-[#B37927] opacity-100'
                            : '-translate-x-1 text-[#9A8F7C] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                )
              })}
            </ul>

            <p className="mt-5 text-[12.5px] text-[#7A756B]">
              Hover or select any moment to preview, or click the framed plate to inspect full size.
            </p>
          </div>
        </div>

        {/* Bottom 5-Thumbnail Contact Sheet Strip (swipeable on mobile) */}
        <div className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none] sm:grid sm:grid-cols-5 sm:gap-4 sm:overflow-visible sm:pb-0 [&::-webkit-scrollbar]:hidden">
          {RECENT_GALLERY.map((item, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={`${item.id}-thumb`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Preview ${item.title}`}
                className={`group w-[44%] shrink-0 snap-start overflow-hidden border bg-white p-1.5 text-left transition-all duration-200 sm:w-auto sm:shrink ${
                  isActive
                    ? 'border-[#D99B38] shadow-[0_8px_22px_rgba(20,18,14,0.1)]'
                    : 'border-[#E6DAC4] opacity-75 hover:opacity-100 hover:border-[#C8923E]'
                }`}
              >
                <div className="overflow-hidden bg-[#F2ECE1]">
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    className={`aspect-[16/10] w-full transition-transform duration-300 group-hover:scale-105 ${
                      item.tag === 'Press Archive'
                        ? 'object-cover object-top'
                        : 'object-cover object-top'
                    }`}
                  />
                </div>
                <p className="mt-1.5 flex items-center justify-between px-0.5 text-[10.5px] font-bold uppercase tracking-[0.12em]">
                  <span className={isActive ? 'text-[#B37927]' : 'text-[#8C8476]'}>
                    {item.no}
                  </span>
                  <span className="truncate pl-2 text-[#57544E]">{item.tag}</span>
                </p>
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
        className="lightbox-dialog fixed inset-0 m-auto max-h-[90dvh] w-[min(92vw,920px)] overflow-hidden rounded-xl border border-white/15 bg-[#101114] p-0 text-white shadow-2xl"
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
