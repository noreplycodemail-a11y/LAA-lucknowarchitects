import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react'
import heritageSketch from '../../assets/home/bara-imambara-sketch.jpg'
import canopyBg from '../../assets/home/testimonial-canopy.jpg'

const TESTIMONIALS = [
  {
    initials: 'JY',
    name: 'Jitendra Yadav',
    time: '2 months ago',
    quote:
      'Working with LAA was a seamless experience. Their insights, professional approach and community network are invaluable.',
  },
  {
    initials: 'RV',
    name: 'Rahul Verma',
    time: '3 months ago',
    quote:
      'LAA provides a strong professional platform for architects. The events, networking opportunities and community support are truly valuable.',
  },
  {
    initials: 'AS',
    name: 'Ankit Srivastava',
    time: '4 months ago',
    quote:
      'Being associated with Lucknow Architects Association has been a great professional experience. The organisation continuously works towards the growth of its members.',
  },
  {
    initials: 'JA',
    name: 'Junaid Ahmad',
    time: '2 months ago',
    quote:
      'The team at Lucknow Architects Association helped turn my vision into reality. They offered exceptional guidance and delivered results beyond expectations.',
  },
  {
    initials: 'SS',
    name: 'Shekhar Sharma',
    time: '2 months ago',
    quote:
      'Exceptional experience working with Lucknow Architects Association. Their professionalism and attention to detail are unmatched.',
  },
  {
    initials: 'VM',
    name: 'Vivek Mishra',
    time: '5 months ago',
    quote:
      'The professional environment created by LAA encourages collaboration and knowledge sharing among architects. It is a valuable association for the profession.',
  },
  {
    initials: 'AS',
    name: 'Aditya Singh',
    time: '6 months ago',
    quote:
      'LAA has created a wonderful platform where professionals can connect, exchange ideas and stay updated with developments in the architectural community.',
  },
  {
    initials: 'RK',
    name: 'Rohit Kapoor',
    time: '7 months ago',
    quote:
      'A great association for professionals looking to build meaningful connections and contribute to the architectural community of Lucknow.',
  },
]

const GoldStars = ({ size = 'h-3.5 w-3.5' }) => (
  <div className="flex items-center gap-0.5 text-[#E5A94C]" aria-label="5 out of 5 stars">
    {[0, 1, 2, 3, 4].map((n) => (
      <Star key={n} className={`${size} fill-current`} aria-hidden="true" />
    ))}
  </div>
)

const SideCard = ({ item, onSelect }) => (
  <motion.figure
    layout
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -12 }}
    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
    whileHover={{ y: -5 }}
    onClick={onSelect}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        onSelect()
      }
    }}
    aria-label={`Highlight testimonial from ${item.name}`}
    className="group flex min-h-[290px] cursor-pointer flex-col justify-between rounded-[22px] border border-[#EDE3D1] bg-white p-7 shadow-[0_18px_45px_rgba(20,18,14,0.06)] transition-shadow duration-300 hover:border-[#DEC599] hover:shadow-[0_24px_55px_rgba(179,121,39,0.12)]"
  >
    <div>
      <div className="flex items-center justify-between">
        <GoldStars size="h-3.5 w-3.5" />
        <Quote className="h-7 w-7 fill-[#E6D7BE] text-[#E6D7BE] transition-colors group-hover:fill-[#E5A94C]/65 group-hover:text-[#E5A94C]/65" aria-hidden="true" />
      </div>

      <blockquote className="mt-5 text-[14.5px] leading-[1.7] text-[#35332E]">
        &ldquo;{item.quote}&rdquo;
      </blockquote>
    </div>

    <figcaption className="mt-7 flex items-center gap-3.5 pt-2">
      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#E6DAC4] bg-[#141519] text-[13px] font-bold tracking-wider text-[#F3BE63] shadow-sm transition-transform duration-300 group-hover:scale-105">
        {item.initials}
      </span>
      <div className="min-w-0">
        <span className="block truncate text-[15px] font-bold text-[#141416]">
          {item.name}
        </span>
        <span className="block text-[12px] text-[#7A7469]">{item.time}</span>
      </div>
    </figcaption>
  </motion.figure>
)

const TestimonialsSection = () => {
  const [activeIdx, setActiveIdx] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef(null)

  const total = TESTIMONIALS.length
  const prevIdx = (activeIdx - 1 + total) % total
  const nextIdx = (activeIdx + 1) % total

  const goTo = useCallback(
    (idx) => {
      setActiveIdx((idx + total) % total)
    },
    [total],
  )

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total)
    }, 5500)
    return () => clearInterval(timer)
  }, [isPaused, total])

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
  }
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const diff = touchStartX.current - (e.changedTouches[0]?.clientX ?? touchStartX.current)
    touchStartX.current = null
    if (Math.abs(diff) > 45) {
      goTo(diff > 0 ? activeIdx + 1 : activeIdx - 1)
    }
  }

  const activeItem = TESTIMONIALS[activeIdx]

  return (
    <section
      aria-labelledby="testimonials-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative overflow-hidden border-b border-[#E6DAC4] bg-[#FAF7F2] py-16 sm:py-20 lg:py-24"
    >
      {/* Top-Right Delicate Bara Imambara Architectural Line-Art Sketch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-4%] top-1 hidden w-[56%] max-w-[780px] select-none md:block lg:right-[0%] lg:top-0"
      >
        <img
          src={heritageSketch}
          alt=""
          className="h-auto w-full object-contain opacity-90 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2] via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#FAF7F2] to-transparent" />
      </div>

      {/* Subtle Ambient Architectural Wave Lines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full text-[#C9A670]/16"
        viewBox="0 0 1440 180"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 140 C 260 60, 480 175, 760 110 C 1040 45, 1220 155, 1440 90"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M0 160 C 300 95, 520 185, 820 130 C 1100 80, 1260 165, 1440 120"
          stroke="currentColor"
          strokeWidth="0.9"
        />
      </svg>

      <div className="relative mx-auto max-w-[1440px] px-5 lg:px-10">
        {/* Header Row */}
        <div className="max-w-xl pb-4 md:pb-8">
          <p className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
            <span className="h-[1.5px] w-8 bg-[#C8923E]" aria-hidden="true" />
            Testimonials
          </p>
          <h2
            id="testimonials-heading"
            className="mt-3.5 text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#141416]"
          >
            What Our Community{' '}
            <span className="italic text-[#B37927]">Says</span>
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#57544E]">
            Experiences and thoughts from people connected with the LAA community.
          </p>
        </div>

        {/* 3-Card Spotlight Carousel Stage */}
        <div className="mt-8 grid items-center gap-6 lg:mt-6 lg:grid-cols-12 lg:gap-7">
          {/* Left Side Card (Desktop) */}
          <div className="hidden lg:col-span-3 lg:block">
            <AnimatePresence mode="wait">
              <SideCard
                key={`prev-${prevIdx}`}
                item={TESTIMONIALS[prevIdx]}
                onSelect={() => goTo(prevIdx)}
              />
            </AnimatePresence>
          </div>

          {/* Center Featured Dark Architectural Card */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.figure
                key={`active-${activeIdx}`}
                initial={{ opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[22px] bg-[#141519] p-7 text-white shadow-[0_32px_70px_rgba(14,15,18,0.28)] sm:min-h-[340px] sm:p-10"
              >
                {/* Sculptural Curved Timber Architecture Background */}
                <img
                  src={canopyBg}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-90"
                />

                {/* Smooth Obsidian Left-to-Right Scrim so Quote stays Ultra-Crisp */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#121317] via-[#121317]/88 to-[#121317]/15"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121317]/85 via-transparent to-[#121317]/35"
                />

                {/* Signature Golden Curved Corner Ribbon */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 -right-3 h-16 w-16 rounded-tl-[36px] bg-gradient-to-tl from-[#D99B38] via-[#EFAf4C] to-[#F6CA70] opacity-95"
                  style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
                />

                <div className="relative z-10 max-w-[430px]">
                  {/* Quote Mark + 5 Stars Row */}
                  <div className="flex items-center gap-4">
                    <Quote
                      className="h-9 w-9 fill-[#F3BE63] text-[#F3BE63]"
                      aria-hidden="true"
                    />
                    <GoldStars size="h-4 w-4" />
                  </div>

                  {/* Larger Crisp Editorial Quote */}
                  <blockquote className="mt-5 text-[18px] font-medium leading-[1.58] tracking-[-0.01em] text-white sm:text-[21px]">
                    &ldquo;{activeItem.quote}&rdquo;
                  </blockquote>

                  {/* Short Gold Hairline Divider */}
                  <span
                    aria-hidden="true"
                    className="mt-6 block h-[2px] w-10 bg-[#F3BE63]"
                  />
                </div>

                {/* Author Footer with Vertical Hairline */}
                <figcaption className="relative z-10 mt-6 flex items-center gap-4">
                  <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#F3BE63]/65 bg-[#1B1D23]/95 text-[15px] font-bold tracking-wider text-[#F3BE63] shadow-lg backdrop-blur-sm">
                    {activeItem.initials}
                  </span>
                  <span className="h-9 w-px bg-white/25" aria-hidden="true" />
                  <div>
                    <span className="block text-[17px] font-bold tracking-[-0.01em] text-white">
                      {activeItem.name}
                    </span>
                    <span className="mt-0.5 block text-[13px] text-white/75">
                      {activeItem.time}
                    </span>
                  </div>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Right Side Card (Desktop) */}
          <div className="hidden lg:col-span-3 lg:block">
            <AnimatePresence mode="wait">
              <SideCard
                key={`next-${nextIdx}`}
                item={TESTIMONIALS[nextIdx]}
                onSelect={() => goTo(nextIdx)}
              />
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Centered Navigation Controls */}
        <div className="mt-9 flex items-center justify-center gap-5 sm:gap-6">
          <button
            type="button"
            onClick={() => goTo(activeIdx - 1)}
            aria-label="Previous testimonial"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8CBB4] bg-white/90 text-[#141416] shadow-sm transition-all duration-200 hover:border-[#141416] hover:bg-[#141416] hover:text-[#F3BE63]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Choose testimonial"
          >
            {TESTIMONIALS.map((item, idx) => {
              const isActive = idx === activeIdx
              return (
                <button
                  key={`${item.name}-pill`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View testimonial from ${item.name}`}
                  onClick={() => goTo(idx)}
                  className="py-1.5"
                >
                  <span
                    className={`block h-[4.5px] rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-9 bg-gradient-to-r from-[#D99B38] to-[#F3BE63]'
                        : 'w-5 bg-[#DED3BF] hover:bg-[#C8B89C]'
                    }`}
                  />
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => goTo(activeIdx + 1)}
            aria-label="Next testimonial"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8CBB4] bg-white/90 text-[#141416] shadow-sm transition-all duration-200 hover:border-[#141416] hover:bg-[#141416] hover:text-[#F3BE63]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
