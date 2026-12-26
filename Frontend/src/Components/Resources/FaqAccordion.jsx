import { Plus } from 'lucide-react'
import { FAQ_ITEMS } from '../../data/siteData'

const FaqAccordion = () => {
  return (
    <section aria-labelledby="faq-heading" className="border-t border-[#E6DDD0] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[960px] px-5 lg:px-8">
        <div className="text-center">
          <p className="font-mono text-[11.5px] uppercase tracking-[0.2em] text-[#B87D24]">
            Frequently Asked
          </p>
          <h2
            id="faq-heading"
            className="mt-3 text-[clamp(1.85rem,3vw,2.6rem)] font-extrabold tracking-[-0.025em] text-[#0E0F12]"
          >
            Quick{' '}
            <span className="font-serif font-semibold italic text-[#B87D24]">
              Answers
            </span>
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#E6DDD0] border-y border-[#E6DDD0]">
          {FAQ_ITEMS.map((item) => (
            <details key={item.q} name="laa-faq" className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16.5px] font-bold text-[#0E0F12] transition-colors hover:text-[#B87D24] [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <Plus
                  className="h-5 w-5 shrink-0 text-[#B87D24] transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-[#5A5E6A]">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FaqAccordion
