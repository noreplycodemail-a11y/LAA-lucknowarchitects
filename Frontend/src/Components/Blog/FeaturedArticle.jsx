import { ArrowRight, Clock } from 'lucide-react'
import { EXTENDED_JOURNAL_POSTS } from '../../data/siteData'

const FeaturedArticle = ({ onRead }) => {
  const lead = EXTENDED_JOURNAL_POSTS[0]

  return (
    <section className="bg-[#FAF8F4] pb-12 pt-16 lg:pt-20">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <article className="grid overflow-hidden border border-[#E6DDD0] bg-white lg:grid-cols-12">
          <div className="lg:col-span-7">
            <img
              src={lead.image}
              alt={lead.title}
              width={1100}
              height={700}
              className="h-full min-h-[280px] w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-8 lg:col-span-5 lg:p-12">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B87D24]">
              Featured Essay · {lead.category}
            </p>
            <h2 className="mt-3 text-[clamp(1.6rem,2.6vw,2.2rem)] font-extrabold leading-tight tracking-tight text-[#0E0F12]">
              {lead.title}
            </h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-[#5A5E6A]">
              {lead.excerpt}
            </p>
            <div className="mt-5 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6A6E7A]">
              <span>{lead.date}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {lead.readTime}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onRead(lead)}
              className="group mt-7 inline-flex min-h-[48px] w-fit items-center gap-2 bg-[#0E0F12] px-6 text-[12.5px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#B87D24]"
            >
              Read Full Essay
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    </section>
  )
}

export default FeaturedArticle
