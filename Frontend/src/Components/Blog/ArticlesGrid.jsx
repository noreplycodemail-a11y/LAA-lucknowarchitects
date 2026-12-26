import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Clock, X } from 'lucide-react'
import { EXTENDED_JOURNAL_POSTS } from '../../data/siteData'

const CATS = ['All', 'Urbanism', 'Climate & Craft', 'Practice Notes', 'Heritage', 'Events Recap', 'Festivals']

const ArticlesGrid = ({ activeArticle, setActiveArticle }) => {
  const [cat, setCat] = useState('All')
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (activeArticle && !dialog.open) dialog.showModal()
    if (!activeArticle && dialog.open) dialog.close()
  }, [activeArticle])

  const posts =
    cat === 'All'
      ? EXTENDED_JOURNAL_POSTS
      : EXTENDED_JOURNAL_POSTS.filter((p) => p.category === cat)

  return (
    <section className="bg-[#FAF8F4] pb-20 pt-8 lg:pb-24">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="flex flex-wrap gap-2 border-b border-[#E6DDD0] pb-6" role="tablist" aria-label="Blog categories">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`min-h-[38px] border px-3.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                cat === c
                  ? 'border-[#0E0F12] bg-[#0E0F12] text-white'
                  : 'border-[#E6DDD0] bg-white text-[#4A4E58] hover:border-[#E5A94C]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              id={post.id}
              key={post.id}
              className="group flex flex-col border border-[#E6DDD0] bg-white transition-colors hover:border-[#E5A94C]"
            >
              <img
                src={post.image}
                alt={post.title}
                loading="lazy"
                width={640}
                height={400}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#6A6E7A]">
                  <span className="font-semibold text-[#B87D24]">{post.category}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>
                <h3 className="mt-3 text-[19px] font-bold leading-snug text-[#0E0F12]">
                  {post.title}
                </h3>
                <p className="mt-2.5 flex-1 text-[14px] leading-relaxed text-[#5A5E6A]">
                  {post.excerpt}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-[#F0EAE0] pt-4">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#7A7E8B]">
                    {post.date}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(post)}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#0E0F12] transition-colors hover:text-[#B87D24]"
                  >
                    Read
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Dialog */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault()
          setActiveArticle(null)
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveArticle(null)
        }}
        className="lightbox-dialog fixed inset-0 m-auto max-h-[88dvh] w-[min(94vw,760px)] overflow-y-auto border border-[#E6DDD0] bg-white p-0 text-[#111216] shadow-2xl"
      >
        {activeArticle && (
          <div>
            <div className="relative">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="h-60 w-full object-cover sm:h-72"
              />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center bg-[#0E0F12]/85 text-white hover:bg-[#E5A94C] hover:text-[#0E0F12]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-7 sm:p-10">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B87D24]">
                {activeArticle.category} · {activeArticle.date} · {activeArticle.readTime}
              </p>
              <h2 className="mt-3 text-[26px] font-extrabold leading-snug text-[#0E0F12]">
                {activeArticle.title}
              </h2>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6A6E7A]">
                By {activeArticle.author}
              </p>
              <div className="mt-6 space-y-4 text-[15.5px] leading-[1.8] text-[#3A3E48]">
                {activeArticle.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}

export default ArticlesGrid
