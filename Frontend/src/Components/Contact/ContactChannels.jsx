import { Clock, Mail, MapPin, Phone } from 'lucide-react'

const ContactChannels = () => {
  return (
    <section className="bg-[#FAF8F4] pb-10 pt-16 lg:pt-20">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border border-[#E6DDD0] bg-white p-6">
            <MapPin className="h-5 w-5 text-[#B87D24]" aria-hidden="true" />
            <h2 className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B87D24]">
              Secretariat Address
            </h2>
            <p className="mt-2 text-[14.5px] font-semibold leading-relaxed text-[#0E0F12]">
              2/75A, Vibhuti Khand, Gomti Nagar, Lucknow – 226010, U.P.
            </p>
          </div>

          <div className="border border-[#E6DDD0] bg-white p-6">
            <Phone className="h-5 w-5 text-[#B87D24]" aria-hidden="true" />
            <h2 className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B87D24]">
              Phone Lines
            </h2>
            <div className="mt-2 space-y-1 text-[14.5px] font-semibold tabular-nums text-[#0E0F12]">
              <a href="tel:+917007973079" className="block hover:text-[#B87D24]">
                +91 70079 73079
              </a>
              <a href="tel:+918400112222" className="block hover:text-[#B87D24]">
                +91 84001 12222
              </a>
            </div>
          </div>

          <div className="border border-[#E6DDD0] bg-white p-6">
            <Mail className="h-5 w-5 text-[#B87D24]" aria-hidden="true" />
            <h2 className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B87D24]">
              Official Email
            </h2>
            <a
              href="mailto:lucknowarchitects@gmail.com"
              className="mt-2 block break-all text-[14.5px] font-semibold text-[#0E0F12] hover:text-[#B87D24]"
            >
              lucknowarchitects@gmail.com
            </a>
          </div>

          <div className="border border-[#E6DDD0] bg-white p-6">
            <Clock className="h-5 w-5 text-[#B87D24]" aria-hidden="true" />
            <h2 className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B87D24]">
              Office Hours
            </h2>
            <p className="mt-2 text-[14.5px] font-semibold text-[#0E0F12]">
              Mon – Sat · 10:00 AM – 6:00 PM
            </p>
            <p className="mt-1 text-[12.5px] text-[#5A5E6A]">Open during event days</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactChannels
