import { motion } from 'framer-motion'
import { Award, Clock, MapPin, Users } from 'lucide-react'
import heritageSketch from '../../assets/home/bara-imambara-sketch.jpg'

const FACTS = [
  { no: '01', icon: Clock, label: 'Established', value: 'Late 1960s', note: 'Founded by eminent architects' },
  { no: '02', icon: MapPin, label: 'Location', value: 'Lucknow, U.P.', note: 'Vibhuti Khand, Gomti Nagar' },
  { no: '03', icon: Award, label: 'Focus', value: 'Growth & Craft', note: 'Programs & community awards' },
  { no: '04', icon: Users, label: 'Ethos', value: 'Collaboration', note: 'Individuals & member firms' },
]

const AboutStory = () => {
  return (
    <section
      aria-labelledby="our-philosophy-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF7F2] via-[#F7F2E8] to-[#FAF7F2] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle Drafting Grid Surface */}
      <div
        aria-hidden="true"
        className="bg-arch-grid-fade pointer-events-none absolute inset-0 opacity-60"
      />
      {/* Seamless Watermark Heritage Sketch Behind Section Content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        style={{
          maskImage:
            'radial-gradient(ellipse 72% 68% at 50% 55%, black 32%, transparent 98%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 72% 68% at 50% 55%, black 32%, transparent 98%)',
        }}
      >
        <img
          src={heritageSketch}
          alt=""
          className="w-[95%] max-w-[1080px] object-contain opacity-[0.22] brightness-[1.06] contrast-[1.08] mix-blend-multiply"
        />
      </div>
      {/* Faint Watermark Numeral */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-8 hidden select-none text-[clamp(5.5rem,10vw,9.5rem)] font-bold leading-none tracking-[-0.06em] text-[#C8923E]/[0.08] md:block"
      >
        60s
      </span>

      <div className="relative mx-auto max-w-[1380px] px-5 lg:px-10">
        {/* Full-Width Our Philosophy Heading + Quote */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
            <span className="h-[1.5px] w-8 bg-[#C8923E]" aria-hidden="true" />
            Lucknow Architects Association
          </p>

          <h2
            id="our-philosophy-heading"
            className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#141416]"
          >
            Our <span className="italic text-[#B37927]">Philosophy</span>
          </h2>

          <span
            aria-hidden="true"
            className="mt-4 block h-[2px] w-14 bg-gradient-to-r from-[#D99B38] to-[#F3BE63]"
          />

          <blockquote className="mt-5 text-[clamp(1.2rem,1.9vw,1.55rem)] font-medium leading-[1.48] tracking-[-0.015em] text-[#1D1B18]">
            &ldquo;Architects Inspire Communities — uniting design excellence,
            fellowship, and civic leadership across Lucknow.&rdquo;
          </blockquote>
        </motion.div>

        {/* Full-Width Justified Official Paragraphs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 space-y-4 text-justify text-[15.5px] leading-[1.85] text-[#45433E]"
        >
          <p>
            The Lucknow Architects Association (LAA) was established in late
            sixties, by a group of eminent architects to provide platform for
            empowering professionals working in the built environment in
            professional growth, business development and networking, and
            leadership in our community. Since its establishment, the
            organization has grown both physically, with increasing membership
            of individual members and member firms, but also influentially in
            the community through its programs, networking opportunities, and
            community awards. The growth of our organization is the direct
            result of the dedication and hard work of the past Board of
            Directors, Advisory Council, and countless number of other
            volunteers who have given their vision, time and efforts through
            the years.
          </p>
          <p>
            We are committed to strengthening our members’ visibility by
            providing networking opportunities with key decision makers in the
            City. In addition, we are working hard to increase our services and
            benefits for individual members as well as member firms.
          </p>
          <p>
            LAA offers a common platform for collaboration among individuals and
            firms in Architectural fraternity, building professionals. We are
            committed to providing our members with the tools and resources they
            need to be successful in their careers and businesses.
          </p>
        </motion.div>

        {/* Full-Width 4-Column Interactive Animated Stats Strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {FACTS.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white/80 p-6 shadow-[0_10px_28px_rgba(68,51,24,0.04)] backdrop-blur-sm transition-[border-color,box-shadow,background-color] duration-300 hover:border-[#D99B38] hover:bg-white hover:shadow-[0_22px_48px_rgba(179,121,39,0.16)]"
              >
                {/* Top Left-to-Right Gold Reveal Bar */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />

                {/* Soft Diagonal Sheen Sweep */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#F3BE63]/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[380%]"
                />

                {/* Giant Faint Watermark Number */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-2 select-none text-[52px] font-extrabold leading-none tracking-[-0.06em] text-[#B37927]/[0.06] transition-all duration-500 group-hover:-translate-x-1 group-hover:translate-y-1 group-hover:text-[#B37927]/[0.15]"
                >
                  {item.no}
                </span>

                {/* Bottom-Right Diagonal Amber Wedge */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 bg-gradient-to-tl from-[#B87D24] via-[#DFA243] to-[#F3BE63] opacity-55 transition-all duration-300 group-hover:h-8 group-hover:w-8 group-hover:opacity-100"
                  style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
                />

                <div className="relative flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E4D8C1] bg-[#FAF4E8] text-[#9E6C22] transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:border-[#141416] group-hover:bg-[#141416] group-hover:text-[#F3BE63]">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#A8752A]">
                    {item.label}
                  </p>
                </div>

                <p className="relative mt-5 text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#141416] transition-colors duration-300 group-hover:text-[#9A6820]">
                  {item.value}
                </p>

                <span
                  aria-hidden="true"
                  className="relative mt-2.5 block h-[1.5px] w-8 bg-[#D99B38] transition-all duration-500 group-hover:w-16"
                />

                <p className="relative mt-2.5 text-[13px] text-[#6B6559] transition-colors duration-300 group-hover:text-[#3A3731]">
                  {item.note}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default AboutStory
