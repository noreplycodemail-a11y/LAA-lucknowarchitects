import { ImagePlus } from 'lucide-react'
import PageHeader from '../Components/Common/PageHeader'
import StatusBadge from '../Components/Common/StatusBadge'
import { GALLERY_ALBUMS_SEED } from '../data/adminData'

const GalleryPage = () => (
  <div>
    <PageHeader
      eyebrow="Media Archive"
      title="Gallery & Awards"
      subtitle="Organize event photo albums and press archives (52 total albums on live site)."
      action={
        <button type="button" onClick={() => alert('Upload Album connects to backend storage.')} className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#141416] px-5 text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#F3BE63] hover:bg-[#B37927] hover:text-white">
          <ImagePlus className="h-4 w-4" /> New Album
        </button>
      }
    />
    <div className="overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white shadow-[0_8px_24px_rgba(20,18,14,0.04)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-left text-[13.5px]">
          <thead>
            <tr className="border-b border-[#E6DAC4] bg-[#121316] text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3BE63]">
              <th className="px-5 py-3.5">Album Title</th>
              <th className="px-5 py-3.5">Category</th>
              <th className="px-5 py-3.5">Year</th>
              <th className="px-5 py-3.5">Photos</th>
              <th className="px-5 py-3.5 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0E9DC]">
            {GALLERY_ALBUMS_SEED.map((g) => (
              <tr key={g.id} className="hover:bg-[#FAF7F2]">
                <td className="px-5 py-3.5 font-bold text-[#141416]">{g.title}</td>
                <td className="px-5 py-3.5 text-[#57544E]">{g.category}</td>
                <td className="px-5 py-3.5 tabular-nums text-[#57544E]">{g.year}</td>
                <td className="px-5 py-3.5 tabular-nums font-semibold text-[#141416]">{g.photos}</td>
                <td className="px-5 py-3.5 text-right"><StatusBadge status={g.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
)

export default GalleryPage
