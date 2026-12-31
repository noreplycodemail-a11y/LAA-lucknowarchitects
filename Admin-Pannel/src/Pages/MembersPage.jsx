import { useState } from 'react'
import { Download, Plus, Search } from 'lucide-react'
import PageHeader from '../Components/Common/PageHeader'
import StatusBadge from '../Components/Common/StatusBadge'
import Modal from '../Components/Common/Modal'
import { MEMBERS_SEED } from '../data/adminData'

const MembersPage = () => {
  const [members, setMembers] = useState(MEMBERS_SEED)
  const [query, setQuery] = useState('')
  const [openAdd, setOpenAdd] = useState(false)
  const [form, setForm] = useState({ name: '', memberNo: '', city: 'Lucknow' })

  const filtered = members.filter((m) => {
    const q = query.trim().toLowerCase()
    return (
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.memberNo.toLowerCase().includes(q)
    )
  })

  const handleAdd = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    setMembers((prev) => [
      {
        sno: String(prev.length + 1),
        name: form.name.trim(),
        memberNo: form.memberNo.trim(),
        city: form.city.trim() || 'Lucknow',
        status: form.memberNo.trim() ? 'Verified' : 'Pending No.',
      },
      ...prev,
    ])
    setForm({ name: '', memberNo: '', city: 'Lucknow' })
    setOpenAdd(false)
  }

  return (
    <div>
      <PageHeader
        eyebrow="Official Registry"
        title="Members Directory"
        subtitle="Manage registered LAA architects and membership numbers (512 total on live site)."
        action={
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => alert('CSV export connects to backend API.')}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#D8CBB4] bg-white px-4 text-[12.5px] font-bold text-[#141416] hover:border-[#D99B38]"
            >
              <Download className="h-4 w-4 text-[#B37927]" />
              Export
            </button>
            <button
              type="button"
              onClick={() => setOpenAdd(true)}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#141416] px-5 text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#F3BE63] hover:bg-[#B37927] hover:text-white"
            >
              <Plus className="h-4 w-4" />
              Add Member
            </button>
          </div>
        }
      />

      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A8F7C]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name or LAA number..."
            className="h-10 w-full rounded-xl border border-[#E4D8C1] bg-white pl-10 pr-4 text-[13.5px] focus:border-[#D99B38] focus:outline-none"
          />
        </div>
        <span className="hidden text-[12px] font-semibold text-[#7A7469] sm:inline tabular-nums">
          Showing {filtered.length} sample entries
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white shadow-[0_8px_24px_rgba(20,18,14,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-[#E6DAC4] bg-[#121316] text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3BE63]">
                <th className="w-20 px-5 py-3.5">S.No</th>
                <th className="px-5 py-3.5">Member Name</th>
                <th className="px-5 py-3.5">Membership No</th>
                <th className="px-5 py-3.5">City</th>
                <th className="px-5 py-3.5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E9DC]">
              {filtered.map((m) => (
                <tr key={`${m.sno}-${m.name}`} className="hover:bg-[#FAF7F2]">
                  <td className="px-5 py-3.5 font-medium text-[#7A7469] tabular-nums">{m.sno}</td>
                  <td className="px-5 py-3.5 font-bold text-[#141416]">{m.name}</td>
                  <td className="px-5 py-3.5 tabular-nums">
                    {m.memberNo ? (
                      <span className="rounded-md border border-[#E4D8C1] bg-[#FAF7F2] px-2.5 py-0.5 text-[12px] font-bold text-[#9A6820]">
                        {m.memberNo}
                      </span>
                    ) : (
                      <span className="text-[#A8A092]">—</span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-[#57544E]">{m.city}</td>
                  <td className="px-5 py-3.5 text-right">
                    <StatusBadge status={m.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={openAdd} title="Add Registered Member" onClose={() => setOpenAdd(false)}>
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="mb-1 block text-[12.5px] font-bold">Full Name *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Ar. Rohit Verma"
              className="w-full rounded-xl border border-[#DDD3C1] bg-[#FAF8F4] px-3.5 py-2.5 text-[14px] focus:border-[#D99B38] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-[12.5px] font-bold">LAA Membership No.</label>
            <input
              type="text"
              value={form.memberNo}
              onChange={(e) => setForm({ ...form, memberNo: e.target.value })}
              placeholder="LAA26540"
              className="w-full rounded-xl border border-[#DDD3C1] bg-[#FAF8F4] px-3.5 py-2.5 text-[14px] focus:border-[#D99B38] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpenAdd(false)} className="rounded-xl border border-[#E4D8C1] px-4 py-2.5 text-[12.5px] font-bold text-[#57544E]">Cancel</button>
            <button type="submit" className="rounded-xl bg-[#141416] px-5 py-2.5 text-[12.5px] font-bold text-[#F3BE63]">Save</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default MembersPage
