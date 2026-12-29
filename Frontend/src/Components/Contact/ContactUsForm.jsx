import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Handshake,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Zap,
} from 'lucide-react'

const TRUST_ITEMS = [
  { icon: Zap, label: 'Response within 1 working day' },
  { icon: ShieldCheck, label: 'Your information stays private' },
  { icon: Handshake, label: "Trusted by Lucknow's architecture community" },
]

const ContactUsForm = () => {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="bg-[#FAF7F2] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-10">
        {/* Intro Heading */}
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
            <span className="h-[1.5px] w-8 bg-[#C8923E]" aria-hidden="true" />
            Contact LAA
          </p>
          <h2 className="mt-3.5 text-[clamp(1.95rem,3.3vw,2.85rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#141416]">
            Let’s build something{' '}
            <span className="italic text-[#B37927]">extraordinary</span> together
          </h2>
          <p className="mt-3.5 text-[15px] leading-[1.75] text-[#57544E]">
            Reach out for architectural solutions, expert advice, membership queries, or
            collaborative projects. Our team will get back to you within one working day.
          </p>
        </div>

        {/* Main 2-Column Panel */}
        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left Obsidian Info Panel */}
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[#121316] p-8 text-white shadow-[0_24px_55px_rgba(14,15,18,0.18)] lg:col-span-5 lg:p-10"
          >
            <div className="bg-blueprint-dark pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24]"
            />

            <div className="relative">
              <h3 className="text-[24px] font-bold">Get in Touch</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-white/70">
                Lucknow Architects Association
                <br />
                2/75 A, Vibhuti Khand, Gomti Nagar
              </p>

              <ul className="mt-8 space-y-5">
                <li className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5A94C]/35 bg-[#E5A94C]/12 text-[#F3BE63]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="tabular-nums">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3BE63]">
                      Phone
                    </span>
                    <a href="tel:+917007973079" className="mt-0.5 block text-[15px] font-semibold hover:text-[#F3BE63]">
                      +91 70079 73079
                    </a>
                    <a href="tel:+918400112222" className="block text-[15px] font-semibold hover:text-[#F3BE63]">
                      +91 84001 12222
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5A94C]/35 bg-[#E5A94C]/12 text-[#F3BE63]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3BE63]">
                      Email
                    </span>
                    <a href="mailto:lucknowarchitects@gmail.com" className="mt-0.5 block break-all text-[15px] font-semibold hover:text-[#F3BE63]">
                      lucknowarchitects@gmail.com
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5A94C]/35 bg-[#E5A94C]/12 text-[#F3BE63]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3BE63]">
                      Address
                    </span>
                    <a
                      href="https://maps.app.goo.gl/p3wiVxEVqKqx1Qnd7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-[14.5px] leading-relaxed text-white/85 hover:text-[#F3BE63]"
                    >
                      2/75 A, Vibhuti Khand, Gomti Nagar,
                      <br />
                      Lucknow–226010, Uttar Pradesh, India
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5A94C]/35 bg-[#E5A94C]/12 text-[#F3BE63]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3BE63]">
                      Office Hours
                    </span>
                    <span className="mt-0.5 block text-[14.5px] text-white/85">
                      Mon – Sat, 10:00 AM – 6:00 PM
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </motion.aside>

          {/* Right Form Panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="relative overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white p-7 shadow-[0_20px_50px_rgba(20,18,14,0.06)] sm:p-10 lg:col-span-7"
          >
            <h3 className="text-[24px] font-bold text-[#141416]">Send us a message</h3>
            <p className="mt-1.5 text-[14.5px] text-[#57544E]">
              Fill in the form below and we’ll get back to you shortly.
            </p>

            {submitted ? (
              <div
                role="status"
                className="mt-8 rounded-xl border border-[#E5A94C]/50 bg-[#FAF7F2] p-10 text-center"
              >
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#B37927]" aria-hidden="true" />
                <h4 className="mt-4 text-[21px] font-bold text-[#141416]">
                  Message Sent Successfully
                </h4>
                <p className="mx-auto mt-2 max-w-md text-[14px] text-[#57544E]">
                  Thank you for contacting Lucknow Architects Association. Our team will
                  reply within one working day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-full border border-[#141416] px-6 py-2.5 text-[12px] font-bold uppercase tracking-[0.1em] hover:bg-[#141416] hover:text-white"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubmitted(true)
                }}
                className="mt-7 grid gap-5 sm:grid-cols-2"
              >
                <div>
                  <label htmlFor="ct-name" className="block text-[12.5px] font-bold text-[#141416]">
                    Your Name <span className="text-[#B37927]">*</span>
                  </label>
                  <input
                    id="ct-name"
                    name="name"
                    type="text"
                    required
                    minLength={3}
                    autoComplete="name"
                    placeholder="Your name"
                    className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] text-[#141416] focus:border-[#B37927] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="ct-email" className="block text-[12.5px] font-bold text-[#141416]">
                    Your Email <span className="text-[#B37927]">*</span>
                  </label>
                  <input
                    id="ct-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="Your Email"
                    className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] text-[#141416] focus:border-[#B37927] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="ct-number" className="block text-[12.5px] font-bold text-[#141416]">
                    Your Number <span className="text-[#B37927]">*</span>
                  </label>
                  <input
                    id="ct-number"
                    name="number"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="Your number"
                    className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] text-[#141416] focus:border-[#B37927] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="ct-subject" className="block text-[12.5px] font-bold text-[#141416]">
                    Subject <span className="text-[#B37927]">*</span>
                  </label>
                  <input
                    id="ct-subject"
                    name="subject"
                    type="text"
                    required
                    minLength={3}
                    placeholder="Subject"
                    className="mt-1.5 h-12 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] px-4 text-[14px] text-[#141416] focus:border-[#B37927] focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="ct-msg" className="block text-[12.5px] font-bold text-[#141416]">
                    Your Message <span className="text-[#B37927]">*</span>
                  </label>
                  <textarea
                    id="ct-msg"
                    name="msg"
                    rows={5}
                    required
                    minLength={10}
                    placeholder="Your Message"
                    className="mt-1.5 w-full rounded-lg border border-[#DDD0B9] bg-[#FAF7F2] p-4 text-[14px] text-[#141416] focus:border-[#B37927] focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="group relative inline-flex h-[50px] items-center gap-3 overflow-hidden bg-[#1D1D1E] px-8 text-[12.5px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#111112]"
                  >
                    <span>Send Message</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 right-0 h-3.5 w-3.5 bg-gradient-to-tl from-[#D99B38] via-[#E5A94C] to-[#F3BE63]"
                      style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
                    />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>

        {/* Trust Strip */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.label}
                className="flex items-center gap-3.5 rounded-xl border border-[#E4D8C1] bg-white px-5 py-4"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4EAD8] text-[#B37927]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-[13.5px] font-semibold text-[#141416]">
                  {item.label}
                </span>
              </div>
            )
          })}
        </div>

        {/* Real Official Google Maps Embed */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white p-2 shadow-[0_18px_45px_rgba(20,18,14,0.06)]">
          <iframe
            title="LAA Office Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.2766954573863!2d80.9955430740737!3d26.862948762229774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399be2b7ff7a890f%3A0x1d9110a844aeea1!2sLucknow%20Architechs%20Association!5e0!3m2!1sen!2sin!4v1795106294790!5m2!1sen!2sin"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[360px] w-full rounded-xl border-0"
          />
        </div>
      </div>
    </section>
  )
}

export default ContactUsForm
