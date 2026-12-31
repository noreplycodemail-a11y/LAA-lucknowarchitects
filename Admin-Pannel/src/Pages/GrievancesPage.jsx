import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import PageHeader from '../Components/Common/PageHeader'
import StatusBadge from '../Components/Common/StatusBadge'
import { GRIEVANCES_SEED } from '../data/adminData'

const GrievancesPage = () => {
  const [items, setItems] = useState(GRIEVANCES_SEED)

  const resolve = (id) => {
    setItems((prev) => prev.map((g) => (g.id === id ? { ...g, status: 'Resolved' } : g)))
  }

  return (
    <div>
      <PageHeader
        eyebrow="Redressal"
        title="Grievances"
        subtitle="Track and resolve grievances submitted under /contact/grievances."
      />
      <div className="overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white shadow-[0_8px_24px_rgba(20,18,14,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-[#E6DAC4] bg-[#121316] text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3BE63]">
                <th className="px-5 py-3.5">ID / Applicant</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Nature</th>
                <th className="px-4 py-3.5">Date</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E9DC]">
              {items.map((g) => (
                <tr key={g.id} className="hover:bg-[#FAF7F2]">
                  <td className="px-5 py-3.5">
                    <p className="font-bold text-[#141416]">{g.name}</p>
                    <p className="text-[11.5px] text-[#8C8476] tabular-nums">{g.id}</p>
                  </td>
                  <td className="px-4 py-3.5 text-[#57544E]">{g.category}</td>
                  <td className="px-4 py-3.5 text-[#3A3731]">{g.nature}</td>
                  <td className="px-4 py-3.5 text-[#6B6559]">{g.date}</td>
                  <td className="px-4 py-3.5"><StatusBadge status={g.status} /></td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => resolve(g.id)}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-1.5 text-[11.5px] font-bold text-emerald-700 hover:bg-emerald-600 hover:text-white"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" /> Resolve
                    </button>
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

export default GrievancesPage
