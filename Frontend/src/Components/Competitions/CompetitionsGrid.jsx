import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Trophy } from 'lucide-react'
import awadhiArches from '../../assets/awadhi-arches.jpg'
import courtyardProject from '../../assets/courtyard-project.jpg'
import studioEditorial from '../../assets/studio-editorial.jpg'
import heroFestival from '../../assets/hero-festival.jpg'
import baraImambara from '../../assets/bara-imambara.jpg'
import heroAwards from '../../assets/hero-awards.jpg'

const CATEGORIES = ['All', 'Architecture', 'Design & Model', 'Academic', 'Visual Arts']

const COMPETITIONS = [
  {
    id: 'reclaiming-lost-spaces',
    no: '01',
    category: 'Architecture',
    title: 'Architecture Design Competition : Reclaiming lost spaces',
    subtitle: 'Adaptive urban thinking to transform underused civic pockets into vibrant public realms.',
    image: awadhiArches,
  },
  {
    id: 'reimagining-waste-bins',
    no: '02',
    category: 'Design & Model',
    title: 'Re-imagining Waste Bins Competition',
    subtitle: 'Product & street-furniture concepts combining functionality, cleanliness, and civic aesthetics.',
    image: courtyardProject,
  },
  {
    id: 'model-making',
    no: '03',
    category: 'Design & Model',
    title: 'Model Making Competition: A tribute to legends',
    subtitle: 'Physical architectural model craft celebrating pioneering masters and enduring forms.',
    image: studioEditorial,
  },
  {
    id: 'best-thesis',
    no: '04',
    category: 'Academic',
    title: 'Best Thesis',
    subtitle: 'Recognizing outstanding final-year architectural thesis projects under LAF.',
    image: heroFestival,
  },
  {
    id: 'art-contest',
    no: '05',
    category: 'Visual Arts',
    title: 'Art Contest',
    subtitle: 'Sketches, paintings, and visual interpretations inspired by architecture and the city.',
    image: baraImambara,
  },
  {
    id: 'photography-contest',
    no: '06',
    category: 'Visual Arts',
    title: 'Photography Contest',
    subtitle: 'Capturing light, heritage geometry, craft, and contemporary spaces across the built environment.',
    image: heroAwards,
  },
]

const CompetitionsGrid = () => {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? COMPETITIONS
      : COMPETITIONS.filter((c) => c.category === activeCategory)

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF7F2] via-[#F5EFE4] to-[#FAF7F2] py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="bg-arch-grid-fade pointer-events-none absolute inset-0 opacity-65"
      />

      <div className="relative mx-auto max-w-[1380px] px-5 lg:px-10">
        {/* Single-Line Filter Bar (no duplicate heading below banner) */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4D8C1] pb-6">
          <div
            role="tablist"
            aria-label="Filter competitions by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`whitespace-nowrap rounded-full border px-4 py-2 text-[12px] font-bold uppercase tracking-[0.1em] transition-all duration-200 ${
                    isActive
                      ? 'border-[#141416] bg-[#141416] text-[#F3BE63] shadow-sm'
                      : 'border-[#DCCFB8] bg-white text-[#57544E] hover:border-[#D99B38] hover:text-[#141416]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A7469] tabular-nums">
            Showing {filtered.length} of {COMPETITIONS.length}
          </span>
        </div>

        {/* 3-Column Luxury Competition Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {filtered.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white shadow-[0_14px_36px_rgba(20,18,14,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D99B38] hover:shadow-[0_26px_55px_rgba(179,121,39,0.14)]"
            >
              {/* Top Animated Gold Rule */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24] transition-transform duration-500 group-hover:scale-x-100"
              />

              {/* Crisp 16:10 Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECE5D8]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0F12]/55 via-transparent to-transparent"
                />
                <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#121316]/88 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#F3BE63] backdrop-blur-sm">
                  <Trophy className="h-3 w-3" aria-hidden="true" />
                  {item.category}
                </span>
                <span className="absolute bottom-3 right-3.5 text-[12px] font-bold tracking-[0.2em] text-white/90">
                  {item.no}
                </span>
              </div>

              {/* Card Copy */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-[18.5px] font-bold leading-snug tracking-[-0.015em] text-[#141416] transition-colors group-hover:text-[#A8752A]">
                    {item.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="mt-3 block h-[1.5px] w-10 bg-[#D99B38] transition-all duration-300 group-hover:w-16"
                  />
                  <p className="mt-3 text-[14px] leading-[1.7] text-[#57544E]">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#EFE7D8] pt-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#141416] transition-colors hover:text-[#A8752A]"
                  >
                    Request Brief
                    <ArrowUpRight className="h-4 w-4 text-[#C8923E]" aria-hidden="true" />
                  </Link>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A8F7C]">
                    LAA · LAF
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Secretariat Brief Inquiry Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#2B2A27] bg-[#121316] p-7 text-white shadow-[0_24px_55px_rgba(14,15,18,0.18)] sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F3BE63]">
              Competition Inquiries
            </p>
            <h3 className="mt-1.5 text-[21px] font-bold text-white">
              Need the latest competition brief or submission guidelines?
            </h3>
            <p className="mt-1 text-[14px] text-white/70">
              Reach out to the LAA Secretariat for updated schedules, eligibility, and entry rules.
            </p>
          </div>
          <Link
            to="/contact"
            className="group inline-flex h-[48px] shrink-0 items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#E5A94C] to-[#F3BE63] px-6 text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#141416] transition-all hover:brightness-105"
          >
            <span>Contact Secretariat</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default CompetitionsGrid
