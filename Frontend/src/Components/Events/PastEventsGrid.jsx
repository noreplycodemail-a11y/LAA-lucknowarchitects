import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Film, Images, Search, X } from 'lucide-react'
import { EVENT_ALBUMS } from '../../data/eventAlbumsData'

const FILTERS = ['All', 'Event Album', 'Press Coverage']

const PastEventsGrid = () => {
  const [activeFilter, setActiveFilter] = useState('All')
  const [query, setQuery] = useState('')

  const counts = useMemo(() => {
    return {
      All: EVENT_ALBUMS.length,
      'Event Album': EVENT_ALBUMS.filter((a) => a.category === 'Event Album').length,
      'Press Coverage': EVENT_ALBUMS.filter((a) => a.category === 'Press Coverage').length,
    }
  }, [])

  const filteredAlbums = useMemo(() => {
    const q = query.trim().toLowerCase()
    return EVENT_ALBUMS.filter((album) => {
      const matchCat = activeFilter === 'All' || album.category === activeFilter
      const matchQuery = !q || album.title.toLowerCase().includes(q)
      return matchCat && matchQuery
    })
  }, [activeFilter, query])

  return (
    <section
      aria-labelledby="past-events-heading"
      className="relative overflow-hidden bg-[#FAF7F2] py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="bg-arch-grid-fade pointer-events-none absolute inset-0 opacity-55"
      />

      <div className="relative mx-auto max-w-[1380px] px-5 lg:px-10">
        {/* Balanced Header Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E6DAC4] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
              <span className="h-[1.5px] w-8 bg-[#C8923E]" aria-hidden="true" />
              Past Events
            </p>
            <h2
              id="past-events-heading"
              className="mt-3.5 text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#141416]"
            >
              Moments That Define{' '}
              <span className="italic text-[#B37927]">LAA</span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#57544E]">
              Browse all {EVENT_ALBUMS.length} event &amp; press albums and open any card to view its complete gallery.
            </p>
          </div>

          <Link
            to="/gallery"
            className="group relative inline-flex h-[48px] w-fit shrink-0 items-center gap-3 overflow-hidden bg-[#1D1D1E] px-7 text-[12.5px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#111112]"
          >
            <span>Explore Full Gallery</span>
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

        {/* Filter Pills + Search */}
        <div className="mt-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div
            role="tablist"
            aria-label="Filter event albums"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((cat) => {
              const isActive = activeFilter === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(cat)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11.5px] font-bold uppercase tracking-[0.12em] transition-all ${
                    isActive
                      ? 'border-[#141416] bg-[#141416] text-[#F3BE63]'
                      : 'border-[#DFD2BA] bg-white text-[#57544E] hover:border-[#C8923E] hover:text-[#141416]'
                  }`}
                >
                  <span>{cat === 'All' ? 'All Albums' : `${cat}s`}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                      isActive ? 'bg-white/15 text-white' : 'bg-[#F3ECE0] text-[#7A705E]'
                    }`}
                  >
                    {counts[cat]}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="relative w-full md:w-[300px]">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B8D75]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search event album..."
              aria-label="Search event album"
              className="h-11 w-full rounded-full border border-[#DFD2BA] bg-white pl-10 pr-9 text-[13.5px] text-[#141416] placeholder:text-[#9B8D75] focus:border-[#C8923E] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9B8D75] hover:text-[#141416]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Event Album Cards Grid */}
        {filteredAlbums.length > 0 ? (
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredAlbums.map((album, idx) => {
              const isPress = album.category === 'Press Coverage'
              return (
                <motion.div
                  key={album.slug}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.42, delay: Math.min((idx % 6) * 0.04, 0.2) }}
                >
                  <Link
                    to={`/events/${album.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#E4D8C1] bg-white p-2.5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#D99B38] hover:shadow-[0_22px_45px_rgba(20,18,14,0.1)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#F0EAE0]">
                      {album.cover ? (
                        <img
                          src={album.cover}
                          alt={album.title}
                          loading={idx < 6 ? 'eager' : 'lazy'}
                          className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                            isPress
                              ? 'bg-[#F4F0E8] object-contain p-1.5'
                              : 'object-cover object-top'
                          }`}
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-[12px] font-semibold uppercase tracking-[0.15em] text-[#8B7E68]">
                          No Preview
                        </div>
                      )}

                      <span className="absolute left-3 top-3 rounded-full bg-[#121316]/88 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F3BE63] backdrop-blur-sm">
                        {album.category}
                      </span>

                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-[#121316]/82 px-3 py-1 text-[10.5px] font-semibold text-white backdrop-blur-sm tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Images className="h-3 w-3 text-[#F3BE63]" aria-hidden="true" />
                          {album.images.length}
                        </span>
                        {album.videos.length > 0 && (
                          <span className="inline-flex items-center gap-1 border-l border-white/25 pl-2">
                            <Film className="h-3 w-3 text-[#F3BE63]" aria-hidden="true" />
                            {album.videos.length}
                          </span>
                        )}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between px-2 pb-2.5 pt-4">
                      <h3 className="text-[16.5px] font-bold leading-snug text-[#141416] transition-colors group-hover:text-[#A8752A]">
                        {album.title}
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
        ) : (
          <div className="mt-10 rounded-xl border border-[#E6DAC4] bg-white py-14 text-center">
            <p className="text-[15px] font-semibold text-[#141416]">
              No albums matched &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setActiveFilter('All')
              }}
              className="mt-4 rounded-full bg-[#141416] px-5 py-2 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#F3BE63]"
            >
              Show All Albums
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default PastEventsGrid
