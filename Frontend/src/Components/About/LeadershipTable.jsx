import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Search } from 'lucide-react'

const LEADERSHIP_ROSTER = [
  { name: 'Ar. Prashant Pal Singh', designation: 'Immediate Past President', phone: '9838805222', group: 'Office Bearers' },
  { name: 'Ar. Repunjay Patel', designation: 'President', phone: '9919828111', group: 'Office Bearers' },
  { name: 'Ar. Avinash Ghai', designation: 'Vice President', phone: '9335768466', group: 'Office Bearers' },
  { name: 'Ar. Ashutosh Verma', designation: 'General Secretary', phone: '8299092944', group: 'Office Bearers' },
  { name: 'Ar. Rahul Jadon', designation: 'Joint Secretary', phone: '8700118385', group: 'Office Bearers' },
  { name: 'Ar. Pushpendra Kumar', designation: 'Joint Secretary', phone: '9140020320', group: 'Office Bearers' },
  { name: 'Ar. Naveen Singh', designation: 'Treasurer', phone: '', group: 'Office Bearers' },
  { name: 'Ar. Gopal Tripathi', designation: 'Executive Member', phone: '', group: 'Executive Members' },
  { name: 'Ar. Anshu Singh', designation: 'Executive Member', phone: '9628460460', group: 'Executive Members' },
  { name: 'Ar. Umesh Kumar Gupta', designation: 'Executive Member', phone: '', group: 'Executive Members' },
  { name: 'Ar. Alok Kumar Verma', designation: 'Executive Member', phone: '9936127117', group: 'Executive Members' },
  { name: 'Ar. Vaibhav Goel', designation: 'Executive Member', phone: '', group: 'Executive Members' },
  { name: 'Ar. Himanshu Diwaker', designation: 'Executive Member', phone: '7881188001', group: 'Executive Members' },
  { name: 'Ar. Roli Singh', designation: 'Executive Member', phone: '', group: 'Executive Members' },
  { name: 'Ar. Anjaneya Sharma', designation: 'Executive Member', phone: '', group: 'Executive Members' },
  { name: 'Ar. Nitin Saxena', designation: 'Executive Member', phone: '', group: 'Executive Members' },
  { name: 'Ar. Prashant Tiwari', designation: 'Executive Member', phone: '', group: 'Executive Members' },
  { name: 'Ar. Shaini Diwaker', designation: 'Executive Member', phone: '', group: 'Executive Members' },
  { name: 'Ar. Mohammad Sohrab Khan', designation: 'Executive Member', phone: '', group: 'Executive Members' },
  { name: 'Ar. Juwairiya Qamruddin', designation: 'Executive Member', phone: '', group: 'Executive Members' },
  { name: 'Ar. Krishan Mohan Prajapati', designation: 'Executive Member', phone: '', group: 'Executive Members' },
  { name: 'Ar. Akhilesh Pal', designation: 'Executive Member', phone: '', group: 'Executive Members' },
]

const TABS = ['All', 'Office Bearers', 'Executive Members']

const LeadershipTable = () => {
  const [group, setGroup] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = LEADERSHIP_ROSTER.filter((item) => {
    const matchGroup = group === 'All' || item.group === group
    const q = query.trim().toLowerCase()
    const matchQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.designation.toLowerCase().includes(q)
    return matchGroup && matchQuery
  })

  return (
    <section
      aria-labelledby="leadership-roster-heading"
      className="border-t border-[#E3D8C6] bg-[#F0EAE0] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-5 lg:px-10">
        {/* Heading + Filter Controls */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
              <span className="h-[1.5px] w-8 bg-[#C8923E]" aria-hidden="true" />
              Team LAA
            </p>
            <h2
              id="leadership-roster-heading"
              className="mt-3.5 text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#141416]"
            >
              Leadership <span className="italic text-[#B37927]">Directory</span>
            </h2>
          </div>

          <search className="relative w-full max-w-xs">
            <label htmlFor="leader-search" className="sr-only">
              Search leadership member
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C8476]"
              aria-hidden="true"
            />
            <input
              id="leader-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or role..."
              className="h-11 w-full rounded-full border border-[#D9CCB5] bg-white pl-10 pr-4 text-[13.5px] text-[#141416] placeholder:text-[#8C8476] focus:border-[#B37927] focus:outline-none"
            />
          </search>
        </div>

        {/* Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter leadership group"
          className="mt-7 flex flex-wrap gap-2"
        >
          {TABS.map((tab) => {
            const active = group === tab
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setGroup(tab)}
                className={`rounded-full border px-5 py-2 text-[12px] font-bold uppercase tracking-[0.1em] transition-colors ${
                  active
                    ? 'border-[#141416] bg-[#141416] text-white'
                    : 'border-[#D9CCB5] bg-white text-[#4A463F] hover:border-[#B37927]'
                }`}
              >
                {tab}
              </button>
            )
          })}
        </div>

        {/* Sleek Architectural Table Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 overflow-hidden rounded-xl border border-[#E4D8C1] bg-white shadow-[0_18px_45px_rgba(20,18,14,0.06)]"
        >
          {/* Top Metallic Accent Line */}
          <div
            aria-hidden="true"
            className="h-[3px] w-full bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24]"
          />

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-center">
              <thead>
                <tr className="border-b border-[#E6DAC4] bg-[#121316] text-[11px] font-bold uppercase tracking-[0.18em] text-[#F3BE63]">
                  <th scope="col" className="w-20 px-6 py-4 text-center">
                    No.
                  </th>
                  <th scope="col" className="px-6 py-4 text-center">
                    Name
                  </th>
                  <th scope="col" className="px-6 py-4 text-center">
                    Designation
                  </th>
                  <th scope="col" className="px-6 py-4 text-center">
                    Contact Number
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE7D8]">
                {filtered.map((leader, idx) => {
                  const isOfficeBearer = leader.group === 'Office Bearers'
                  return (
                    <tr
                      key={leader.name}
                      className="group transition-colors hover:bg-[#FAF7F2]"
                    >
                      <td className="px-6 py-4 text-center text-[12px] font-bold tracking-[0.12em] text-[#B37927]">
                        {String(idx + 1).padStart(2, '0')}
                      </td>
                      <td className="px-6 py-4 text-center text-[15px] font-bold text-[#141416] group-hover:text-[#A8752A]">
                        {leader.name}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span
                          className={`inline-flex justify-center rounded-full px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.08em] ${
                            isOfficeBearer
                              ? 'bg-[#F5E9D3] text-[#9A681D]'
                              : 'bg-[#F3F1EC] text-[#57544E]'
                          }`}
                        >
                          {leader.designation}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center tabular-nums">
                        {leader.phone ? (
                          <a
                            href={`tel:${leader.phone}`}
                            className="inline-flex items-center justify-center gap-2 text-[14px] font-semibold text-[#141416] transition-colors hover:text-[#B37927]"
                          >
                            <Phone
                              className="h-3.5 w-3.5 text-[#C8923E]"
                              aria-hidden="true"
                            />
                            +91 {leader.phone}
                          </a>
                        ) : (
                          <span className="text-[13px] text-[#A49B8C]">—</span>
                        )}
                      </td>
                    </tr>
                  )
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-6 py-10 text-center text-[14.5px] text-[#6B6559]"
                    >
                      No members matched your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default LeadershipTable
