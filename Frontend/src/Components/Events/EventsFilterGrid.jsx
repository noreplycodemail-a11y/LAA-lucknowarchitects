import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, MapPin, Search, X } from 'lucide-react'
import { EVENTS_DATA } from '../../data/siteData'

const CATEGORIES = ['All', 'Festival', 'Knowledge', 'Awards', 'Exhibition', 'Community']

const EventsFilterGrid = () => {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [rsvpEvent, setRsvpEvent] = useState(null)
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false)
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (rsvpEvent && !dialog.open) dialog.showModal()
    if (!rsvpEvent && dialog.open) dialog.close()
  }, [rsvpEvent])

  const filtered = EVENTS_DATA.filter((e) => {
    const matchCat = category === 'All' || e.category === category
    const matchQ =
      !query.trim() ||
      e.title.toLowerCase().includes(query.toLowerCase()) ||
      e.location.toLowerCase().includes(query.toLowerCase())
    return matchCat && matchQ
  })

  const openRsvp = (event) => {
    setRsvpSubmitted(false)
    setRsvpEvent(event)
  }

  return (
    <section className="bg-[#FAF8F4] py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E6DDD0] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.2em] text-[#B87D24]">
              <span className="h-[1.5px] w-8 bg-[#E5A94C]" aria-hidden="true" />
              Event Calendar
            </p>
            <h2 className="mt-3 text-[clamp(1.85rem,3vw,2.6rem)] font-extrabold tracking-[-0.025em] text-[#0E0F12]">
              Upcoming & Annual{' '}
              <span className="font-serif font-semibold italic text-[#B87D24]">
                Programs
              </span>
            </h2>
          </div>

          <search className="relative w-full max-w-xs">
            <label htmlFor="event-search" className="sr-only">
              Search events
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7E8B]"
              aria-hidden="true"
            />
            <input
              id="event-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search event or venue..."
              className="h-11 w-full border border-[#DDD2C0] bg-white pl-10 pr-4 text-[14px] text-[#111216] focus:border-[#B87D24] focus:outline-none"
            />
          </search>
        </div>

        <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Event categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              onClick={() => setCategory(cat)}
              className={`min-h-[40px] border px-4 text-[12px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                category === cat
                  ? 'border-[#0E0F12] bg-[#0E0F12] text-white'
                  : 'border-[#E6DDD0] bg-white text-[#4A4E58] hover:border-[#E5A94C]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="mt-10 border border-[#E6DDD0] bg-white p-10 text-center text-[15px] text-[#5A5E6A]">
            No events matched your search. Try resetting the category filter.
          </p>
        ) : (
          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((event) => (
              <article
                id={event.id}
                key={event.id}
                className="flex flex-col border border-[#E6DDD0] bg-white transition-all hover:border-[#E5A94C] hover:shadow-[0_16px_35px_rgba(14,15,18,0.07)]"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    loading="lazy"
                    width={640}
                    height={400}
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="absolute left-4 top-4 min-w-[58px] bg-[#0E0F12]/92 px-3 py-2 text-center">
                    <span className="block font-serif text-xl font-bold leading-none text-[#F3BE63]">
                      {event.dateDay}
                    </span>
                    <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-white/80">
                      {event.dateMonth}
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#B87D24]">
                    {event.category} · {event.status}
                  </p>
                  <h3 className="mt-2 text-[19px] font-bold leading-snug text-[#0E0F12]">
                    {event.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[14px] leading-relaxed text-[#5A5E6A]">
                    {event.excerpt}
                  </p>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E6DDD0] pt-4">
                    <span className="inline-flex min-w-0 items-center gap-1.5 text-[12.5px] text-[#454852]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#B87D24]" aria-hidden="true" />
                      <span className="truncate">{event.location}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => openRsvp(event)}
                      className="shrink-0 bg-[#0E0F12] px-4 py-2 text-[11.5px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#B87D24]"
                    >
                      RSVP
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Native RSVP Modal Dialog */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault()
          setRsvpEvent(null)
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setRsvpEvent(null)
        }}
        className="lightbox-dialog fixed inset-0 m-auto w-[min(92vw,520px)] border border-[#E6DDD0] bg-white p-0 text-[#111216] shadow-2xl"
      >
        {rsvpEvent && (
          <div className="p-7 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#B87D24]">
                  Event Registration · {rsvpEvent.dateDay} {rsvpEvent.dateMonth} {rsvpEvent.dateYear}
                </p>
                <h3 className="mt-1.5 text-[21px] font-bold text-[#0E0F12]">
                  {rsvpEvent.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRsvpEvent(null)}
                aria-label="Close registration modal"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#E6DDD0] hover:border-[#0E0F12]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {rsvpSubmitted ? (
              <div className="mt-6 border border-[#E5A94C]/50 bg-[#FAF8F4] p-6 text-center">
                <CheckCircle2 className="mx-auto h-8 w-8 text-[#B87D24]" aria-hidden="true" />
                <p className="mt-3 text-[16px] font-bold text-[#0E0F12]">
                  Interest Registered!
                </p>
                <p className="mt-1.5 text-[13.5px] text-[#5A5E6A]">
                  Our secretariat will send venue passes and schedule confirmation to your email.
                </p>
                <button
                  type="button"
                  onClick={() => setRsvpEvent(null)}
                  className="mt-5 bg-[#0E0F12] px-6 py-2.5 text-[12.5px] font-bold uppercase tracking-[0.06em] text-white"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setRsvpSubmitted(true)
                }}
                className="mt-6 space-y-4"
              >
                <div>
                  <label htmlFor="rsvp-name" className="block text-[12.5px] font-semibold text-[#111216]">
                    Full Name
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    required
                    autoComplete="name"
                    className="mt-1.5 h-11 w-full border border-[#DDD2C0] px-3.5 text-[14px] focus:border-[#B87D24] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="rsvp-email" className="block text-[12.5px] font-semibold text-[#111216]">
                    Email Address
                  </label>
                  <input
                    id="rsvp-email"
                    type="email"
                    required
                    autoComplete="email"
                    className="mt-1.5 h-11 w-full border border-[#DDD2C0] px-3.5 text-[14px] focus:border-[#B87D24] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="rsvp-role" className="block text-[12.5px] font-semibold text-[#111216]">
                    Category
                  </label>
                  <select
                    id="rsvp-role"
                    className="mt-1.5 h-11 w-full border border-[#DDD2C0] bg-white px-3.5 text-[14px] focus:border-[#B87D24] focus:outline-none"
                  >
                    <option>LAA Member Architect</option>
                    <option>Guest Architect / Firm</option>
                    <option>Student / Faculty</option>
                    <option>Industry Partner</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="h-12 w-full bg-[#0E0F12] text-[13px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#B87D24]"
                >
                  Confirm RSVP
                </button>
              </form>
            )}
          </div>
        )}
      </dialog>
    </section>
  )
}

export default EventsFilterGrid
