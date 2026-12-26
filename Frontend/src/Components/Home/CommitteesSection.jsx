import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { COMMITTEES } from '../../data/siteData'

const CommitteesSection = () => {
  return (
    <section
      aria-labelledby="committees-heading"
      className="border-y border-[#E6DDD0] bg-[#F2ECE1] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-3 font-mono text-[11.5px] font-medium uppercase tracking-[0.2em] text-[#B87D24]">
              <span className="h-[1.5px] w-8 bg-[#B87D24]" aria-hidden="true" />
              Institutional Structure
            </p>
            <h2
              id="committees-heading"
              className="mt-3 text-[clamp(1.85rem,3vw,2.6rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0E0F12]"
            >
              Specialized Committees Driving{' '}
              <span className="font-serif font-semibold italic text-[#B87D24]">
                Impact
              </span>
            </h2>
          </div>

          <p className="max-w-md text-[14.5px] leading-relaxed text-[#4E525D]">
            Dedicated member committees coordinate education, policy advocacy, social
            responsibility (LSR), cultural exhibitions, sports, and community welfare.
          </p>
        </div>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {COMMITTEES.map((committee) => (
            <li key={committee.code}>
              <Link
                to="/team#committees"
                className="group flex h-full items-center justify-between gap-3 border border-[#DDD2C0] bg-[#FAF8F4] px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E0F12] hover:bg-[#0E0F12] hover:text-white"
              >
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#B87D24] group-hover:text-[#F3BE63]">
                    {committee.code} · {committee.tag}
                  </span>
                  <span className="mt-1 block truncate text-[14.5px] font-bold text-[#111216] group-hover:text-white">
                    {committee.name}
                  </span>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#8A8E9A] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F3BE63]"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default CommitteesSection
