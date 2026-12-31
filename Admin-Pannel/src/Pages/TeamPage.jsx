import { useState } from 'react'
import { Phone, Plus, Search, Trash2 } from 'lucide-react'
import PageHeader from '../Components/Common/PageHeader'
import StatusBadge from '../Components/Common/StatusBadge'
import Modal from '../Components/Common/Modal'
import {
  EXECUTIVE_MEMBERS_SEED,
  INTELLECT_COUNCIL_SEED,
  OFFICE_BEARERS_SEED,
} from '../data/adminData'

const TABS = [
  { id: 'office', label: 'Office Bearers' },
  { id: 'executive', label: 'Executive Members' },
  { id: 'council', label: 'Intellect Council' },
]

const TeamPage = () => {
  const [activeTab, setActiveTab] = useState('office')
  const [query, setQuery] = useState('')
  const [openAdd, setOpenAdd] = useState(false)
  const [teams, setTeams] = useState({
    office: OFFICE_BEARERS_SEED,
    executive: EXECUTIVE_MEMBERS_SEED,
    council: INTELLECT_COUNCIL_SEED,
  })
  const [form, setForm] = useState({ name: '', designation: '', phone: '' })

  const list = teams[activeTab].filter((m) => {
    const q = query.trim().toLowerCase()
    return !q || m.name.toLowerCase().includes(q) || m.designation.toLowerCase().includes(q)
  })

  const handleAdd = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    const next = {
      id: `${activeTab}-${Date.now()}`,
      name: form.name.trim(),
      designation: form.designation.trim() || 'Member',
      phone: form.phone.trim(),
      group: TABS.find((t) => t.id === activeTab)?.label || '',
      status: 'Active',
    }
    setTeams((prev) => ({ ...prev, [activeTab]: [...prev[activeTab], next] }))
    setForm({ name: '', designation: '', phone: '' })
    setOpenAdd(false)
  }

  const handleDelete = (id) => {
    setTeams((prev) => ({
      ...prev,
      [activeTab]: prev[activeTab].filter((m) => m.id !== id),
    }))
  }

  return (
    <div>
      <PageHeader
        eyebrow="Leadership"
        title="Team LAA"
        subtitle="Manage Office Bearers sequence, Executive Committee, and Intellect Council."
        action={
          <button
            type="button"
            onClick={() => setOpenAdd(true)}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#141416] px-5 text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#F3BE63] transition-colors hover:bg-[#B37927] hover:text-white"
          >
            <Plus className="h-4 w-4" />
            Add Member
          </button>
        }
      />

      {/* Tabs + Search */}
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`rounded-full border px-4 py-2 text-[12px] font-bold transition-colors ${
                activeTab === t.id
                  ? 'border-[#141416] bg-[#141416] text-[#F3BE63]'
                  : 'border-[#E4D8C1] bg-white text-[#57544E] hover:border-[#D99B38]'
              }`}
            >
              {t.label} ({teams[t.id].length})
            </button>
          ))}
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A8F7C]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search member..."
            className="h-10 w-full rounded-xl border border-[#E4D8C1] bg-white pl-10 pr-4 text-[13.5px] focus:border-[#D99B38] focus:outline-none"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white shadow-[0_8px_24px_rgba(20,18,14,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-[#E6DAC4] bg-[#121316] text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3BE63]">
                <th className="w-16 px-5 py-3.5 text-center">No.</th>
                <th className="px-5 py-3.5">Name</th>
                <th className="px-5 py-3.5">Designation</th>
                <th className="px-5 py-3.5">Phone</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="w-20 px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E9DC]">
              {list.map((m, idx) => (
                <tr key={m.id} className="hover:bg-[#FAF7F2]">
                  <td className="px-5 py-3.5 text-center font-bold text-[#B37927] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </td>
                  <td className="px-5 py-3.5 font-bold text-[#141416]">{m.name}</td>
                  <td className="px-5 py-3.5 text-[#4E4A42]">{m.designation}</td>
                  <td className="px-5 py-3.5 tabular-nums text-[#57544E]">
                    {m.phone ? (
                      <span className="inline-flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5 text-[#C8923E]" />
                        +91 {m.phone}
                      </span>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={m.status} />
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(m.id)}
                      aria-label={`Remove ${m.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-rose-600 transition-colors hover:bg-rose-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={openAdd}
        title="Add Team Member"
        subtitle={`Adding to ${TABS.find((t) => t.id === activeTab)?.label}`}
        onClose={() => setOpenAdd(false)}
      >
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="mb-1 block text-[12.5px] font-bold">Full Name *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Ar. Amit Verma"
              className="w-full rounded-xl border border-[#DDD3C1] bg-[#FAF8F4] px-3.5 py-2.5 text-[14px] focus:border-[#D99B38] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-[12.5px] font-bold">Designation *</label>
            <input
              type="text"
              required
              value={form.designation}
              onChange={(e) => setForm({ ...form, designation: e.target.value })}
              placeholder="e.g. Executive Member"
              className="w-full rounded-xl border border-[#DDD3C1] bg-[#FAF8F4] px-3.5 py-2.5 text-[14px] focus:border-[#D99B38] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-[12.5px] font-bold">Phone (optional)</label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="9839000000"
              className="w-full rounded-xl border border-[#DDD3C1] bg-[#FAF8F4] px-3.5 py-2.5 text-[14px] focus:border-[#D99B38] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setOpenAdd(false)}
              className="rounded-xl border border-[#E4D8C1] px-4 py-2.5 text-[12.5px] font-bold text-[#57544E]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#141416] px-5 py-2.5 text-[12.5px] font-bold text-[#F3BE63] hover:bg-[#B37927] hover:text-white"
            >
              Save Member
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default TeamPage
