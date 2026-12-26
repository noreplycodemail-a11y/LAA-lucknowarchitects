import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { LEGACY_TIMELINE } from '../../data/siteData'

const LegacyTimeline = () => {
  return (
    <section className="relative bg-[#0E0F12] py-20 text-white lg:py-24">
      <div className="bg-blueprint-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-3 font-mono text-[11.5px] font-medium uppercase tracking-[0.2em] text-[#F3BE63]">
              <span className="h-[1.5px] w-8 bg-[#E5A94C]" aria-hidden="true" />
              Chronicle
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.2vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.025em]">
              Five Decades of{' '}
              <span className="font-serif font-semibold italic text-[#F3BE63]">
                Milestones
              </span>
            </h2>
          </div>

          <Link
            to="/join"
            className="group inline-flex shrink-0 items-center gap-2 border-b-2 border-[#E5A94C] pb-1 text-[13px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:text-[#F3BE63]"
          >
            Join Our Next Chapter
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {LEGACY_TIMELINE.map((item) => (
            <li
              key={item.year}
              className="relative flex flex-col border border-white/12 bg-white/[0.03] p-6 transition-colors hover:border-[#E5A94C]/60"
            >
              <span className="font-serif text-3xl font-semibold italic text-[#F3BE63]">
                {item.year}
              </span>
              <h3 className="mt-4 text-[16.5px] font-bold text-white">{item.title}</h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/70">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default LegacyTimeline
