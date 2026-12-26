import { Compass, Eye, ShieldCheck } from 'lucide-react'
import { ABOUT_PILLARS } from '../../data/siteData'

const MissionVision = () => {
  return (
    <section className="border-y border-[#E6DDD0] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <article className="border border-[#E6DDD0] bg-[#0E0F12] p-8 text-white">
            <Compass className="h-6 w-6 text-[#F3BE63]" aria-hidden="true" />
            <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#F3BE63]">
              Our Mission
            </p>
            <h3 className="mt-2 text-[22px] font-bold">Empowering Practitioners</h3>
            <p className="mt-3 text-[14.5px] leading-relaxed text-white/75">
              Integrate Lucknow’s architecture and design community for continuous
              learning, business growth, ethical advocacy, and collaborative leadership.
            </p>
          </article>

          <article className="border border-[#E6DDD0] bg-[#FAF8F4] p-8">
            <Eye className="h-6 w-6 text-[#B87D24]" aria-hidden="true" />
            <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#B87D24]">
              Our Vision
            </p>
            <h3 className="mt-2 text-[22px] font-bold text-[#0E0F12]">
              Architects Inspire Communities
            </h3>
            <p className="mt-3 text-[14.5px] leading-relaxed text-[#5A5E6A]">
              Shape sustainable, culturally rooted, climate-resilient cities across the
              State Capital Region while honoring Lucknow’s timeless architectural legacy.
            </p>
          </article>

          <article className="border border-[#E6DDD0] bg-[#FAF8F4] p-8">
            <ShieldCheck className="h-6 w-6 text-[#B87D24]" aria-hidden="true" />
            <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#B87D24]">
              Core Values
            </p>
            <h3 className="mt-2 text-[22px] font-bold text-[#0E0F12]">
              Integrity & Craft
            </h3>
            <p className="mt-3 text-[14.5px] leading-relaxed text-[#5A5E6A]">
              Upholding transparency, peer respect, civic responsibility (LSR), and
              uncompromising design quality in every built and public initiative.
            </p>
          </article>
        </div>

        <div className="mt-12 grid gap-6 border-t border-[#E6DDD0] pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_PILLARS.map((p) => (
            <div key={p.number}>
              <span className="font-mono text-[11px] font-semibold text-[#B87D24]">
                {p.number}
              </span>
              <h4 className="mt-2 text-[16px] font-bold text-[#0E0F12]">{p.title}</h4>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5A5E6A]">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MissionVision
