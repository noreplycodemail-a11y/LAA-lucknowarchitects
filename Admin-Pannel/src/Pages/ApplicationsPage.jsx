import { useState } from 'react'
import { Check, X } from 'lucide-react'
import PageHeader from '../Components/Common/PageHeader'
import StatusBadge from '../Components/Common/StatusBadge'
import { MEMBERSHIP_APPLICATIONS_SEED } from '../data/adminData'

const ApplicationsPage = () => {
  const [apps, setApps] = useState(MEMBERSHIP_APPLICATIONS_SEED)
  const [filter, setFilter] = useState('All')

  const updateStatus = (id, status) => {
    setApps((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)))
  }

  const filtered = filter === 'All' ? apps : apps.filter((a) => a.type === filter)

  return (
    <div>
      <PageHeader
        eyebrow="Approvals"
        title="Membership Requests"
        subtitle="Review Architect Membership (₹5,900), Corporate Club (₹50,000), and MITRA (₹25,000) submissions."
      />

      <div className="mb-5 flex flex-wrap gap-2">
        {['All', 'Architect Membership', 'Corporate Club', 'MITRA'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`rounded-full border px-4 py-2 text-[12px] font-bold transition-colors ${
              filter === tab
                ? 'border-[#141416] bg-[#141416] text-[#F3BE63]'
                : 'border-[#E4D8C1] bg-white text-[#57544E] hover:border-[#D99B38]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white shadow-[0_8px_24px_rgba(20,18,14,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-[#E6DAC4] bg-[#121316] text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3BE63]">
                <th className="px-5 py-3.5">Application</th>
                <th className="px-4 py-3.5">Type</th>
                <th className="px-4 py-3.5">Fee / UTR</th>
                <th className="px-4 py-3.5">COA / Reg.</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E9DC]">
              {filtered.map((a) => (
                <tr key={a.id} className="hover:bg-[#FAF7F2]">
                  <td className="px-5 py-4">
                    <p className="font-bold text-[#141416]">{a.name}</p>
                    <p className="text-[11.5px] text-[#8C8476] tabular-nums">{a.id} · {a.date}</p>
                  </td>
                  <td className="px-4 py-4 font-medium text-[#4E4A42]">{a.type}</td>
                  <td className="px-4 py-4 tabular-nums">
                    <p className="font-bold text-[#141416]">{a.fee}</p>
                    <p className="text-[11.5px] text-[#7A7469]">{a.utr}</p>
                  </td>
                  <td className="px-4 py-4 text-[#57544E] tabular-nums">{a.coa}</td>
                  <td className="px-4 py-4">
                    <StatusBadge status={a.status} />
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateStatus(a.id, 'Approved')}
                        title="Approve"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => updateStatus(a.id, 'Rejected')}
                        title="Reject"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-600 hover:text-white"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default ApplicationsPage
