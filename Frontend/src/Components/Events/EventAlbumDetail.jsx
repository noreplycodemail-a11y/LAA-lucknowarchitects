import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Expand,
  Film,
  Home,
  Images,
  X,
} from 'lucide-react'

const EventAlbumDetail = ({ album, prevAlbum, nextAlbum, similarAlbums = [] }) => {
  const [selectedIdx, setSelectedIdx] = useState(null)
  const dialogRef = useRef(null)
  const isPress = album.category === 'Press Coverage'
  const totalPhotos = album.images.length
  const totalVideos = album.videos.length
  const activePhoto = selectedIdx !== null ? album.images[selectedIdx] : null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (selectedIdx !== null && activePhoto && !dialog.open) dialog.showModal()
    if ((selectedIdx === null || !activePhoto) && dialog.open) dialog.close()
  }, [selectedIdx, activePhoto])

  useEffect(() => {
    if (selectedIdx === null) return
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        setSelectedIdx((prev) => ((prev ?? 0) - 1 + totalPhotos) % totalPhotos)
      } else if (e.key === 'ArrowRight') {
        setSelectedIdx((prev) => ((prev ?? 0) + 1) % totalPhotos)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedIdx, totalPhotos])

  const step = (dir) => {
    setSelectedIdx((prev) => {
      if (prev === null || totalPhotos === 0) return 0
      return (prev + dir + totalPhotos) % totalPhotos
    })
  }

  return (
    <>
      {/* Compact Hero matching PageBanner */}
      <section className="relative overflow-hidden bg-[#0E0F12] text-white">
        {album.cover && (
          <img
            src={album.cover}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-35 blur-[2px] scale-105"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E0F12]/94 via-[#0E0F12]/78 to-[#0E0F12]/60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0F12]/90 via-transparent to-[#0E0F12]/35"
        />

        <div className="relative mx-auto flex max-w-[1380px] flex-col justify-between gap-6 px-5 py-14 lg:flex-row lg:items-end lg:px-10 lg:py-16">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F3BE63]">
              <span className="h-[1.5px] w-7 bg-[#E5A94C]" aria-hidden="true" />
              {album.category}
            </p>
            <h1 className="mt-3 text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white">
              {album.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-white/80">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-white/8 px-3.5 py-1.5 backdrop-blur-sm">
                <Images className="h-3.5 w-3.5 text-[#F3BE63]" aria-hidden="true" />
                {totalPhotos} {totalPhotos === 1 ? 'Photo' : 'Photos'}
              </span>
              {totalVideos > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5A94C]/40 bg-[#E5A94C]/12 px-3.5 py-1.5 text-[#F3BE63] backdrop-blur-sm">
                  <Film className="h-3.5 w-3.5" aria-hidden="true" />
                  {totalVideos} {totalVideos === 1 ? 'Video' : 'Videos'}
                </span>
              )}
              <Link
                to="/events"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/18 px-3.5 py-1.5 text-white/80 transition-colors hover:border-[#F3BE63] hover:text-[#F3BE63]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                All Events
              </Link>
            </div>
          </div>

          <nav
            aria-label="Breadcrumb"
            className="inline-flex w-fit max-w-full shrink-0 flex-wrap items-center gap-2 rounded-full border border-white/18 bg-[#0E0F12]/55 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] backdrop-blur-md"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-[#F3BE63]"
            >
              <Home className="h-3.5 w-3.5 text-[#E5A94C]" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/35" aria-hidden="true" />
            <Link
              to="/events"
              className="text-white/80 transition-colors hover:text-[#F3BE63]"
            >
              Events
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/35" aria-hidden="true" />
            <span className="max-w-[200px] truncate text-[#F3BE63] sm:max-w-[260px]">
              {album.title}
            </span>
          </nav>
        </div>

        <div
          aria-hidden="true"
          className="h-[2.5px] w-full bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24]"
        />
      </section>

      {/* Photos & Videos Gallery Body */}
      <section className="relative overflow-hidden bg-[#FAF7F2] py-14 sm:py-18 lg:py-20">
        <div
          aria-hidden="true"
          className="bg-arch-grid-fade pointer-events-none absolute inset-0 opacity-60"
        />

        <div className="relative mx-auto max-w-[1380px] px-5 lg:px-10">
          {/* Photo Grid */}
          {totalPhotos > 0 && (
            <div>
              <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#E6DAC4] pb-5 sm:flex-row sm:items-end">
                <div>
                  <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
                    <span className="h-[1.5px] w-7 bg-[#C8923E]" aria-hidden="true" />
                    Album Gallery
                  </p>
                  <h2 className="mt-2 text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-tight text-[#141416]">
                    Captured <span className="italic text-[#B37927]">Moments</span>
                  </h2>
                </div>
                <p className="text-[13px] font-medium text-[#6B665D]">
                  Click any photo to view full screen
                </p>
              </div>

              <div
                className={
                  isPress
                    ? 'mx-auto grid max-w-4xl gap-6 sm:grid-cols-2'
                    : 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3'
                }
              >
                {album.images.map((src, idx) => (
                  <motion.button
                    key={src}
                    type="button"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.28) }}
                    onClick={() => setSelectedIdx(idx)}
                    aria-label={`Open photo ${idx + 1} of ${totalPhotos} from ${album.title}`}
                    className="group relative overflow-hidden rounded-xl border border-[#E6DAC4] bg-white p-2 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#D99B38] hover:shadow-[0_20px_42px_rgba(20,18,14,0.12)]"
                  >
                    <div
                      className={`relative w-full overflow-hidden rounded-lg bg-[#F0EAE0] ${
                        isPress ? 'min-h-[280px]' : 'aspect-[4/3]'
                      }`}
                    >
                      <img
                        src={src}
                        alt={`${album.title} — photo ${idx + 1}`}
                        loading={idx < 6 ? 'eager' : 'lazy'}
                        className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                          isPress
                            ? 'bg-[#F4F0E8] object-contain p-2'
                            : 'object-cover object-top'
                        }`}
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-[#121316]/82 px-2.5 py-0.5 text-[10.5px] font-bold tracking-[0.12em] text-[#F3BE63] tabular-nums backdrop-blur-sm">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#121316]/75 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
                      >
                        <Expand className="h-4 w-4" />
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {/* Video Clips */}
          {totalVideos > 0 && (
            <div className="mt-14">
              <div className="mb-8 border-b border-[#E6DAC4] pb-5">
                <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
                  <span className="h-[1.5px] w-7 bg-[#C8923E]" aria-hidden="true" />
                  Motion Highlights
                </p>
                <h2 className="mt-2 text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-tight text-[#141416]">
                  Event <span className="italic text-[#B37927]">Videos</span>
                </h2>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {album.videos.map((vidSrc, idx) => (
                  <div
                    key={vidSrc}
                    className="overflow-hidden rounded-xl border border-[#E6DAC4] bg-white p-2.5 shadow-[0_12px_30px_rgba(20,18,14,0.06)]"
                  >
                    <video
                      src={vidSrc}
                      controls
                      preload="metadata"
                      playsInline
                      className="aspect-video w-full rounded-lg bg-[#0E0F12] object-contain"
                    />
                    <p className="px-2 pt-3 pb-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#6B665D]">
                      Video Clip {String(idx + 1).padStart(2, '0')} · {album.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Prev / Next Event Album Strip */}
          <div className="mt-16 grid gap-4 border-t border-[#E6DAC4] pt-8 sm:grid-cols-2">
            {prevAlbum ? (
              <Link
                to={`/events/${prevAlbum.slug}`}
                className="group flex items-center gap-4 rounded-xl border border-[#E6DAC4] bg-white p-4 transition-all hover:border-[#D99B38] hover:shadow-md"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E6DAC4] text-[#141416] transition-colors group-hover:border-[#D99B38] group-hover:bg-[#141416] group-hover:text-[#F3BE63]">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#A8752A]">
                    Previous Event
                  </p>
                  <p className="mt-0.5 truncate text-[15px] font-bold text-[#141416] group-hover:text-[#A8752A]">
                    {prevAlbum.title}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextAlbum && (
              <Link
                to={`/events/${nextAlbum.slug}`}
                className="group flex items-center justify-end gap-4 rounded-xl border border-[#E6DAC4] bg-white p-4 text-right transition-all hover:border-[#D99B38] hover:shadow-md"
              >
                <div className="min-w-0">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#A8752A]">
                    Next Event
                  </p>
                  <p className="mt-0.5 truncate text-[15px] font-bold text-[#141416] group-hover:text-[#A8752A]">
                    {nextAlbum.title}
                  </p>
                </div>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E6DAC4] text-[#141416] transition-colors group-hover:border-[#D99B38] group-hover:bg-[#141416] group-hover:text-[#F3BE63]">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>

          {/* Similar Events — 6 Cards Grid */}
          {similarAlbums.length > 0 && (
            <div className="mt-16 border-t border-[#E6DAC4] pt-12">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                  <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
                    <span className="h-[1.5px] w-7 bg-[#C8923E]" aria-hidden="true" />
                    Explore More
                  </p>
                  <h2 className="mt-2 text-[clamp(1.75rem,2.8vw,2.4rem)] font-bold leading-tight text-[#141416]">
                    Similar <span className="italic text-[#B37927]">Events</span>
                  </h2>
                </div>

                <Link
                  to="/events"
                  className="group relative inline-flex h-[46px] w-fit shrink-0 items-center gap-2.5 overflow-hidden bg-[#1D1D1E] px-6 text-[12px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#111112]"
                >
                  <span>View All Events</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 bg-gradient-to-tl from-[#D99B38] via-[#E5A94C] to-[#F3BE63]"
                    style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
                  />
                </Link>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {similarAlbums.map((item, idx) => {
                  const itemIsPress = item.category === 'Press Coverage'
                  return (
                    <motion.div
                      key={item.slug}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                    >
                      <Link
                        to={`/events/${item.slug}`}
                        className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#E4D8C1] bg-white p-2.5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#D99B38] hover:shadow-[0_22px_45px_rgba(20,18,14,0.1)]"
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#F0EAE0]">
                          {item.cover && (
                            <img
                              src={item.cover}
                              alt={item.title}
                              loading="lazy"
                              className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                                itemIsPress
                                  ? 'bg-[#F4F0E8] object-contain p-1.5'
                                  : 'object-cover object-top'
                              }`}
                            />
                          )}

                          <span className="absolute left-3 top-3 rounded-full bg-[#121316]/88 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F3BE63] backdrop-blur-sm">
                            {item.category}
                          </span>

                          <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-[#121316]/82 px-3 py-1 text-[10.5px] font-semibold text-white backdrop-blur-sm tabular-nums">
                            <span className="inline-flex items-center gap-1">
                              <Images className="h-3 w-3 text-[#F3BE63]" aria-hidden="true" />
                              {item.images.length}
                            </span>
                            {item.videos.length > 0 && (
                              <span className="inline-flex items-center gap-1 border-l border-white/25 pl-2">
                                <Film className="h-3 w-3 text-[#F3BE63]" aria-hidden="true" />
                                {item.videos.length}
                              </span>
                            )}
                          </span>
                        </div>

                        <div className="flex flex-1 flex-col justify-between px-2 pb-2.5 pt-4">
                          <h3 className="text-[16px] font-bold leading-snug text-[#141416] transition-colors group-hover:text-[#A8752A]">
                            {item.title}
                          </h3>
                          <span className="mt-3 inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#B37927]">
                            Open Album
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </span>
                        </div>

                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 bg-gradient-to-tl from-[#B87D24] via-[#DFA243] to-[#F3BE63] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
                        />
                      </Link>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Native Full-Res Lightbox */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault()
          setSelectedIdx(null)
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedIdx(null)
        }}
        aria-label={album.title}
        className="lightbox-dialog fixed inset-0 m-auto max-h-[92dvh] w-[min(94vw,1060px)] overflow-hidden rounded-2xl border border-white/15 bg-[#101114] p-0 text-white shadow-2xl"
      >
        {activePhoto && (
          <div>
            <div className="relative bg-black">
              <img
                src={activePhoto}
                alt={`${album.title} — photo ${(selectedIdx ?? 0) + 1}`}
                className="max-h-[74dvh] w-full object-contain"
              />
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                aria-label="Close photo viewer"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#101114]/85 text-white transition-colors hover:bg-[#E5A94C] hover:text-[#101114]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 px-6 py-4">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F3BE63] tabular-nums">
                  {String((selectedIdx ?? 0) + 1).padStart(2, '0')} /{' '}
                  {String(totalPhotos).padStart(2, '0')} · {album.category}
                </p>
                <h3 className="mt-0.5 truncate text-[17px] font-bold text-white">
                  {album.title}
                </h3>
              </div>

              {totalPhotos > 1 && (
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous photo"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-[#F3BE63] hover:text-[#F3BE63]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next photo"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-[#F3BE63] hover:text-[#F3BE63]"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}

export default EventAlbumDetail
