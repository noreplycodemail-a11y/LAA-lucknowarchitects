import { motion } from 'framer-motion'
import rumiDarwazaAbout from '../../assets/about/rumi-darwaza-about.webp'

const AboutStory = () => {
  return (
    <section
      aria-labelledby="about-laa-heading"
      className="relative overflow-hidden bg-[#FAF7F2] py-20 lg:py-24"
    >
      {/* Subtle Blueprint Circle Accent */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[340px] w-[340px] text-[#C9A670]/22"
        viewBox="0 0 340 340"
        fill="none"
      >
        <circle cx="170" cy="170" r="110" stroke="currentColor" strokeWidth="1" />
        <circle cx="170" cy="170" r="160" stroke="currentColor" strokeWidth="0.75" />
      </svg>

      <div className="relative mx-auto max-w-[1380px] px-5 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Exact Official Text */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2
              id="about-laa-heading"
              className="text-[clamp(2rem,3.4vw,2.95rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#141416]"
            >
              About Lucknow Architects{' '}
              <span className="italic text-[#B37927]">Association (LAA)</span>
            </h2>

            <div className="mt-6 space-y-4 text-justify text-[15px] leading-[1.8] text-[#45433E]">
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

          {/* Right: Real Rumi Darwaza Photograph — full uncropped frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[520px]"
          >
            {/* Offset Gold Hairline Frame Behind */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3.5 -right-3.5 hidden h-full w-full border border-[#D9B981]/65 sm:block"
            />
            <div className="relative overflow-hidden border border-[#E4D8C1] bg-white p-3 shadow-[0_24px_55px_rgba(20,18,14,0.1)]">
              <div className="relative overflow-hidden bg-[#F2ECE1]">
                <img
                  src={rumiDarwazaAbout}
                  alt="Rumi Darwaza, Lucknow"
                  loading="lazy"
                  className="block h-auto w-full"
                />
              </div>
              {/* Metallic Gold Plaque */}
              <div className="mt-3.5 flex items-center justify-between border-t border-[#F0E8D9] px-1 pt-3">
                <div>
                  <span className="block text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#B37927]">
                    Established
                  </span>
                  <span className="mt-0.5 block text-[15px] font-bold italic text-[#141416]">
                    In the Late Sixties
                  </span>
                </div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#7A756B]">
                  Rumi Darwaza · Lucknow
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default AboutStory
