import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, MapPin, Sparkles } from 'lucide-react'
import { LAF_SCHEDULE, MEDIA } from '../../data/siteData'

const LafFeature = () => {
  const [dayIdx, setDayIdx] = useState(0)
  const activeDay = LAF_SCHEDULE[dayIdx]

  return (
    <section id="laf" className="relative bg-[#0E0F12] py-20 text-white lg:py-24">
      <div className="bg-blueprint-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 border border-[#E5A94C]/40 bg-[#E5A94C]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F3BE63]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Flagship Conclave · LAF 3.0
            </p>
            <h2 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.025em]">
              LAF 3.0 Celebrating{' '}
              <span className="font-serif font-semibold italic text-[#F3BE63]">
                Architecture
              </span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/75">
              Expressway Pradesh, Vision 2047 – Designing the Future. The festival
              that brings Lucknow’s architects, designers, students and
              building-industry partners together.
            </p>
            <div className="mt-5 flex flex-wrap gap-5 text-[13.5px] text-white/85">
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#E5A94C]" aria-hidden="true" />
                22, 23, 24 January 2027
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#E5A94C]" aria-hidden="true" />
                Bharat Ratna Shri Atal Bihari Vajpayee Ekana Cricket Stadium, Lucknow
              </span>
            </div>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="https://lucknowarchitecturefestival.in/register"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[48px] items-center gap-2 bg-[#E5A94C] px-6 text-[13px] font-extrabold uppercase tracking-[0.06em] text-[#0E0F12] transition-colors hover:bg-[#F3BE63]"
              >
                Register / Partner
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src={MEDIA.heroFestival}
              alt="LAF keynote auditorium and scale model exhibition"
              loading="lazy"
              width={1000}
              height={600}
              className="aspect-[16/9] w-full border border-white/15 object-cover"
            />
          </div>
        </div>

        {/* 3-Day Schedule Tabs */}
        <div className="mt-14 border-t border-white/12 pt-10">
          <div className="flex flex-wrap gap-3" role="tablist" aria-label="Festival schedule days">
            {LAF_SCHEDULE.map((item, idx) => (
              <button
                key={item.day}
                role="tab"
                type="button"
                aria-selected={idx === dayIdx}
                onClick={() => setDayIdx(idx)}
                className={`border px-5 py-3 text-left transition-colors ${
                  idx === dayIdx
                    ? 'border-[#E5A94C] bg-[#E5A94C] text-[#0E0F12]'
                    : 'border-white/20 bg-white/[0.03] text-white/80 hover:border-[#E5A94C]/60'
                }`}
              >
                <span className="block font-mono text-[10.5px] font-bold uppercase tracking-[0.16em]">
                  {item.day} · {item.date}
                </span>
                <span className="mt-0.5 block text-[13.5px] font-semibold">
                  {item.theme}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {activeDay.sessions.map((s) => (
              <div
                key={s.title}
                className="border border-white/12 bg-white/[0.03] p-6"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F3BE63]">
                  {s.time}
                </p>
                <h3 className="mt-2 text-[17px] font-bold text-white">{s.title}</h3>
                <p className="mt-1.5 text-[13px] text-white/60">{s.speaker}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default LafFeature
