import { Award } from 'lucide-react'
import { LEADERSHIP_TEAM } from '../../data/siteData'

const OfficeBearers = () => {
  const [president, ...rest] = LEADERSHIP_TEAM

  return (
    <section id="office-bearers" className="bg-[#FAF8F4] py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="border-b border-[#E6DDD0] pb-6">
          <p className="inline-flex items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.2em] text-[#B87D24]">
            <span className="h-[1.5px] w-8 bg-[#E5A94C]" aria-hidden="true" />
            Governance
          </p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.2vw,2.75rem)] font-extrabold tracking-[-0.025em] text-[#0E0F12]">
            Office{' '}
            <span className="font-serif font-semibold italic text-[#B87D24]">
              Bearers
            </span>
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <article className="relative overflow-hidden bg-[#0E0F12] p-8 text-white lg:col-span-4">
            <div className="bg-blueprint-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F3BE63]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                {president.role}
              </span>
              <div className="mt-6 aspect-[4/4.4] w-44 overflow-hidden border border-[#E5A94C]/50 bg-[#F3EFE8]">
                <img
                  src={president.photo}
                  alt={president.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <h3 className="mt-6 text-[25px] font-extrabold">{president.name}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-white/75">
                {president.focus}
              </p>
            </div>
          </article>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {rest.map((m) => (
              <article
                key={m.name}
                className="flex flex-col justify-between border border-[#E6DDD0] bg-white p-6 transition-colors hover:border-[#E5A94C]"
              >
                <div>
                  <div className="aspect-[4/4.2] w-full overflow-hidden border border-[#E6DDD0] bg-[#F3EFE8]">
                    <img
                      src={m.photo}
                      alt={m.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <p className="mt-5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#B87D24]">
                    {m.role}
                  </p>
                  <h3 className="mt-1 text-[17.5px] font-bold text-[#0E0F12]">{m.name}</h3>
                </div>
                <p className="mt-4 border-t border-[#F0EAE0] pt-3 text-[13px] text-[#5A5E6A]">
                  {m.focus}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default OfficeBearers
