import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Calendar, Search, User } from 'lucide-react'
import { BLOG_ARTICLES } from '../../data/blogData'

const ArticlesGrid = () => {
  const [query, setQuery] = useState('')

  const filtered = BLOG_ARTICLES.filter((post) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q)
    )
  })

  return (
    <section className="bg-[#FAF7F2] py-16 lg:py-20">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-10">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left Sticky Editorial Sidebar — Latest News */}
          <aside className="rounded-xl border border-[#E4D8C1] bg-white p-6 shadow-[0_14px_34px_rgba(20,18,14,0.05)] lg:sticky lg:top-24 lg:col-span-4">
            <h2 className="inline-flex items-center gap-2.5 border-b-2 border-[#E5A94C] pb-3 text-[13px] font-bold uppercase tracking-[0.18em] text-[#141416]">
              Latest News
            </h2>
            <ul className="mt-5 divide-y divide-[#EFE7D8]">
              {BLOG_ARTICLES.map((post) => (
                <li key={post.id} className="py-3.5 first:pt-0 last:pb-0">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="group flex w-full items-center gap-3.5 text-left"
                  >
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-md bg-[#EAE4D9]">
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
          </aside>

          {/* Right Main Content: Search + Split-Square Article Cards */}
          <div className="space-y-6 lg:col-span-8">
            <search className="relative flex gap-2 rounded-xl border border-[#E4D8C1] bg-white p-2.5 shadow-[0_8px_22px_rgba(20,18,14,0.04)]">
              <label htmlFor="blog-search" className="sr-only">
                Search articles
              </label>
              <Search
                className="pointer-events-none absolute left-6 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C8476]"
                aria-hidden="true"
              />
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="h-11 flex-1 rounded-lg border border-transparent bg-[#FAF7F2] pl-10 pr-4 text-[14px] text-[#141416] placeholder:text-[#8C8476] focus:border-[#D99B38] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                className="rounded-lg bg-[#141416] px-6 text-[12px] font-bold uppercase tracking-[0.1em] text-[#F3BE63] transition-colors hover:bg-[#B37927] hover:text-white"
              >
                Search
              </button>
            </search>

            {filtered.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#D9CCB5] bg-white p-12 text-center text-[15px] text-[#6B6559]">
                No articles matched your search.
              </div>
            ) : (
              <div className="space-y-6">
                {filtered.map((post, idx) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.18 }}
                    transition={{ duration: 0.48, delay: idx * 0.05 }}
                    className="group relative grid overflow-hidden rounded-xl border border-[#E4D8C1] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D99B38] hover:shadow-[0_20px_45px_rgba(20,18,14,0.08)] sm:grid-cols-12"
                  >
                    {/* Left True 1:1 Square Image — ZERO Cropping */}
                    <div className="p-2.5 sm:col-span-5 sm:p-3">
                      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[#EAE4D9]">
                        <img
                          src={post.image}
                          alt={post.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute left-3 top-3 bg-[#121316]/88 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F3BE63]">
                          {post.tag}
                        </span>
                      </div>
                    </div>

                    {/* Right Content */}
                    <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-7">
                      <div>
                        <div className="flex flex-wrap items-center gap-4 text-[11.5px] font-medium text-[#7A756B]">
                          <span className="inline-flex items-center gap-1.5">
                            <User className="h-3.5 w-3.5 text-[#B37927]" aria-hidden="true" />
                            {post.author}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-[#B37927]" aria-hidden="true" />
                            {post.date}
                          </span>
                        </div>

                        <h3 className="mt-3 text-[20px] font-bold leading-snug text-[#141416] transition-colors group-hover:text-[#A8752A]">
                          <Link to={`/blog/${post.slug}`} className="focus:outline-none">
                            <span className="absolute inset-0" aria-hidden="true" />
                            {post.title}
                          </Link>
                        </h3>

                        <span
                          aria-hidden="true"
                          className="mt-3 block h-[1.5px] w-10 bg-[#D99B38] transition-all duration-300 group-hover:w-16"
                        />

                        <p className="mt-3 text-[14px] leading-[1.7] text-[#55524B]">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#EFE7D8] pt-4">
                        <span className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#141416] transition-colors group-hover:text-[#A8752A]">
                          Read Article
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="text-[11px] font-bold tracking-[0.18em] text-[#B37927]">
                          {post.no}
                        </span>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ArticlesGrid
