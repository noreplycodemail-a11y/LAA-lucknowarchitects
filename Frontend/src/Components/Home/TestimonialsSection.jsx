import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'

const TESTIMONIALS = [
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

const TestimonialsSection = () => {
  const trackRef = useRef(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  const scrollStep = useCallback((dir) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector('[data-quote-card]')
    const step = card ? card.getBoundingClientRect().width + 24 : 380
    const maxScroll = track.scrollWidth - track.clientWidth

    if (dir > 0 && track.scrollLeft >= maxScroll - 8) {
      track.scrollTo({ left: 0, behavior: 'smooth' })
    } else if (dir < 0 && track.scrollLeft <= 8) {
      track.scrollTo({ left: maxScroll, behavior: 'smooth' })
    } else {
      track.scrollBy({ left: dir * step, behavior: 'smooth' })
    }
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const onScroll = () => {
      const card = track.querySelector('[data-quote-card]')
      const step = card ? card.getBoundingClientRect().width + 24 : 380
      setActiveIdx(
        Math.max(0, Math.min(TESTIMONIALS.length - 1, Math.round(track.scrollLeft / step)))
      )
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => track.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (isHovered) return
    const t = setInterval(() => scrollStep(1), 5500)
    return () => clearInterval(t)
  }, [isHovered, scrollStep])

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-b border-[#E3D8C6] bg-[#F0EAE0] py-14 sm:py-20 lg:py-24"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="mx-auto max-w-[1380px] px-5 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
              <span className="h-[1.5px] w-8 bg-[#C8923E]" aria-hidden="true" />
              Testimonials
            </p>
            <h2
              id="testimonials-heading"
              className="mt-3.5 text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#141416]"
            >
              What Our Community{' '}
              <span className="italic text-[#B37927]">Says</span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#57544E]">
              Experiences and thoughts from people connected with the LAA community.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollStep(-1)}
              aria-label="Previous testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4C7B2] bg-white text-[#141416] transition-colors hover:border-[#141416] hover:bg-[#141416] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollStep(1)}
              aria-label="Next testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4C7B2] bg-white text-[#141416] transition-colors hover:border-[#141416] hover:bg-[#141416] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel */}
        <div
          ref={trackRef}
          className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {TESTIMONIALS.map((item, idx) => (
            <motion.figure
              key={`${item.name}-${idx}`}
              data-quote-card
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.2) }}
              className="flex w-[90%] shrink-0 snap-start flex-col justify-between rounded-xl border border-[#E6DAC4] bg-white p-6 shadow-[0_12px_30px_rgba(20,18,14,0.04)] sm:w-[48%] sm:p-8 lg:w-[calc(33.333%-16px)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="text-[14px] tracking-[0.14em] text-[#D99B38]"
                    aria-label="5 out of 5 stars"
                  >
                    ★★★★★
                  </span>
                  <Quote className="h-6 w-6 text-[#E5D7BF]" aria-hidden="true" />
                </div>

                <blockquote className="mt-5 text-[15px] leading-[1.75] text-[#45433E]">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-7 flex items-center gap-3.5 border-t border-[#F0E9DC] pt-5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#121316] text-[13px] font-bold tracking-wider text-[#F3BE63]">
                  {item.initials}
                </span>
                <div>
                  <span className="block text-[15px] font-bold text-[#141416]">
                    {item.name}
                  </span>
                  <span className="block text-[12px] text-[#7A756B]">
                    {item.time}
                  </span>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Minimal Progress Dots */}
        <div className="mt-5 flex items-center justify-center gap-2">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={`${item.name}-dot`}
              type="button"
              aria-label={`View testimonial from ${item.name}`}
              onClick={() => {
                const track = trackRef.current
                const card = track?.querySelector('[data-quote-card]')
                const step = card ? card.getBoundingClientRect().width + 24 : 380
                track?.scrollTo({ left: idx * step, behavior: 'smooth' })
              }}
              className="py-1"
            >
              <span
                className={`block h-[2.5px] transition-all duration-300 ${
                  activeIdx === idx ? 'w-8 bg-[#141416]' : 'w-4 bg-[#D4C7B2]'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
