import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  Globe,
  IdCard,
  IndianRupee,
  Mail,
  Map,
  MapPin,
  Paperclip,
  Phone,
  Receipt,
  Tag,
  Type,
  User,
  Users,
} from 'lucide-react'
import payQr from '../../assets/join/pay-qr.png'

const CONFIG = {
  corporate: {
    category: 'Corporate Club',
    feeFormatted: '₹50,000',
    feeRaw: '50000',
    feeWords: 'Fifty Thousand Only',
    towardPlaceholder: 'e.g. Corporate Club Membership 2025-26',
    panelTitle: 'Corporate Club Membership',
    panelSubtitle: 'Annual membership for firms and businesses.',
    backTo: '/join/corporate-club',
    backLabel: 'Back to Corporate Club Directory',
    showMsme: false,
  },
  mitra: {
    category: 'Mitra',
    feeFormatted: '₹25,000',
    feeRaw: '25000',
    feeWords: 'Twenty Five Thousand Only',
    towardPlaceholder: 'e.g. Mitra Membership 2025-26',
    panelTitle: 'Mitra Membership',
    panelSubtitle: 'Annual membership for partners and allied professionals.',
    backTo: '/join/mitra',
    backLabel: 'Back to MITRA Directory',
    showMsme: true,
  },
}

const inputWrapCls =
  'relative flex items-center rounded-lg border border-[#DDD3C1] bg-[#FAF8F4] transition-colors focus-within:border-[#C8923E] focus-within:bg-white'
const inputCls =
  'w-full bg-transparent py-2.5 pl-10 pr-3.5 text-[14px] text-[#141416] placeholder:text-[#8E887C] focus:outline-none'
const iconCls = 'pointer-events-none absolute left-3.5 h-4 w-4 text-[#B37927]'
const labelCls = 'mb-1.5 block text-[13px] font-bold text-[#141416]'
const sectionTitleCls =
  'flex items-center gap-2 border-b border-[#EAE1D0] pb-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#A8752A]'
const fileCls =
  'block w-full cursor-pointer rounded-lg border border-dashed border-[#CBBBA0] bg-[#FAF8F4] px-3 py-2.5 text-[13px] text-[#4E4A42] file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-[#141416] file:px-3.5 file:py-1.5 file:text-[12px] file:font-semibold file:text-[#F3BE63] hover:border-[#C8923E]'

const CorporateMitraForm = ({ variant = 'corporate' }) => {
  const cfg = CONFIG[variant]
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity()
      return
    }
    setSubmitted(true)
  }

  return (
    <section className="bg-[#FAF7F2] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-10">
        <Link
          to={cfg.backTo}
          className="mb-7 inline-flex items-center gap-2 text-[13px] font-bold text-[#141416] transition-colors hover:text-[#A8752A]"
        >
          <ArrowLeft className="h-4 w-4 text-[#B37927]" />
          {cfg.backLabel}
        </Link>

        {submitted ? (
          <div className="mx-auto max-w-xl rounded-2xl border border-[#E4D8C1] bg-white px-8 py-14 text-center shadow-[0_20px_50px_rgba(20,18,14,0.06)]">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#141416] text-[#F3BE63]">
              <CheckCircle2 className="h-8 w-8" />
            </span>
            <h2 className="mt-5 text-[24px] font-bold text-[#141416]">
              {cfg.category} Application Submitted
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#57544E]">
              Thank you for applying to join {cfg.category}. Our team will verify your
              payment and details and get in touch shortly.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#141416] px-6 py-3 text-[13px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#B37927]"
            >
              Submit Another Application
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            encType="multipart/form-data"
            className="grid items-start gap-8 lg:grid-cols-12"
          >
            <input type="hidden" name="category" value={cfg.category} />

            {/* Left Form Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              className="overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white shadow-[0_20px_50px_rgba(20,18,14,0.06)] lg:col-span-7"
            >
              <div
                aria-hidden="true"
                className="h-[3px] w-full bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24]"
              />

              <div className="space-y-7 p-6 sm:p-9">
                {/* Joining Fee Banner */}
                <div className="flex items-center gap-4 rounded-xl border border-[#E4D8C1] bg-[#121316] p-5 text-white">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E5A94C]/18 text-[#F3BE63]">
                    <IndianRupee className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F3BE63]">
                      Joining Fee
                    </p>
                    <p className="mt-0.5 text-[24px] font-extrabold leading-none text-white tabular-nums">
                      {cfg.feeFormatted}{' '}
                      <span className="text-[14px] font-medium italic text-white/70">
                        / annually
                      </span>
                    </p>
                  </div>
                </div>

                {/* Section 1: Company Information */}
                <div className="space-y-4">
                  <h3 className={sectionTitleCls}>
                    <Building2 className="h-4 w-4 text-[#C8923E]" />
                    Company Information
                  </h3>

                  <div>
                    <label htmlFor="company_name" className={labelCls}>
                      Full Name of Company <span className="text-red-600">*</span>
                    </label>
                    <div className={inputWrapCls}>
                      <Building2 className={iconCls} aria-hidden="true" />
                      <input
                        id="company_name"
                        name="company_name"
                        type="text"
                        placeholder="Name of Company"
                        required
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className={labelCls}>
                      Email <span className="text-red-600">*</span>
                    </label>
                    <div className={inputWrapCls}>
                      <Mail className={iconCls} aria-hidden="true" />
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="company@example.com"
                        required
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="company_address_lko" className={labelCls}>
                      Company Address (Lucknow Office){' '}
                      <span className="text-red-600">*</span>
                    </label>
                    <div className="relative rounded-lg border border-[#DDD3C1] bg-[#FAF8F4] transition-colors focus-within:border-[#C8923E] focus-within:bg-white">
                      <MapPin
                        className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#B37927]"
                        aria-hidden="true"
                      />
                      <textarea
                        id="company_address_lko"
                        name="company_address_lko"
                        rows={3}
                        placeholder="Company Address (Lucknow)"
                        required
                        className="w-full resize-y bg-transparent py-2.5 pl-10 pr-3.5 text-[14px] text-[#141416] placeholder:text-[#8E887C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="company_address_head" className={labelCls}>
                      Company Address (Head Office){' '}
                      <span className="text-red-600">*</span>
                    </label>
                    <div className="relative rounded-lg border border-[#DDD3C1] bg-[#FAF8F4] transition-colors focus-within:border-[#C8923E] focus-within:bg-white">
                      <Building2
                        className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#B37927]"
                        aria-hidden="true"
                      />
                      <textarea
                        id="company_address_head"
                        name="company_address_head"
                        rows={3}
                        placeholder="Company Address (Head Office)"
                        required
                        className="w-full resize-y bg-transparent py-2.5 pl-10 pr-3.5 text-[14px] text-[#141416] placeholder:text-[#8E887C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="website_url" className={labelCls}>
                      Website Link <span className="text-red-600">*</span>
                    </label>
                    <div className={inputWrapCls}>
                      <Globe className={iconCls} aria-hidden="true" />
                      <input
                        id="website_url"
                        name="website_url"
                        type="text"
                        placeholder="https://example.com"
                        required
                        className={inputCls}
                      />
                    </div>
                  </div>
                </div>

                {/* Section 2: Contact Persons */}
                <div className="space-y-4">
                  <h3 className={sectionTitleCls}>
                    <Users className="h-4 w-4 text-[#C8923E]" />
                    Contact Persons
                  </h3>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="person_1" className={labelCls}>
                        Contact Person Name (1) <span className="text-red-600">*</span>
                      </label>
                      <div className={inputWrapCls}>
                        <User className={iconCls} aria-hidden="true" />
                        <input
                          id="person_1"
                          name="person_1"
                          type="text"
                          placeholder="Enter Person Name"
                          required
                          className={inputCls}
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="person_1_number" className={labelCls}>
                        Contact Number (1) <span className="text-red-600">*</span>
                      </label>
                      <div className={inputWrapCls}>
                        <Phone className={iconCls} aria-hidden="true" />
                        <input
                          id="person_1_number"
                          name="person_1_number"
                          type="tel"
                          placeholder="9999999999"
                          required
                          className={inputCls}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="person_2" className={labelCls}>
                        Contact Person Name (2) <span className="text-red-600">*</span>
                      </label>
                      <div className={inputWrapCls}>
                        <User className={iconCls} aria-hidden="true" />
                        <input
                          id="person_2"
                          name="person_2"
                          type="text"
                          placeholder="Enter Person Name"
                          required
                          className={inputCls}
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="person_2_number" className={labelCls}>
                        Contact Number (2) <span className="text-red-600">*</span>
                      </label>
                      <div className={inputWrapCls}>
                        <Phone className={iconCls} aria-hidden="true" />
                        <input
                          id="person_2_number"
                          name="person_2_number"
                          type="tel"
                          placeholder="9999999999"
                          required
                          className={inputCls}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 3: Website Display Info */}
                <div className="space-y-3">
                  <h3 className={sectionTitleCls}>
                    <IdCard className="h-4 w-4 text-[#C8923E]" />
                    Website Display Info
                  </h3>
                  <p className="text-[13px] font-bold text-[#141416]">
                    Company Representative details to be displayed on website{' '}
                    <span className="text-red-600">*</span>
                  </p>
                  <div className="space-y-3">
                    <div className={inputWrapCls}>
                      <Phone className={iconCls} aria-hidden="true" />
                      <input
                        id="landline"
                        name="landline"
                        type="text"
                        placeholder="Phone Number (Landline)"
                        required
                        className={inputCls}
                      />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className={inputWrapCls}>
                        <Building2 className={iconCls} aria-hidden="true" />
                        <input
                          id="city"
                          name="city"
                          type="text"
                          placeholder="City"
                          required
                          className={inputCls}
                        />
                      </div>
                      <div className={inputWrapCls}>
                        <Map className={iconCls} aria-hidden="true" />
                        <input
                          id="state"
                          name="state"
                          type="text"
                          placeholder="State"
                          required
                          className={inputCls}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Optional MSME Upload for Mitra */}
                {cfg.showMsme && (
                  <div>
                    <label
                      htmlFor="msme_file"
                      className="mb-1.5 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#141416]"
                    >
                      <Paperclip className="h-3.5 w-3.5 text-[#B37927]" />
                      Upload MSME (Udyam) Certificate{' '}
                      <span className="font-normal text-[#7A7469]">(optional)</span>
                    </label>
                    <input
                      id="msme_file"
                      type="file"
                      name="MSMEImgFile"
                      className={fileCls}
                    />
                  </div>
                )}

                {/* Official Note Box */}
                <div className="space-y-1.5 rounded-xl border border-[#E4D8C1] bg-[#FAF7F2] p-4 text-[13px] leading-relaxed text-[#4E4A42]">
                  <p>
                    <strong className="text-[#141416]">Duration:</strong> All benefits are
                    valid for 1 year only.
                  </p>
                  <p>
                    If interested in video, animation or advertisement — kindly contact
                    the LAA Office. Separate charges apply. All ads must be
                    high-resolution and in PNG format.
                  </p>
                </div>

                <button
                  type="submit"
                  className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden bg-[#141416] px-6 py-4 text-[13px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#0E0F12]"
                >
                  <span>Submit Application</span>
                  <ArrowRight className="h-4 w-4 text-[#E5A94C] transition-transform group-hover:translate-x-1" />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 h-4 w-4 bg-[#E5A94C]"
                    style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
                  />
                </button>
              </div>
            </motion.div>

            {/* Right Payment Sidebar (Unified inside same <form>) */}
            <aside className="overflow-hidden rounded-2xl border border-[#2B2A27] bg-white shadow-[0_20px_50px_rgba(14,15,18,0.08)] lg:sticky lg:top-24 lg:col-span-5">
              <div className="bg-[#121316] px-6 py-6 text-white sm:px-7">
                <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F3BE63]">
                  <span className="h-[1.5px] w-5 bg-[#E5A94C]" aria-hidden="true" />
                  Annual Membership
                </p>
                <h3 className="mt-2.5 text-[21px] font-bold leading-snug text-white">
                  {cfg.panelTitle}
                </h3>
                <p className="mt-1 text-[13.5px] text-white/68">{cfg.panelSubtitle}</p>
              </div>

              <div className="space-y-5 p-6">
                {/* Fee Highlight */}
                <div className="rounded-xl border border-[#E4D8C1] bg-[#FAF7F2] px-4 py-4 text-center">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A8752A]">
                    Joining Fee
                  </p>
                  <p className="mt-1 text-[32px] font-extrabold leading-none text-[#141416] tabular-nums">
                    {cfg.feeFormatted}
                  </p>
                  <p className="mt-1 text-[12.5px] font-medium text-[#6B6559]">
                    per year
                  </p>
                </div>

                {/* QR Code */}
                <div className="flex flex-col items-center rounded-xl border border-[#E4D8C1] bg-white p-4 text-center">
                  <img
                    src={payQr}
                    alt="Payment QR Code"
                    className="h-44 w-44 object-contain"
                  />
                  <p className="mt-2 text-[12.5px] font-semibold text-[#57544E]">
                    Scan to pay the joining fee
                  </p>
                </div>

                {/* Payment Fields */}
                <div className="space-y-3.5">
                  <h4 className={sectionTitleCls}>
                    <Receipt className="h-4 w-4 text-[#C8923E]" />
                    Payment Details
                  </h4>

                  <div>
                    <label htmlFor="name" className={labelCls}>
                      Payer Name <span className="text-red-600">*</span>
                    </label>
                    <div className={inputWrapCls}>
                      <User className={iconCls} aria-hidden="true" />
                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Name on payment"
                        required
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="amount_word" className={labelCls}>
                      Amount in Words <span className="text-red-600">*</span>
                    </label>
                    <div className={inputWrapCls}>
                      <Type className={iconCls} aria-hidden="true" />
                      <input
                        id="amount_word"
                        name="amount_word"
                        type="text"
                        placeholder={cfg.feeWords}
                        required
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="rs" className={labelCls}>
                      Amount (₹) <span className="text-red-600">*</span>
                    </label>
                    <div className={inputWrapCls}>
                      <IndianRupee className={iconCls} aria-hidden="true" />
                      <input
                        id="rs"
                        name="rs"
                        type="text"
                        placeholder={cfg.feeRaw}
                        required
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="check_number" className={labelCls}>
                      Cheque / UTR Number <span className="text-red-600">*</span>
                    </label>
                    <div className={inputWrapCls}>
                      <CreditCard className={iconCls} aria-hidden="true" />
                      <input
                        id="check_number"
                        name="check_number"
                        type="text"
                        placeholder="Cheque / UTR No."
                        required
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="date" className={labelCls}>
                      Dated <span className="text-red-600">*</span>
                    </label>
                    <div className={inputWrapCls}>
                      <CalendarDays className={iconCls} aria-hidden="true" />
                      <input
                        id="date"
                        name="date"
                        type="date"
                        required
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="toward" className={labelCls}>
                      Towards <span className="text-red-600">*</span>
                    </label>
                    <div className={inputWrapCls}>
                      <Tag className={iconCls} aria-hidden="true" />
                      <input
                        id="toward"
                        name="toward"
                        type="text"
                        placeholder={cfg.towardPlaceholder}
                        required
                        className={inputCls}
                      />
                    </div>
                  </div>
                </div>

                {/* Official Bank Account Details */}
                <div className="rounded-xl border border-[#E4D8C1] bg-[#FAF7F2] p-4 text-[13px] leading-relaxed text-[#2C2A26]">
                  <p>
                    <strong>Name of Bank:</strong> Punjab National Bank
                  </p>
                  <p>
                    <strong>A/C Name:</strong> Lucknow Architects Association
                  </p>
                  <p>
                    <strong>A/C No.:</strong>{' '}
                    <span className="tabular-nums">06871011001027</span>
                  </p>
                  <p>
                    <strong>IFSC Code:</strong>{' '}
                    <span className="tabular-nums">PUNB0068710</span>
                  </p>
                </div>
              </div>
            </aside>
          </form>
        )}
      </div>
    </section>
  )
}

export default CorporateMitraForm
