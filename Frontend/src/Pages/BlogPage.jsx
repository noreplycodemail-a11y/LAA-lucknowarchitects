import { useState } from 'react'
import PageBanner from '../Layout/PageBanner'
import FeaturedArticle from '../Components/Blog/FeaturedArticle'
import ArticlesGrid from '../Components/Blog/ArticlesGrid'
import { MEDIA } from '../data/siteData'

const BlogPage = () => {
  const [activeArticle, setActiveArticle] = useState(null)

  return (
    <>
      <PageBanner
        eyebrow="Editorial Dispatch"
        title="Blog &"
        accent="Journal"
        description="Essays, interviews, conservation notes, and urbanism perspectives contributed by Lucknow’s architects, thinkers, and educators."
        image={MEDIA.courtyardProject}
      />
      <FeaturedArticle onRead={setActiveArticle} />
      <ArticlesGrid
        activeArticle={activeArticle}
        setActiveArticle={setActiveArticle}
      />
    </>
  )
}

export default BlogPage
