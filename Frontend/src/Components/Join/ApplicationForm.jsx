import { useState } from 'react'
import { CheckCircle2, Send } from 'lucide-react'

const ApplicationForm = () => {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section id="apply" className="border-y border-[#E6DDD0] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.2em] text-[#B87D24]">
              <span className="h-[1.5px] w-8 bg-[#E5A94C]" aria-hidden="true" />
              Onboarding
            </p>
            <h2 className="mt-3 text-[clamp(1.85rem,3vw,2.6rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0E0F12]">
              Membership{' '}
              <span className="font-serif font-semibold italic text-[#B87D24]">
                Application
              </span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5A5E6A]">
              Submit your initial details below. Our Membership & Directory Committee
              reviews credentials and contacts applicants for document verification.
            </p>
            <div className="mt-8 border-l-2 border-[#E5A94C] bg-[#FAF8F4] p-5 text-[13.5px] text-[#454852]">
              <p className="font-bold text-[#0E0F12]">Documents typically required:</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-[#5A5E6A]">
                <li>COA Registration Certificate (for Practicing tier)</li>
                <li>B.Arch / M.Arch Degree or Institute ID</li>
                <li>Passport-size photograph & brief practice profile</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div
                role="status"
                className="border border-[#E5A94C]/50 bg-[#FAF8F4] p-10 text-center"
              >
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#B87D24]" aria-hidden="true" />
                <h3 className="mt-4 text-[22px] font-bold text-[#0E0F12]">
                  Application Request Received
                </h3>
                <p className="mx-auto mt-2 max-w-md text-[14.5px] text-[#5A5E6A]">
                  Thank you for applying to the Lucknow Architects Association. The
                  secretariat will follow up within 3–5 working days.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 border border-[#0E0F12] px-6 py-2.5 text-[12.5px] font-bold uppercase tracking-[0.06em] text-[#0E0F12] hover:bg-[#0E0F12] hover:text-white"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubmitted(true)
                }}
                className="grid gap-5 border border-[#E6DDD0] bg-[#FAF8F4] p-7 sm:grid-cols-2 sm:p-9"
              >
                <div>
                  <label htmlFor="mem-name" className="block text-[12.5px] font-semibold text-[#111216]">
                    Full Name
                  </label>
                  <input
                    id="mem-name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Ar. Your Name"
                    className="mt-1.5 h-11 w-full border border-[#DDD2C0] bg-white px-3.5 text-[14px] focus:border-[#B87D24] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="mem-email" className="block text-[12.5px] font-semibold text-[#111216]">
                    Email Address
                  </label>
                  <input
                    id="mem-email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@studio.com"
                    className="mt-1.5 h-11 w-full border border-[#DDD2C0] bg-white px-3.5 text-[14px] focus:border-[#B87D24] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="mem-phone" className="block text-[12.5px] font-semibold text-[#111216]">
                    Phone Number
                  </label>
                  <input
                    id="mem-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1.5 h-11 w-full border border-[#DDD2C0] bg-white px-3.5 text-[14px] focus:border-[#B87D24] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="mem-tier" className="block text-[12.5px] font-semibold text-[#111216]">
                    Membership Tier
                  </label>
                  <select
                    id="mem-tier"
                    className="mt-1.5 h-11 w-full border border-[#DDD2C0] bg-white px-3.5 text-[14px] focus:border-[#B87D24] focus:outline-none"
                  >
                    <option>Practicing Member</option>
                    <option>Associate Member</option>
                    <option>Student / Academic</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="mem-firm" className="block text-[12.5px] font-semibold text-[#111216]">
                    Studio / College & COA No. (if applicable)
                  </label>
                  <input
                    id="mem-firm"
                    type="text"
                    placeholder="Studio Name · CA/YYYY/XXXXX"
                    className="mt-1.5 h-11 w-full border border-[#DDD2C0] bg-white px-3.5 text-[14px] focus:border-[#B87D24] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="mem-notes" className="block text-[12.5px] font-semibold text-[#111216]">
                    Brief Practice Focus
                  </label>
                  <textarea
                    id="mem-notes"
                    rows={3}
                    placeholder="Share your area of practice or interest in LAA committees..."
                    className="mt-1.5 w-full border border-[#DDD2C0] bg-white p-3.5 text-[14px] focus:border-[#B87D24] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex h-12 items-center justify-center gap-2 bg-[#0E0F12] px-8 text-[13px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#B87D24]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Submit Membership Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ApplicationForm
