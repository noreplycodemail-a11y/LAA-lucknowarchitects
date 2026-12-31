import { Plus, Trophy } from 'lucide-react'
import PageHeader from '../Components/Common/PageHeader'
import StatusBadge from '../Components/Common/StatusBadge'
import { COMPETITIONS_SEED } from '../data/adminData'

const CompetitionsPage = () => (
  <div>
    <PageHeader
      eyebrow="Design Briefs"
      title="Competitions"
      subtitle="Manage all 6 official LAA / LAF competitions and briefs."
      action={
        <button type="button" onClick={() => alert('Add Competition ready for backend API.')} className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#141416] px-5 text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#F3BE63] hover:bg-[#B37927] hover:text-white">
          <Plus className="h-4 w-4" /> Add Competition
        </button>
      }
    />
    <div className="overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white shadow-[0_8px_24px_rgba(20,18,14,0.04)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-left text-[13.5px]">
          <thead>
            <tr className="border-b border-[#E6DAC4] bg-[#121316] text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3BE63]">
              <th className="w-20 px-5 py-3.5 text-center">No.</th>
              <th className="px-5 py-3.5">Competition Title</th>
              <th className="px-5 py-3.5">Category</th>
              <th className="px-5 py-3.5 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0E9DC]">
            {COMPETITIONS_SEED.map((c) => (
              <tr key={c.id} className="hover:bg-[#FAF7F2]">
                <td className="px-5 py-3.5 text-center font-bold text-[#B37927] tabular-nums">{c.no}</td>
                <td className="px-5 py-3.5 font-bold text-[#141416]">
                  <span className="inline-flex items-center gap-2">
                    <Trophy className="h-4 w-4 shrink-0 text-[#C8923E]" />
                    {c.title}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-[#57544E]">{c.category}</td>
                <td className="px-5 py-3.5 text-right"><StatusBadge status={c.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
)

export default CompetitionsPage
