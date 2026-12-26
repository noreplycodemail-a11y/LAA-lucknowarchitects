import { useState } from 'react'
import { MapPin, Search } from 'lucide-react'
import { DIRECTORY_MEMBERS } from '../../data/siteData'

const MemberDirectory = () => {
  const [query, setQuery] = useState('')

  const matches = DIRECTORY_MEMBERS.filter((m) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      m.name.toLowerCase().includes(q) ||
      m.firm.toLowerCase().includes(q) ||
      m.area.toLowerCase().includes(q) ||
      m.category.toLowerCase().includes(q)
    )
  })

  return (
    <section id="directory" className="bg-[#FAF8F4] py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E6DDD0] pb-7 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.2em] text-[#B87D24]">
              <span className="h-[1.5px] w-8 bg-[#E5A94C]" aria-hidden="true" />
              Verified Network
            </p>
            <h2 className="mt-3 text-[clamp(1.85rem,3vw,2.6rem)] font-extrabold tracking-[-0.025em] text-[#0E0F12]">
              Architects{' '}
              <span className="font-serif font-semibold italic text-[#B87D24]">
                Directory
              </span>
            </h2>
          </div>

          <search className="relative w-full max-w-sm">
            <label htmlFor="dir-search" className="sr-only">
              Search directory
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7E8B]"
              aria-hidden="true"
            />
            <input
              id="dir-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search architect, studio, area..."
              className="h-11 w-full border border-[#DDD2C0] bg-white pl-10 pr-4 text-[14px] focus:border-[#B87D24] focus:outline-none"
            />
          </search>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((m) => (
            <article
              key={m.coa}
              className="border border-[#E6DDD0] bg-white p-6 transition-colors hover:border-[#E5A94C]"
            >
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#B87D24]">
                {m.coa} · Verified
              </p>
              <h3 className="mt-2 text-[19px] font-bold text-[#0E0F12]">{m.name}</h3>
              <p className="mt-1 text-[14px] font-medium text-[#3A3E48]">{m.firm}</p>
              <p className="mt-2 text-[13px] text-[#5A5E6A]">{m.category}</p>
              <p className="mt-4 inline-flex items-center gap-1.5 border-t border-[#F0EAE0] pt-3 text-[12.5px] text-[#454852]">
                <MapPin className="h-3.5 w-3.5 text-[#B87D24]" aria-hidden="true" />
                {m.area}, Lucknow
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MemberDirectory
