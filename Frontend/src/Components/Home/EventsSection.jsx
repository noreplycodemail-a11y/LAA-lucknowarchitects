import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import { EVENTS_DATA } from '../../data/siteData'

const CATEGORIES = ['All', 'Festival', 'Knowledge', 'Awards', 'Exhibition', 'Community']

const EventsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredEvents =
    selectedCategory === 'All'
      ? EVENTS_DATA
      : EVENTS_DATA.filter((e) => e.category === selectedCategory)

  return (
    <section
      aria-labelledby="events-heading"
      className="bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E6DDD0] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-3 font-mono text-[11.5px] font-medium uppercase tracking-[0.2em] text-[#B87D24]">
              <span className="h-[1.5px] w-8 bg-[#E5A94C]" aria-hidden="true" />
              Calendar & Gatherings
            </p>
            <h2
              id="events-heading"
              className="mt-3 text-[clamp(2rem,3.4vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0E0F12]"
            >
              Events & Knowledge{' '}
              <span className="font-serif font-semibold italic text-[#B87D24]">
                Sessions
              </span>
            </h2>
          </div>

          <Link
            to="/events"
            className="group inline-flex shrink-0 items-center gap-2 border-b-2 border-[#0E0F12] pb-1 text-[13px] font-bold uppercase tracking-[0.06em] text-[#0E0F12] transition-colors hover:border-[#B87D24] hover:text-[#B87D24]"
          >
            View Full Calendar
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter events by category"
          className="mt-7 flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] border px-4 text-[12.5px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                  active
                    ? 'border-[#0E0F12] bg-[#0E0F12] text-white'
                    : 'border-[#E6DDD0] bg-[#FAF8F4] text-[#4A4E58] hover:border-[#E5A94C] hover:text-[#0E0F12]'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Events Grid */}
        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event) => (
            <article
              key={event.id}
              className="group relative flex flex-col border border-[#E6DDD0] bg-[#FAF8F4] transition-all duration-300 hover:-translate-y-1 hover:border-[#E5A94C] hover:shadow-[0_18px_40px_rgba(14,15,18,0.08)]"
            >
              {/* Cover Image */}
              <div className="relative overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  loading="lazy"
                  width={640}
                  height={400}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Date Plaque */}
                <div className="absolute left-4 top-4 min-w-[60px] bg-[#0E0F12]/92 px-3 py-2 text-center backdrop-blur-sm">
                  <span className="block font-serif text-xl font-bold leading-none text-[#F3BE63] tabular-nums">
                    {event.dateDay}
                  </span>
                  <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-white/80">
                    {event.dateMonth}
                  </span>
                </div>
                <span className="absolute right-4 top-4 bg-white/95 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0E0F12]">
                  {event.status}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#B87D24]">
                  {event.category} · {event.dateYear}
                </p>
                <h3 className="mt-2 text-[19px] font-bold leading-snug tracking-tight text-[#0E0F12] transition-colors group-hover:text-[#B87D24]">
                  <Link to={`/events#${event.id}`} className="focus:outline-none">
                    <span className="absolute inset-0" aria-hidden="true" />
                    {event.title}
                  </Link>
                </h3>
                <p className="mt-2.5 flex-1 text-[14px] leading-relaxed text-[#5A5E6A]">
                  {event.excerpt}
                </p>
                <footer className="mt-5 flex items-center justify-between border-t border-[#E6DDD0] pt-4 text-[12.5px]">
                  <span className="inline-flex min-w-0 items-center gap-1.5 text-[#454852]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#B87D24]" aria-hidden="true" />
                    <span className="truncate">{event.location}</span>
                  </span>
                  <ArrowRight
                    className="ml-3 h-4 w-4 shrink-0 text-[#0E0F12] transition-transform group-hover:translate-x-1 group-hover:text-[#B87D24]"
                    aria-hidden="true"
                  />
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default EventsSection
