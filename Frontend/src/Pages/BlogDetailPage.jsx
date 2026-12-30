import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import BlogDetailView from '../Components/Blog/BlogDetailView'
import { BLOG_ARTICLES } from '../data/blogData'

const BlogDetailPage = () => {
  const { slug } = useParams()
  const idx = BLOG_ARTICLES.findIndex((item) => item.slug === slug)
  const article = idx !== -1 ? BLOG_ARTICLES[idx] : null

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  if (!article) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-[#FAF7F2] px-5 py-20 text-center">
        <div className="max-w-md rounded-2xl border border-[#E4D8C1] bg-white p-10 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A8752A]">
            Article Not Found
          </p>
          <h1 className="mt-3 text-[26px] font-bold text-[#141416]">
            This article is unavailable
          </h1>
          <p className="mt-2 text-[14.5px] text-[#57544E]">
            Please browse all published articles from the LAA Journal.
          </p>
          <Link
            to="/blog"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#141416] px-6 py-3 text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#F3BE63] transition-colors hover:bg-[#B37927] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>
        </div>
      </section>
    )
  }

  const prevArticle = idx > 0 ? BLOG_ARTICLES[idx - 1] : null
  const nextArticle = idx < BLOG_ARTICLES.length - 1 ? BLOG_ARTICLES[idx + 1] : null
  const relatedArticles = BLOG_ARTICLES.filter((item) => item.slug !== slug)

  return (
    <BlogDetailView
      article={article}
      prevArticle={prevArticle}
      nextArticle={nextArticle}
      relatedArticles={relatedArticles}
    />
  )
}

export default BlogDetailPage
