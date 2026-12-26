import { motion } from 'framer-motion'
import { Briefcase, CalendarDays, Scale, Users } from 'lucide-react'
import { MEDIA } from '../../data/siteData'

const BENEFITS = [
  {
    code: '01',
    icon: Users,
    title: 'Network',
    description: 'Meet architects, designers and industry partners across the city.',
  },
  {
    code: '02',
    icon: CalendarDays,
    title: 'Events',
    description: 'Take part in gatherings, exhibitions and professional programs.',
  },
  {
    code: '03',
    icon: Briefcase,
    title: 'Careers',
    description: 'Find or offer jobs and internships within the community.',
  },
  {
    code: '04',
    icon: Scale,
    title: 'Support',
    description: 'Access acts, by-laws and a grievance channel when you need it.',
  },
]

const WhyLAASection = () => {
  return (
    <section
      aria-labelledby="why-laa-heading"
      className="relative overflow-hidden bg-[#0E0F12] py-14 text-white sm:py-20 lg:py-28"
    >
      {/* Vivid Architectural Heritage Courtyard Night Background (fixed subtle depth) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat md:bg-fixed"
        style={{
          backgroundImage: `url(${MEDIA.heroAwards})`,
          filter: 'brightness(1.08) contrast(1.06)',
        }}
      />
      {/* Lighter balanced dark scrim — keeps courtyard architecture richly visible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E0F12]/65 via-[#0E0F12]/40 to-[#0E0F12]/68"
      />

      <div className="relative mx-auto max-w-[1380px] px-5 lg:px-10">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#F3BE63]">
            <span className="h-[1.5px] w-8 bg-[#E5A94C]" aria-hidden="true" />
            Why LAA
          </p>
          <h2
            id="why-laa-heading"
            className="mt-3.5 text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white"
          >
            What You Get as a{' '}
            <span className="italic text-[#F3BE63]">Member</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/18 bg-[#0E0F12]/58 p-6 backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:border-[#F3BE63] sm:p-7"
              >
                {/* Smooth Rising Golden-Amber Color Overlay on Hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 translate-y-full bg-gradient-to-tr from-[#B0741D] via-[#DC9E3C] to-[#F5CB76] opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-95"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#E5A94C]/45 bg-[#E5A94C]/12 text-[#F3BE63] transition-colors duration-300 group-hover:border-[#111216]/25 group-hover:bg-[#111216] group-hover:text-[#F3BE63]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="text-[11.5px] font-bold tracking-[0.18em] text-white/45 transition-colors duration-300 group-hover:text-[#141416]/75">
                      {item.code}
                    </span>
                  </div>

                  <h3 className="mt-8 text-[22px] font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-[#111216]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.7] text-white/75 transition-colors duration-300 group-hover:text-[#1A1814]">
                    {item.description}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="relative z-10 mt-8 block h-[2px] w-8 bg-[#E5A94C]/75 transition-all duration-300 group-hover:w-full group-hover:bg-[#111216]"
                />
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WhyLAASection
