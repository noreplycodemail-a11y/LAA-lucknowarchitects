import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Compass, Home } from 'lucide-react'

const NotFoundPage = () => {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative flex min-h-[70vh] items-center overflow-hidden bg-[#FAF7F2] py-20 lg:py-28"
    >
      {/* Subtle Blueprint Geometry Arcs */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[400px] w-[400px] text-[#C9A670]/22"
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle cx="200" cy="200" r="120" stroke="currentColor" strokeWidth="1" />
        <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="0.75" />
        <line x1="200" y1="0" x2="200" y2="400" stroke="currentColor" strokeWidth="0.7" />
        <line x1="0" y1="200" x2="400" y2="200" stroke="currentColor" strokeWidth="0.7" />
      </svg>

      <div className="bg-blueprint-light pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto max-w-[780px] px-5 text-center lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Minimal Architectural Icon Badge */}
          <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#E4D8C1] bg-white text-[#B37927] shadow-[0_10px_28px_rgba(20,18,14,0.06)]">
            <Compass className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
          </span>

          {/* Oversized Sculptural 404 Numeral */}
          <p
            aria-hidden="true"
            className="mt-5 bg-gradient-to-b from-[#141416] via-[#2C2A26] to-[#B37927] bg-clip-text text-[clamp(5.5rem,14vw,9.5rem)] font-extrabold leading-none tracking-[-0.06em] text-transparent"
          >
            404
          </p>

          <p className="mt-2 inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8752A]">
            <span className="h-[1.5px] w-7 bg-[#C8923E]" aria-hidden="true" />
            Page Not Found
            <span className="h-[1.5px] w-7 bg-[#C8923E]" aria-hidden="true" />
          </p>

          <h1
            id="not-found-heading"
            className="mt-4 text-[clamp(1.75rem,3vw,2.45rem)] font-bold leading-[1.14] tracking-[-0.025em] text-[#141416]"
          >
            This Page Is Still Under{' '}
            <span className="italic text-[#B37927]">Construction</span>
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-[15px] leading-[1.75] text-[#57544E]">
            The page you are looking for is not available right now or has not been
            published yet. Please return to the homepage or explore About Us.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="group relative inline-flex h-[48px] items-center gap-2.5 overflow-hidden bg-[#1D1D1E] px-8 text-[12.5px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#111112]"
            >
              <Home className="h-4 w-4 text-[#F3BE63]" aria-hidden="true" />
              <span>Back to Home</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-3.5 w-3.5 bg-gradient-to-tl from-[#D99B38] via-[#E5A94C] to-[#F3BE63]"
                style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
              />
            </Link>
            <Link
              to="/about"
              className="inline-flex h-[48px] items-center gap-2 rounded-full border border-[#D4C7B2] bg-white px-7 text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#141416] transition-colors hover:border-[#B37927] hover:text-[#B37927]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              About Us
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default NotFoundPage
