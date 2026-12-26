import { useState } from 'react'
import { CheckCircle2, ExternalLink, Send } from 'lucide-react'

const InquiryForm = () => {
  const [sent, setSent] = useState(false)

  return (
    <section id="partner" className="bg-[#FAF8F4] pb-20 pt-6 lg:pb-24">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Inquiry Form */}
          <div className="border border-[#E6DDD0] bg-white p-7 sm:p-10 lg:col-span-7">
            <p className="font-mono text-[11.5px] uppercase tracking-[0.2em] text-[#B87D24]">
              Send a Message
            </p>
            <h2 className="mt-2 text-[28px] font-extrabold tracking-tight text-[#0E0F12]">
              Secretariat & Partnership Desk
            </h2>

            {sent ? (
              <div
                role="status"
                className="mt-8 border border-[#E5A94C]/50 bg-[#FAF8F4] p-8 text-center"
              >
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#B87D24]" aria-hidden="true" />
                <h3 className="mt-3 text-[20px] font-bold text-[#0E0F12]">
                  Message Sent Successfully
                </h3>
                <p className="mt-2 text-[14px] text-[#5A5E6A]">
                  Thank you for writing to the Lucknow Architects Association. Our team
                  will respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-5 border border-[#0E0F12] px-6 py-2.5 text-[12.5px] font-bold uppercase tracking-[0.06em] hover:bg-[#0E0F12] hover:text-white"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSent(true)
                }}
                className="mt-7 grid gap-5 sm:grid-cols-2"
              >
                <div>
                  <label htmlFor="c-name" className="block text-[12.5px] font-semibold text-[#111216]">
                    Your Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    autoComplete="name"
                    className="mt-1.5 h-11 w-full border border-[#DDD2C0] px-3.5 text-[14px] focus:border-[#B87D24] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-[12.5px] font-semibold text-[#111216]">
                    Email Address
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    autoComplete="email"
                    className="mt-1.5 h-11 w-full border border-[#DDD2C0] px-3.5 text-[14px] focus:border-[#B87D24] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-phone" className="block text-[12.5px] font-semibold text-[#111216]">
                    Phone Number
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    autoComplete="tel"
                    className="mt-1.5 h-11 w-full border border-[#DDD2C0] px-3.5 text-[14px] focus:border-[#B87D24] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-topic" className="block text-[12.5px] font-semibold text-[#111216]">
                    Inquiry Topic
                  </label>
                  <select
                    id="c-topic"
                    className="mt-1.5 h-11 w-full border border-[#DDD2C0] bg-white px-3.5 text-[14px] focus:border-[#B87D24] focus:outline-none"
                  >
                    <option>General Secretariat Inquiry</option>
                    <option>Membership & Directory</option>
                    <option>LAF Sponsorship / Partnership</option>
                    <option>Media & Press Relations</option>
                    <option>Academic Collaboration</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="c-msg" className="block text-[12.5px] font-semibold text-[#111216]">
                    Message
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    required
                    placeholder="How can we assist you?"
                    className="mt-1.5 w-full border border-[#DDD2C0] p-3.5 text-[14px] focus:border-[#B87D24] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex h-12 items-center justify-center gap-2 bg-[#0E0F12] px-8 text-[13px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#B87D24]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Location Card */}
          <div id="location" className="flex flex-col justify-between bg-[#0E0F12] p-8 text-white lg:col-span-5 lg:p-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F3BE63]">
                Visit Our Office · Gomti Nagar
              </p>
              <h3 className="mt-3 text-[24px] font-bold">
                Vibhuti Khand Secretariat
              </h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-white/75">
                Located in the heart of Lucknow’s civic and commercial district, our
                office welcomes members, visiting speakers, students, and industry
                partners.
              </p>

              <div className="mt-7 overflow-hidden border border-white/15">
                <iframe
                  title="Lucknow Architects Association office map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=80.990%2C26.854%2C81.015%2C26.868&layer=mapnik&marker=26.8606%2C81.0029"
                  loading="lazy"
                  className="h-56 w-full border-0 grayscale contrast-125"
                />
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=2/75A+Vibhuti+Khand+Gomti+Nagar+Lucknow+226010"
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#E5A94C] px-6 text-[13px] font-extrabold uppercase tracking-[0.06em] text-[#0E0F12] transition-colors hover:bg-[#F3BE63]"
            >
              Open in Google Maps
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default InquiryForm
