import { Award } from 'lucide-react'
import { AWARD_CATEGORIES } from '../../data/siteData'

const AwardsShowcase = () => {
  return (
    <section className="border-t border-[#E6DDD0] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="border-b border-[#E6DDD0] pb-6">
          <p className="inline-flex items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.2em] text-[#B87D24]">
            <span className="h-[1.5px] w-8 bg-[#E5A94C]" aria-hidden="true" />
            Annual Honours
          </p>
          <h2 className="mt-3 text-[clamp(1.85rem,3vw,2.6rem)] font-extrabold tracking-[-0.025em] text-[#0E0F12]">
            LAA Excellence Award{' '}
            <span className="font-serif font-semibold italic text-[#B87D24]">
              Categories
            </span>
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AWARD_CATEGORIES.map((aw) => (
            <article
              key={aw.code}
              className="border border-[#E6DDD0] bg-[#FAF8F4] p-7 transition-colors hover:border-[#E5A94C]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#B87D24]">
                  {aw.code}
                </span>
                <Award className="h-5 w-5 text-[#B87D24]" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-[19px] font-bold text-[#0E0F12]">{aw.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#5A5E6A]">{aw.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AwardsShowcase
