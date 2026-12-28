import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Expand, Search, X } from 'lucide-react'
import { GALLERY_YEARS, REAL_GALLERY_ALBUMS } from '../../data/galleryData'

const PAGE_SIZE = 12

const GalleryArchive = () => {
  const [activeYear, setActiveYear] = useState('All')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [selectedIdx, setSelectedIdx] = useState(null)
  const dialogRef = useRef(null)

  const filtered = REAL_GALLERY_ALBUMS.filter((album) => {
    const matchYear = activeYear === 'All' || album.year === activeYear
    const q = query.trim().toLowerCase()
    const matchQ = !q || album.title.toLowerCase().includes(q)
    return matchYear && matchQ
  })

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const activeItem = selectedIdx !== null ? filtered[selectedIdx] : null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (selectedIdx !== null && activeItem && !dialog.open) dialog.showModal()
    if ((selectedIdx === null || !activeItem) && dialog.open) dialog.close()
  }, [selectedIdx, activeItem])

  const step = (dir) => {
    setSelectedIdx((prev) => {
      if (prev === null || filtered.length === 0) return 0
      return (prev + dir + filtered.length) % filtered.length
    })
  }

  const handleYearChange = (year) => {
    setActiveYear(year)
    setPage(1)
    setSelectedIdx(null)
  }

  return (
    <section className="bg-[#FAF7F2] py-16 lg:py-20">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-10">
        {/* Top Filter + Search Bar */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#E6DAC4] pb-7 lg:flex-row lg:items-center">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter gallery albums by year"
          >
            {GALLERY_YEARS.map((yr) => {
              const active = activeYear === yr
              const count =
                yr === 'All'
                  ? REAL_GALLERY_ALBUMS.length
                  : REAL_GALLERY_ALBUMS.filter((a) => a.year === yr).length
              return (
                <button
                  key={yr}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleYearChange(yr)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[12px] font-bold uppercase tracking-[0.08em] transition-all ${
                    active
                      ? 'border-[#141416] bg-[#141416] text-white shadow-[0_8px_18px_rgba(14,15,18,0.16)]'
                      : 'border-[#DDD0B9] bg-white text-[#4A463F] hover:border-[#D99B38] hover:text-[#A8752A]'
                  }`}
                >
                  <span>{yr === 'All' ? 'All Albums' : yr}</span>
                  <span
                    className={`text-[10.5px] font-semibold ${
                      active ? 'text-[#F3BE63]' : 'text-[#9A8F7C]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          <search className="relative w-full max-w-xs shrink-0">
            <label htmlFor="gallery-search" className="sr-only">
              Search gallery albums
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C8476]"
              aria-hidden="true"
            />
            <input
              id="gallery-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setPage(1)
              }}
              placeholder="Search albums..."
              className="h-11 w-full rounded-full border border-[#DDD0B9] bg-white pl-10 pr-4 text-[13.5px] text-[#141416] placeholder:text-[#8C8476] focus:border-[#B37927] focus:outline-none"
            />
          </search>
        </div>

        {/* Matted Album Grid */}
        {pageItems.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed border-[#D9CCB5] bg-white p-12 text-center text-[15px] text-[#6B6559]">
            No gallery albums matched your filter.
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pageItems.map((album, idx) => {
              const globalIdx = (safePage - 1) * PAGE_SIZE + idx
              return (
                <motion.button
                  key={album.id}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => setSelectedIdx(globalIdx)}
                  className="group relative flex flex-col overflow-hidden rounded-xl border border-[#E4D8C1] bg-white p-2.5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#D99B38] hover:shadow-[0_22px_45px_rgba(20,18,14,0.1)]"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#EAE4D9]">
                    <img
                      src={album.image}
                      alt={album.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#121316]/88 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#F3BE63] backdrop-blur-sm">
                      {album.year}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#121316]/75 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Caption */}
                  <div className="relative flex flex-1 flex-col justify-between px-2 pb-2.5 pt-4">
                    <h3 className="line-clamp-2 text-[16.5px] font-bold leading-snug text-[#141416] transition-colors group-hover:text-[#A8752A]">
                      {album.title}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#B37927]">
                      View Photo
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  {/* Subtle Bottom-Right Diagonal Amber Corner Wedge */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 bg-gradient-to-tl from-[#B87D24] via-[#DFA243] to-[#F3BE63] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
                  />
                </motion.button>
              )
            })}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Gallery pagination"
            className="mt-12 flex flex-wrap items-center justify-center gap-2"
          >
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => {
                setPage((p) => Math.max(1, p - 1))
                window.scrollTo({ top: 260, behavior: 'smooth' })
              }}
              className="inline-flex h-10 items-center gap-1 rounded-full border border-[#DDD0B9] bg-white px-4 text-[12px] font-bold uppercase tracking-[0.08em] text-[#141416] transition-colors hover:border-[#B37927] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
              <button
                key={pNum}
                type="button"
                aria-current={safePage === pNum ? 'page' : undefined}
                onClick={() => {
                  setPage(pNum)
                  window.scrollTo({ top: 260, behavior: 'smooth' })
                }}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border text-[13px] font-bold transition-colors ${
                  safePage === pNum
                    ? 'border-[#141416] bg-[#141416] text-[#F3BE63]'
                    : 'border-[#DDD0B9] bg-white text-[#4A463F] hover:border-[#B37927]'
                }`}
              >
                {pNum}
              </button>
            ))}

            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => {
                setPage((p) => Math.min(totalPages, p + 1))
                window.scrollTo({ top: 260, behavior: 'smooth' })
              }}
              className="inline-flex h-10 items-center gap-1 rounded-full border border-[#DDD0B9] bg-white px-4 text-[12px] font-bold uppercase tracking-[0.08em] text-[#141416] transition-colors hover:border-[#B37927] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </nav>
        )}
      </div>

      {/* Native Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault()
          setSelectedIdx(null)
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedIdx(null)
        }}
        aria-label={activeItem ? activeItem.title : 'Gallery preview'}
        className="lightbox-dialog fixed inset-0 m-auto max-h-[90dvh] w-[min(92vw,920px)] overflow-hidden rounded-xl border border-white/15 bg-[#101114] p-0 text-white shadow-2xl"
      >
        {activeItem && (
          <div>
            <div className="relative bg-black">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[68dvh] w-full object-contain"
              />
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                aria-label="Close preview"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#101114]/85 text-white hover:bg-[#E5A94C] hover:text-[#101114]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex items-center justify-between gap-4 px-6 py-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F3BE63]">
                  {activeItem.year} · Album {String((selectedIdx ?? 0) + 1).padStart(2, '0')} / {filtered.length}
                </p>
                <h3 className="mt-0.5 text-[18px] font-bold text-white">
                  {activeItem.title}
                </h3>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 hover:border-[#F3BE63] hover:text-[#F3BE63]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 hover:border-[#F3BE63] hover:text-[#F3BE63]"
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

export default GalleryArchive
