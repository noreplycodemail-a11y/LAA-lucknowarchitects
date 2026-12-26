import { useState } from 'react'
import { Check, Download, FileText, Search } from 'lucide-react'
import { RESOURCES_DATA } from '../../data/siteData'

const CATS = ['All', 'Governance', 'Bylaws', 'Urbanism', 'Practice', 'Heritage', 'Circulars']

const ResourcesLibrary = () => {
  const [cat, setCat] = useState('All')
  const [query, setQuery] = useState('')
  const [requestedId, setRequestedId] = useState(null)

  const filtered = RESOURCES_DATA.filter((doc) => {
    const matchCat = cat === 'All' || doc.category === cat
    const matchQ =
      !query.trim() ||
      doc.title.toLowerCase().includes(query.toLowerCase()) ||
      doc.summary.toLowerCase().includes(query.toLowerCase())
    return matchCat && matchQ
  })

  return (
    <section className="bg-[#FAF8F4] py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E6DDD0] pb-7 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.2em] text-[#B87D24]">
              <span className="h-[1.5px] w-8 bg-[#E5A94C]" aria-hidden="true" />
              Documents & Circulars
            </p>
            <h2 className="mt-3 text-[clamp(1.85rem,3vw,2.6rem)] font-extrabold tracking-[-0.025em] text-[#0E0F12]">
              Member Reference{' '}
              <span className="font-serif font-semibold italic text-[#B87D24]">
                Library
              </span>
            </h2>
          </div>

          <search className="relative w-full max-w-xs">
            <label htmlFor="res-search" className="sr-only">
              Search resources
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7E8B]"
              aria-hidden="true"
            />
            <input
              id="res-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search document..."
              className="h-11 w-full border border-[#DDD2C0] bg-white pl-10 pr-4 text-[14px] focus:border-[#B87D24] focus:outline-none"
            />
          </search>
        </div>

        <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Resource categories">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`min-h-[38px] border px-3.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                cat === c
                  ? 'border-[#0E0F12] bg-[#0E0F12] text-white'
                  : 'border-[#E6DDD0] bg-white text-[#4A4E58] hover:border-[#E5A94C]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((doc) => {
            const done = requestedId === doc.id
            return (
              <article
                key={doc.id}
                className="flex flex-col justify-between border border-[#E6DDD0] bg-white p-6 transition-colors hover:border-[#E5A94C]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#B87D24]">
                      {doc.code} · {doc.category}
                    </span>
                    <FileText className="h-4 w-4 text-[#B87D24]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-[18px] font-bold leading-snug text-[#0E0F12]">
                    {doc.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#5A5E6A]">
                    {doc.summary}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#F0EAE0] pt-4">
                  <span className="font-mono text-[10.5px] text-[#6A6E7A]">
                    {doc.format} · {doc.updated}
                  </span>
                  <button
                    type="button"
                    onClick={() => setRequestedId(doc.id)}
                    className="inline-flex items-center gap-1.5 bg-[#0E0F12] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#B87D24]"
                  >
                    {done ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Queued
                      </>
                    ) : (
                      <>
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        Access
                      </>
                    )}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ResourcesLibrary
