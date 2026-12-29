import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  Hash,
  Home,
  IdCard,
  Mail,
  MapPin,
  Paperclip,
  Phone,
  Receipt,
  User,
  UserCheck,
} from 'lucide-react'
import payQr from '../../assets/join/pay-qr.png'

const ACCORDION_ITEMS = [
  {
    id: 'eligibility',
    title: 'Eligibility of Application',
    content: (
      <ul className="space-y-2.5 text-[13.5px] leading-relaxed text-[#4E4A42]">
        <li className="flex gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D99B38]" />
          <span>
            Any person who has passed degree course in Architecture i.e. B. Arch. from a
            recognized University
          </span>
        </li>
        <li className="flex gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D99B38]" />
          <span>
            Possess a 5-year Architectural Degree recognized by Council of Architecture,
            India and living / working in Lucknow and nearby areas.
          </span>
        </li>
        <li className="flex gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D99B38]" />
          <span>Nominated by at least one LAA member</span>
        </li>
      </ul>
    ),
  },
  {
    id: 'benefits',
    title: 'Membership Benefits',
    content: (
      <ul className="space-y-2.5 text-[13.5px] leading-relaxed text-[#4E4A42]">
        <li className="flex gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D99B38]" />
          <span>
            Platform to connect with citywide eminent architects and group of built
            professionals
          </span>
        </li>
        <li className="flex gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D99B38]" />
          <span>
            Membership discounts at participating partners (Refer to LAA webpage for
            details)
          </span>
        </li>
        <li className="flex gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D99B38]" />
          <span>Participating rights for LAA GBM</span>
        </li>
        <li className="flex gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D99B38]" />
          <div>
            <span className="font-semibold text-[#141416]">
              Announcements &amp; Notifications
            </span>
            <ul className="mt-1.5 space-y-1.5 pl-3 text-[13px] text-[#5B564D]">
              <li className="flex gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C8923E]" />
                <span>
                  All information of LAA announcements &amp; activities such as
                  conferences, CPDs, competition
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C8923E]" />
                <span>Architectural news &amp; events will be informed by email</span>
              </li>
            </ul>
          </div>
        </li>
      </ul>
    ),
  },
  {
    id: 'fees',
    title: 'Fee Details',
    content: (
      <div className="space-y-4 text-[13.5px] leading-relaxed text-[#4E4A42]">
        <ul className="space-y-2.5">
          <li className="flex gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D99B38]" />
            <span>
              Life Time Membership: Rs. 5000/- (Rupees Five Thousand Only) + Rs. 900
              (18% GST) = <strong className="text-[#141416]">Rs. 5900/-</strong>
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D99B38]" />
            <span>
              Upload a scanned/printed receipt of the completed payment with clear
              mentioning of Transaction ID/ UTR No. or upload copy of cheque
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D99B38]" />
            <span>Nominated by at least one LAA member</span>
          </li>
        </ul>

        <div className="rounded-xl border border-[#E4D8C1] bg-[#FAF7F2] p-4 text-[13px] text-[#2C2A26]">
          <p className="space-y-1">
            <span className="block">
              <strong>Name of Bank:</strong> Punjab National Bank
            </span>
            <span className="block">
              <strong>A/C Name:</strong> Lucknow Architects Association
            </span>
            <span className="block">
              <strong>A/C No.:</strong>{' '}
              <span className="tabular-nums">06871011001027</span>
            </span>
            <span className="block">
              <strong>IFSC Code:</strong>{' '}
              <span className="tabular-nums">PUNB0068710</span>
            </span>
          </p>
        </div>

        <div className="flex flex-col items-center rounded-xl border border-[#E4D8C1] bg-white p-4">
          <img
            src={payQr}
            alt="Payment QR Code"
            className="h-44 w-44 rounded-lg object-contain"
          />
        </div>
      </div>
    ),
  },
  {
    id: 'remarks',
    title: 'Remarks',
    content: (
      <ul className="space-y-2.5 text-[13.5px] leading-relaxed text-[#4E4A42]">
        <li className="flex gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D99B38]" />
          <span>
            Final Approval of Membership Application rests with the LAA Executive Body.
          </span>
        </li>
        <li className="flex gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D99B38]" />
          <span>
            A total of 1 month or more may be required for the processing of each
            membership application.
          </span>
        </li>
        <li className="flex gap-2.5">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D99B38]" />
          <span>
            <strong className="text-[#141416]">TERMINATION OF MEMBERSHIP:</strong> In
            case any member acts against the interest of the society or does not pay the
            dues of the membership, the Executive Body shall have the right to terminate
            his/her membership.
          </span>
        </li>
      </ul>
    ),
  },
]

const inputWrapCls =
  'relative flex items-center rounded-lg border border-[#DDD3C1] bg-[#FAF8F4] transition-colors focus-within:border-[#C8923E] focus-within:bg-white'
const inputCls =
  'w-full bg-transparent py-3 pl-10 pr-4 text-[14px] text-[#141416] placeholder:text-[#8E887C] focus:outline-none'
const iconCls = 'pointer-events-none absolute left-3.5 h-4 w-4 text-[#B37927]'
const fileCls =
  'block w-full cursor-pointer rounded-lg border border-dashed border-[#CBBBA0] bg-[#FAF8F4] px-3 py-2.5 text-[13px] text-[#4E4A42] file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-[#141416] file:px-3.5 file:py-1.5 file:text-[12px] file:font-semibold file:text-[#F3BE63] hover:border-[#C8923E]'

const ArchitectMembershipForm = () => {
  const [step, setStep] = useState(1)
  const [openAcc, setOpenAcc] = useState('eligibility')
  const [submitted, setSubmitted] = useState(false)
  const [formError, setFormError] = useState('')

  const handleNext = () => {
    const step1El = document.getElementById('laa-ms-step1')
    if (!step1El) return
    const fields = step1El.querySelectorAll('input, textarea, select')
    for (const field of fields) {
      if (!field.checkValidity()) {
        field.reportValidity()
        setFormError('Please complete all required fields in Step 1 before proceeding.')
        return
      }
    }
    setFormError('')
    setStep(2)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity()
      return
    }
    setFormError('')
    setSubmitted(true)
  }

  return (
    <section className="bg-[#FAF7F2] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-10">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left 2-Step Registration Form */}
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

            <div className="p-6 sm:p-9">
              <Link
                to="/join/members-list"
                className="group mb-6 flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#E5A94C] to-[#F3BE63] px-5 py-3.5 text-center text-[13.5px] font-bold text-[#141416] shadow-[0_8px_22px_rgba(217,155,56,0.28)] transition-all hover:brightness-105"
              >
                <span>Existing Member? Know your LAA membership number</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#141416] transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              {submitted ? (
                <div className="rounded-2xl border border-[#E4D8C1] bg-[#FAF7F2] px-6 py-14 text-center">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#141416] text-[#F3BE63]">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h3 className="mt-5 text-[24px] font-bold text-[#141416]">
                    Membership Application Received
                  </h3>
                  <p className="mx-auto mt-2.5 max-w-md text-[14.5px] leading-relaxed text-[#57544E]">
                    Thank you for applying for LAA Architect Membership. Final approval
                    rests with the LAA Executive Body (processing may take 1 month or
                    more).
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setStep(1)
                    }}
                    className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#141416] px-6 py-3 text-[13px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#B37927]"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <>
                  {/* Step Switcher Tabs */}
                  <div className="mb-7 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-3 text-[12.5px] font-bold transition-all sm:text-[13.5px] ${
                        step === 1
                          ? 'border-[#D99B38] bg-gradient-to-r from-[#E5A94C] to-[#F3BE63] text-[#141416] shadow-sm'
                          : 'border-[#E4D8C1] bg-[#F5F2EC] text-[#57544E] hover:border-[#D99B38] hover:text-[#141416]'
                      }`}
                    >
                      Step 1: Registration
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-3 text-[12.5px] font-bold transition-all sm:text-[13.5px] ${
                        step === 2
                          ? 'border-[#D99B38] bg-gradient-to-r from-[#E5A94C] to-[#F3BE63] text-[#141416] shadow-sm'
                          : 'border-[#E4D8C1] bg-[#F5F2EC] text-[#57544E] hover:border-[#D99B38] hover:text-[#141416]'
                      }`}
                    >
                      Step 2: Payment
                    </button>
                  </div>

                  {formError && (
                    <p className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-[13px] font-medium text-red-700">
                      {formError}
                    </p>
                  )}

                  <form onSubmit={handleSubmit} encType="multipart/form-data">
                    {/* Step 1: Registration */}
                    <div
                      id="laa-ms-step1"
                      className={step === 1 ? 'space-y-4' : 'hidden'}
                    >
                      <div>
                        <label
                          htmlFor="photo"
                          className="mb-1.5 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#141416]"
                        >
                          <Paperclip className="h-3.5 w-3.5 text-[#B37927]" />
                          Upload Your Image <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="photo"
                          type="file"
                          name="UserImgFile"
                          accept="image/*"
                          required
                          className={fileCls}
                        />
                      </div>

                      <div className={inputWrapCls}>
                        <User className={iconCls} aria-hidden="true" />
                        <input
                          type="text"
                          name="name"
                          placeholder="Enter Your Full Name *"
                          required
                          className={inputCls}
                        />
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className={inputWrapCls}>
                          <Mail className={iconCls} aria-hidden="true" />
                          <input
                            type="email"
                            name="email"
                            placeholder="Enter Your Email *"
                            required
                            className={inputCls}
                          />
                        </div>
                        <div className={inputWrapCls}>
                          <Phone className={iconCls} aria-hidden="true" />
                          <input
                            type="tel"
                            name="number"
                            placeholder="Enter Your Phone Number *"
                            required
                            className={inputCls}
                          />
                        </div>
                      </div>

                      <div className="relative rounded-lg border border-[#DDD3C1] bg-[#FAF8F4] transition-colors focus-within:border-[#C8923E] focus-within:bg-white">
                        <MapPin
                          className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#B37927]"
                          aria-hidden="true"
                        />
                        <textarea
                          name="office_address"
                          rows={2}
                          placeholder="Office Address *"
                          required
                          className="w-full resize-y bg-transparent py-3 pl-10 pr-4 text-[14px] text-[#141416] placeholder:text-[#8E887C] focus:outline-none"
                        />
                      </div>

                      <div className="relative rounded-lg border border-[#DDD3C1] bg-[#FAF8F4] transition-colors focus-within:border-[#C8923E] focus-within:bg-white">
                        <Home
                          className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#B37927]"
                          aria-hidden="true"
                        />
                        <textarea
                          name="resi_address"
                          rows={2}
                          placeholder="Residential Address *"
                          required
                          className="w-full resize-y bg-transparent py-3 pl-10 pr-4 text-[14px] text-[#141416] placeholder:text-[#8E887C] focus:outline-none"
                        />
                      </div>

                      <div className={inputWrapCls}>
                        <IdCard className={iconCls} aria-hidden="true" />
                        <input
                          type="text"
                          name="coa_number"
                          placeholder="Enter COA Number *"
                          required
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="coa_photo"
                          className="mb-1.5 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#141416]"
                        >
                          <Paperclip className="h-3.5 w-3.5 text-[#B37927]" />
                          Upload COA Certificate <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="coa_photo"
                          type="file"
                          name="CoaImgFile"
                          required
                          className={fileCls}
                        />
                      </div>

                      <div>
                        <p className="mb-1.5 text-[13px] font-bold text-[#141416]">
                          Endorsement by an existing LAA member{' '}
                          <span className="text-red-600">*</span>
                        </p>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className={inputWrapCls}>
                            <UserCheck className={iconCls} aria-hidden="true" />
                            <input
                              type="text"
                              name="proposer_name"
                              placeholder="Proposer Name *"
                              required
                              className={inputCls}
                            />
                          </div>
                          <div className={inputWrapCls}>
                            <Hash className={iconCls} aria-hidden="true" />
                            <input
                              type="text"
                              name="laa_number"
                              placeholder="LAA Membership Number *"
                              required
                              className={inputCls}
                            />
                          </div>
                        </div>
                      </div>

                      <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#E4D8C1] bg-[#FAF7F2] p-3.5 text-[13px] leading-relaxed text-[#3E3A33]">
                        <input
                          type="checkbox"
                          name="declaration"
                          required
                          className="mt-0.5 h-4 w-4 shrink-0 accent-[#B37927]"
                        />
                        <span>
                          I declare that the contents are true and correct to the best of
                          my knowledge. <strong className="text-red-600">*</strong>
                        </span>
                      </label>

                      <button
                        type="button"
                        onClick={handleNext}
                        className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden bg-[#141416] px-6 py-4 text-[13px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#0E0F12]"
                      >
                        <span>Next</span>
                        <ArrowRight className="h-4 w-4 text-[#E5A94C] transition-transform group-hover:translate-x-1" />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 right-0 h-4 w-4 bg-[#E5A94C]"
                          style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
                        />
                      </button>
                    </div>

                    {/* Step 2: Payment */}
                    <div className={step === 2 ? 'space-y-4' : 'hidden'}>
                      <div className="flex flex-col items-center rounded-xl border border-[#E4D8C1] bg-[#FAF7F2] p-5 text-center">
                        <div className="rounded-xl border border-[#E4D8C1] bg-white p-3 shadow-sm">
                          <img
                            src={payQr}
                            alt="Payment QR Code"
                            className="h-48 w-48 object-contain"
                          />
                        </div>
                        <p className="mt-3 text-[13.5px] font-semibold text-[#141416]">
                          Scan to pay &amp; upload the receipt below
                        </p>
                        <p className="mt-0.5 text-[12px] text-[#6B6559]">
                          Life Time Membership Fee: Rs. 5,000 + Rs. 900 (18% GST) ={' '}
                          <strong className="text-[#B37927]">Rs. 5,900/-</strong>
                        </p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className={inputWrapCls}>
                          <Receipt className={iconCls} aria-hidden="true" />
                          <input
                            type="text"
                            name="check_number"
                            placeholder="Cheque / UTR Number *"
                            required
                            className={inputCls}
                          />
                        </div>
                        <div className={inputWrapCls}>
                          <CalendarDays className={iconCls} aria-hidden="true" />
                          <input
                            type="date"
                            name="date"
                            required
                            className={inputCls}
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className={inputWrapCls}>
                          <Building2 className={iconCls} aria-hidden="true" />
                          <input
                            type="text"
                            name="bank"
                            placeholder="Name of Bank *"
                            required
                            className={inputCls}
                          />
                        </div>
                        <div className={inputWrapCls}>
                          <CreditCard className={iconCls} aria-hidden="true" />
                          <input
                            type="text"
                            name="txn_id"
                            placeholder="Enter Transaction ID *"
                            required
                            className={inputCls}
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="payment_receipt"
                          className="mb-1.5 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#141416]"
                        >
                          <Paperclip className="h-3.5 w-3.5 text-[#B37927]" />
                          Upload Payment Receipt <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="payment_receipt"
                          type="file"
                          name="PayReceiptFile"
                          required
                          className={fileCls}
                        />
                      </div>

                      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="inline-flex items-center justify-center gap-2 border border-[#D7CBB6] bg-[#F0EAE0] px-6 py-4 text-[13px] font-bold uppercase tracking-[0.12em] text-[#141416] transition-colors hover:bg-[#E6DCCB] sm:w-40"
                        >
                          <ArrowLeft className="h-4 w-4" />
                          Back
                        </button>
                        <button
                          type="submit"
                          className="group relative inline-flex flex-1 items-center justify-center gap-2 overflow-hidden bg-[#141416] px-6 py-4 text-[13px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#0E0F12]"
                        >
                          <span>Register Now</span>
                          <ArrowRight className="h-4 w-4 text-[#E5A94C] transition-transform group-hover:translate-x-1" />
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 right-0 h-4 w-4 bg-[#E5A94C]"
                            style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
                          />
                        </button>
                      </div>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>

          {/* Right Info Panel: Process of Receiving Membership */}
          <aside className="overflow-hidden rounded-2xl border border-[#2B2A27] bg-white shadow-[0_20px_50px_rgba(14,15,18,0.08)] lg:sticky lg:top-24 lg:col-span-5">
            <div className="bg-[#121316] px-6 py-6 text-white sm:px-7">
              <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F3BE63]">
                <span className="h-[1.5px] w-5 bg-[#E5A94C]" aria-hidden="true" />
                Membership Guide
              </p>
              <h3 className="mt-2.5 text-[21px] font-bold leading-snug text-white">
                Process of Receiving Membership
              </h3>
              <p className="mt-1 text-[13.5px] text-white/68">
                Everything you need to know before applying.
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <div className="divide-y divide-[#EAE1D0] overflow-hidden rounded-xl border border-[#E4D8C1]">
                {ACCORDION_ITEMS.map((item) => {
                  const isOpen = openAcc === item.id
                  return (
                    <div key={item.id} className="bg-white">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenAcc(isOpen ? null : item.id)}
                        className={`flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-[14px] font-bold transition-colors ${
                          isOpen
                            ? 'bg-[#FAF7F2] text-[#A8752A]'
                            : 'text-[#141416] hover:bg-[#FAF7F2]'
                        }`}
                      >
                        <span>{item.title}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#B37927] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-[#F0E8DA] px-4 py-4">
                              {item.content}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </div>

              <div className="mt-5 rounded-xl border border-[#E4D8C1] bg-[#FAF7F2] p-4 text-[13px] leading-relaxed text-[#4E4A42]">
                <strong className="text-[#141416]">Note:</strong> Before filling the form
                get ready with the COA certificate, Payment proof and Passport size photo
                for upload.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default ArchitectMembershipForm
