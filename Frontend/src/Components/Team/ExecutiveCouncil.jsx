import { EXECUTIVE_MEMBERS, INTELLECT_COUNCIL } from '../../data/siteData'

const ExecutiveCouncil = () => {
  return (
    <section className="border-y border-[#E6DDD0] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        {/* Executive Members */}
        <div id="executive">
          <p className="inline-flex items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.2em] text-[#B87D24]">
            <span className="h-[1.5px] w-8 bg-[#E5A94C]" aria-hidden="true" />
            Elected Committee
          </p>
          <h2 className="mt-3 text-[clamp(1.8rem,3vw,2.5rem)] font-extrabold tracking-[-0.025em] text-[#0E0F12]">
            Executive{' '}
            <span className="font-serif font-semibold italic text-[#B87D24]">
              Members
            </span>
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXECUTIVE_MEMBERS.map((member) => (
              <article
                key={member.name}
                className="group border border-[#E6DDD0] bg-[#FAF8F4] p-6 transition-colors hover:border-[#E5A94C]"
              >
                <div className="flex h-12 w-12 items-center justify-center border border-[#DDD2C0] bg-white font-serif text-lg font-semibold italic text-[#0E0F12] transition-colors group-hover:bg-[#0E0F12] group-hover:text-[#F3BE63]">
                  {member.initials}
                </div>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#B87D24]">
                  {member.role}
                </p>
                <h3 className="mt-1 text-[16.5px] font-bold text-[#0E0F12]">
                  {member.name}
                </h3>
                <p className="mt-2 text-[13px] text-[#5A5E6A]">{member.specialty}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Intellect Council */}
        <div id="council" className="mt-20 border-t border-[#E6DDD0] pt-16">
          <p className="inline-flex items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.2em] text-[#B87D24]">
            <span className="h-[1.5px] w-8 bg-[#E5A94C]" aria-hidden="true" />
            Advisory Mentorship
          </p>
          <h2 className="mt-3 text-[clamp(1.8rem,3vw,2.5rem)] font-extrabold tracking-[-0.025em] text-[#0E0F12]">
            Intellect{' '}
            <span className="font-serif font-semibold italic text-[#B87D24]">
              Council
            </span>
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {INTELLECT_COUNCIL.map((advisor) => (
              <article
                key={advisor.name}
                className="flex flex-col gap-5 border border-[#E6DDD0] bg-[#F2ECE1] p-8 sm:flex-row sm:items-start"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center bg-[#0E0F12] font-serif text-2xl font-semibold italic text-[#F3BE63]">
                  {advisor.initials}
                </div>
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#B87D24]">
                    {advisor.role}
                  </p>
                  <h3 className="mt-1 text-[21px] font-bold text-[#0E0F12]">
                    {advisor.name}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#4E525D]">
                    {advisor.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExecutiveCouncil
