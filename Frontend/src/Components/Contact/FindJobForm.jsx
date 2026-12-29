import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  Clock,
  MessageSquare,
  Paperclip,
  Star,
  User,
  Users,
} from 'lucide-react'

const WORK_AREAS = [
  'Architecture',
  'Literature',
  'Social Media Management',
  'Event Management',
  'Photography / Videography',
  'Web Development / Management',
  'Other',
]

const INTERNSHIP_PERKS = [
  { icon: Clock, title: 'Flexible Duration', desc: 'Choose from 4, 6 or 8 week programs.' },
  { icon: Briefcase, title: 'Multiple Areas', desc: 'Architecture, literature, media, events and more.' },
  { icon: Users, title: 'Community Network', desc: "Work alongside Lucknow's architecture community." },
  { icon: Star, title: 'Real Experience', desc: 'Contribute to actual projects and events.' },
]

const FindJobForm = () => {
  const [workArea, setWorkArea] = useState('')
  const [submitted, setSubmitted] = useState(false)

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
                  Application Submitted Successfully
                </h2>
                <p className="mx-auto mt-2 max-w-md text-[14.5px] leading-relaxed text-[#57544E]">
                  Thank you for applying for an internship at LAA. Shortlisted applicants
                  will be contacted by the LAA office.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setWorkArea('')
                  }}
                  className="mt-7 rounded-full border border-[#141416] px-7 py-2.5 text-[12px] font-bold uppercase tracking-[0.1em] hover:bg-[#141416] hover:text-white"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubmitted(true)
                }}
                className="space-y-9 p-6 sm:p-10"
              >
                {/* Internship Details */}
                <div>
                  <h2 className="flex items-center gap-2.5 border-b border-[#EFE7D8] pb-3 text-[15px] font-bold uppercase tracking-[0.14em] text-[#141416]">
                    <CalendarDays className="h-4 w-4 text-[#B37927]" aria-hidden="true" />
                    Internship Details
                  </h2>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fj-duration" className="block text-[12.5px] font-bold text-[#141416]">
                        Duration of Internship <span className="text-[#C0392B]">*</span>
                      </label>
                      <select
                        id="fj-duration"
                        name="duration"
                        required
                        defaultValue=""
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      >
                        <option value="" disabled>
                          Select One
                        </option>
                        <option value="4">4 weeks</option>
                        <option value="6">6 weeks</option>
                        <option value="8">8 weeks</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="fj-join" className="block text-[12.5px] font-bold text-[#141416]">
                        Preferred Joining Date <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="fj-join"
                        name="joining_date"
                        type="date"
                        required
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="fj-avl" className="block text-[12.5px] font-bold text-[#141416]">
                        Date Available for Internship <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="fj-avl"
                        name="avl_date"
                        type="text"
                        required
                        placeholder="From DD/MM/YYYY to DD/MM/YYYY"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Personal Information */}
                <div>
                  <h2 className="flex items-center gap-2.5 border-b border-[#EFE7D8] pb-3 text-[15px] font-bold uppercase tracking-[0.14em] text-[#141416]">
                    <User className="h-4 w-4 text-[#B37927]" aria-hidden="true" />
                    Personal Information
                  </h2>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fj-name" className="block text-[12.5px] font-bold text-[#141416]">
                        Name <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="fj-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your full name"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="fj-dob" className="block text-[12.5px] font-bold text-[#141416]">
                        Date of Birth <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="fj-dob"
                        name="dob"
                        type="date"
                        required
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="fj-pob" className="block text-[12.5px] font-bold text-[#141416]">
                        Place of Birth <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="fj-pob"
                        name="birth_place"
                        type="text"
                        required
                        placeholder="Location"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="fj-edu" className="block text-[12.5px] font-bold text-[#141416]">
                        Education <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="fj-edu"
                        name="education"
                        type="text"
                        required
                        placeholder="Education"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="fj-address" className="block text-[12.5px] font-bold text-[#141416]">
                        Address <span className="text-[#C0392B]">*</span>
                      </label>
                      <textarea
                        id="fj-address"
                        name="address"
                        rows={3}
                        required
                        placeholder="Street Address, Locality, City, State, Zip Code, Country"
                        className="mt-1.5 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] p-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="fj-phone" className="block text-[12.5px] font-bold text-[#141416]">
                        Phone <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="fj-phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="9999999999"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="fj-email" className="block text-[12.5px] font-bold text-[#141416]">
                        Email Address <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="fj-email"
                        name="email"
                        type="email"
                        required
                        placeholder="example@yoursite.com"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Preferred Area of Work */}
                <div>
                  <h2 className="flex items-center gap-2.5 border-b border-[#EFE7D8] pb-3 text-[15px] font-bold uppercase tracking-[0.14em] text-[#141416]">
                    <Briefcase className="h-4 w-4 text-[#B37927]" aria-hidden="true" />
                    Preferred Area of Work <span className="text-[#C0392B]">*</span>
                  </h2>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {WORK_AREAS.map((area) => {
                      const active = workArea === area
                      return (
                        <label
                          key={area}
                          className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3.5 text-[13.5px] transition-colors ${
                            active
                              ? 'border-[#D99B38] bg-[#FAF4E8] font-semibold text-[#141416]'
                              : 'border-[#E6DAC4] bg-[#FAF7F2] text-[#45433E] hover:border-[#C8923E]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="work_area"
                            value={area}
                            required
                            checked={active}
                            onChange={() => setWorkArea(area)}
                            className="h-4 w-4 accent-[#B37927]"
                          />
                          <span>{area}</span>
                        </label>
                      )
                    })}
                  </div>
                </div>

                {/* Experience & Objectives */}
                <div>
                  <h2 className="flex items-center gap-2.5 border-b border-[#EFE7D8] pb-3 text-[15px] font-bold uppercase tracking-[0.14em] text-[#141416]">
                    <MessageSquare className="h-4 w-4 text-[#B37927]" aria-hidden="true" />
                    Experience &amp; Objectives
                  </h2>
                  <div className="mt-5 space-y-5">
                    <div>
                      <label htmlFor="fj-emp" className="block text-[12.5px] font-bold text-[#141416]">
                        Employment / Practical Experience <span className="text-[#C0392B]">*</span>
                      </label>
                      <textarea
                        id="fj-emp"
                        name="employment"
                        rows={3}
                        required
                        placeholder="Please describe any previous practical experience you may have had."
                        className="mt-1.5 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] p-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="fj-obj" className="block text-[12.5px] font-bold text-[#141416]">
                        Objectives <span className="text-[#C0392B]">*</span>
                      </label>
                      <textarea
                        id="fj-obj"
                        name="objective"
                        rows={3}
                        required
                        placeholder="What are your objectives in undertaking an internship with LAA?"
                        className="mt-1.5 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] p-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Documents */}
                <div>
                  <h2 className="flex items-center gap-2.5 border-b border-[#EFE7D8] pb-3 text-[15px] font-bold uppercase tracking-[0.14em] text-[#141416]">
                    <Paperclip className="h-4 w-4 text-[#B37927]" aria-hidden="true" />
                    Documents
                  </h2>
                  <div className="mt-5">
                    <label htmlFor="fj-resume" className="block text-[12.5px] font-bold text-[#141416]">
                      Upload Resume <span className="text-[#C0392B]">*</span>
                    </label>
                    <input
                      id="fj-resume"
                      name="resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      required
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
                    I declare that the contents are true and correct to the best of my
                    knowledge. <strong className="text-[#C0392B]">*</strong>
                  </span>
                </label>

                <button
                  type="submit"
                  className="group relative inline-flex h-[50px] items-center gap-3 overflow-hidden bg-[#1D1D1E] px-8 text-[12.5px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#111112]"
                >
                  <span>Submit Application</span>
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
              <h3 className="text-[21px] font-bold">Internship at LAA</h3>
              <p className="mt-1.5 text-[14px] text-white/65">
                Learn, contribute and grow with the community.
              </p>

              <ul className="mt-7 space-y-5">
                {INTERNSHIP_PERKS.map((perk) => {
                  const Icon = perk.icon
                  return (
                    <li key={perk.title} className="flex items-start gap-3.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E5A94C]/35 bg-[#E5A94C]/12 text-[#F3BE63]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <p className="text-[13.5px] leading-relaxed text-white/75">
                        <strong className="text-white">{perk.title}</strong> — {perk.desc}
                      </p>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-8 rounded-xl border border-[#E5A94C]/30 bg-[#E5A94C]/10 p-4 text-[13px] leading-relaxed text-white/85">
                <strong className="text-[#F3BE63]">Note:</strong> Make sure your resume
                and contact details are up to date. Shortlisted applicants will be
                contacted by the LAA office.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default FindJobForm
