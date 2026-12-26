import { useState } from 'react'
import { COMMITTEE_DETAILS } from '../../data/siteData'

const TAGS = ['All', 'Education', 'Policy', 'Culture', 'Events', 'Community', 'Heritage', 'Innovation']

const CommitteesDirectory = () => {
  const [activeTag, setActiveTag] = useState('All')

  const visible =
    activeTag === 'All'
      ? COMMITTEE_DETAILS
      : COMMITTEE_DETAILS.filter((c) => c.tag === activeTag)

  return (
    <section id="committees" className="bg-[#FAF8F4] py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.2em] text-[#B87D24]">
              <span className="h-[1.5px] w-8 bg-[#E5A94C]" aria-hidden="true" />
              14 Working Cells
            </p>
            <h2 className="mt-3 text-[clamp(1.85rem,3vw,2.6rem)] font-extrabold tracking-[-0.025em] text-[#0E0F12]">
              Specialized{' '}
              <span className="font-serif font-semibold italic text-[#B87D24]">
                Committees
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter committees">
            {TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                role="tab"
                aria-selected={activeTag === tag}
                onClick={() => setActiveTag(tag)}
                className={`min-h-[38px] border px-3.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                  activeTag === tag
                    ? 'border-[#0E0F12] bg-[#0E0F12] text-white'
                    : 'border-[#E6DDD0] bg-white text-[#4A4E58] hover:border-[#E5A94C]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((c) => (
            <article
              key={c.code}
              className="border border-[#E6DDD0] bg-white p-6 transition-colors hover:border-[#E5A94C]"
            >
              <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.16em]">
                <span className="font-semibold text-[#B87D24]">{c.code}</span>
                <span className="bg-[#FAF8F4] px-2 py-0.5 text-[#5A5E6A]">{c.tag}</span>
              </div>
              <h3 className="mt-3 text-[17.5px] font-bold text-[#0E0F12]">{c.name}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#5A5E6A]">{c.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CommitteesDirectory
