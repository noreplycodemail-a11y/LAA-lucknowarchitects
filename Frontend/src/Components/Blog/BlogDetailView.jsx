import { Link } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronRight,
  Clock,
  Home,
  User,
} from 'lucide-react'

const BlogDetailView = ({ article, prevArticle, nextArticle, relatedArticles }) => {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <article className="relative bg-[#FAF7F2]">
      {/* Thin Gold Reading Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="sticky top-[64px] z-30 h-[2.5px] origin-left bg-gradient-to-r from-[#C8882A] via-[#E5A94C] to-[#F3BE63] sm:top-[70px]"
      />

      {/* Compact PageBanner-Matched Hero */}
      <header className="relative overflow-hidden bg-[#0E0F12] text-white">
        <img
          src={article.image}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E0F12]/94 via-[#0E0F12]/72 to-[#0E0F12]/48"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0F12]/80 via-transparent to-[#0E0F12]/30"
        />

        <div className="relative mx-auto flex max-w-[1380px] flex-col justify-between gap-6 px-5 py-11 sm:py-12 lg:flex-row lg:items-end lg:px-10 lg:py-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <p className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F3BE63]">
              <span className="h-[1.5px] w-7 bg-[#E5A94C]" aria-hidden="true" />
              {article.tag} · Issue {article.no}
            </p>

            <h1 className="mt-2.5 text-[clamp(1.75rem,3.1vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white">
              {article.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] font-medium text-white/80">
              <span className="inline-flex items-center gap-1.5 text-white">
                <User className="h-3.5 w-3.5 text-[#E5A94C]" aria-hidden="true" />
                By <strong>{article.author}</strong>
              </span>
              <span className="h-3.5 w-px bg-white/25" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#E5A94C]" aria-hidden="true" />
                {article.date}
              </span>
              <span className="h-3.5 w-px bg-white/25" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#E5A94C]" aria-hidden="true" />
                {article.readTime}
              </span>
            </div>
          </motion.div>

          {/* Floating Glass Breadcrumb Pill — exact site-wide style */}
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
            <Link
              to="/blog"
              className="text-white/80 transition-colors hover:text-[#F3BE63]"
            >
              Blog
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/35" aria-hidden="true" />
            <span className="text-[#F3BE63]">Issue {article.no}</span>
          </nav>
        </div>

        {/* Crisp Bottom Metallic Gold Hairline */}
        <div
          aria-hidden="true"
          className="h-[2.5px] w-full bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24]"
        />
      </header>

      {/* Aligned 1380px Reading Grid: Article Body (Left) + Sticky Sidebar (Right) */}
      <div className="mx-auto max-w-[1380px] px-5 py-12 sm:py-14 lg:px-10 lg:py-16">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Main Editorial Paper */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white shadow-[0_18px_48px_rgba(20,18,14,0.05)]">
              <div
                aria-hidden="true"
                className="h-[3px] w-full bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24]"
              />

              {/* Lead Article Artwork Inside Card */}
              <div className="border-b border-[#EFE7D8] bg-[#F6F1E7] p-3 sm:p-4">
                <div className="overflow-hidden rounded-xl bg-[#EAE2D3]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="max-h-[430px] w-full object-cover object-center"
                  />
                </div>
              </div>

              <div className="p-6 sm:p-10 lg:p-11">
                <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#EFE7D8] pb-4">
                  <Link
                    to="/blog"
                    className="group inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[#57544E] transition-colors hover:text-[#A8752A]"
                  >
                    <ArrowLeft className="h-4 w-4 text-[#C8923E] transition-transform duration-200 group-hover:-translate-x-1" />
                    Back to All Articles
                  </Link>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A8752A]">
                    {article.tag}
                  </span>
                </div>
                {/* Intro Lead Paragraph */}
                <p className="border-l-3 border-[#D99B38] pl-5 text-[16.5px] leading-[1.82] text-[#2A2824] sm:text-[17.5px]">
                  {article.intro}
                </p>

                {/* Numbered Official Sections */}
                <div className="mt-10 space-y-9 border-t border-[#EFE7D8] pt-9">
                  {article.sections.map((sec, idx) => (
                    <motion.section
                      key={sec.heading}
                      id={`section-${idx + 1}`}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="scroll-mt-28"
                    >
                      <div className="flex items-start gap-4">
                        <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E4D8C1] bg-[#FAF7F2] text-[12px] font-bold text-[#A8752A] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h2 className="text-[20px] font-bold leading-snug tracking-[-0.015em] text-[#141416] sm:text-[22px]">
                            {sec.heading}
                          </h2>
                          <p className="mt-2.5 text-[15.5px] leading-[1.85] text-[#4C4840]">
                            {sec.text}
                          </p>
                        </div>
                      </div>
                    </motion.section>
                  ))}
                </div>

                {/* Conclusion Card */}
                <div
                  id="conclusion"
                  className="mt-11 scroll-mt-28 rounded-xl border border-[#E4D8C1] bg-[#FAF7F2] p-6 sm:p-7"
                >
                  <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#A8752A]">
                    <span className="h-[1.5px] w-6 bg-[#C8923E]" aria-hidden="true" />
                    Conclusion
                  </p>
                  <p className="mt-3 text-[15.5px] leading-[1.85] text-[#35322C]">
                    {article.conclusion}
                  </p>
                </div>
              </div>
            </div>

            {/* Aligned Previous / Next Navigation */}
            <nav
              aria-label="Article navigation"
              className="mt-7 grid gap-4 sm:grid-cols-2"
            >
              {prevArticle ? (
                <Link
                  to={`/blog/${prevArticle.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-[#E4D8C1] bg-white p-5 transition-all hover:border-[#D99B38] hover:shadow-[0_14px_32px_rgba(179,121,39,0.1)]"
                >
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8C8476] group-hover:text-[#A8752A]">
                    <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                    Previous Article
                  </span>
                  <span className="mt-2 text-[14.5px] font-bold leading-snug text-[#141416] group-hover:text-[#A8752A]">
                    {prevArticle.title}
                  </span>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}

              {nextArticle ? (
                <Link
                  to={`/blog/${nextArticle.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-[#E4D8C1] bg-white p-5 text-left transition-all hover:border-[#D99B38] hover:shadow-[0_14px_32px_rgba(179,121,39,0.1)] sm:items-end sm:text-right"
                >
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8C8476] group-hover:text-[#A8752A]">
                    Next Article
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="mt-2 text-[14.5px] font-bold leading-snug text-[#141416] group-hover:text-[#A8752A]">
                    {nextArticle.title}
                  </span>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}
            </nav>
          </div>

          {/* Right Sticky Sidebar: Contents + Related */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
            {/* Table of Contents */}
            <div className="rounded-2xl border border-[#E4D8C1] bg-white p-6 shadow-[0_14px_36px_rgba(20,18,14,0.04)]">
              <p className="border-b-2 border-[#E5A94C] pb-2.5 text-[12px] font-bold uppercase tracking-[0.18em] text-[#141416]">
                In This Article
              </p>
              <ul className="mt-4 space-y-2.5">
                {article.sections.map((sec, idx) => (
                  <li key={sec.heading}>
                    <a
                      href={`#section-${idx + 1}`}
                      className="group flex items-start gap-2.5 text-[13.5px] leading-snug text-[#57544E] transition-colors hover:text-[#A8752A]"
                    >
                      <span className="mt-0.5 text-[11px] font-bold text-[#C8923E] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-medium group-hover:font-semibold">
                        {sec.heading}
                      </span>
                    </a>
                  </li>
                ))}
                <li className="border-t border-[#EFE7D8] pt-2.5">
                  <a
                    href="#conclusion"
                    className="flex items-center gap-2.5 text-[13.5px] font-semibold text-[#141416] transition-colors hover:text-[#A8752A]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D99B38]" />
                    Conclusion
                  </a>
                </li>
              </ul>
            </div>

            {/* Latest Articles List */}
            <div className="rounded-2xl border border-[#E4D8C1] bg-white p-6 shadow-[0_14px_36px_rgba(20,18,14,0.04)]">
              <p className="border-b-2 border-[#E5A94C] pb-2.5 text-[12px] font-bold uppercase tracking-[0.18em] text-[#141416]">
                More Articles
              </p>
              <ul className="mt-4 divide-y divide-[#EFE7D8]">
                {relatedArticles.map((post) => (
                  <li key={post.id} className="py-3.5 first:pt-0 last:pb-0">
                    <Link
                      to={`/blog/${post.slug}`}
                      className="group flex items-center gap-3.5"
                    >
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[#EAE4D9]">
                        <img
                          src={post.image}
                          alt={post.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="line-clamp-2 text-[13.5px] font-bold leading-snug text-[#141416] transition-colors group-hover:text-[#A8752A]">
                          {post.title}
                        </h3>
                        <span className="mt-1 block text-[11px] font-medium text-[#8C8476]">
                          {post.date}
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to="/blog"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#141416] px-4 py-2.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#F3BE63] transition-colors hover:bg-[#B37927] hover:text-white"
              >
                View All Articles
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </article>
  )
}

export default BlogDetailView
