import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react'

const OFFER_PERKS = [
  { icon: Users, text: "Reach a growing network of architects, designers and students." },
  { icon: Target, text: 'Targeted listings — only relevant candidates apply.' },
  { icon: Clock, text: 'Quick turnaround — listings go live after review.' },
  { icon: ShieldCheck, text: 'Trusted by members of the LAA community.' },
]

const OfferJobForm = () => {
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
                  Job / Internship Listing Submitted
                </h2>
                <p className="mx-auto mt-2 max-w-md text-[14.5px] leading-relaxed text-[#57544E]">
                  Thank you for posting with LAA. Our secretariat will review and publish
                  your opening shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-7 rounded-full border border-[#141416] px-7 py-2.5 text-[12px] font-bold uppercase tracking-[0.1em] hover:bg-[#141416] hover:text-white"
                >
                  Post Another Opening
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
                {/* Company & Contact Info */}
                <div>
                  <h2 className="flex items-center gap-2.5 border-b border-[#EFE7D8] pb-3 text-[15px] font-bold uppercase tracking-[0.14em] text-[#141416]">
                    <Building2 className="h-4 w-4 text-[#B37927]" aria-hidden="true" />
                    Company &amp; Contact Info
                  </h2>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="oj-name" className="block text-[12.5px] font-bold text-[#141416]">
                        Full Name <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="oj-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your full name"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="oj-company" className="block text-[12.5px] font-bold text-[#141416]">
                        Company Name <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="oj-company"
                        name="com_name"
                        type="text"
                        required
                        placeholder="Company name"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="oj-email" className="block text-[12.5px] font-bold text-[#141416]">
                        Email <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="oj-email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="oj-contact" className="block text-[12.5px] font-bold text-[#141416]">
                        Contact Number <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="oj-contact"
                        name="contact"
                        type="tel"
                        required
                        placeholder="9999999999"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div>
                  <h2 className="flex items-center gap-2.5 border-b border-[#EFE7D8] pb-3 text-[15px] font-bold uppercase tracking-[0.14em] text-[#141416]">
                    <MapPin className="h-4 w-4 text-[#B37927]" aria-hidden="true" />
                    Address
                  </h2>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="oj-street" className="block text-[12.5px] font-bold text-[#141416]">
                        Street Address
                      </label>
                      <input
                        id="oj-street"
                        name="street_add"
                        type="text"
                        placeholder="Street address"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="oj-locality" className="block text-[12.5px] font-bold text-[#141416]">
                        Locality <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="oj-locality"
                        name="locality"
                        type="text"
                        required
                        placeholder="Locality"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="oj-city" className="block text-[12.5px] font-bold text-[#141416]">
                        City <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="oj-city"
                        name="city"
                        type="text"
                        required
                        placeholder="City"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="oj-zip" className="block text-[12.5px] font-bold text-[#141416]">
                        Zip Code
                      </label>
                      <input
                        id="oj-zip"
                        name="zip_code"
                        type="text"
                        placeholder="Zip code"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="oj-state" className="block text-[12.5px] font-bold text-[#141416]">
                        State
                      </label>
                      <input
                        id="oj-state"
                        name="state"
                        type="text"
                        placeholder="State"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="oj-country" className="block text-[12.5px] font-bold text-[#141416]">
                        Country
                      </label>
                      <input
                        id="oj-country"
                        name="country"
                        type="text"
                        placeholder="Country"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Job Details */}
                <div>
                  <h2 className="flex items-center gap-2.5 border-b border-[#EFE7D8] pb-3 text-[15px] font-bold uppercase tracking-[0.14em] text-[#141416]">
                    <Briefcase className="h-4 w-4 text-[#B37927]" aria-hidden="true" />
                    Job Details
                  </h2>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="oj-pos" className="block text-[12.5px] font-bold text-[#141416]">
                        Position Looking For <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="oj-pos"
                        name="position"
                        type="text"
                        required
                        placeholder="e.g. Junior Architect"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="oj-vac" className="block text-[12.5px] font-bold text-[#141416]">
                        No. of Vacancies <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="oj-vac"
                        name="total_vac"
                        type="number"
                        min={1}
                        required
                        placeholder="Total positions"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="oj-date" className="block text-[12.5px] font-bold text-[#141416]">
                        Preferred Joining Date <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="oj-date"
                        name="join_date"
                        type="date"
                        required
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="oj-salary" className="block text-[12.5px] font-bold text-[#141416]">
                        Salary / Stipend <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="oj-salary"
                        name="salary"
                        type="text"
                        required
                        placeholder="e.g. ₹25,000 / month"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="oj-skills" className="block text-[12.5px] font-bold text-[#141416]">
                        Skill Set <span className="text-[#C0392B]">*</span>
                      </label>
                      <input
                        id="oj-skills"
                        name="skill_set"
                        type="text"
                        required
                        placeholder="e.g. AutoCAD, Revit, SketchUp"
                        className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] focus:border-[#B37927] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="group relative inline-flex h-[50px] items-center gap-3 overflow-hidden bg-[#1D1D1E] px-8 text-[12.5px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#111112]"
                >
                  <span>Submit Job / Internship</span>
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
              <h3 className="text-[21px] font-bold">Why Post with LAA?</h3>
              <p className="mt-1.5 text-[14px] text-white/65">
                Reach Lucknow’s architecture community.
              </p>

              <ul className="mt-7 space-y-5">
                {OFFER_PERKS.map((perk) => {
                  const Icon = perk.icon
                  return (
                    <li key={perk.text} className="flex items-start gap-3.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E5A94C]/35 bg-[#E5A94C]/12 text-[#F3BE63]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <p className="text-[13.5px] leading-relaxed text-white/75">
                        {perk.text}
                      </p>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-8 rounded-xl border border-[#E5A94C]/30 bg-[#E5A94C]/10 p-4 text-[13px] leading-relaxed text-white/85">
                <strong className="text-[#F3BE63]">Note:</strong> Please make sure all job
                details are accurate. LAA may review and moderate listings before they go
                live.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default OfferJobForm
