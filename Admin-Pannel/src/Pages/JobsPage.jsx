import { useState } from 'react'
import { Check } from 'lucide-react'
import PageHeader from '../Components/Common/PageHeader'
import StatusBadge from '../Components/Common/StatusBadge'
import { JOBS_SEED } from '../data/adminData'

const JobsPage = () => {
  const [items, setItems] = useState(JOBS_SEED)

  const approve = (id) => {
    setItems((prev) => prev.map((j) => (j.id === id ? { ...j, status: 'Approved' } : j)))
  }

  return (
    <div>
      <PageHeader
        eyebrow="Careers"
        title="Jobs & Internships"
        subtitle="Manage internship requests (/contact/find-job) and studio job listings (/contact/offer-job)."
      />
      <div className="overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white shadow-[0_8px_24px_rgba(20,18,14,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-[#E6DAC4] bg-[#121316] text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3BE63]">
                <th className="px-5 py-3.5">Applicant / Studio</th>
                <th className="px-4 py-3.5">Type</th>
                <th className="px-4 py-3.5">Details</th>
                <th className="px-4 py-3.5">Contact</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E9DC]">
              {items.map((j) => (
                <tr key={j.id} className="hover:bg-[#FAF7F2]">
                  <td className="px-5 py-3.5">
                    <p className="font-bold text-[#141416]">{j.name}</p>
                    <p className="text-[11.5px] text-[#8C8476] tabular-nums">{j.id} · {j.date}</p>
                  </td>
                  <td className="px-4 py-3.5 text-[#57544E]">{j.kind}</td>
                  <td className="px-4 py-3.5 text-[#3A3731]">{j.detail}</td>
                  <td className="px-4 py-3.5 text-[12.5px] text-[#57544E]">{j.contact}</td>
                  <td className="px-4 py-3.5"><StatusBadge status={j.status} /></td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => approve(j.id)}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-1.5 text-[11.5px] font-bold text-emerald-700 hover:bg-emerald-600 hover:text-white"
                    >
                      <Check className="h-3.5 w-3.5" /> Approve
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

export default JobsPage
