import { useState } from 'react'
import { Check } from 'lucide-react'
import PageHeader from '../Components/Common/PageHeader'
import StatusBadge from '../Components/Common/StatusBadge'
import { INQUIRIES_SEED } from '../data/adminData'

const InquiriesPage = () => {
  const [items, setItems] = useState(INQUIRIES_SEED)

  const markReplied = (id) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, status: 'Replied' } : i)))
  }

  return (
    <div>
      <PageHeader
        eyebrow="Inbox"
        title="Contact Inquiries"
        subtitle="Messages submitted from the Contact Us page."
      />
      <div className="overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white shadow-[0_8px_24px_rgba(20,18,14,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-[#E6DAC4] bg-[#121316] text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3BE63]">
                <th className="px-5 py-3.5">Sender</th>
                <th className="px-4 py-3.5">Contact</th>
                <th className="px-4 py-3.5">Subject</th>
                <th className="px-4 py-3.5">Date</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E9DC]">
              {items.map((i) => (
                <tr key={i.id} className="hover:bg-[#FAF7F2]">
                  <td className="px-5 py-3.5 font-bold text-[#141416]">{i.name}</td>
                  <td className="px-4 py-3.5 text-[12.5px] text-[#57544E]">
                    <p>{i.email}</p>
                    <p className="tabular-nums">{i.phone}</p>
                  </td>
                  <td className="px-4 py-3.5 text-[#3A3731]">{i.subject}</td>
                  <td className="px-4 py-3.5 text-[#6B6559]">{i.date}</td>
                  <td className="px-4 py-3.5"><StatusBadge status={i.status} /></td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => markReplied(i.id)}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#FAF4E8] px-3 py-1.5 text-[11.5px] font-bold text-[#A8752A] hover:bg-[#141416] hover:text-[#F3BE63]"
                    >
                      <Check className="h-3.5 w-3.5" /> Replied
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

export default InquiriesPage
