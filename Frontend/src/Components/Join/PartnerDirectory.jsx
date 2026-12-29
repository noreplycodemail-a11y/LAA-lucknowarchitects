import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Globe,
  Mail,
  MapPin,
  Phone,
  PlusCircle,
  X,
  ZoomIn,
} from 'lucide-react'

const PartnerDirectory = ({
  eyebrow,
  heading,
  accent,
  subtitle,
  ctaLabel,
  ctaTo,
  items,
}) => {
  const [selected, setSelected] = useState(null)

  return (
    <section className="bg-[#FAF7F2] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-10">
        {/* Top Header Row + Join CTA */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E6DAC4] pb-8 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
              <span className="h-[1.5px] w-8 bg-[#C8923E]" aria-hidden="true" />
              {eyebrow}
            </p>
            <h2 className="mt-3 text-[clamp(1.85rem,3.2vw,2.65rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#141416]">
              {heading} <span className="italic text-[#B37927]">{accent}</span>
            </h2>
            {subtitle && (
              <p className="mt-2.5 max-w-2xl text-[14.5px] leading-relaxed text-[#57544E]">
                {subtitle}
              </p>
            )}
          </div>

          <Link
            to={ctaTo}
            className="group relative inline-flex w-fit shrink-0 items-center gap-2.5 overflow-hidden bg-[#141416] px-6 py-3.5 text-[13px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#0E0F12]"
          >
            <PlusCircle className="h-4 w-4 text-[#E5A94C]" aria-hidden="true" />
            <span>{ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4 text-[#E5A94C] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <span
              aria-hidden="true"
              className="absolute bottom-0 right-0 h-3.5 w-3.5 bg-[#E5A94C]"
              style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
            />
          </Link>
        </div>

        {/* Cards Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {items.map((item, idx) => (
            <motion.article
              key={`${item.name}-${idx}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white shadow-[0_14px_38px_rgba(20,18,14,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A249] hover:shadow-[0_24px_50px_rgba(20,18,14,0.1)]"
            >
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5EFE3] text-left"
                aria-label={`Enlarge ${item.name} image`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#141416]/75 text-[#F3BE63] opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </button>

              <div className="flex flex-1 flex-col border-t border-[#EAE1D0] p-6">
                <h3 className="text-[19px] font-bold leading-snug text-[#141416]">
                  {item.name}
                </h3>
                <span
                  aria-hidden="true"
                  className="mt-2.5 block h-[1.5px] w-10 bg-[#D99B38]"
                />

                <dl className="mt-4 space-y-2.5 text-[13.5px] leading-relaxed text-[#4E4A42]">
                  {item.contact && (
                    <div className="flex items-start gap-2.5">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B37927]" />
                      <div>
                        <dt className="inline font-bold text-[#141416]">Contact: </dt>
                        <dd className="inline tabular-nums">{item.contact}</dd>
                      </div>
                    </div>
                  )}

                  {item.landline && (
                    <div className="flex items-start gap-2.5">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B37927]" />
                      <div>
                        <dt className="inline font-bold text-[#141416]">Landline: </dt>
                        <dd className="inline tabular-nums">{item.landline}</dd>
                      </div>
                    </div>
                  )}

                  {item.email && (
                    <div className="flex items-start gap-2.5">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B37927]" />
                      <div className="min-w-0 break-all">
                        <dt className="inline font-bold text-[#141416]">Email: </dt>
                        <dd className="inline">
                          <a
                            href={`mailto:${item.email.trim()}`}
                            className="transition-colors hover:text-[#A8752A]"
                          >
                            {item.email.trim()}
                          </a>
                        </dd>
                      </div>
                    </div>
                  )}

                  {item.website && (
                    <div className="flex items-start gap-2.5">
                      <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#B37927]" />
                      <div className="min-w-0 break-all">
                        <dt className="inline font-bold text-[#141416]">Website: </dt>
                        <dd className="inline">
                          <a
                            href={item.websiteHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-[#A8752A] underline-offset-2 hover:underline"
                          >
                            {item.website}
                          </a>
                        </dd>
                      </div>
                    </div>
                  )}

                  {item.address && (
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B37927]" />
                      <div>
                        <dt className="inline font-bold text-[#141416]">Address: </dt>
                        <dd className="inline">{item.address}</dd>
                      </div>
                    </div>
                  )}
                </dl>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Image Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0E0F12]/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close image preview"
                className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#141416] text-white transition-colors hover:bg-[#B37927]"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="flex max-h-[75vh] items-center justify-center bg-[#FAF7F2] p-6">
                <img
                  src={selected.image}
                  alt={selected.name}
                  className="max-h-[68vh] w-auto rounded-lg object-contain"
                />
              </div>
              <div className="border-t border-[#EAE1D0] bg-white px-6 py-4">
                <p className="text-[16px] font-bold text-[#141416]">{selected.name}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default PartnerDirectory
