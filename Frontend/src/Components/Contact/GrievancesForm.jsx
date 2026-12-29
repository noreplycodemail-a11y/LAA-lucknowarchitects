import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Lock,
  MessageSquare,
  Paperclip,
  Search,
  User,
  UserCheck,
} from 'lucide-react'

const GRIEVANCE_TYPES = [
  { value: 'admission', label: 'Admission related issues' },
  { value: 'aptitude', label: 'Aptitude related issues' },
  { value: 'charging-excess', label: 'Charging of Excess by the Architectural Institutions' },
  { value: 'eligibility', label: 'Eligibility related issues' },
  { value: 'harassment', label: 'Harassment by the Architectural Institution' },
  { value: 'inadequate-faculty', label: 'Inadequate Faculty / Infrastructure at Architectural Institution' },
  { value: 'malpractices', label: 'Malpractices at Architecture Institution' },
  { value: 'non-performance', label: 'Non-Performance of Service by Registered Architect' },
  { value: 'other', label: 'Any other issue' },
]

const APPLICANT_CATEGORIES = [
  'Practising Registered Architect',
  'Student of Architecture Course',
  'Faculty Member at Architectural Institution',
  'An Architectural Institution',
  'Candidates applying for Registration as an Architect',
  'Candidates applying for Renewal of Registration',
  'General Public',
]

const STEPS = [
  { icon: Check, title: 'Submit', desc: 'Fill the form with accurate details and attach supporting documents.' },
  { icon: Search, title: 'Review', desc: 'Our team reviews your grievance and may contact you for clarification.' },
  { icon: MessageSquare, title: 'Response', desc: "You'll receive a response from the LAA office at the earliest." },
  { icon: Lock, title: 'Confidential', desc: 'Your information is treated with strict confidentiality.' },
]

const GrievancesForm = () => {
  const [selectedCats, setSelectedCats] = useState([])
  const [catError, setCatError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const toggleCategory = (val) => {
    setCatError('')
    setSelectedCats((prev) =>
      prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedCats.length === 0) {
      setCatError('Please select at least one applicant category.')
      return
    }
    setSubmitted(true)
  }

  return (
    <section className="bg-[#FAF7F2] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-10">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left Form Panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            className="overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white shadow-[0_20px_50px_rgba(20,18,14,0.06)] lg:col-span-8"
          >
            <div
              aria-hidden="true"
              className="h-[3px] w-full bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24]"
            />

            {submitted ? (
              <div role="status" className="p-10 text-center sm:p-14">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#B37927]" aria-hidden="true" />
                <h2 className="mt-4 text-[24px] font-bold text-[#141416]">
                  Grievance Submitted Successfully
                </h2>
                <p className="mx-auto mt-2 max-w-md text-[14.5px] leading-relaxed text-[#57544E]">
                  Your concern has been recorded confidentially. The LAA office will review
                  and reach out with an update at the earliest.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setSelectedCats([])
                  }}
                  className="mt-7 rounded-full border border-[#141416] px-7 py-2.5 text-[12px] font-bold uppercase tracking-[0.1em] hover:bg-[#141416] hover:text-white"
                >
                  Submit Another Grievance
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-9 p-6 sm:p-10">
                {/* Personal Information */}
                <div>
                  <h2 className="flex items-center gap-2.5 border-b border-[#EFE7D8] pb-3 text-[15px] font-bold uppercase tracking-[0.14em] text-[#141416]">
                    <User className="h-4 w-4 text-[#B37927]" aria-hidden="true" />
                    Personal Information
                  </h2>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="gr-name" className="block text-[12.5px] font-bold text-[#141416]">
                        Name <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="gr-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your full name"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="gr-email" className="block text-[12.5px] font-bold text-[#141416]">
                        Email Address <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="gr-email"
                        name="email"
                        type="email"
                        required
                        placeholder="example@yoursite.com"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="gr-mobile" className="block text-[12.5px] font-bold text-[#141416]">
                        Mobile Number <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="gr-mobile"
                        name="mobile"
                        type="tel"
                        required
                        placeholder="9999999999"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="gr-address" className="block text-[12.5px] font-bold text-[#141416]">
                        Address
                      </label>
                      <textarea
                        id="gr-address"
                        name="address"
                        rows={3}
                        placeholder="Area / locality / city / state / zip code / country"
                        className="mt-1.5 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] p-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Grievance Details */}
                <div>
                  <h2 className="flex items-center gap-2.5 border-b border-[#EFE7D8] pb-3 text-[15px] font-bold uppercase tracking-[0.14em] text-[#141416]">
                    <AlertCircle className="h-4 w-4 text-[#B37927]" aria-hidden="true" />
                    Grievance Details
                  </h2>
                  <div className="mt-5 space-y-5">
                    <div>
                      <label htmlFor="gr-type" className="block text-[12.5px] font-bold text-[#141416]">
                        Nature of Grievance <span className="text-[#C0392B]">*</span>
                      </label>
                      <select
                        id="gr-type"
                        name="grievance"
                        required
                        defaultValue=""
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      >
                        <option value="" disabled>
                          Select One
                        </option>
                        {GRIEVANCE_TYPES.map((g) => (
                          <option key={g.value} value={g.value}>
                            {g.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="gr-desc" className="block text-[12.5px] font-bold text-[#141416]">
                        Description of Grievance
                      </label>
                      <textarea
                        id="gr-desc"
                        name="description"
                        rows={4}
                        placeholder="Provide a detailed description..."
                        className="mt-1.5 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] p-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Category of Applicant */}
                <div>
                  <h2 className="flex items-center gap-2.5 border-b border-[#EFE7D8] pb-3 text-[15px] font-bold uppercase tracking-[0.14em] text-[#141416]">
                    <UserCheck className="h-4 w-4 text-[#B37927]" aria-hidden="true" />
                    Category of the Applicant <span className="text-[#C0392B]">*</span>
                  </h2>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {APPLICANT_CATEGORIES.map((cat) => {
                      const checked = selectedCats.includes(cat)
                      return (
                        <label
                          key={cat}
                          className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 text-[13.5px] transition-colors ${
                            checked
                              ? 'border-[#D99B38] bg-[#FAF4E8] font-semibold text-[#141416]'
                              : 'border-[#E6DAC4] bg-[#FAF7F2] text-[#45433E] hover:border-[#C8923E]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            name="categories"
                            value={cat}
                            checked={checked}
                            onChange={() => toggleCategory(cat)}
                            className="mt-0.5 h-4 w-4 accent-[#B37927]"
                          />
                          <span>{cat}</span>
                        </label>
                      )
                    })}
                  </div>
                  {catError && (
                    <p role="alert" className="mt-2.5 text-[13px] font-semibold text-[#C0392B]">
                      {catError}
                    </p>
                  )}
                </div>

                {/* Supporting Document */}
                <div>
                  <h2 className="flex items-center gap-2.5 border-b border-[#EFE7D8] pb-3 text-[15px] font-bold uppercase tracking-[0.14em] text-[#141416]">
                    <Paperclip className="h-4 w-4 text-[#B37927]" aria-hidden="true" />
                    Supporting Document
                  </h2>
                  <div className="mt-5">
                    <label htmlFor="gr-file" className="block text-[12.5px] font-bold text-[#141416]">
                      Upload documents in support of your grievance (optional)
                    </label>
                    <input
                      id="gr-file"
                      name="file"
                      type="file"
                      className="mt-2 block w-full rounded-lg border border-dashed border-[#D4C7B2] bg-[#FAF7F2] p-3 text-[13.5px] text-[#57544E] file:mr-4 file:rounded-md file:border-0 file:bg-[#141416] file:px-4 file:py-2 file:text-[12px] file:font-bold file:text-[#F3BE63] hover:file:bg-[#B37927] hover:file:text-white"
                    />
                  </div>
                </div>

                {/* Declaration */}
                <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#E6DAC4] bg-[#FAF7F2] p-4 text-[13.5px] leading-relaxed text-[#45433E]">
                  <input
                    type="checkbox"
                    name="declaration"
                    required
                    className="mt-1 h-4 w-4 shrink-0 accent-[#B37927]"
                  />
                  <span>
                    I declare that the contents of this Grievance are true and correct to
                    the best of my knowledge and belief and related to Applicant only.{' '}
                    <strong className="text-[#C0392B]">*</strong>
                  </span>
                </label>

                <button
                  type="submit"
                  className="group relative inline-flex h-[50px] items-center gap-3 overflow-hidden bg-[#1D1D1E] px-8 text-[12.5px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#111112]"
                >
                  <span>Submit Grievance</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 right-0 h-3.5 w-3.5 bg-gradient-to-tl from-[#D99B38] via-[#E5A94C] to-[#F3BE63]"
                    style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
                  />
                </button>
              </form>
            )}
          </motion.div>

          {/* Right Obsidian Info Panel */}
          <aside className="overflow-hidden rounded-2xl bg-[#121316] text-white shadow-[0_24px_55px_rgba(14,15,18,0.18)] lg:sticky lg:top-24 lg:col-span-4">
            <div
              aria-hidden="true"
              className="h-[3px] w-full bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24]"
            />
            <div className="p-8">
              <h3 className="text-[21px] font-bold">How We Handle Grievances</h3>
              <p className="mt-1.5 text-[14px] text-white/65">
                Your concerns matter. Here’s what happens next.
              </p>

              <ul className="mt-7 space-y-5">
                {STEPS.map((st) => {
                  const Icon = st.icon
                  return (
                    <li key={st.title} className="flex items-start gap-3.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E5A94C]/35 bg-[#E5A94C]/12 text-[#F3BE63]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <p className="text-[13.5px] leading-relaxed text-white/75">
                        <strong className="text-white">{st.title}</strong> — {st.desc}
                      </p>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-8 rounded-xl border border-[#E5A94C]/30 bg-[#E5A94C]/10 p-4 text-[13px] leading-relaxed text-white/85">
                <strong className="text-[#F3BE63]">Note:</strong> Please provide accurate
                contact details so we can reach you. Grievances related to a specific
                individual will be handled confidentially.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default GrievancesForm
