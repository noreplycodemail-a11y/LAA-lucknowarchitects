import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import PageHeader from '../Components/Common/PageHeader'
import StatusBadge from '../Components/Common/StatusBadge'
import Modal from '../Components/Common/Modal'
import { BLOGS_SEED } from '../data/adminData'

const BlogsPage = () => {
  const [blogs, setBlogs] = useState(BLOGS_SEED)
  const [openAdd, setOpenAdd] = useState(false)
  const [form, setForm] = useState({ title: '', category: 'Architects', author: 'LAA' })

  const handleAdd = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    setBlogs((prev) => [
      {
        id: `b-${Date.now()}`,
        no: String(prev.length + 1).padStart(2, '0'),
        title: form.title.trim(),
        category: form.category,
        author: form.author || 'LAA',
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        status: 'Draft',
      },
      ...prev,
    ])
    setForm({ title: '', category: 'Architects', author: 'LAA' })
    setOpenAdd(false)
  }

  return (
    <div>
      <PageHeader
        eyebrow="Journal"
        title="Blogs & Articles"
        subtitle="Create, review, and publish articles shown on the LAA website."
        action={
          <button type="button" onClick={() => setOpenAdd(true)} className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#141416] px-5 text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#F3BE63] hover:bg-[#B37927] hover:text-white">
            <Plus className="h-4 w-4" /> New Article
          </button>
        }
      />

      <div className="overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white shadow-[0_8px_24px_rgba(20,18,14,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[660px] border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-[#E6DAC4] bg-[#121316] text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3BE63]">
                <th className="w-16 px-5 py-3.5 text-center">No.</th>
                <th className="px-5 py-3.5">Title</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="w-20 px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E9DC]">
              {blogs.map((b) => (
                <tr key={b.id} className="hover:bg-[#FAF7F2]">
                  <td className="px-5 py-3.5 text-center font-bold text-[#B37927] tabular-nums">{b.no}</td>
                  <td className="px-5 py-3.5 font-bold text-[#141416]">{b.title}</td>
                  <td className="px-5 py-3.5 text-[#57544E]">{b.category}</td>
                  <td className="px-5 py-3.5 text-[#6B6559]">{b.date}</td>
                  <td className="px-5 py-3.5"><StatusBadge status={b.status} /></td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => setBlogs((prev) => prev.filter((item) => item.id !== b.id))}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-rose-600 hover:bg-rose-50"
                      aria-label={`Delete ${b.title}`}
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

      <Modal open={openAdd} title="Create Draft Article" onClose={() => setOpenAdd(false)}>
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="mb-1 block text-[12.5px] font-bold">Article Title *</label>
            <input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Enter blog headline" className="w-full rounded-xl border border-[#DDD3C1] bg-[#FAF8F4] px-3.5 py-2.5 text-[14px] focus:border-[#D99B38] focus:bg-white focus:outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-[12.5px] font-bold">Category</label>
              <input type="text" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-xl border border-[#DDD3C1] bg-[#FAF8F4] px-3.5 py-2.5 text-[14px] focus:border-[#D99B38] focus:bg-white focus:outline-none" />
            </div>
            <div>
              <label className="mb-1 block text-[12.5px] font-bold">Author</label>
              <input type="text" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} className="w-full rounded-xl border border-[#DDD3C1] bg-[#FAF8F4] px-3.5 py-2.5 text-[14px] focus:border-[#D99B38] focus:bg-white focus:outline-none" />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpenAdd(false)} className="rounded-xl border border-[#E4D8C1] px-4 py-2.5 text-[12.5px] font-bold text-[#57544E]">Cancel</button>
            <button type="submit" className="rounded-xl bg-[#141416] px-5 py-2.5 text-[12.5px] font-bold text-[#F3BE63]">Save Draft</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default BlogsPage
