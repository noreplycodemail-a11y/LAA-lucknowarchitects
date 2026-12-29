import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Search, Users } from 'lucide-react'
import { REGISTERED_MEMBERS } from '../../data/membersData'

const MembersListView = () => {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return REGISTERED_MEMBERS
    return REGISTERED_MEMBERS.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.memberNo.toLowerCase().includes(q) ||
        m.sno.includes(q),
    )
  }, [query])

  const columns = useMemo(() => {
    if (filtered.length === 0) return []
    const chunkSize = Math.ceil(filtered.length / 3)
    return [
      filtered.slice(0, chunkSize),
      filtered.slice(chunkSize, chunkSize * 2),
      filtered.slice(chunkSize * 2),
    ].filter((col) => col.length > 0)
  }, [filtered])

  return (
    <section className="bg-[#FAF7F2] py-14 sm:py-20">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-10">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
              <span className="h-[1.5px] w-8 bg-[#C8923E]" aria-hidden="true" />
              Official Registry
            </p>
            <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-[-0.02em] text-[#141416]">
              Registered <span className="italic text-[#B37927]">Members</span>
            </h2>
          </div>

          <Link
            to="/join"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#D8CBB4] bg-white px-4 py-2.5 text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#141416] transition-colors hover:border-[#C8923E] hover:text-[#A8752A]"
          >
            <ArrowLeft className="h-4 w-4 text-[#B37927]" />
            Back to Membership Form
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white shadow-[0_18px_45px_rgba(20,18,14,0.06)]">
          <div className="flex flex-col justify-between gap-4 border-b border-[#EAE1D0] bg-[#121316] px-6 py-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3 text-white">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E5A94C]/15 text-[#F3BE63]">
                <Users className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[15px] font-bold">LAA Members Directory</p>
                <p className="text-[12px] text-white/65 tabular-nums">
                  Showing {filtered.length} of {REGISTERED_MEMBERS.length} registered members
                </p>
              </div>
            </div>

            <div className="relative w-full sm:max-w-sm">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#E5A94C]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name or membership no."
                className="w-full rounded-lg border border-white/15 bg-white/10 py-2.5 pl-10 pr-4 text-[13.5px] text-white placeholder:text-white/50 focus:border-[#E5A94C] focus:outline-none"
              />
            </div>
          </div>

          <div className="bg-[#FAF7F2]/60 p-4 sm:p-5">
            {columns.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:items-start">
                {columns.map((rows, colIdx) => (
                  <div
                    key={colIdx}
                    className="overflow-x-auto rounded-xl border border-[#E4D8C1] bg-white shadow-[0_6px_20px_rgba(20,18,14,0.03)]"
                  >
                    <table className="w-full border-collapse text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-[#E6DAC4] bg-[#FDF1CE] text-[11px] font-bold uppercase tracking-[0.12em] text-[#5F4314]">
                          <th className="w-14 px-3 py-3">S.No</th>
                          <th className="px-3 py-3">Name</th>
                          <th className="w-28 whitespace-nowrap px-3 py-3 text-right">
                            Membership No
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EFE7D8]">
                        {rows.map((m, rowIdx) => (
                          <tr
                            key={`${m.sno}-${m.memberNo}-${rowIdx}`}
                            className="transition-colors odd:bg-white even:bg-[#FAF7F2]/80 hover:bg-[#FDF6E7]"
                          >
                            <td className="px-3 py-2.5 font-medium text-[#7A7469] tabular-nums">
                              {m.sno}
                            </td>
                            <td className="px-3 py-2.5 font-semibold text-[#141416]">
                              {m.name}
                            </td>
                            <td className="whitespace-nowrap px-3 py-2.5 text-right">
                              {m.memberNo ? (
                                <span className="inline-flex rounded border border-[#E4D8C1] bg-white px-2 py-0.5 text-[11.5px] font-bold tracking-[0.03em] text-[#9A6820] tabular-nums">
                                  {m.memberNo}
                                </span>
                              ) : (
                                <span className="text-[12px] text-[#A8A092]">—</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-[#E4D8C1] bg-white px-6 py-12 text-center text-[14.5px] text-[#6B6559]">
                No registered member matched &ldquo;{query}&rdquo;.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default MembersListView
