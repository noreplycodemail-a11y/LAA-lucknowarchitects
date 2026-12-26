import { IMPACT_STATS } from '../../data/siteData'

const ImpactStats = () => {
  return (
    <section
      aria-label="Association key metrics"
      className="relative border-b border-[#E6DDD0] bg-white"
    >
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <dl className="grid grid-cols-1 divide-y divide-[#E6DDD0] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {IMPACT_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`group relative py-9 sm:px-7 ${
                idx % 2 === 1 ? 'sm:border-l sm:border-[#E6DDD0]' : ''
              } ${idx >= 2 ? 'sm:border-t sm:border-[#E6DDD0] lg:border-t-0' : ''} lg:first:pl-0 lg:last:pr-0`}
            >
              <span
                className="font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#B87D24]"
                aria-hidden="true"
              >
                0{idx + 1} / Metric
              </span>
              <dd className="mt-2 font-serif text-[clamp(2.4rem,3.6vw,3.3rem)] font-semibold leading-none tracking-tight text-[#0E0F12] tabular-nums">
                {stat.value}
              </dd>
              <dt className="mt-3 text-[14px] font-bold uppercase tracking-[0.06em] text-[#1A1C22]">
                {stat.label}
              </dt>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#5A5E6A]">
                {stat.detail}
              </p>
              <span
                className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#E5A94C] transition-all duration-300 group-hover:w-full"
                aria-hidden="true"
              />
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default ImpactStats
