import { useState } from 'react'
import { Check, Save } from 'lucide-react'
import PageHeader from '../Components/Common/PageHeader'

const SettingsPage = () => {
  const [saved, setSaved] = useState(false)

  const handleSave = (e) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div>
      <PageHeader
        eyebrow="System"
        title="Association Settings"
        subtitle="Official contact information, bank details, and API configuration."
      />

      <form onSubmit={handleSave} className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-[#E4D8C1] bg-white p-6 shadow-[0_8px_24px_rgba(20,18,14,0.04)] lg:col-span-7">
          <h2 className="border-b border-[#EFE7D8] pb-3 text-[15px] font-bold text-[#141416]">
            Secretariat Contact Info
          </h2>
          <div>
            <label className="mb-1 block text-[12.5px] font-bold">Office Address</label>
            <input type="text" defaultValue="2/75A, Vibhuti Khand, Gomti Nagar, Lucknow-226010" className="w-full rounded-xl border border-[#DDD3C1] bg-[#FAF8F4] px-3.5 py-2.5 text-[14px] focus:border-[#D99B38] focus:bg-white focus:outline-none" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[12.5px] font-bold">Primary Email</label>
              <input type="email" defaultValue="lucknowarchitects@gmail.com" className="w-full rounded-xl border border-[#DDD3C1] bg-[#FAF8F4] px-3.5 py-2.5 text-[14px] focus:border-[#D99B38] focus:bg-white focus:outline-none" />
            </div>
            <div>
              <label className="mb-1 block text-[12.5px] font-bold">Contact Numbers</label>
              <input type="text" defaultValue="+91 70079 73079, +91 84001 12222" className="w-full rounded-xl border border-[#DDD3C1] bg-[#FAF8F4] px-3.5 py-2.5 text-[14px] focus:border-[#D99B38] focus:bg-white focus:outline-none" />
            </div>
          </div>

          <h2 className="border-b border-[#EFE7D8] pb-3 pt-4 text-[15px] font-bold text-[#141416]">
            Bank Details (Membership Fees)
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[12.5px] font-bold">Bank Name</label>
              <input type="text" defaultValue="Punjab National Bank" className="w-full rounded-xl border border-[#DDD3C1] bg-[#FAF8F4] px-3.5 py-2.5 text-[14px]" />
            </div>
            <div>
              <label className="mb-1 block text-[12.5px] font-bold">Account Name</label>
              <input type="text" defaultValue="Lucknow Architects Association" className="w-full rounded-xl border border-[#DDD3C1] bg-[#FAF8F4] px-3.5 py-2.5 text-[14px]" />
            </div>
            <div>
              <label className="mb-1 block text-[12.5px] font-bold">Account Number</label>
              <input type="text" defaultValue="06871011001027" className="w-full rounded-xl border border-[#DDD3C1] bg-[#FAF8F4] px-3.5 py-2.5 text-[14px] tabular-nums" />
            </div>
            <div>
              <label className="mb-1 block text-[12.5px] font-bold">IFSC Code</label>
              <input type="text" defaultValue="PUNB0068710" className="w-full rounded-xl border border-[#DDD3C1] bg-[#FAF8F4] px-3.5 py-2.5 text-[14px] tabular-nums" />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button type="submit" className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#141416] px-6 text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#F3BE63] hover:bg-[#B37927] hover:text-white">
              <Save className="h-4 w-4" /> Save Changes
            </button>
            {saved && (
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-emerald-700">
                <Check className="h-4 w-4" /> Saved locally!
              </span>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-[#2B2A27] bg-[#121316] p-6 text-white shadow-[0_18px_40px_rgba(14,15,18,0.16)] lg:col-span-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F3BE63]">Backend Integration</p>
          <h3 className="mt-2 text-[19px] font-bold">API Connection Ready</h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-white/70">
            Configure <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#F3BE63]">VITE_API_BASE_URL</code> in <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#F3BE63]">.env</code> to connect this Admin Panel directly to your <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#F3BE63]">Backend</code> server.
          </p>
          <div className="mt-5 space-y-2 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-[12.5px] text-white/80">
            <p><strong className="text-[#F3BE63]">Client:</strong> src/Api/client.js</p>
            <p><strong className="text-[#F3BE63]">Dev Port:</strong> http://localhost:5174</p>
            <p><strong className="text-[#F3BE63]">Main Site:</strong> http://localhost:5173</p>
          </div>
        </div>
      </form>
    </div>
  )
}

export default SettingsPage
