import { motion } from 'framer-motion'
import heritageSketch from '../../assets/home/bara-imambara-sketch.jpg'

const FACTS = [
  { label: 'Established', value: 'Late 1960s', note: 'Founded by eminent architects' },
  { label: 'Location', value: 'Lucknow, U.P.', note: 'Vibhuti Khand, Gomti Nagar' },
  { label: 'Focus', value: 'Growth & Craft', note: 'Programs & community awards' },
  { label: 'Ethos', value: 'Collaboration', note: 'Individuals & member firms' },
]

const AboutStory = () => {
  return (
    <section
      aria-labelledby="about-laa-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF7F2] via-[#F7F2E8] to-[#FAF7F2] py-20 lg:py-24"
    >
      {/* Subtle Drafting Grid Surface */}
      <div
        aria-hidden="true"
        className="bg-arch-grid-fade pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative mx-auto max-w-[1380px] px-5 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Exact Official Justified Text */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <h2
              id="about-laa-heading"
              className="text-[clamp(2rem,3.4vw,2.95rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#141416]"
            >
              About Lucknow Architects{' '}
              <span className="italic text-[#B37927]">Association (LAA)</span>
            </h2>

            <div className="mt-6 space-y-4 text-justify text-[15px] leading-[1.82] text-[#45433E]">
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
            </div>
          </motion.div>

          {/* Right: Airy Open Editorial Typography + Delicate Heritage Sketch */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col justify-between lg:col-span-6 lg:border-l lg:border-[#E2D5BE] lg:pl-14"
          >
            {/* Giant Faint Watermark Numeral */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 right-0 select-none text-[clamp(5.5rem,10vw,9rem)] font-bold leading-none tracking-[-0.06em] text-[#C8923E]/[0.09]"
            >
              60s
            </span>

            {/* Oversized Minimal Pull Quote */}
            <div className="relative">
              <p className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[#A8752A]">
                <span className="h-[1.5px] w-8 bg-[#C8923E]" aria-hidden="true" />
                Our Philosophy
              </p>

              <blockquote className="mt-5 border-l-2 border-[#D99B38] pl-6 text-[clamp(1.35rem,2.1vw,1.75rem)] font-medium italic leading-[1.45] tracking-[-0.015em] text-[#1D1B18]">
                &ldquo;Architects Inspire Communities — uniting design excellence,
                fellowship, and civic leadership across Lucknow.&rdquo;
              </blockquote>
            </div>

            {/* Clean Hairline 2x2 Key Facts Grid (no boxy cards!) */}
            <div className="relative mt-9 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-[#E2D5BE] py-7">
              {FACTS.map((item) => (
                <div key={item.label}>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#A8752A]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-[20px] font-bold leading-tight tracking-[-0.02em] text-[#141416]">
                    {item.value}
                  </p>
                  <p className="mt-1 text-[12.5px] text-[#6B6559]">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>

            {/* Delicate Sepia-Gold Bara Imambara Architectural Pen Sketch */}
            <div className="relative mt-6 overflow-hidden">
              <img
                src={heritageSketch}
                alt=""
                aria-hidden="true"
                className="h-auto w-full object-contain opacity-95 mix-blend-multiply"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#F9F5ED] to-transparent"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default AboutStory
