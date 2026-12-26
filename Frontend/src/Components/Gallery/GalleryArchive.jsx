import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react'
import { GALLERY_ITEMS } from '../../data/siteData'

const GALLERY_CATS = ['All', 'Award Shortlist', 'Awards Gala', 'Exhibition', 'Civic Design', 'Festival', 'Heritage Study']

const GalleryArchive = () => {
  const [cat, setCat] = useState('All')
  const [selectedIdx, setSelectedIdx] = useState(null)
  const dialogRef = useRef(null)

  const items =
    cat === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === cat)

  const activeItem = selectedIdx !== null ? items[selectedIdx] : null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (selectedIdx !== null && activeItem && !dialog.open) dialog.showModal()
    if ((selectedIdx === null || !activeItem) && dialog.open) dialog.close()
  }, [selectedIdx, activeItem])

  const step = (dir) => {
    setSelectedIdx((prev) => {
      if (prev === null || items.length === 0) return 0
      return (prev + dir + items.length) % items.length
    })
  }

  return (
    <section className="bg-[#FAF8F4] py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="flex flex-wrap gap-2 border-b border-[#E6DDD0] pb-7" role="tablist" aria-label="Gallery categories">
          {GALLERY_CATS.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              onClick={() => {
                setCat(c)
                setSelectedIdx(null)
              }}
              className={`min-h-[38px] border px-4 text-[12px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                cat === c
                  ? 'border-[#0E0F12] bg-[#0E0F12] text-white'
                  : 'border-[#E6DDD0] bg-white text-[#4A4E58] hover:border-[#E5A94C]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className="group relative overflow-hidden bg-[#0E0F12] text-left"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                width={800}
                height={560}
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0E0F12]/90 via-[#0E0F12]/20 to-transparent"
                aria-hidden="true"
              />
              <span
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center border border-white/30 bg-[#0E0F12]/50 text-white opacity-0 transition-opacity group-hover:opacity-100"
                aria-hidden="true"
              >
                <Expand className="h-4 w-4" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F3BE63]">
                  {item.category} · {item.year}
                </p>
                <h3 className="mt-1 text-[17.5px] font-bold text-white">{item.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault()
          setSelectedIdx(null)
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedIdx(null)
        }}
        className="lightbox-dialog fixed inset-0 m-auto max-h-[92dvh] w-[min(94vw,1040px)] overflow-hidden border border-white/15 bg-[#0E0F12] p-0 text-white shadow-2xl"
      >
        {activeItem && (
          <div className="grid w-full lg:grid-cols-12">
            <div className="bg-black lg:col-span-8">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[60dvh] w-full object-cover lg:h-[520px]"
              />
            </div>
            <div className="flex flex-col justify-between p-6 lg:col-span-4 lg:p-8">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#F3BE63]">
                    {activeItem.category}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedIdx(null)}
                    aria-label="Close preview"
                    className="inline-flex h-9 w-9 items-center justify-center border border-white/20 hover:border-[#E5A94C]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <h3 className="mt-4 text-[22px] font-bold">{activeItem.title}</h3>
                <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white/55">
                  {activeItem.architect} · {activeItem.year}
                </p>
                <p className="mt-5 text-[14px] leading-relaxed text-white/75">
                  {activeItem.description}
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-white/12 pt-5">
                <span className="font-mono text-[11px] text-white/55">
                  {String((selectedIdx ?? 0) + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous image"
                    className="inline-flex h-10 w-10 items-center justify-center border border-white/20 hover:border-[#E5A94C] hover:bg-[#E5A94C] hover:text-[#0E0F12]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next image"
                    className="inline-flex h-10 w-10 items-center justify-center border border-white/20 hover:border-[#E5A94C] hover:bg-[#E5A94C] hover:text-[#0E0F12]"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}

export default GalleryArchive
