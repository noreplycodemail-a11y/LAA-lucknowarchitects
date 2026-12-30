import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Calendar, User } from 'lucide-react'
import futureArchImg from '../../assets/blog/future-architecture.webp'
import redefiningArchImg from '../../assets/blog/redefining-architecture.webp'
import aiArchImg from '../../assets/blog/ai-architecture.webp'
import materialsImg from '../../assets/blog/building-materials-editorial.jpg'
import skylineSketch from '../../assets/home/journal-skyline-sketch.jpg'

const OFFICIAL_BLOGS = [
  {
    id: 'future-innovation',
    no: '01',
    tag: 'Architects',
    author: 'LAA',
    date: '31 Jan 2025',
    title: 'The Future of Architecture: Embracing Innovation and Sustainability',
    excerpt:
      'Architecture is evolving at an unprecedented pace, blending cutting-edge technology with sustainable design principles.',
    image: futureArchImg,
  },
  {
    id: 'redefining-trends',
    no: '02',
    tag: 'Architects',
    author: 'LAA',
    date: '31 Jan 2025',
    title: 'Redefining Architecture: Trends Shaping the Built Environment',
    excerpt:
      'Architecture is not just about designing buildings; it is about shaping the way people live, work, and interact with their surroundings.',
    image: redefiningArchImg,
  },
  {
    id: 'role-of-ai',
    no: '03',
    tag: 'Architects',
    author: 'LAA',
    date: '31 Jan 2025',
    title: 'The Role of AI in Modern Architecture',
    excerpt:
      'From design optimization to predictive analytics, AI-powered tools are enhancing efficiency, creativity, and sustainability.',
    image: aiArchImg,
  },
  {
    id: 'building-materials',
    no: '04',
    tag: 'Architects',
    author: 'LAA',
    date: '31 Jan 2025',
    title: 'The Future of Building Materials in Architecture',
    excerpt:
      'Innovative building materials are emerging to enhance sustainability, durability, and efficiency across modern construction.',
    image: materialsImg,
  },
]

const JournalSection = () => {
  return (
    <section
      aria-labelledby="journal-heading"
      className="relative overflow-hidden border-t border-[#E6DAC4] bg-gradient-to-b from-[#F8F3EA] via-[#F2EADF] to-[#F8F3EA] py-16 sm:py-22 lg:py-26"
    >
      {/* Top Ornamental Centered Gold Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 flex justify-center"
      >
        <span className="h-[2px] w-44 bg-gradient-to-r from-transparent via-[#D99B38] to-transparent" />
      </div>

      {/* Subtle Drafting Grid Surface */}
      <div
        aria-hidden="true"
        className="bg-arch-grid-fade pointer-events-none absolute inset-0 opacity-70"
      />

      {/* Top-Right Bespoke Sustainable Skyline Architectural Sketch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-4%] top-0 hidden w-[56%] max-w-[780px] select-none md:block lg:right-[0%]"
      >
        <img
          src={skylineSketch}
          alt=""
          className="h-auto w-full object-contain opacity-90 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F8F3EA] via-[#F8F3EA]/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F4EFE5] to-transparent" />
      </div>

      {/* Warm Ambient Gold Corner Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-[340px] w-[340px] rounded-full bg-[#E5A94C]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-16 h-[300px] w-[300px] rounded-full bg-[#C8923E]/12 blur-3xl"
      />

      {/* Subtle Bottom-Left Compass Crosshair Arcs */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[340px] w-[340px] text-[#B37927]/[0.14]"
        viewBox="0 0 340 340"
        fill="none"
      >
        <circle cx="170" cy="170" r="110" stroke="currentColor" strokeWidth="1" />
        <circle cx="170" cy="170" r="158" stroke="currentColor" strokeWidth="0.7" strokeDasharray="5 7" />
        <line x1="0" y1="170" x2="340" y2="170" stroke="currentColor" strokeWidth="0.6" strokeDasharray="5 6" />
        <line x1="170" y1="0" x2="170" y2="340" stroke="currentColor" strokeWidth="0.6" strokeDasharray="5 6" />
      </svg>

      {/* Subtle Vertical Margin Watermark on Wide Screens */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-1/2 hidden -translate-y-1/2 -rotate-90 select-none text-[10px] font-bold uppercase tracking-[0.34em] text-[#9A7A4A]/45 2xl:block"
      >
        LAA · Architectural Journal
      </span>

      <div className="relative mx-auto max-w-[1380px] px-5 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#EAE4D9] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
              <span className="h-[1.5px] w-8 bg-[#C8923E]" aria-hidden="true" />
              Blogs & Articles
            </p>
            <h2
              id="journal-heading"
              className="mt-3.5 text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#141416]"
            >
              Ideas, Insights &{' '}
              <span className="italic text-[#B37927]">Perspectives</span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#57544E]">
              Stay informed with the latest articles, architectural perspectives and
              community updates from LAA.
            </p>
          </div>

          <Link
            to="/blog"
            className="group relative inline-flex h-[48px] w-fit shrink-0 items-center gap-3 overflow-hidden bg-[#1D1D1E] px-7 text-[12.5px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#111112]"
          >
            <span>View All Articles</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 h-3.5 w-3.5 bg-gradient-to-tl from-[#D99B38] via-[#E5A94C] to-[#F3BE63]"
              style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
            />
          </Link>
        </div>

        {/* 2x2 Luxury Editorial Split-Square Grid — ZERO Image Cropping */}
        <div className="mt-11 grid gap-7 lg:grid-cols-2">
          {OFFICIAL_BLOGS.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative grid overflow-hidden border border-[#E6DAC4] bg-[#FAF7F2] transition-all duration-300 hover:-translate-y-1 hover:border-[#D99B38] hover:bg-white hover:shadow-[0_22px_50px_rgba(20,18,14,0.09)] sm:grid-cols-12"
            >
              {/* Top Metallic Gold Reveal Bar */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2.5px] bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              {/* Bottom-Right Diagonal Amber Corner Wedge */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 z-20 h-5 w-5 bg-gradient-to-tl from-[#B87D24] via-[#DFA243] to-[#F3BE63] opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
              />

              {/* Left: TRUE 1:1 Square Matted Photo — full image visible, zero clipping */}
              <div className="bg-white p-2.5 sm:col-span-5 sm:flex sm:items-center sm:p-3">
                <div className="relative aspect-square w-full overflow-hidden bg-[#EAE4D9]">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    width={1024}
                    height={1024}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 bg-[#121316]/88 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F3BE63] backdrop-blur-sm">
                    {post.tag}
                  </span>
                </div>
              </div>

              {/* Right: Calm Editorial Typography */}
              <div className="relative flex flex-col justify-between p-5 sm:col-span-7 sm:p-7">
                {/* Giant Faint Issue Numeral */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-2 select-none text-[46px] font-extrabold leading-none tracking-[-0.06em] text-[#B37927]/[0.07] sm:text-[64px]"
                >
                  {post.no}
                </span>

                <div className="relative">
                  <div className="flex items-center gap-4 text-[11.5px] font-medium text-[#7A756B]">
                    <span className="inline-flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-[#B37927]" aria-hidden="true" />
                      {post.author}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#B37927]" aria-hidden="true" />
                      {post.date}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-[19px] font-bold leading-[1.28] tracking-[-0.015em] text-[#141416] transition-colors group-hover:text-[#A8752A]">
                    <Link to="/blog" className="focus:outline-none">
                      <span className="absolute inset-0" aria-hidden="true" />
                      {post.title}
                    </Link>
                  </h3>

                  <span
                    aria-hidden="true"
                    className="mt-3.5 block h-[1.5px] w-9 bg-[#D99B38] transition-all duration-300 group-hover:w-16"
                  />

                  <p className="mt-3.5 text-[13.5px] leading-[1.7] text-[#55524B]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="relative mt-6 flex items-center justify-between border-t border-[#E6DAC4] pt-4">
                  <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[#141416] transition-colors group-hover:text-[#A8752A]">
                    Read Article
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-[11px] font-bold tracking-[0.18em] text-[#B37927]">
                    {post.no}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default JournalSection
