import { CheckCircle2 } from 'lucide-react'
import { MEMBERSHIP_TIERS } from '../../data/siteData'

const MembershipTiers = () => {
  return (
    <section id="benefits" className="bg-[#FAF8F4] py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="border-b border-[#E6DDD0] pb-6">
          <p className="inline-flex items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.2em] text-[#B87D24]">
            <span className="h-[1.5px] w-8 bg-[#E5A94C]" aria-hidden="true" />
            Membership Categories
          </p>
          <h2 className="mt-3 text-[clamp(1.85rem,3vw,2.6rem)] font-extrabold tracking-[-0.025em] text-[#0E0F12]">
            Choose Your LAA{' '}
            <span className="font-serif font-semibold italic text-[#B87D24]">
              Tier
            </span>
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {MEMBERSHIP_TIERS.map((tier) => (
            <article
              key={tier.name}
              className={`flex flex-col justify-between border p-8 ${
                tier.featured
                  ? 'border-[#E5A94C] bg-[#0E0F12] text-white'
                  : 'border-[#E6DDD0] bg-white text-[#111216]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-[10.5px] uppercase tracking-[0.16em] ${
                      tier.featured ? 'text-[#F3BE63]' : 'text-[#B87D24]'
                    }`}
                  >
                    {tier.badge}
                  </span>
                  <span
                    className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${
                      tier.featured
                        ? 'bg-[#E5A94C]/15 text-[#F3BE63]'
                        : 'bg-[#FAF8F4] text-[#5A5E6A]'
                    }`}
                  >
                    {tier.fee}
                  </span>
                </div>
                <h3 className="mt-4 text-[24px] font-bold">{tier.name}</h3>
                <p
                  className={`mt-2.5 text-[14px] leading-relaxed ${
                    tier.featured ? 'text-white/75' : 'text-[#5A5E6A]'
                  }`}
                >
                  {tier.eligibility}
                </p>

                <ul className="mt-6 space-y-3 border-t border-current/12 pt-6">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[13.5px]">
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          tier.featured ? 'text-[#E5A94C]' : 'text-[#B87D24]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className={tier.featured ? 'text-white/85' : 'text-[#3A3E48]'}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#apply"
                className={`mt-8 inline-flex min-h-[48px] items-center justify-center text-[13px] font-bold uppercase tracking-[0.08em] transition-colors ${
                  tier.featured
                    ? 'bg-[#E5A94C] text-[#0E0F12] hover:bg-[#F3BE63]'
                    : 'bg-[#0E0F12] text-white hover:bg-[#B87D24]'
                }`}
              >
                Apply Now
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MembershipTiers
