import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Search } from 'lucide-react'
import { TEAM_CATEGORIES } from '../../data/teamData'

const getInitials = (name) =>
  name
    .replace(/^Ar\.?\s*/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0] || '')
    .join('')
    .toUpperCase()

const TeamDirectoryView = ({ category }) => {
  const [query, setQuery] = useState('')

  const leadership = TEAM_CATEGORIES.filter((c) => c.group === 'Leadership')
  const committees = TEAM_CATEGORIES.filter((c) => c.group === 'Committees')

  const members = category.members.filter((m) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      m.name.toLowerCase().includes(q) ||
      (m.role && m.role.toLowerCase().includes(q))
    )
  })

  return (
    <section className="bg-[#FAF7F2] py-14 sm:py-18 lg:py-20">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-10">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left Route-Based Category Sidebar */}
          <aside className="rounded-xl border border-[#E4D8C1] bg-white p-5 shadow-[0_14px_34px_rgba(20,18,14,0.05)] lg:sticky lg:top-24 lg:col-span-3">
            <div>
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#B37927]">
                <span className="h-[1.5px] w-4 bg-[#D99B38]" aria-hidden="true" />
                Leadership
              </p>
              <ul className="mt-3 space-y-1">
                {leadership.map((cat) => {
                  const active = cat.slug === category.slug
                  return (
                    <li key={cat.slug}>
                      <Link
                        to={`/team/${cat.slug}`}
                        className={`group flex items-center justify-between rounded-lg px-3 py-2 text-[13.5px] transition-colors ${
                          active
                            ? 'bg-[#121316] font-bold text-[#F3BE63]'
                            : 'font-medium text-[#3A3833] hover:bg-[#FAF7F2] hover:text-[#A8752A]'
                        }`}
                      >
                        <span className="truncate">{cat.title}</span>
                        <span
                          className={`text-[11px] font-semibold ${
                            active ? 'text-[#F3BE63]/80' : 'text-[#A49B8C]'
                          }`}
                        >
                          {cat.members.length}
                        </span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="mt-6 border-t border-[#EFE7D8] pt-5">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#B37927]">
                <span className="h-[1.5px] w-4 bg-[#D99B38]" aria-hidden="true" />
                Committees
              </p>
              <ul className="mt-3 space-y-1">
                {committees.map((cat) => {
                  const active = cat.slug === category.slug
                  return (
                    <li key={cat.slug}>
                      <Link
                        to={`/team/${cat.slug}`}
                        className={`group flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-[13px] leading-snug transition-colors ${
                          active
                            ? 'bg-[#121316] font-bold text-[#F3BE63]'
                            : 'font-medium text-[#3A3833] hover:bg-[#FAF7F2] hover:text-[#A8752A]'
                        }`}
                      >
                        <span className="truncate">{cat.title}</span>
                        <span
                          className={`shrink-0 text-[10.5px] font-semibold ${
                            active ? 'text-[#F3BE63]/80' : 'text-[#A49B8C]'
                          }`}
                        >
                          {cat.members.length}
                        </span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          </aside>

          {/* Right: Active Category Roster Grid */}
          <div className="lg:col-span-9">
            <div className="flex flex-col justify-between gap-5 border-b border-[#E6DAC4] pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B37927]">
                  {category.group} · {category.members.length} Members
                </p>
                <h2 className="mt-1.5 text-[clamp(1.75rem,3vw,2.45rem)] font-bold leading-tight tracking-[-0.025em] text-[#141416]">
                  {category.title}
                </h2>
              </div>

              <search className="relative w-full max-w-xs shrink-0">
                <label htmlFor="team-member-search" className="sr-only">
                  Search members
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C8476]"
                  aria-hidden="true"
                />
                <input
                  id="team-member-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search member..."
                  className="h-11 w-full rounded-full border border-[#DDD0B9] bg-white pl-10 pr-4 text-[13.5px] text-[#141416] placeholder:text-[#8C8476] focus:border-[#B37927] focus:outline-none"
                />
              </search>
            </div>

            {members.length === 0 ? (
              <div className="mt-8 rounded-xl border border-dashed border-[#D9CCB5] bg-white p-12 text-center text-[15px] text-[#6B6559]">
                No members matched your search.
              </div>
            ) : (
              <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
                {members.map((member, idx) => (
                  <motion.article
                    key={`${category.slug}-${member.name}-${idx}`}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.42,
                      delay: Math.min(idx * 0.04, 0.24),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative flex flex-col overflow-hidden rounded-xl border border-[#E4D8C1] bg-white p-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D99B38] hover:shadow-[0_20px_42px_rgba(20,18,14,0.1)]"
                  >
                    <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-lg bg-[#F2ECE1]">
                      {member.photo ? (
                        <img
                          src={member.photo}
                          alt={member.name}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#141416] text-3xl font-bold italic text-[#F3BE63]">
                          {getInitials(member.name)}
                        </div>
                      )}
                      <span
                        aria-hidden="true"
                        className="absolute left-3 top-3 bg-white/90 px-2 py-0.5 text-[10.5px] font-bold tracking-[0.14em] text-[#141416] backdrop-blur-sm"
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 bg-gradient-to-tl from-[#B87D24] via-[#DFA243] to-[#F3BE63] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
                      />
                    </div>

                    <div className="px-2 pb-2 pt-3.5">
                      <h3 className="text-[16px] font-bold leading-snug text-[#141416] group-hover:text-[#A8752A]">
                        {member.name}
                      </h3>
                      {member.role && (
                        <p className="mt-1 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#B37927]">
                          {member.role}
                        </p>
                      )}
                    </div>
                  </motion.article>
                ))}
              </div>
            )}

            {/* Quick Next Category Link */}
            <div className="mt-10 flex items-center justify-end border-t border-[#E6DAC4] pt-6">
              {(() => {
                const curIdx = TEAM_CATEGORIES.findIndex((c) => c.slug === category.slug)
                const nextCat = TEAM_CATEGORIES[(curIdx + 1) % TEAM_CATEGORIES.length]
                return (
                  <Link
                    to={`/team/${nextCat.slug}`}
                    className="group inline-flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#141416] transition-colors hover:text-[#B37927]"
                  >
                    Next: {nextCat.title}
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                )
              })()}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TeamDirectoryView
