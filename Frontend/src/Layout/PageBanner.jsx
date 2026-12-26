import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, Home } from 'lucide-react'

const PageBanner = ({ eyebrow, title, accent, description, image, breadcrumb }) => {
  return (
    <section className="relative overflow-hidden bg-[#0E0F12] text-white">
      {image && (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
      )}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E0F12]/90 via-[#0E0F12]/62 to-[#0E0F12]/35"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0F12]/80 via-transparent to-[#0E0F12]/25"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex max-w-[1380px] flex-col justify-between gap-6 px-5 py-16 lg:flex-row lg:items-end lg:px-10 lg:py-20">
        <div>
          {eyebrow && (
            <p className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F3BE63]">
              <span className="h-[1.5px] w-7 bg-[#E5A94C]" aria-hidden="true" />
              {eyebrow}
            </p>
          )}

          <h1 className="mt-3 max-w-3xl text-[clamp(2.2rem,4.2vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
            {title}{' '}
            {accent && (
              <span className="italic text-[#F3BE63]">{accent}</span>
            )}
          </h1>

          {description && (
            <p className="mt-3.5 max-w-2xl text-[15px] leading-relaxed text-white/78">
              {description}
            </p>
          )}
        </div>

        {/* Minimal Floating Glass Breadcrumb Pill */}
        <nav
          aria-label="Breadcrumb"
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-white/18 bg-[#0E0F12]/55 px-4 py-2 text-[11.5px] font-semibold uppercase tracking-[0.14em] backdrop-blur-md"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-[#F3BE63]"
          >
            <Home className="h-3.5 w-3.5 text-[#E5A94C]" aria-hidden="true" />
            <span>Home</span>
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-white/35" aria-hidden="true" />
          <span className="text-[#F3BE63]">{breadcrumb || title}</span>
        </nav>
      </div>

      {/* Crisp Bottom Metallic Gold Hairline */}
      <div
        aria-hidden="true"
        className="h-[2.5px] w-full bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24]"
      />
    </section>
  )
}

export const PageReadyNotice = ({ pageName, nextHint }) => (
  <section className="mx-auto max-w-[1380px] px-5 py-16 lg:px-10 lg:py-20">
    <div className="flex flex-col items-start justify-between gap-6 border border-[#E6DDD0] bg-white p-8 sm:flex-row sm:items-center sm:p-10">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B37927]">
          Route Ready · Modular Architecture
        </p>
        <h2 className="mt-2 text-[22px] font-bold text-[#141416]">
          {pageName} page shell is configured.
        </h2>
        <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-[#57544E]">
          {nextHint}
        </p>
      </div>
      <Link
        to="/"
        className="group inline-flex min-h-[48px] shrink-0 items-center gap-2 bg-[#141416] px-6 text-[12.5px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#0E0F12]"
      >
        Explore Home Page
        <ArrowRight className="h-4 w-4 text-[#E5A94C] transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </div>
  </section>
)

export default PageBanner
