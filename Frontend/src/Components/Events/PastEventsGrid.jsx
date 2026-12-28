import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react'
import evNewspaper from '../../assets/events/event-b64-1.jpg'
import evLafAgra from '../../assets/events/event-b64-2.jpg'
import evKnowledge from '../../assets/events/event-b64-3.jpg'
import evIiaCricket from '../../assets/events/event-b64-4.jpg'
import evElection from '../../assets/events/event-b64-5.jpg'
import evEkanaCricket from '../../assets/events/event-b64-6.jpg'

const PAST_EVENTS = [
  { id: 'laf-agra', tag: 'Event Album', title: 'LAF promotion at Agra Jaypee Palace', image: evLafAgra },
  { id: 'knowledge-sanjay', tag: 'Event Album', title: 'Knowledge Session - Ar Sanjay Singh', image: evKnowledge },
  { id: 'iia-cricket', tag: 'Event Album', title: 'Hosting Guest for IIA Cricket Tournament', image: evIiaCricket },
  { id: 'cricket-ekana', tag: 'Event Album', title: 'Cricket Match Ekana', image: evEkanaCricket },
  { id: 'newspaper', tag: 'Press Album', title: 'Newspaper', image: evNewspaper },
  { id: 'election', tag: 'Press Album', title: 'Election - Amar Ujala, MyCity', image: evElection },
]

const PastEventsGrid = () => {
  const [selectedIdx, setSelectedIdx] = useState(null)
  const dialogRef = useRef(null)
  const activeItem = selectedIdx !== null ? PAST_EVENTS[selectedIdx] : null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (selectedIdx !== null && activeItem && !dialog.open) dialog.showModal()
    if ((selectedIdx === null || !activeItem) && dialog.open) dialog.close()
  }, [selectedIdx, activeItem])

  const step = (dir) => {
    setSelectedIdx((prev) => {
      if (prev === null) return 0
      return (prev + dir + PAST_EVENTS.length) % PAST_EVENTS.length
    })
  }

  return (
    <section
      aria-labelledby="past-events-heading"
      className="bg-[#FAF7F2] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-5 lg:px-10">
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
              Browse our event albums and relive the memories.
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

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PAST_EVENTS.map((ev, idx) => (
            <motion.button
              key={ev.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.48, delay: idx * 0.05 }}
              onClick={() => setSelectedIdx(idx)}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-[#E4D8C1] bg-white p-2.5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#D99B38] hover:shadow-[0_22px_45px_rgba(20,18,14,0.1)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#EAE4D9]">
                <img
                  src={ev.image}
                  alt={ev.title}
                  loading="lazy"
                  className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                    ev.tag === 'Press Album'
                      ? 'bg-[#F4F0E8] object-contain p-1.5'
                      : 'object-cover object-top'
                  }`}
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#121316]/88 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F3BE63] backdrop-blur-sm">
                  {ev.tag}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#121316]/75 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between px-2 pb-2.5 pt-4">
                <h3 className="text-[17px] font-bold leading-snug text-[#141416] transition-colors group-hover:text-[#A8752A]">
                  {ev.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#B37927]">
                  View Gallery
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
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault()
          setSelectedIdx(null)
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedIdx(null)
        }}
        aria-label={activeItem ? activeItem.title : 'Event photo'}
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
                  {activeItem.tag}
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

export default PastEventsGrid
