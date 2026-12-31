import { useState } from 'react'
import { Globe, Mail, Phone, Plus } from 'lucide-react'
import PageHeader from '../Components/Common/PageHeader'
import StatusBadge from '../Components/Common/StatusBadge'
import { PARTNERS_SEED } from '../data/adminData'

const PartnersPage = () => {
  const [filter, setFilter] = useState('All')
  const list = filter === 'All' ? PARTNERS_SEED : PARTNERS_SEED.filter((p) => p.type === filter)

  return (
    <div>
      <PageHeader
        eyebrow="Ecosystem"
        title="Corporate Club & MITRA"
        subtitle="Annual corporate partners (₹50,000/yr) and allied MITRA members (₹25,000/yr)."
        action={
          <button
            type="button"
            onClick={() => alert('Add Partner form ready to connect with backend.')}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#141416] px-5 text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#F3BE63] hover:bg-[#B37927] hover:text-white"
          >
            <Plus className="h-4 w-4" />
            Add Partner
          </button>
        }
      />

      <div className="mb-5 flex gap-2">
        {['All', 'Corporate Club', 'MITRA'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`rounded-full border px-4 py-2 text-[12px] font-bold ${
              filter === tab
                ? 'border-[#141416] bg-[#141416] text-[#F3BE63]'
                : 'border-[#E4D8C1] bg-white text-[#57544E] hover:border-[#D99B38]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {list.map((p) => (
          <div key={p.id} className="rounded-2xl border border-[#E4D8C1] bg-white p-5 shadow-[0_8px_22px_rgba(20,18,14,0.04)]">
            <div className="flex items-start justify-between gap-2">
              <span className="rounded-full bg-[#FAF4E8] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#A8752A]">
                {p.type}
              </span>
              <StatusBadge status={p.status} />
            </div>
            <h3 className="mt-3 text-[16.5px] font-bold text-[#141416]">{p.name}</h3>
            {p.company !== '—' && <p className="text-[13px] font-semibold text-[#6B6559]">{p.company}</p>}
            <div className="mt-4 space-y-1.5 border-t border-[#F0E9DC] pt-3 text-[12.5px] text-[#4E4A42]">
              <p className="flex items-center gap-2 tabular-nums"><Phone className="h-3.5 w-3.5 text-[#C8923E]" />{p.phone}</p>
              {p.email !== '—' && <p className="flex items-center gap-2 break-all"><Mail className="h-3.5 w-3.5 shrink-0 text-[#C8923E]" />{p.email}</p>}
              {p.website !== '—' && <p className="flex items-center gap-2"><Globe className="h-3.5 w-3.5 text-[#C8923E]" />{p.website}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PartnersPage
